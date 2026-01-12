
export type ApplicationStatus = 'Applied' | 'Screening' | 'Interviewing' | 'Offer' | 'Rejected';

export interface StatusEntry {
  status: ApplicationStatus;
  timestamp: string;
}

export interface NoteEntry {
  id: string;
  text: string;
  timestamp: string;
}

export interface Application {
  id: string;
  company: string;
  position: string;
  location: string;
  dateApplied: string;
  status: ApplicationStatus; // Current status for easy access
  statusHistory: StatusEntry[];
  notes: NoteEntry[];
  salary?: string;
  jobUrl?: string;
  resumeName?: string;
}

export interface AIInsight {
  score: number;
  strengths: string[];
  improvements: string[];
  suggestedQuestions: string[];
}
