export interface User {
  username: string;
  email: string;
  avatar: string;
  bio: string;
  role: string;
  lastLogin: string;
}

export interface ProfileFormState {
  username: string;
  email: string;
  bio: string;
  avatar: string;
  gender: string;
  birthdate: string;
  website: string;
}

export interface SettingsFormState {
  emailNotifications: boolean;
  smsNotifications: boolean;
  themeMode: 'light' | 'dark' | 'system';
  language: string;
  enableMfa: boolean;
  autoSave: boolean;
  apiSandboxMode: boolean;
}

export interface TicketFormState {
  title: string;
  category: 'bug' | 'feature' | 'billing' | 'question';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  description: string;
  ratingValue: number;
  agreeToTerms: boolean;
  attachments: { name: string; size: number; type: string }[];
}

export interface FormSubmission {
  id: string;
  type: 'profile' | 'settings' | 'ticket';
  timestamp: string;
  data: any;
  status: 'success' | 'pending' | 'resolved';
}
