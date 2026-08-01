export type MaintenanceRequest = {
  id: string;
  type: 'emergency' | 'contact' | 'quote';
  name: string;
  company: string | null;
  phone: string;
  email: string | null;
  equipment_type: string | null;
  issue_description: string | null;
  status: 'new' | 'in_progress' | 'resolved';
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'safety' | 'preventive' | 'machinery' | 'general';
  author: string;
  image_url: string | null;
  published: boolean;
  created_at: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  category: 'emergency' | 'preventive' | 'contracts';
  icon: string;
  features: string[];
  sort_order: number;
  created_at: string;
};