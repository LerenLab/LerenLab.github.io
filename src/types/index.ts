export interface User {
  id: string;
  name: string;
  role: 'student' | 'mentor' | 'admin';
  email: string;
  avatar?: string;
  bio?: string;
}

export interface ResearchDirection {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  directionId: string;
  mentorId: string;
  status: 'recruiting' | 'in-progress' | 'completed';
  description: string;
}

export interface Person {
  id: string;
  name: string;
  type: 'faculty' | 'admin';
  title: string;
  department: string;
  avatar: string;
  bio: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  type: 'news' | 'event';
  summary: string;
  content: string;
  image?: string;
}
