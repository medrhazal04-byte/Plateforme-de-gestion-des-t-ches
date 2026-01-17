import React, { useState, useMemo } from 'react';
import { Task, TaskStatus, User } from '../types';
import { Button } from './Button';
import { Badge } from './Badge';
import { Input, TextArea } from './Input';
import { Icons } from '../constants';

interface AdminViewProps {
  currentUser?: User; // Passed to track assignedBy
  tasks: Task[];
  users: User[];
  onAddTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onClearAll: () => void;
  onAddUser: (user: User) => void;
  onUpdateUser: (oldUsername: string, user: User) => void;
  onDeleteUser: (username: string) => void;
}

type Tab = 'dashboard' | 'assignment' | 'tasks' | 'users' | 'validation';

export const AdminView: React.FC<AdminViewProps> = ({ 
  currentUser,
  tasks, 
  users,
  onAddTask,
  onUpdateTask, 
  onDeleteTask, 
  onClearAll,
  onAddUser,
  onUpdateUser,
  onDeleteUser
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const pendingTasksCount = tasks.filter(t => t.status === 'En attente de validation').length;

  return (
    <div className="space-y-6">
      {/* Navigation Tabs - Thématique Labo */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2 flex space-x-2 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'dashboard' ? 'bg-lab-50 text-lab-700 shadow-sm ring-1 ring-lab-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Icons.Stats className="w-5 h-5 mr-2" />
          Indicateurs (KPI)
        </button>
        <button
          onClick={() => setActiveTab('validation')}
          className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'validation' ? 'bg-purple-50 text-purple-700 shadow-sm ring-1 ring-purple-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Icons.Validation className="w-5 h-5 mr-2" />
          Validation
          {pendingTasksCount > 0 && (
            <span className="ml-2 bg-purple-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm animate-pulse">
              {pendingTasksCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('assignment')}
          className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'assignment' ? 'bg-lab-50 text-lab-700 shadow-sm ring-1 ring-lab-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Icons.Assignment className="w-5 h-5 mr-2" />
          Attribution
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'tasks' ? 'bg-lab-50 text-lab-700 shadow-sm ring-1 ring-lab-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Icons.Task className="w-5 h-5 mr-2" />
          Suivi Essais
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'users' ? 'bg-lab-50 text-lab-700 shadow-sm ring-1 ring-lab-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Icons.Users className="w-5 h-5 mr-2" />
          Techniciens
        </button>
      </div>

      <div className="animate-fade-in">
        {activeTab === 'dashboard' && <DashboardModule tasks={tasks} users={users} />}
        {activeTab === 'assignment' && (
          <AssignmentModule 
            users={users} 
            currentUser={currentUser} 
            onAddTask={onAddTask} 
            onSwitchToTasks={() => setActiveTab('tasks')}
          />
        )}
        {activeTab === 'tasks' && (
          <TasksModule 
            tasks={tasks} 
            onUpdateTask={onUpdateTask} 
            onDeleteTask={onDeleteTask} 
            onClearAll={onClearAll} 
          />
        )}
        {activeTab === 'validation' && (
          <ValidationModule
            tasks={tasks}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        )}
        {activeTab === 'users' && (
           <UsersModule 
             users={users} 
             onAddUser={onAddUser} 
             onUpdateUser={onUpdateUser} 
             onDeleteUser={onDeleteUser} 
           />
        )}
      </div>
    </div>
  );
};

// --- Sub-Components ---

const ValidationModule: React.FC<{
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}> = ({ tasks, onUpdateTask, onDeleteTask }) => {
  const pendingTasks = tasks.filter(t => t.status === 'En attente de validation');

  const handleValidate = (task: Task) => {
    if(confirm(`Valider la tâche de ${task.technician} ? Elle passera en "Non commencé".`)) {
      onUpdateTask({ ...task, status: 'Non commencé' });
    }
  };

  const handleReject = (task: Task) => {
    if(confirm(`Rejeter et supprimer la tâche de ${task.technician} ?`)) {
      onDeleteTask(task.id);
    }
  };

  return (
    <div className="space-y-6">
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
         <div className="flex items-center gap-3 mb-4">
           <div className="bg-purple-100 p-2 rounded-lg">
             <Icons.Validation className="w-6 h-6 text-purple-600" />
           </div>
           <div>
             <h3 className="text-lg font-bold text-slate-900">Validations en attente</h3>
             <p className="text-slate-500 text-sm">Approuvez ou rejetez les essais non planifiés.</p>
           </div>
         </div>

         {pendingTasks.length === 0 ? (
           <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-200">
             <Icons.Validation className="w-12 h-12 text-slate-300 mx-auto mb-3" />
             <p className="text-slate-400">Aucune demande de validation en attente.</p>
           </div>
         ) : (
           <div className="grid gap-4">
             {pendingTasks.map(task => (
               <div key={task.id} className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white border border-purple-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                 <div className="flex-1">
                   <div className="flex items-center gap-2 mb-1">
                     <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-0.5 rounded uppercase flex items-center gap-1">
                       <Icons.User className="w-3 h-3" />
                       {task.technician}
                     </span>
                     <span className="text-xs text-slate-400">Créé le {new Date(task.createdAt).toLocaleDateString()}</span>
                   </div>
                   <h4 className="font-semibold text-slate-800">{task.description}</h4>
                   <div className="text-sm text-slate-500 mt-1">
                     Dates prévues: {task.start || '?'} / {task.end || '?'}
                   </div>
                 </div>
                 <div className="flex items-center gap-3 mt-4 md:mt-0">
                   <Button onClick={() => handleValidate(task)} className="bg-green-600 hover:bg-green-700 text-white" size="sm">
                     <Icons.Completed className="w-4 h-4 mr-2" />
                     Valider l'essai
                   </Button>
                   <Button onClick={() => handleReject(task)} variant="secondary" className="text-red-600 border-red-200 hover:bg-red-50" size="sm">
                     <Icons.Cancel className="w-4 h-4 mr-2" />
                     Rejeter
                   </Button>
                 </div>
               </div>
             ))}
           </div>
         )}
       </div>
    </div>
  );
};

const AssignmentModule: React.FC<{
  users: User[];
  currentUser?: User;
  onAddTask: (task: Task) => void;
  onSwitchToTasks: () => void;
}> = ({ users, currentUser, onAddTask, onSwitchToTasks }) => {
  const [selectedTech, setSelectedTech] = useState('');
  const [description, setDescription] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [observation, setObservation] = useState('');

  const technicians = users.filter(u => u.role === 'technician');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTech || !description) return alert("Veuillez sélectionner un technicien et décrire la tâche.");

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      technician: selectedTech,
      description,
      start,
      end,
      observation,
      status: 'Non commencé',
      createdAt: new Date().toISOString(),
      assignedBy: currentUser?.username || 'Admin'
    };

    onAddTask(newTask);
    alert(`Tâche attribuée à ${selectedTech} avec succès.`);
    
    // Reset form
    setDescription('');
    setStart('');
    setEnd('');
    setObservation('');
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
      <div className="mb-6 pb-6 border-b border-slate-100 flex items-center gap-3">
        <div className="bg-lab-100 p-2 rounded-lg">
           <Icons.Assignment className="w-6 h-6 text-lab-600" />
        </div>
        <div>
           <h3 className="text-lg font-bold text-slate-900">Attribuer une nouvelle tâche</h3>
           <p className="text-slate-500 text-sm mt-1">Définissez l'essai à réaliser et assignez-le.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Technicien Responsable <span className="text-red-500">*</span></label>
          <div className="relative">
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full appearance-none rounded-lg border-slate-300 shadow-sm focus:border-lab-500 focus:ring-lab-500 sm:text-sm py-2.5 px-3 border"
              required
            >
              <option value="">-- Sélectionner un technicien --</option>
              {technicians.map(t => (
                <option key={t.username} value={t.username}>{t.username}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
              <Icons.User className="h-4 w-4" />
            </div>
          </div>
          {technicians.length === 0 && (
            <p className="text-xs text-amber-600 mt-2">Aucun technicien disponible. Veuillez en créer un dans l'onglet "Techniciens".</p>
          )}
        </div>

        <TextArea 
          label="Description de l'essai / intervention" 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Détails de l'intervention..."
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input 
            label="Date de début prévue" 
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
          <Input 
            label="Date de fin / Échéance" 
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </div>

        <TextArea 
          label="Directives / Observations (Lecture seule pour le technicien)" 
          value={observation}
          onChange={(e) => setObservation(e.target.value)}
          placeholder="Instructions spécifiques, rappels de sécurité, normes à respecter..."
          rows={3}
          className="bg-amber-50 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
        />

        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={technicians.length === 0} size="lg">
            <Icons.Add className="w-4 h-4 mr-2" />
            Confirmer l'attribution
          </Button>
        </div>
      </form>
    </div>
  );
};

const DashboardModule: React.FC<{ tasks: Task[], users: User[] }> = ({ tasks, users }) => {
  const technicians = users.filter(u => u.role === 'technician');
  
  // Filter out pending validation tasks for global stats and ranking
  const activeTasks = tasks.filter(t => t.status !== 'En attente de validation');

  const sortedStats = useMemo(() => {
    return technicians.map(tech => {
      const techTasks = activeTasks.filter(t => t.technician === tech.username);
      const completed = techTasks.filter(t => t.status === 'Terminé').length;
      const remaining = techTasks.filter(t => t.status !== 'Terminé').length; 
      const total = techTasks.length;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

      return {
        username: tech.username,
        completed,
        remaining,
        total,
        rate
      };
    }).sort((a, b) => {
      // Sort by Completed (Desc), then by Remaining (Asc)
      if (b.completed !== a.completed) return b.completed - a.completed;
      return a.remaining - b.remaining;
    });
  }, [activeTasks, technicians]);

  const globalStats = {
    totalTasks: activeTasks.length,
    completed: activeTasks.filter(t => t.status === 'Terminé').length,
    remaining: activeTasks.filter(t => t.status !== 'Terminé').length
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl shadow-lg text-white transform hover:scale-105 transition-transform">
           <div className="flex items-center justify-between">
             <div>
               <p className="text-green-100 text-sm font-medium mb-1">Tâches Terminées</p>
               <h3 className="text-4xl font-bold">{globalStats.completed}</h3>
             </div>
             <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
               <Icons.Completed className="w-8 h-8 text-white" />
             </div>
           </div>
           <div className="mt-4 text-xs bg-white/20 inline-block px-2 py-1 rounded-md">
             Global Lab (Validé)
           </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-2xl shadow-lg text-white transform hover:scale-105 transition-transform">
           <div className="flex items-center justify-between">
             <div>
               <p className="text-amber-100 text-sm font-medium mb-1">Tâches Restantes</p>
               <h3 className="text-4xl font-bold">{globalStats.remaining}</h3>
             </div>
             <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
               <Icons.Progress className="w-8 h-8 text-white" />
             </div>
           </div>
           <div className="mt-4 text-xs bg-white/20 inline-block px-2 py-1 rounded-md">
             En cours + Non commencé
           </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
           <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-500 text-sm font-medium mb-1">Total Techniciens</p>
                <h3 className="text-3xl font-bold text-slate-900">{technicians.length}</h3>
                <p className="text-xs text-slate-400 mt-2">Effectif actuel</p>
             </div>
             <Icons.Users className="w-10 h-10 text-slate-200" />
           </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Icons.Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-800">Classement des Techniciens (Top Performance)</h3>
          </div>
          <span className="text-xs text-slate-500 font-medium bg-white px-2 py-1 rounded border border-slate-200">
            Trié par : Terminées (desc) puis Restantes (asc)
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead>
              <tr className="bg-white text-slate-500">
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider w-16">Rang</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Technicien</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-green-600 uppercase tracking-wider bg-green-50/50">Tâches Terminées</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50/50">Taux de réalisation</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-50/50">Tâches Restantes</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Affecté</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white">
              {sortedStats.map((stat, index) => (
                <tr key={stat.username} className={`hover:bg-slate-50 transition-colors ${index === 0 ? 'bg-yellow-50/30' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {index === 0 ? (
                      <span className="flex items-center justify-center w-8 h-8 bg-yellow-100 text-yellow-700 rounded-full font-bold shadow-sm ring-2 ring-white">1</span>
                    ) : index === 1 ? (
                      <span className="flex items-center justify-center w-8 h-8 bg-slate-100 text-slate-700 rounded-full font-bold">2</span>
                    ) : index === 2 ? (
                      <span className="flex items-center justify-center w-8 h-8 bg-orange-50 text-orange-800 rounded-full font-bold">3</span>
                    ) : (
                      <span className="text-slate-400 font-medium ml-2">{index + 1}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-lab-100 text-lab-700 flex items-center justify-center font-bold text-xs uppercase mr-3">
                        {stat.username.substring(0,2)}
                      </div>
                      <span className="font-semibold text-slate-800 capitalize">{stat.username}</span>
                      {index === 0 && <Icons.Trophy className="w-4 h-4 text-yellow-500 ml-2" />}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 font-bold text-sm">
                      {stat.completed}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                      {stat.rate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-bold text-sm">
                      {stat.remaining}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-500">
                    {stat.total}
                  </td>
                </tr>
              ))}
              {sortedStats.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                    Aucun technicien à afficher.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const UsersModule: React.FC<{ 
  users: User[], 
  onAddUser: (u: User) => void,
  onUpdateUser: (old: string, u: User) => void,
  onDeleteUser: (u: string) => void
}> = ({ users, onAddUser, onUpdateUser, onDeleteUser }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editUser, setEditUser] = useState<string | null>(null);
  
  const [formUsername, setFormUsername] = useState('');
  const [formPassword, setFormPassword] = useState('');

  const technicians = users.filter(u => u.role === 'technician');

  const startAdd = () => {
    setFormUsername('');
    setFormPassword('');
    setEditUser(null);
    setIsAdding(true);
  };

  const startEdit = (user: User) => {
    setFormUsername(user.username);
    setFormPassword(user.password || '');
    setEditUser(user.username);
    setIsAdding(true);
  };

  const cancelForm = () => {
    setIsAdding(false);
    setEditUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formUsername || !formPassword) return alert("Champs requis");

    if (editUser) {
      if (formUsername !== editUser && users.find(u => u.username === formUsername)) {
        return alert("Ce nom d'utilisateur existe déjà.");
      }
      onUpdateUser(editUser, { username: formUsername, password: formPassword, role: 'technician' });
    } else {
      if (users.find(u => u.username === formUsername)) {
        return alert("Ce nom d'utilisateur existe déjà.");
      }
      onAddUser({ username: formUsername, password: formPassword, role: 'technician' });
    }
    cancelForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Icons.Users className="w-5 h-5 text-slate-500" />
          Annuaire Techniciens
        </h3>
        {!isAdding && (
          <Button onClick={startAdd} size="sm">
            <Icons.Add className="w-4 h-4 mr-2" />
            Nouveau Technicien
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 animate-fade-in">
          <h4 className="text-sm font-bold text-slate-900 mb-4">{editUser ? 'Modifier le compte' : 'Créer un compte technicien'}</h4>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-end">
             <div className="flex-1 w-full">
               <Input 
                  label="Identifiant" 
                  value={formUsername} 
                  onChange={e => setFormUsername(e.target.value)} 
                  placeholder="nom.prenom"
               />
             </div>
             <div className="flex-1 w-full">
               <Input 
                  label="Mot de passe" 
                  value={formPassword} 
                  onChange={e => setFormPassword(e.target.value)} 
                  type="text"
                  placeholder="secret"
               />
             </div>
             <div className="flex gap-2 w-full sm:w-auto">
               <Button type="submit" size="md">
                 <Icons.Save className="w-4 h-4 mr-2" />
                 Enregistrer
               </Button>
               <Button type="button" variant="secondary" onClick={cancelForm} size="md">
                 Annuler
               </Button>
             </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {technicians.map(user => (
          <div key={user.username} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
             <div className="flex items-center space-x-3">
               <div className="w-10 h-10 rounded-full bg-lab-100 flex items-center justify-center text-lab-700 font-bold uppercase">
                 {user.username.substring(0, 2)}
               </div>
               <div>
                 <p className="font-semibold text-slate-900">{user.username}</p>
                 <p className="text-xs text-slate-500 font-mono">Pass: {user.password}</p>
               </div>
             </div>
             <div className="flex space-x-1">
               <button onClick={() => startEdit(user)} className="p-2 text-slate-400 hover:text-lab-600 hover:bg-slate-50 rounded-lg">
                 <Icons.Edit className="w-4 h-4" />
               </button>
               <button 
                onClick={() => { if(confirm(`Supprimer ${user.username} ?`)) onDeleteUser(user.username); }}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
               >
                 <Icons.Delete className="w-4 h-4" />
               </button>
             </div>
          </div>
        ))}
        {technicians.length === 0 && (
          <div className="col-span-full text-center py-8 text-slate-400 italic">
            Aucun technicien. Créez-en un pour commencer.
          </div>
        )}
      </div>
    </div>
  );
};

const TasksModule: React.FC<Omit<AdminViewProps, 'users' | 'onAddUser' | 'onUpdateUser' | 'onDeleteUser' | 'onAddTask' | 'currentUser'>> = ({ tasks, onUpdateTask, onDeleteTask, onClearAll }) => {
  const [filterTech, setFilterTech] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const technicians = useMemo(() => Array.from(new Set(tasks.map(t => t.technician))).sort(), [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchTech = filterTech ? t.technician === filterTech : true;
      const matchStatus = filterStatus ? t.status === filterStatus : true;
      return matchTech && matchStatus;
    });
  }, [tasks, filterTech, filterStatus]);

  return (
    <div className="space-y-6">
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <div className="flex flex-col lg:flex-row gap-4 items-end lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="w-full sm:w-48">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">Technicien</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-lab-500 text-sm"
                  value={filterTech}
                  onChange={(e) => setFilterTech(e.target.value)}
                >
                  <option value="">Tous les techniciens</option>
                  {technicians.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                  <Icons.Filter className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="w-full sm:w-48">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">État</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-lab-500 text-sm"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="">Tous les états</option>
                  <option value="Non commencé">Non commencé</option>
                  <option value="En cours">En cours</option>
                  <option value="Terminé">Terminé</option>
                  <option value="En attente de validation">En attente de validation</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                  <Icons.Filter className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
             <Button variant="secondary" onClick={onClearAll} size="sm" className="text-red-600 border-red-100 hover:bg-red-50">
               <Icons.Delete className="w-4 h-4 mr-2" />
               Tout effacer
             </Button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Info Tech</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/3">Description</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Dates</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Observation (Admin)</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">État</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    <p>Aucune tâche trouvée pour ces filtres.</p>
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-lab-100 flex items-center justify-center text-lab-700 font-bold text-xs uppercase">
                          {task.technician.substring(0, 2)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900 capitalize">{task.technician}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-700 line-clamp-2" title={task.description}>
                        {task.description}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        Par: {task.assignedBy || 'Admin'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-xs text-slate-500">
                        <span className="block"><span className="font-semibold text-slate-400">D:</span> {task.start || '-'}</span>
                        <span className="block mt-1"><span className="font-semibold text-slate-400">F (Deadline):</span> {task.end || '-'}</span>
                        {task.completionDate && (
                           <span className="block mt-1 text-green-600 font-bold"><span className="font-semibold text-green-500">Réalisé le:</span> {task.completionDate}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <input 
                        type="text" 
                        className="w-full text-sm border-slate-200 rounded-md focus:ring-lab-500 focus:border-lab-500 bg-slate-50"
                        value={task.observation}
                        onChange={(e) => onUpdateTask({ ...task, observation: e.target.value })}
                        placeholder="Ajouter une note..."
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       <div className="flex flex-col gap-2">
                          <Badge status={task.status} />
                          <select 
                            value={task.status}
                            onChange={(e) => onUpdateTask({ ...task, status: e.target.value as TaskStatus })}
                            className="text-xs border-none bg-transparent p-0 text-slate-400 hover:text-slate-600 focus:ring-0 cursor-pointer"
                          >
                             <option value="Non commencé">Non commencé</option>
                             <option value="En cours">En cours</option>
                             <option value="Terminé">Terminé</option>
                             <option value="En attente de validation">En attente...</option>
                          </select>
                       </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={() => {
                           if(confirm('Supprimer cette tâche ?')) onDeleteTask(task.id);
                        }}
                        className="text-slate-400 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-red-50"
                      >
                        <Icons.Delete className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};