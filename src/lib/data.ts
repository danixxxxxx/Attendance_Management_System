import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { User, AttendanceRecord, Zone } from '@/lib/types';

const userImages = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img.imageUrl;
  return acc;
}, {} as Record<string, string>);

export const users: User[] = [
  { id: 'usr_1', name: 'Sophia Davis', email: 'sophia.davis@example.com', avatar: userImages['user-1'], role: 'Admin', status: 'Active', lastSeen: '2 hours ago', location: { lat: 34.0522, lng: -118.2437 } },
  { id: 'usr_2', name: 'Liam Martinez', email: 'liam.martinez@example.com', avatar: userImages['user-2'], role: 'Member', status: 'Active', lastSeen: '5 minutes ago', location: { lat: 34.055, lng: -118.25 } },
  { id: 'usr_3', name: 'Olivia Garcia', email: 'olivia.garcia@example.com', avatar: userImages['user-3'], role: 'Member', status: 'Inactive', lastSeen: '1 day ago', location: { lat: 34.06, lng: -118.26 } },
  { id: 'usr_4', name: 'Noah Rodriguez', email: 'noah.rodriguez@example.com', avatar: userImages['user-4'], role: 'Member', status: 'Active', lastSeen: '15 minutes ago', location: { lat: 34.04, lng: -118.23 } },
  { id: 'usr_5', name: 'Emma Wilson', email: 'emma.wilson@example.com', avatar: userImages['user-5'], role: 'Admin', status: 'Active', lastSeen: 'Online', location: { lat: 34.045, lng: -118.245 } },
  { id: 'usr_6', name: 'Jackson Lee', email: 'jackson.lee@example.com', avatar: userImages['user-6'], role: 'Member', status: 'Active', lastSeen: '45 minutes ago', location: { lat: 34.058, lng: -118.238 } },
  { id: 'usr_7', name: 'Ava Taylor', email: 'ava.taylor@example.com', avatar: userImages['user-7'], role: 'Member', status: 'Inactive', lastSeen: '3 days ago', location: { lat: 34.062, lng: -118.242 } },
  { id: 'usr_8', name: 'Lucas Anderson', email: 'lucas.anderson@example.com', avatar: userImages['user-8'], role: 'Member', status: 'Active', lastSeen: '1 hour ago', location: { lat: 34.049, lng: -118.255 } },
  { id: 'usr_9', name: 'Isabella Thomas', email: 'isabella.thomas@example.com', avatar: userImages['user-9'], role: 'Member', status: 'Active', lastSeen: 'Online', location: { lat: 34.051, lng: -118.265 } },
  { id: 'usr_10', name: 'Aiden White', email: 'aiden.white@example.com', avatar: userImages['user-10'], role: 'Member', status: 'Active', lastSeen: '20 minutes ago', location: { lat: 34.038, lng: -118.248 } },
];

export const zones: Zone[] = [
    { id: 'zone_1', name: 'Downtown HQ', center: { lat: 34.0522, lng: -118.2437 }, radius: 1000, userCount: 7 },
    { id: 'zone_2', name: 'Arts District Campus', center: { lat: 34.043, lng: -118.231 }, radius: 500, userCount: 3 },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'att_1', userId: 'usr_2', userName: 'Liam Martinez', userAvatar: userImages['user-2'], checkInTime: new Date(new Date().setHours(8, 55, 0)), status: 'On Time', location: { lat: 34.053, lng: -118.245 } },
  { id: 'att_2', userId: 'usr_4', userName: 'Noah Rodriguez', userAvatar: userImages['user-4'], checkInTime: new Date(new Date().setHours(9, 7, 0)), status: 'Late', location: { lat: 34.051, lng: -118.246 } },
  { id: 'att_3', userId: 'usr_5', userName: 'Emma Wilson', userAvatar: userImages['user-5'], checkInTime: new Date(new Date().setHours(8, 45, 0)), status: 'On Time', location: { lat: 34.054, lng: -118.244 } },
  { id: 'att_4', userId: 'usr_6', userName: 'Jackson Lee', userAvatar: userImages['user-6'], checkInTime: new Date(new Date().setHours(9, 1, 0)), status: 'On Time', location: { lat: 34.052, lng: -118.243 } },
  { id: 'att_5', userId: 'usr_8', userName: 'Lucas Anderson', userAvatar: userImages['user-8'], checkInTime: new Date(new Date().setHours(9, 15, 0)), status: 'Late', location: { lat: 34.050, lng: -118.241 } },
  { id: 'att_6', userId: 'usr_9', userName: 'Isabella Thomas', userAvatar: userImages['user-9'], checkInTime: new Date(new Date().setHours(8, 59, 0)), status: 'On Time', location: { lat: 34.055, lng: -118.247 } },
  { id: 'att_7', userId: 'usr_10', userName: 'Aiden White', userAvatar: userImages['user-10'], checkInTime: new Date(new Date().setHours(9, 3, 0)), status: 'On Time', location: { lat: 34.053, lng: -118.242 } },
  { id: 'att_8', userId: 'usr_1', userName: 'Sophia Davis', userAvatar: userImages['user-1'], checkInTime: new Date(new Date().setHours(8, 50, 0)), status: 'On Time', location: { lat: 34.052, lng: -118.244 } },
];
