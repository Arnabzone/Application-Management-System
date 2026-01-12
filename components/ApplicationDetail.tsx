
import React, { useState } from 'react';
import { Application, ApplicationStatus } from '../types';
import { Icons } from '../constants';
import Button from './Button';

interface ApplicationDetailProps {
  app: Application;
  onClose: () => void;
  onStatusUpdate: (id: string, status: ApplicationStatus) => Promise<void>;
  onAddNote: (id: string, text: string) => Promise<void>;
  onDelete: (id: string) => void;
}

const ApplicationDetail: React.FC<ApplicationDetailProps> = ({ 
  app, onClose, onStatusUpdate, onAddNote, onDelete 
}) => {
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    await onStatusUpdate(app.id, e.target.value as ApplicationStatus);
  };

  const submitNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setIsAddingNote(true);
    await onAddNote(app.id, newNote);
    setNewNote('');
    setIsAddingNote(false);
  };

  const statusColors: Record<ApplicationStatus, string> = {
    'Applied': 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20',
    'Screening': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    'Interviewing': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Offer': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Rejected': 'text-red-400 bg-red-400/10 border-red-400/20'
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-xl bg-zinc-950 border-l border-zinc-800 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-500 ease-out">
        {/* Header */}
        <div className="p-8 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-white tracking-tight truncate">{app.position}</h2>
            <p className="text-zinc-500 font-medium">{app.company}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full text-zinc-500 hover:text-white hover:bg-zinc-900 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-12 no-scrollbar">
          {/* Main Info */}
          <section className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Status</label>
              <div className="relative">
                <select
                  value={app.status}
                  onChange={handleStatusChange}
                  className={`w-full appearance-none text-xs font-bold px-3 py-2 rounded-lg border focus:outline-none transition-colors ${statusColors[app.status]}`}
                >
                  <option value="Applied">Applied</option>
                  <option value="Screening">Screening</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                  <Icons.ChevronDown />
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Location</label>
              <p className="text-sm text-white px-3 py-2 bg-zinc-900 rounded-lg border border-zinc-800">
                {app.location || 'Not specified'}
              </p>
            </div>
          </section>

          {/* Timeline */}
          <section>
            <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-6">Status Timeline</h3>
            <div className="space-y-6">
              {app.statusHistory.slice().reverse().map((entry, idx) => (
                <div key={idx} className="relative flex gap-4">
                  {idx !== app.statusHistory.length - 1 && (
                    <div className="absolute left-[11px] top-6 bottom-[-24px] w-[1px] bg-zinc-800" />
                  )}
                  <div className={`w-[23px] h-[23px] rounded-full border-2 flex-shrink-0 z-10 bg-zinc-950 ${
                    idx === 0 ? 'border-white scale-110' : 'border-zinc-800'
                  }`} />
                  <div>
                    <p className={`text-sm font-semibold ${idx === 0 ? 'text-white' : 'text-zinc-500'}`}>
                      {entry.status}
                    </p>
                    <p className="text-[10px] text-zinc-600 mt-1">
                      {new Date(entry.timestamp).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Notes */}
          <section>
            <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-6">Activity Feed</h3>
            
            <form onSubmit={submitNote} className="mb-8 group">
              <div className="relative flex items-end gap-3 bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 group-focus-within:border-zinc-700 transition-all">
                <textarea 
                  rows={2}
                  placeholder="Append a note or update..."
                  className="w-full bg-transparent border-none text-sm text-white p-3 focus:ring-0 resize-none placeholder-zinc-700"
                  value={newNote}
                  onChange={e => setNewNote(e.target.value)}
                />
                <Button 
                  type="submit" 
                  size="sm" 
                  variant="primary" 
                  className="mb-2 mr-2"
                  loading={isAddingNote}
                  disabled={!newNote.trim()}
                >
                  Post
                </Button>
              </div>
            </form>

            <div className="space-y-4">
              {app.notes.length > 0 ? (
                app.notes.map(note => (
                  <div key={note.id} className="p-4 bg-zinc-900/30 border border-zinc-800 rounded-xl">
                    <p className="text-sm text-zinc-300 leading-relaxed">{note.text}</p>
                    <p className="text-[10px] text-zinc-600 mt-3 font-mono">
                      {new Date(note.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-zinc-700 italic">No notes recorded for this application.</p>
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-zinc-800 flex justify-between bg-zinc-950/50 backdrop-blur-md">
          <Button 
            variant="danger" 
            onClick={() => onDelete(app.id)}
            className="text-xs h-10 border-none bg-red-500/5 text-red-500 hover:bg-red-500/10"
          >
            Archive Application
          </Button>
          <Button variant="ghost" onClick={onClose} className="h-10 text-xs">
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;
