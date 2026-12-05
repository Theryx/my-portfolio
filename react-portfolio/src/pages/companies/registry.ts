import { lazy, type ComponentType, type ReactNode } from 'react';

// A company microsite is a self-contained mini-site: its own shell (nav +
// footer) and its own pages. Each entry below points at one company's module.
// Companies without an entry fall back to the generic single-page brief.
export interface CompanySiteModule {
  Site: ComponentType<{ children: ReactNode }>;
  Loader: ComponentType<{ full?: boolean }>;
  Home: ComponentType;
  Work: ComponentType;
  WorkItem: ComponentType;
  About: ComponentType;
  Writing: ComponentType;
  WritingItem: ComponentType;
}

export const companySites: Record<string, CompanySiteModule> = {
  carnet: {
    Site: lazy(() => import('./irc/Site')),
    Loader: lazy(() => import('./irc/Loader')),
    Home: lazy(() => import('./irc/Home')),
    Work: lazy(() => import('./irc/Work')),
    WorkItem: lazy(() => import('./irc/WorkItem')),
    About: lazy(() => import('./irc/About')),
    Writing: lazy(() => import('./irc/Writing')),
    WritingItem: lazy(() => import('./irc/WritingItem')),
  },
  jito: {
    Site: lazy(() => import('./jito/Site')),
    Loader: lazy(() => import('./jito/Loader')),
    Home: lazy(() => import('./jito/Home')),
    Work: lazy(() => import('./jito/Work')),
    WorkItem: lazy(() => import('./jito/WorkItem')),
    About: lazy(() => import('./jito/About')),
    Writing: lazy(() => import('./jito/Writing')),
    WritingItem: lazy(() => import('./jito/WritingItem')),
  },
  'mtn-cameroon': {
    Site: lazy(() => import('./mtn-cameroon/Site')),
    Loader: lazy(() => import('./mtn-cameroon/Loader')),
    Home: lazy(() => import('./mtn-cameroon/Home')),
    Work: lazy(() => import('./mtn-cameroon/Work')),
    WorkItem: lazy(() => import('./mtn-cameroon/WorkItem')),
    About: lazy(() => import('./mtn-cameroon/About')),
    Writing: lazy(() => import('./mtn-cameroon/Writing')),
    WritingItem: lazy(() => import('./mtn-cameroon/WritingItem')),
  },
  nkap: {
    Site: lazy(() => import('./nkap/Site')),
    Loader: lazy(() => import('./nkap/Loader')),
    Home: lazy(() => import('./nkap/Home')),
    Work: lazy(() => import('./nkap/Work')),
    WorkItem: lazy(() => import('./nkap/WorkItem')),
    About: lazy(() => import('./nkap/About')),
    Writing: lazy(() => import('./nkap/Writing')),
    WritingItem: lazy(() => import('./nkap/WritingItem')),
  },
  specimen: {
    Site: lazy(() => import('./specimen/Site')),
    Loader: lazy(() => import('./specimen/Loader')),
    Home: lazy(() => import('./specimen/Home')),
    Work: lazy(() => import('./specimen/Work')),
    WorkItem: lazy(() => import('./specimen/WorkItem')),
    About: lazy(() => import('./specimen/About')),
    Writing: lazy(() => import('./specimen/Writing')),
    WritingItem: lazy(() => import('./specimen/WritingItem')),
  },
  spiro: {
    Site: lazy(() => import('./spiro/Site')),
    Loader: lazy(() => import('./spiro/Loader')),
    Home: lazy(() => import('./spiro/Home')),
    Work: lazy(() => import('./spiro/Work')),
    WorkItem: lazy(() => import('./spiro/WorkItem')),
    About: lazy(() => import('./spiro/About')),
    Writing: lazy(() => import('./spiro/Writing')),
    WritingItem: lazy(() => import('./spiro/WritingItem')),
  },
  sunking: {
    Site: lazy(() => import('./sunking/Site')),
    Loader: lazy(() => import('./sunking/Loader')),
    Home: lazy(() => import('./sunking/Home')),
    Work: lazy(() => import('./sunking/Work')),
    WorkItem: lazy(() => import('./sunking/WorkItem')),
    About: lazy(() => import('./sunking/About')),
    Writing: lazy(() => import('./sunking/Writing')),
    WritingItem: lazy(() => import('./sunking/WritingItem')),
  },
  sweed: {
    Site: lazy(() => import('./sweed/Site')),
    Loader: lazy(() => import('./sweed/Loader')),
    Home: lazy(() => import('./sweed/Home')),
    Work: lazy(() => import('./sweed/Work')),
    WorkItem: lazy(() => import('./sweed/WorkItem')),
    About: lazy(() => import('./sweed/About')),
    Writing: lazy(() => import('./sweed/Writing')),
    WritingItem: lazy(() => import('./sweed/WritingItem')),
  },
  wave: {
    Site: lazy(() => import('./wave/Site')),
    Loader: lazy(() => import('./wave/Loader')),
    Home: lazy(() => import('./wave/Home')),
    Work: lazy(() => import('./wave/Work')),
    WorkItem: lazy(() => import('./wave/WorkItem')),
    About: lazy(() => import('./wave/About')),
    Writing: lazy(() => import('./wave/Writing')),
    WritingItem: lazy(() => import('./wave/WritingItem')),
  },
};
