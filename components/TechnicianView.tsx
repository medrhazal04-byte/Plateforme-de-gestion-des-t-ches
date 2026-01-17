import React, { useMemo, useState } from 'react';
import { User, Task, TaskStatus } from '../types';
import { Badge } from './Badge';
import { Button } from './Button';
import { Input, TextArea } from './Input';
import { Icons } from '../constants';

interface TechnicianViewProps {
  currentUser: User;
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onAddTask: (task: Task) => void;
}

export const TechnicianView: React.FC<TechnicianViewProps> = ({ currentUser, tasks, onUpdateTask, onAddTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  
  // New Task State
  const [description, setDescription] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  const myTasks = useMemo(() => {
    return tasks
      .filter(t => t.technician === currentUser.username)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [tasks, currentUser.username]);

  const handleStatusChange = (task: Task, newStatus: string) => {
    onUpdateTask({ ...task, status: newStatus as TaskStatus });
  };

  const handleCompletionDateChange = (task: Task, date: string) => {
    onUpdateTask({ ...task, completionDate: date });
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return alert("Veuillez décrire la tâche.");

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      technician: currentUser.username,
      description,
      start,
      end,
      observation: '',
      status: 'En attente de validation', // Auto status for self-assigned
      createdAt: new Date().toISOString(),
      assignedBy: currentUser.username // Self assigned
    };

    onAddTask(newTask);
    alert("Tâche créée ! Elle est en attente de validation par un administrateur.");
    setDescription('');
    setStart('');
    setEnd('');
    setIsAdding(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Icons.User className="w-6 h-6 text-lab-600" />
            Espace Technicien
          </h2>
          <p className="text-slate-500 text-sm">Consultez vos essais ou déclarez une intervention imprévue.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setIsAdding(!isAdding)} variant={isAdding ? 'secondary' : 'primary'} size="sm">
            {isAdding ? <Icons.Cancel className="w-4 h-4 mr-2" /> : <Icons.Add className="w-4 h-4 mr-2" />}
            {isAdding ? 'Annuler' : 'Nouvelle tâche spontanée'}
          </Button>
          <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center border border-blue-100">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            {currentUser.username}
          </div>
        </div>
      </div>

      {/* Formulaire création spontanée */}
      {isAdding && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 animate-fade-in shadow-inner">
           <h3 className="font-bold text-slate-800 mb-4 flex items-center">
             <Icons.Edit className="w-4 h-4 mr-2 text-lab-600" />
             Déclarer une tâche non planifiée
           </h3>
           <form onSubmit={handleCreateTask} className="space-y-4">
              <TextArea 
                label="Description du travail effectué / à effectuer"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Ex: Réparation d'urgence sur banc d'essai..."
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input 
                  label="Date de début (réel ou estimé)"
                  type="date"
                  value={start}
                  onChange={e => setStart(e.target.value)}
                />
                <Input 
                  label="Date de fin (estimée)"
                  type="date"
                  value={end}
                  onChange={e => setEnd(e.target.value)}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit">Soumettre pour validation</Button>
              </div>
           </form>
        </div>
      )}

      {/* My Tasks List */}
      <section>
        <div className="flex items-center space-x-3 mb-4 px-2">
           <Icons.Task className="w-5 h-5 text-slate-500" />
           <h2 className="text-lg font-bold text-slate-800">Mes Tâches ({myTasks.length})</h2>
        </div>

        <div className="space-y-4">
          {myTasks.length === 0 ? (
             <div className="text-center py-16 bg-white rounded-xl border border-slate-200 border-dashed">
               <div className="mx-auto bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                 <Icons.Task className="w-8 h-8 text-slate-300" />
               </div>
               <h3 className="text-slate-900 font-medium">Aucun essai en attente</h3>
               <p className="text-slate-500 text-sm mt-1">Vous n'avez pas de tâches assignées pour le moment.</p>
             </div>
          ) : (
            myTasks.map(task => {
              const isPendingValidation = task.status === 'En attente de validation';
              return (
                <div key={task.id} className={`bg-white rounded-xl shadow-sm border p-6 transition-all hover:shadow-md border-l-4 ${isPendingValidation ? 'border-purple-400 border-slate-200' : 'border-lab-500 border-slate-200'}`}>
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                         <div>
                           <div className="flex items-center gap-2 mb-1">
                             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                               <Icons.Assignment className="w-3 h-3" />
                               Attribué par {task.assignedBy || 'Admin'}
                             </span>
                             {isPendingValidation && (
                               <Badge status={task.status} />
                             )}
                           </div>
                           <h3 className="font-bold text-slate-900 text-lg leading-tight">{task.description}</h3>
                         </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                        <div className="flex items-center">
                          <Icons.Progress className="w-4 h-4 mr-2 text-lab-600" />
                          <span className="font-medium text-slate-500">Prévu:</span>
                          <span className="ml-1 font-semibold">{task.start || '?'}</span>
                          <span className="mx-1">à</span>
                          <span className="font-semibold">{task.end || '?'}</span>
                        </div>
                      </div>

                      {/* Admin Directives Read-Only */}
                      {task.observation && (
                        <div className="mt-4 bg-amber-50 border border-amber-100 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Icons.Pending className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wide">Directives Administrateur</h4>
                              <p className="text-sm text-amber-900 mt-1 leading-relaxed">{task.observation}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions Column */}
                    {!isPendingValidation ? (
                      <div className="flex flex-col justify-between items-end min-w-[220px] border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 gap-4">
                        <div className="w-full">
                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">État d'avancement</label>
                          <select 
                            value={task.status}
                            onChange={(e) => handleStatusChange(task, e.target.value)}
                            className={`w-full text-sm font-medium rounded-lg border-slate-200 py-2 pl-3 pr-8 focus:ring-2 focus:ring-offset-1 focus:outline-none cursor-pointer mb-3
                              ${task.status === 'Terminé' ? 'bg-green-50 text-green-700 focus:ring-green-500' : 
                                task.status === 'En cours' ? 'bg-amber-50 text-amber-700 focus:ring-amber-500' : 
                                'bg-slate-50 text-slate-700 focus:ring-slate-500'}`}
                          >
                             <option value="Non commencé">Non commencé</option>
                             <option value="En cours">En cours</option>
                             <option value="Terminé">Terminé</option>
                          </select>

                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Date de réalisation
                          </label>
                          <input 
                            type="date"
                            value={task.completionDate || ''}
                            onChange={(e) => handleCompletionDateChange(task, e.target.value)}
                            className="w-full text-sm rounded-lg border-slate-200 focus:border-lab-500 focus:ring-lab-500 px-3 py-2"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col justify-center items-center min-w-[220px] border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 text-center text-slate-500 text-sm italic">
                        <Icons.Pending className="w-8 h-8 text-purple-300 mb-2" />
                        Cette tâche est en attente de validation par un administrateur.
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};