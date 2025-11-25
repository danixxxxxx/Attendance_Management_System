import type {ImagePlaceholder} from '@/lib/placeholder-images';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Admin' | 'Member';
  status: 'Active' | 'Inactive';
  lastSeen: string;
  location: {
    lat: number;
    lng: number;
  };
};

export type AttendanceRecord = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  checkInTime: Date;
  status: 'On Time' | 'Late' | 'Absent';
  location: {
    lat: number;
    lng: number;
  };
};

export type Zone = {
  id: string;
  name: string;
  center: {
    lat: number;
    lng: number;
  };
  radius: number; // in meters
  userCount: number;
};
