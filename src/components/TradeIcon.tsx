import React from 'react';
import {
  Sun,
  Smartphone,
  Scissors,
  CakeSlice,
  Sparkles,
  Zap,
  Monitor,
  Megaphone,
  Calculator,
  Briefcase,
} from 'lucide-react';
import { TradeId } from '../types/curriculum';

export const TradeIcon: React.FC<{ tradeId: TradeId; className?: string }> = ({
  tradeId,
  className = 'w-5 h-5',
}) => {
  switch (tradeId) {
    case 'solaire':
      return <Sun className={className} />;
    case 'telephone':
      return <Smartphone className={className} />;
    case 'couture':
      return <Scissors className={className} />;
    case 'patisserie':
      return <CakeSlice className={className} />;
    case 'coiffure':
      return <Sparkles className={className} />;
    case 'electricite':
      return <Zap className={className} />;
    case 'informatique':
      return <Monitor className={className} />;
    case 'marketing':
      return <Megaphone className={className} />;
    case 'comptabilite':
      return <Calculator className={className} />;
    case 'entrepreneuriat':
      return <Briefcase className={className} />;
  }
};
