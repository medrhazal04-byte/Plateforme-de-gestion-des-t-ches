import React, { useState, useEffect } from 'react';
import { Task, User, STORAGE_KEYS } from './types';
import { Login } from './components/Login';
import { TechnicianView } from './components/TechnicianView';
import { AdminView } from './components/AdminView';
import { Icons } from './constants';
import { Button } from './components/Button';

// Initial Seed Data
const INITIAL_USERS: User[] = [
  { username: 'MEDRH', password: 'LABMCC26', role: 'admin' },
  { username: 'ali', password: 'tech123', role: 'technician' },
  { username: 'sara', password: 'tech123', role: 'technician' }
];

const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    technician: 'ali',
    description: 'Calibrage du spectrophotomètre',
    start: '2026-01-10',
    end: '2026-01-11',
    completionDate: '2026-01-11',
    observation: 'Merci de vérifier les filtres UV.',
    status: 'Terminé',
    createdAt: new Date().toISOString(),
    assignedBy: 'MEDRH'
  },
  {
    id: 't2',
    technician: 'sara',
    description: 'Maintenance du pH-mètre',
    start: '2026-01-12',
    end: '2026-01-12',
    observation: '',
    status: 'En cours',
    createdAt: new Date().toISOString(),
    assignedBy: 'MEDRH'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Load Data
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
      const storedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);

      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        setUsers(INITIAL_USERS);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
      }

      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks(INITIAL_TASKS);
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(INITIAL_TASKS));
      }
    } catch (e) {
      console.error("Storage Error", e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save Tasks Effect
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  // Save Users Effect
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
  }, [users, loading]);

  // User Management Handlers
  const handleAddUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateUser = (oldUsername: string, updatedUser: User) => {
    setUsers(prev => prev.map(u => u.username === oldUsername ? updatedUser : u));
    // If username changed, update assigned tasks
    if (oldUsername !== updatedUser.username) {
      setTasks(prev => prev.map(t => t.technician === oldUsername ? { ...t, technician: updatedUser.username } : t));
    }
  };

  const handleDeleteUser = (username: string) => {
    setUsers(prev => prev.filter(u => u.username !== username));
  };

  const handleLogout = () => setUser(null);

  const handleAddTask = (newTask: Task) => {
    setTasks(prev => [...prev, newTask]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleClearAll = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer TOUTES les tâches ?')) {
      setTasks([]);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center text-slate-400">Chargement...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!user ? (
          <Login onLogin={setUser} users={users} />
        ) : (
          <div className="animate-fade-in">
             <div className="flex justify-end mb-4">
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-slate-500 hover:text-red-600 hover:bg-red-50">
                  <Icons.Logout className="w-4 h-4 mr-2" />
                  Se déconnecter
                </Button>
             </div>

             {user.role === 'admin' ? (
               <AdminView 
                 currentUser={user}
                 tasks={tasks}
                 users={users} 
                 onAddTask={handleAddTask}
                 onUpdateTask={handleUpdateTask} 
                 onDeleteTask={handleDeleteTask}
                 onClearAll={handleClearAll}
                 onAddUser={handleAddUser}
                 onUpdateUser={handleUpdateUser}
                 onDeleteUser={handleDeleteUser}
               />
             ) : (
               <TechnicianView 
                 currentUser={user}
                 tasks={tasks}
                 onUpdateTask={handleUpdateTask} 
                 onAddTask={handleAddTask}
               />
             )}
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-400 text-xs border-t border-slate-200 mt-8">
        <p>&copy; {new Date().getFullYear()} Laboratoire Pression et couple. Tous droits réservés.</p>
      </footer>
    </div>
  );
};

export default App;