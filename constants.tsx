import React from 'react';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  LogOut, 
  Plus, 
  Trash2, 
  Search,
  FlaskConical,
  Edit,
  Save,
  X,
  Trophy,
  Gauge,           // Pour Dashboard/Performance (Manomètre)
  Microscope,      // Pour les Tâches (Analyse)
  ShieldCheck,     // Pour la Validation (Qualité/Sécurité)
  UserCog,         // Pour les Techniciens
  ClipboardCheck,  // Pour l'attribution
  Timer            // Pour le progrès
} from 'lucide-react';

export const Icons = {
  Logo: FlaskConical,
  Task: Microscope,        // Remplacé : Thème Labo
  Completed: CheckCircle,
  Progress: Timer,         // Remplacé : Chronomètre
  Pending: AlertCircle,
  User: UserCog,           // Remplacé : Technicien
  Logout: LogOut,
  Add: Plus,
  Delete: Trash2,
  Filter: Search,
  Science: FlaskConical,
  Users: UserCog,
  Stats: Gauge,            // Remplacé : Instrument de mesure
  Edit: Edit,
  Save: Save,
  Cancel: X,
  Trophy: Trophy,
  Validation: ShieldCheck, // Nouvelle icône
  Assignment: ClipboardCheck // Nouvelle icône
};

export const COLORS = {
  primary: 'bg-lab-600',
  primaryHover: 'hover:bg-lab-700',
};