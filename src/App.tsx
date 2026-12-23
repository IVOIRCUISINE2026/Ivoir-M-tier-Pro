/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { WelcomeView } from './components/WelcomeView';
import { SubscriptionView } from './components/SubscriptionView';
import { AdminView } from './components/AdminView';
import { HomeView } from './components/HomeView';
import { TradeOverviewView } from './components/TradeOverviewView';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { ProgressView } from './components/ProgressView';
import { DiplomaView } from './components/DiplomaView';
import { ContactView } from './components/ContactView';
import { getTradeById } from './data/curriculum';
import {
  AccessCodeRecord,
  AppRoute,
  ChapterProgress,
  DiplomaRecord,
  TradeId,
} from './types/curriculum';
import {
  loadAccessCodes,
  loadPricePerTradeFcfa,
  loadUnlockedTradeIds,
  saveAccessCodes,
  savePricePerTradeFcfa,
  saveUnlockedTradeIds,
} from './lib/accessCodes';
import {
  createEmptyChapterProgress,
  getProgressKey,
} from './lib/progressUtils';
import {
  ensureCloudUserProfile,
  fetchCloudProgress,
  issueCloudDiploma,
  loadLocalDiplomas,
  loadLocalLearnerName,
  loadLocalProgress,
  saveCloudChapterProgress,
  saveLocalDiplomas,
  saveLocalLearnerName,
  saveLocalProgress,
} from './lib/storage';
import {
  auth,
  onAuthStateChanged,
  signInWithGoogle,
  signOutUser,
  testConnection,
  User,
} from './firebase';

const LOCAL_SESSION_KEY = 'ivoir_metier_pro_session_v1';

