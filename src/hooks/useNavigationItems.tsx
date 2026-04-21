import type { ReactNode } from 'react';
import { CheckSquare, Users } from 'lucide-react';
import { useAuth } from '@context/AuthContext';

export interface NavSection {
  section: string;
  items: { url: string; label: string; icon: ReactNode }[];
}

export function useNavigationItems(): NavSection[] {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN') ?? false;

  const sections: NavSection[] = [
    {
      section: 'General',
      items: [
        { url: '/tasks', label: 'Mis Tareas', icon: <CheckSquare size={18} /> },
      ],
    },
  ];

  if (isAdmin) {
    sections.push({
      section: 'Administración',
      items: [
        { url: '/users', label: 'Usuarios', icon: <Users size={18} /> },
      ],
    });
  }

  return sections;
}
