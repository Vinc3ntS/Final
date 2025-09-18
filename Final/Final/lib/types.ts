// lib/types.ts
export interface Event {
  id: string;
  date: string;
  title: string;
  description: string;
  details?: string;
  type: 'public' | 'internal';
  throwbackImage?: string;
  mapUrl?: string;
}

export interface GalleryImage {
  id: number;
  thumb: string;
  full: string;
}

export interface Roster {
    id: string;
    name: string;
    days: {
        name: string;
        shifts: {
            name: string;
            member: string | null;
        }[];
    }[];
}

export interface State {
  authLevel: 'public' | 'member' | 'admin';
  content: { [key: string]: any };
  events: any[];
  gallery: GalleryImage[];
  koenigsarchiv: any[];
  memberData: any;
  rosters: any[];
}
