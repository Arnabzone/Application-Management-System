
import React, { useState, useEffect, useCallback } from 'react';
import { Application, ApplicationStatus } from '../types';
import ApplicationCard from './ApplicationCard';
import ApplicationDetail from './ApplicationDetail';
import Button from './Button';
import { Icons } from '../constants';
import { apiService } from '../services/apiService';

const Dashboard: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([]);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<ApplicationStatus | 'All'>('All');
  const [search, setSearch] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  const [newApp, setNewApp] = useState<Partial<Application>>({
    company: '',
    position: '',
    status: 'Applied',
    dateApplied: new Date().toISOString().split('T')[0],
    location: '',
    notes: '' as any
  });

  const loadApps = useCallback(() => {
    setApps(apiService.getApplications());
  }, []);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  const triggerToast = (message: string) => {
    setShowToast(message);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleAddApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await apiService.createApplication(newApp);
      loadApps();
      setShowAddModal(false);
      triggerToast("Application tracked successfully");
      setNewApp({
        company: '',
        position: '',
        status: 'Applied',
        dateApplied: new Date().toISOString().split('T')[0],
        location: '',
        notes: '' as any
      });
    } catch (err: any) {
      triggerToast(err.message || "Failed to create application");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: ApplicationStatus) => {
    const originalApps = [...apps];
    
    // Optimistic UI Update
    setApps(prev => prev.map(a => 
      a.id === id ? { 
        ...a, 
        status: newStatus,
        statusHistory: [...a.statusHistory, { status: newStatus, timestamp: new Date().toISOString() }]
      } : a
    ));

    try {
      const updated = await apiService.updateStatus(id, newStatus);
      if (selectedApp?.id === id) setSelectedApp(updated);
      triggerToast(`Progressed to ${newStatus}`);
    } catch (err: any) {
      setApps(originalApps); // Rollback
      triggerToast(err.message || "Update failed");
    }
  };

  const handleAddNote = async (id: string, text: string) => {
    try {
      await apiService.addNote(id, text);
      const updatedApps = apiService.getApplications();
      setApps(updatedApps);
      const updatedSelected = updatedApps.find(a => a.id === id);
      if (updatedSelected) setSelectedApp(updatedSelected);
      triggerToast("Note appended");
    } catch (err: any) {
      triggerToast("Failed to add note");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Archive this application? It will be permanently removed from your dashboard.")) {
      await apiService.deleteApplication(id);
      loadApps();
      setSelectedApp(null);
      triggerToast("Application archived");
    }
  };

  const filteredApps = apps.filter(app => {
    const matchesFilter = filter === 'All' || app.status === filter;
    const matchesSearch = app.company.toLowerCase().includes(search.toLowerCase()) || 
                          app.position.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowAddModal(false);
        setSelectedApp(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen relative">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">My Applications</h1>
          <p className="text-zinc-500 text-sm">Centralized pipeline for your career growth.</p>
        </div>
        <div className="flex gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
           <Button onClick={() => setShowAddModal(true)} className="gap-2 shadow-xl shadow-white/5 border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800">
            <Icons.Plus />
            Track New
          </Button>
        </div>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8 items-center bg-zinc-900/20 p-2 rounded-2xl border border-zinc-800/40 backdrop-blur-md">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-600">
            <Icons.Search />
          </div>
          <input 
            type="text" 
            placeholder="Search company, role..." 
            className="w-full bg-transparent border-none text-sm text-white pl-12 pr-4 py-3 focus:ring-0 focus:outline-none placeholder-zinc-700 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1 p-1 bg-black/40 rounded-xl border border-zinc-800/50 w-full lg:w-auto overflow-x-auto no-scrollbar">
          {['All', 'Applied', 'Screening', 'Interviewing', 'Offer', 'Rejected'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s as any)}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all whitespace-nowrap ${filter === s ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-600 hover:text-zinc-300'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in zoom-in-95 duration-700">
          {filteredApps.map(app => (
            <ApplicationCard 
              key={app.id} 
              app={app} 
              onClick={setSelectedApp}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-48 border border-dashed border-zinc-800 rounded-3xl bg-zinc-950/20">
          <div className="bg-zinc-900/50 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-zinc-700 border border-zinc-800 shadow-inner">
             <Icons.Briefcase />
          </div>
          <h3 className="text-xl font-medium text-white">Pipeline Clear</h3>
          <p className="text-zinc-500 text-sm mt-2 max-w-xs text-center leading-relaxed">
            {apps.length === 0 
              ? "Your career tracking starts here. Add your first application to begin." 
              : "No matches found. Try adjusting your search or filters."}
          </p>
          <div className="mt-8">
            <Button variant="secondary" onClick={() => apps.length === 0 ? setShowAddModal(true) : (setFilter('All'), setSearch(''))} className="gap-2">
              {apps.length === 0 ? "Track your first application" : "Clear filters"}
            </Button>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      {selectedApp && (
        <ApplicationDetail 
          app={selectedApp} 
          onClose={() => setSelectedApp(null)}
          onStatusUpdate={handleStatusUpdate}
          onAddNote={handleAddNote}
          onDelete={handleDelete}
        />
      )}

      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white text-black text-xs font-bold px-5 py-3 rounded-full shadow-2xl flex items-center gap-3">
            <div className="text-emerald-600"><Icons.Check /></div>
            {showToast.toUpperCase()}
          </div>
        </div>
      )}

      {/* Modal - Add Application */}
      {showAddModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#050505] border border-zinc-800 w-full max-w-xl rounded-[32px] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center p-10 pb-4">
              <h2 className="text-3xl font-bold text-white tracking-tight">New Application</h2>
              <button 
                onClick={() => !isSubmitting && setShowAddModal(false)} 
                disabled={isSubmitting}
                className="w-10 h-10 flex items-center justify-center rounded-full text-zinc-600 hover:text-white hover:bg-zinc-900 transition-all"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <form onSubmit={handleAddApp} className="p-10 pt-4 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Company</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="text" 
                    placeholder="Vercel, Google, Stripe..."
                    className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-5 py-4 text-sm text-white focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500/20 focus:outline-none transition-all placeholder-zinc-800 disabled:opacity-50"
                    value={newApp.company}
                    onChange={e => setNewApp({...newApp, company: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Role</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="text" 
                    placeholder="Frontend Engineer"
                    className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-5 py-4 text-sm text-white focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500/20 focus:outline-none transition-all placeholder-zinc-800 disabled:opacity-50"
                    value={newApp.position}
                    onChange={e => setNewApp({...newApp, position: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Workplace</label>
                  <input 
                    disabled={isSubmitting}
                    type="text" 
                    placeholder="SF, Remote, NYC..."
                    className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-5 py-4 text-sm text-white focus:border-zinc-500 focus:outline-none transition-all placeholder-zinc-800 disabled:opacity-50"
                    value={newApp.location}
                    onChange={e => setNewApp({...newApp, location: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Applied On</label>
                  <input 
                    disabled={isSubmitting}
                    type="date" 
                    className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-5 py-4 text-sm text-white focus:border-zinc-500 focus:outline-none transition-all disabled:opacity-50"
                    value={newApp.dateApplied}
                    onChange={e => setNewApp({...newApp, dateApplied: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Initial Note</label>
                <textarea 
                  disabled={isSubmitting}
                  rows={2}
                  placeholder="Referral details, recruiter name, or salary expectations..."
                  className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-5 py-4 text-sm text-white focus:border-zinc-500 focus:outline-none transition-all resize-none placeholder-zinc-800 disabled:opacity-50"
                  value={newApp.notes as any}
                  onChange={e => setNewApp({...newApp, notes: e.target.value as any})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  variant="ghost" 
                  type="button" 
                  onClick={() => setShowAddModal(false)} 
                  className="flex-1 rounded-2xl h-14"
                  disabled={isSubmitting}
                >
                  Discard
                </Button>
                <Button 
                  variant="primary" 
                  type="submit" 
                  className="flex-1 rounded-2xl h-14 bg-white text-black font-bold shadow-2xl hover:bg-zinc-200"
                  loading={isSubmitting}
                >
                  Track Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
