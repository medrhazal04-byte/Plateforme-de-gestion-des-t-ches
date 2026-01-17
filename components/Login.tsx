import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { Icons } from '../constants';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[];
}

export const Login: React.FC<LoginProps> = ({ onLogin, users }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Tous les champs sont requis.');
      return;
    }

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError("Identifiants incorrects.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100">
        {/* En-tête avec Logo MCC */}
        <div className="bg-gradient-to-b from-white to-slate-50 p-10 text-center border-b border-slate-100">
          <img 
            src="logo.png" 
            alt="MCC - Measurement Control Center" 
            className="h-32 md:h-40 mx-auto mb-6 object-contain drop-shadow-sm hover:scale-105 transition-transform duration-500"
            onError={(e) => {
               e.currentTarget.style.display = 'none';
               e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback si l'image n'est pas trouvée */}
          <div className="hidden flex justify-center gap-1 mb-4">
             <div className="w-12 h-12 bg-[#2d89cd] text-white flex items-center justify-center font-bold text-2xl">M</div>
             <div className="w-12 h-12 bg-[#2d89cd] text-white flex items-center justify-center font-bold text-2xl">C</div>
             <div className="w-12 h-12 bg-[#2d89cd] text-white flex items-center justify-center font-bold text-2xl">C</div>
          </div>

          <h2 className="text-xl font-bold text-slate-800 uppercase tracking-wide">Laboratoire d'étalonnage et essais</h2>
          <div className="w-16 h-1 bg-lab-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="p-10 pt-8">
          <h3 className="text-lg font-medium text-slate-600 mb-6 text-center">Bienvenu à la gestion du suivi de vos taches</h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Identifiant"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ex: admin"
              autoFocus
              className="py-3"
            />
            <Input
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="py-3"
            />
            
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-start border border-red-100">
                <Icons.Pending className="w-5 h-5 mr-2 flex-shrink-0" />
                {error}
              </div>
            )}

            <Button type="submit" className="w-full py-3 text-lg shadow-lg shadow-lab-200" size="lg">
              Accéder au laboratoire
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100">
             <div className="flex items-center justify-center space-x-6 text-slate-400 grayscale opacity-60">
                <Icons.Stats className="w-6 h-6" />
                <Icons.Science className="w-6 h-6" />
                <Icons.Validation className="w-6 h-6" />
             </div>
             <p className="text-center text-xs text-slate-400 mt-4">Comptes démo: admin / admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};