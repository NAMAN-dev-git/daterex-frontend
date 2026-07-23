import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Workspace } from '@/types';

interface WorkspaceState {
  workspaces: Workspace[];
  activeId: string;
  setActive: (id: string) => void;
}

const seedWorkspaces: Workspace[] = [
  { id: 'ws_acme', name: 'Acme Corp HQ', plan: 'Professional' },
  { id: 'ws_northwind', name: 'Northwind Ventures', plan: 'Starter' },
  { id: 'ws_orion', name: 'Orion Global', plan: 'Enterprise' },
];

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      workspaces: seedWorkspaces,
      activeId: seedWorkspaces[0].id,
      setActive: (id) => set({ activeId: id }),
    }),
    { name: 'daterex.workspace' },
  ),
);
