import React from 'react';
import { TaskStatus } from '../types';

interface BadgeProps {
  status: TaskStatus;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  let styles = "";
  
  switch (status) {
    case 'Terminé':
      styles = "bg-green-100 text-green-800 border border-green-200";
      break;
    case 'En cours':
      styles = "bg-amber-100 text-amber-800 border border-amber-200";
      break;
    case 'En attente de validation':
      styles = "bg-purple-100 text-purple-800 border border-purple-200";
      break;
    case 'Non commencé':
    default:
      styles = "bg-slate-100 text-slate-600 border border-slate-200";
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles}`}>
      {status}
    </span>
  );
};