function readLocalSession(): boolean {
  try {
    return localStorage.getItem(LOCAL_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeLocalSession(active: boolean): void {
  try {
    if (active) {
      localStorage.setItem(LOCAL_SESSION_KEY, '1');
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

function AppContent() {
  const [route, setRoute] = useState<AppRoute>({ page: 'home' });
  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgress>>(() =>
    loadLocalProgress(),
  );
  const [diplomas, setDiplomas] = useState<Record<string, DiplomaRecord>>(() =>
    loadLocalDiplomas(),
  );
  const [learnerName, setLearnerName] = useState<string>(() => loadLocalLearnerName());
  const [localSessionActive, setLocalSessionActive] = useState<boolean>(() => readLocalSession());
  const [unlockedTradeIds, setUnlockedTradeIds] = useState<TradeId[]>(() =>
    loadUnlockedTradeIds(),
  );
  const [accessCodes, setAccessCodes] = useState<AccessCodeRecord[]>(() =>
    loadAccessCodes(),
  );
  const [pricePerTradeFcfa, setPricePerTradeFcfa] = useState<number>(() =>
    loadPricePerTradeFcfa(),
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // Test Firestore connection once on boot
  useEffect(() => {
    void testConnection();
  }, []);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Sync cloud data when authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;

    const syncFromCloud = async () => {
      try {
        await ensureCloudUserProfile(
          user.uid,
          learnerName || user.displayName || 'Apprenant Ivoir’Métier',
        );
        const cloud = await fetchCloudProgress(user.uid);
        if (cancelled) return;

        setProgressMap((localPrev) => {
          const merged = { ...localPrev, ...cloud.progress };
          saveLocalProgress(merged);
          return merged;
        });

        setDiplomas((localPrev) => {
          const merged = { ...localPrev, ...cloud.diplomas };
          saveLocalDiplomas(merged);
          return merged;
        });

        if (cloud.displayName && !learnerName) {
          setLearnerName(cloud.displayName);
          saveLocalLearnerName(cloud.displayName);
        } else if (user.displayName && !learnerName) {
          setLearnerName(user.displayName);
          saveLocalLearnerName(user.displayName);
        }
      } catch (err) {
        console.error('Sync cloud ignorée:', err);
        if (!cancelled) {
          setSyncNotice('Synchronisation cloud momentanément indisponible. Vos données restent enregistrées localement.');
        }
      }
    };

    void syncFromCloud();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.uid]);

  const handleNavigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigatePostLogin = useCallback(
    (targetTradeId?: TradeId) => {
      if (unlockedTradeIds.length === 0) {
        setRoute({ page: 'subscription', preselectTradeId: targetTradeId });
      } else if (targetTradeId && unlockedTradeIds.includes(targetTradeId)) {
        setRoute({ page: 'trade', tradeId: targetTradeId });
      } else if (targetTradeId) {
        setRoute({ page: 'subscription', preselectTradeId: targetTradeId });
      } else {
        setRoute({ page: 'home' });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [unlockedTradeIds],
  );

  const handleSignIn = async (targetTradeId?: TradeId) => {
    if (authBusy) return;
    setAuthBusy(true);
    setSyncNotice(null);
    try {
      const signedIn = await signInWithGoogle();
      if (signedIn.displayName && !learnerName) {
        setLearnerName(signedIn.displayName);
        saveLocalLearnerName(signedIn.displayName);
      }
      setLocalSessionActive(true);
      writeLocalSession(true);
      navigatePostLogin(targetTradeId);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setSyncNotice(
          'Connexion Google annulée. Vous pouvez réessayer ou saisir votre nom ci-dessus pour entrer dans l’application.',
        );
      } else if (code === 'auth/popup-blocked') {
        setSyncNotice(
          'La fenêtre de connexion Google a été bloquée par votre navigateur. Autorisez les fenêtres contextuelles ou saisissez votre nom ci-dessus.',
        );
      } else {
        setSyncNotice(
          'La connexion Google est momentanément indisponible. Saisissez votre nom ci-dessus pour accéder à l’application.',
        );
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLocalLogin = (name: string, targetTradeId?: TradeId) => {
    setSyncNotice(null);
    setLearnerName(name);
    saveLocalLearnerName(name);
    setLocalSessionActive(true);
    writeLocalSession(true);
    navigatePostLogin(targetTradeId);
  };

  const handleUpdateAccessCodes = useCallback((nextCodes: AccessCodeRecord[]) => {
    setAccessCodes(nextCodes);
    saveAccessCodes(nextCodes);
  }, []);

  const handleUpdatePrice = useCallback((nextPrice: number) => {
    setPricePerTradeFcfa(nextPrice);
    savePricePerTradeFcfa(nextPrice);
  }, []);

  const handleRedeemSuccess = useCallback(
    (nextUnlocked: TradeId[], nextCodes: AccessCodeRecord[]) => {
      setUnlockedTradeIds(nextUnlocked);
      saveUnlockedTradeIds(nextUnlocked);
      setAccessCodes(nextCodes);
      saveAccessCodes(nextCodes);
    },
    [],
  );

  const handleSignOut = async () => {
    setAuthBusy(true);
    setSyncNotice(null);
    try {
      if (user) {
        await signOutUser();
      }
    } finally {
      setLocalSessionActive(false);
      writeLocalSession(false);
      setRoute({ page: 'home' });
      setAuthBusy(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleUpdateProgress = useCallback(
    (next: ChapterProgress) => {
      const key = getProgressKey(next.tradeId, next.chapterId);
      setProgressMap((prev) => {
        const updated = { ...prev, [key]: next };
        saveLocalProgress(updated);
        return updated;
      });
      if (user) {
        void saveCloudChapterProgress(user.uid, next).catch((err) => {
          console.error('Échec sauvegarde cloud chapitre:', err);
        });
      }
    },
    [user],
  );

  const handleChangeLearnerName = useCallback(
    (name: string) => {
      setLearnerName(name);
      saveLocalLearnerName(name);
      if (user && name.trim().length >= 2) {
        void ensureCloudUserProfile(user.uid, name).catch(() => {
          // ignore background profile sync error while typing
        });
      }
    },
    [user],
  );

  const handleIssueDiploma = useCallback(
    (diploma: DiplomaRecord) => {
      setDiplomas((prev) => {
        const updated = { ...prev, [diploma.tradeId]: diploma };
        saveLocalDiplomas(updated);
        return updated;
      });
      if (user) {
        void issueCloudDiploma(user.uid, diploma).catch((err) => {
          console.error('Échec émission cloud certificat de formation:', err);
        });
      }
    },
    [user],
  );

  const effectiveLearnerLabel = user?.displayName || learnerName || undefined;
  const isAuthenticated = Boolean(user || localSessionActive);

  if (!isAuthenticated) {
    return (
      <WelcomeView
        defaultName={learnerName}
        authBusy={authBusy}
        notice={syncNotice}
        onGoogleLogin={(tradeId) => void handleSignIn(tradeId)}
        onLocalLogin={handleLocalLogin}
      />
    );
  }

  const renderMain = () => {
    if (route.page === 'subscription') {
      return (
        <SubscriptionView
          preselectTradeId={route.preselectTradeId}
          unlockedTradeIds={unlockedTradeIds}
          accessCodes={accessCodes}
          pricePerTradeFcfa={pricePerTradeFcfa}
          learnerName={learnerName}
          onRedeemSuccess={handleRedeemSuccess}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'admin') {
      return (
        <AdminView
          accessCodes={accessCodes}
          pricePerTradeFcfa={pricePerTradeFcfa}
          onUpdateCodes={handleUpdateAccessCodes}
          onUpdatePrice={handleUpdatePrice}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'trade') {
      const trade = getTradeById(route.tradeId);
      if (!trade) {
        return (
          <HomeView
            progressMap={progressMap}
            unlockedTradeIds={unlockedTradeIds}
            onNavigate={handleNavigate}
            onSignOut={() => void handleSignOut()}
            learnerLabel={effectiveLearnerLabel}
          />
        );
      }
      return (
        <TradeOverviewView
          trade={trade}
          progressMap={progressMap}
          isTradeUnlocked={unlockedTradeIds.includes(trade.id)}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'chapter') {
      const trade = getTradeById(route.tradeId);
      const chapter = trade?.chapters.find((c) => c.id === route.chapterId);
      if (!trade || !chapter) {
        return (
          <HomeView
            progressMap={progressMap}
            unlockedTradeIds={unlockedTradeIds}
            onNavigate={handleNavigate}
            onSignOut={() => void handleSignOut()}
            learnerLabel={effectiveLearnerLabel}
          />
        );
      }
      if (!unlockedTradeIds.includes(trade.id)) {
        return (
          <TradeOverviewView
            trade={trade}
            progressMap={progressMap}
            isTradeUnlocked={false}
            onNavigate={handleNavigate}
          />
        );
      }
      const key = getProgressKey(trade.id, chapter.id);
      const progress =
        progressMap[key] || createEmptyChapterProgress(trade.id, chapter);
      return (
        <ChapterWorkspace
          trade={trade}
          chapter={chapter}
          progress={progress}
          onUpdateProgress={handleUpdateProgress}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'progress') {
      return (
        <ProgressView
          progressMap={progressMap}
          unlockedTradeIds={unlockedTradeIds}
          isSignedIn={Boolean(user)}
          onSignIn={() => void handleSignIn()}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'diplomas') {
      return (
        <DiplomaView
          selectedTradeId={route.tradeId}
          unlockedTradeIds={unlockedTradeIds}
          progressMap={progressMap}
          diplomas={diplomas}
          learnerName={learnerName}
          onChangeLearnerName={handleChangeLearnerName}
          onIssueDiploma={handleIssueDiploma}
          onNavigate={handleNavigate}
        />
      );
    }

    if (route.page === 'contact') {
      return <ContactView onNavigate={handleNavigate} />;
    }

    return (
      <HomeView
        progressMap={progressMap}
        unlockedTradeIds={unlockedTradeIds}
        onNavigate={handleNavigate}
        onSignOut={() => void handleSignOut()}
        learnerLabel={effectiveLearnerLabel}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Header
        route={route}
        onNavigate={handleNavigate}
        user={user}
        learnerName={learnerName}
        onSignOut={() => void handleSignOut()}
        authBusy={authBusy}
      />

      {syncNotice && (
        <div className="no-print bg-orange-50 border-b border-orange-200 px-4 py-2 text-center text-xs text-orange-900">
          {syncNotice}
        </div>
      )}

      <main className="flex-1">{renderMain()}</main>

      <footer className="no-print border-t border-zinc-200 bg-zinc-50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-zinc-600">
          <div>
            <p className="font-display font-semibold text-zinc-900">
              Ivoir’<span className="text-orange-600">Métier</span> Pro
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">
              Conception : Jean Cyrille Ahoret · Contact :{' '}
              <a
                href="tel:+2250704002387"
                className="font-mono text-zinc-700 hover:text-orange-600"
              >
                00225 0704002387
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'home' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Formations
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'subscription' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Abonnement
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'progress' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Progression
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'diplomas' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Certificats de formation
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'contact' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ page: 'admin' })}
              className="hover:text-orange-600 cursor-pointer"
            >
              Administration
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
