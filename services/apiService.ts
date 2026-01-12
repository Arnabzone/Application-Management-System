
import { Application, ApplicationStatus, NoteEntry, StatusEntry } from "../types";

const STORAGE_KEY = 'ams_apps_v2';

// Valid Transitions Rule Map
const VALID_TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  'Applied': ['Screening', 'Interviewing', 'Rejected'],
  'Screening': ['Interviewing', 'Rejected'],
  'Interviewing': ['Offer', 'Rejected'],
  'Offer': ['Rejected'],
  'Rejected': ['Applied'] // Allowing "re-apply" flow
};

export const apiService = {
  getApplications: (): Application[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  },

  saveApplications: (apps: Application[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  },

  createApplication: async (data: Partial<Application>): Promise<Application> => {
    // Simulate API latency
    await new Promise(r => setTimeout(r, 600));
    
    if (!data.company || !data.position) throw new Error("Missing required fields");

    const now = new Date().toISOString();
    const newApp: Application = {
      id: Math.random().toString(36).substr(2, 9),
      company: data.company,
      position: data.position,
      location: data.location || 'Remote',
      dateApplied: data.dateApplied || now,
      status: 'Applied',
      statusHistory: [{ status: 'Applied', timestamp: now }],
      notes: data.notes ? [{ id: '1', text: data.notes as any, timestamp: now }] : [],
      jobUrl: data.jobUrl,
      resumeName: data.resumeName
    };

    const apps = apiService.getApplications();
    apiService.saveApplications([newApp, ...apps]);
    return newApp;
  },

  updateStatus: async (id: string, newStatus: ApplicationStatus): Promise<Application> => {
    await new Promise(r => setTimeout(r, 400));
    const apps = apiService.getApplications();
    const appIndex = apps.findIndex(a => a.id === id);
    
    if (appIndex === -1) throw new Error("Application not found");
    
    const app = apps[appIndex];
    
    // Validate transition
    if (!VALID_TRANSITIONS[app.status].includes(newStatus)) {
      throw new Error(`Invalid transition from ${app.status} to ${newStatus}`);
    }

    const updatedApp: Application = {
      ...app,
      status: newStatus,
      statusHistory: [...app.statusHistory, { status: newStatus, timestamp: new Date().toISOString() }]
    };

    apps[appIndex] = updatedApp;
    apiService.saveApplications(apps);
    return updatedApp;
  },

  addNote: async (id: string, text: string): Promise<NoteEntry> => {
    await new Promise(r => setTimeout(r, 300));
    const apps = apiService.getApplications();
    const appIndex = apps.findIndex(a => a.id === id);
    
    if (appIndex === -1) throw new Error("Application not found");
    
    const newNote: NoteEntry = {
      id: Math.random().toString(36).substr(2, 5),
      text,
      timestamp: new Date().toISOString()
    };

    apps[appIndex].notes = [newNote, ...apps[appIndex].notes];
    apiService.saveApplications(apps);
    return newNote;
  },

  deleteApplication: async (id: string): Promise<void> => {
    await new Promise(r => setTimeout(r, 400));
    const apps = apiService.getApplications();
    apiService.saveApplications(apps.filter(a => a.id !== id));
  }
};
