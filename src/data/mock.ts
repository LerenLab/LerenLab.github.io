import { NewsItem, Person, Project, ResearchDirection, User } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alice Smith', role: 'student', email: 'alice@example.com', bio: 'Computer Science major interested in AI.' },
  { id: '2', name: 'Bob Johnson', role: 'student', email: 'bob@example.com', bio: 'Physics student.' },
];

export const mockDirections: ResearchDirection[] = [
  { id: '1', title: 'Artificial Intelligence', description: 'Exploring machine learning, neural networks, and their applications.', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80' },
  { id: '2', title: 'Quantum Computing', description: 'Research into quantum algorithms and hardware development.', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80' },
  { id: '3', title: 'Sustainable Energy', description: 'Developing new technologies for renewable energy sources.', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80' },
];

export const mockProjects: Project[] = [
  { id: '1', title: 'NLP for Medical Diagnostics', directionId: '1', mentorId: 'f1', status: 'recruiting', description: 'Using LLMs to analyze patient symptoms and suggest diagnoses.' },
  { id: '2', title: 'Quantum Error Correction', directionId: '2', mentorId: 'f2', status: 'in-progress', description: 'Implementing surface codes on simulated quantum hardware.' },
];

export const mockPeople: Person[] = [
  { id: 'f1', name: 'Dr. Sarah Chen', type: 'faculty', title: 'Professor of Computer Science', department: 'CS', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80', bio: 'Expert in machine learning and natural language processing.' },
  { id: 'f2', name: 'Dr. James Wilson', type: 'faculty', title: 'Associate Professor', department: 'Physics', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', bio: 'Specializes in quantum information theory.' },
  { id: 'a1', name: 'Emily Davis', type: 'admin', title: 'Program Coordinator', department: 'Research Office', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80', bio: 'Manages student-mentor matching and platform administration.' },
];

export const mockNews: NewsItem[] = [
  { id: '1', title: 'Spring Research Symposium Announced', date: '2026-03-15', type: 'event', summary: 'Join us for the annual showcase of student research projects.', content: 'Full details about the symposium...' },
  { id: '2', title: 'New Grant for AI Research', date: '2026-02-28', type: 'news', summary: 'The department has received a $2M grant to expand AI infrastructure.', content: 'Full details about the grant...' },
];
