
import React from 'react';
import { Application, ApplicationStatus } from '../types';
import { Icons } from '../constants';

interface ApplicationCardProps {
  app: Application;
  onClick: (app: Application) => void;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({ app, onClick }) => {
  const statusColors: Record<ApplicationStatus, string> = {
    'Applied': 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20',
    'Screening': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    'Interviewing': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Offer': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Rejected': 'text-red-400 bg-red-400/10 border-red-400/20'
  };

  return (
    <div 
      onClick={() => onClick(app)}
      className="group relative bg-[#0a0a0a] border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 hover:bg-[#0f0f0f] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-white/[0.01] cursor-pointer"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0 pr-4">
          <h3 className="text-white font-semibold text-lg leading-tight truncate">{app.position}</h3>
          <p className="text-zinc-500 text-sm mt-0.5 truncate">{app.company}</p>
        </div>
        
        <span className={`text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full border ${statusColors[app.status]}`}>
          {app.status}
        </span>
      </div>

      <div className="flex items-center justify-between mt-8">
        <div className="flex items-center text-[10px] text-zinc-600 gap-4">
           <div className="flex items-center gap-1.5">
             <Icons.Calendar />
             <span>{new Date(app.dateApplied).toLocaleDateString()}</span>
           </div>
           <div className="flex items-center gap-1.5 truncate max-w-[120px]">
             <Icons.Briefcase />
             <span className="truncate">{app.location || 'Remote'}</span>
           </div>
        </div>
        
        <div className="text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity">
           <Icons.ArrowRight />
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;
