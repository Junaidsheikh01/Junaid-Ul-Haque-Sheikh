
import type { Chat, StatusUpdate, CallRecord, Theme } from './types';
import { MessageStatus, CallType, CallDirection } from './types';

export const MOCK_CHATS: Chat[] = [
  {
    id: 1,
    isGroup: false,
    name: 'Alice',
    avatar: 'https://picsum.photos/seed/1/200/200',
    unreadCount: 2,
    messages: [
      { id: 1, text: 'Hey, how are you?', timestamp: '10:40 AM', senderId: 2, status: MessageStatus.Read },
      { id: 2, text: 'I am good, thanks! What about you?', timestamp: '10:42 AM', senderId: 1, status: MessageStatus.Read },
      { id: 3, text: 'Doing great! Wanna catch up later?', timestamp: '10:42 AM', senderId: 1, status: MessageStatus.Read },
      { id: 4, text: 'Sure, sounds good!', timestamp: '10:45 AM', senderId: 2, status: MessageStatus.Read },
    ],
  },
  {
    id: 2,
    isGroup: true,
    name: 'React Developers',
    avatar: 'https://picsum.photos/seed/group1/200/200',
    unreadCount: 5,
    messages: [
      { id: 1, text: 'Has anyone seen the new React 19 features?', timestamp: 'Yesterday', senderId: 3, status: MessageStatus.Read },
      { id: 2, text: 'Yeah, the automatic memoization is a game changer!', timestamp: 'Yesterday', senderId: 4, status: MessageStatus.Read },
      { id: 3, text: 'Absolutely!', timestamp: 'Yesterday', senderId: 5, status: MessageStatus.Read },
    ],
  },
  {
    id: 3,
    name: 'Bob',
    isGroup: false,
    avatar: 'https://picsum.photos/seed/2/200/200',
    unreadCount: 0,
    messages: [
      { id: 1, text: 'See you tomorrow!', timestamp: 'Yesterday', senderId: 1, status: MessageStatus.Read },
    ],
  },
  {
    id: 4,
    name: 'Design Team',
    isGroup: true,
    avatar: 'https://picsum.photos/seed/group2/200/200',
    unreadCount: 0,
    messages: [
      { id: 1, text: 'Figma file is updated.', timestamp: '2 days ago', senderId: 6, status: MessageStatus.Read },
    ],
  },
  {
    id: 5,
    name: 'Charlie',
    isGroup: false,
    avatar: 'https://picsum.photos/seed/3/200/200',
    unreadCount: 1,
    messages: [
      { id: 1, text: 'Can you send me the report?', timestamp: '11:00 AM', senderId: 3, status: MessageStatus.Delivered },
    ],
  },
];

export const MOCK_STATUSES: StatusUpdate[] = [
  { userId: 1, name: 'My Status', avatar: 'https://picsum.photos/seed/me/200/200', timestamp: 'Tap to add status update', viewed: false },
  { userId: 2, name: 'Alice', avatar: 'https://picsum.photos/seed/1/200/200', timestamp: '15 minutes ago', viewed: false },
  { userId: 3, name: 'Bob', avatar: 'https://picsum.photos/seed/2/200/200', timestamp: '45 minutes ago', viewed: false },
  { userId: 4, name: 'Charlie', avatar: 'https://picsum.photos/seed/3/200/200', timestamp: 'Today, 9:20 AM', viewed: true },
  { userId: 5, name: 'David', avatar: 'https://picsum.photos/seed/4/200/200', timestamp: 'Today, 8:05 AM', viewed: true },
];

export const MOCK_CALLS: CallRecord[] = [
  { id: 1, userId: 2, name: 'Alice', avatar: 'https://picsum.photos/seed/1/200/200', type: CallType.Video, direction: CallDirection.Missed, timestamp: 'Today, 10:15 AM' },
  { id: 2, userId: 3, name: 'Bob', avatar: 'https://picsum.photos/seed/2/200/200', type: CallType.Voice, direction: CallDirection.Outgoing, timestamp: 'Yesterday, 8:30 PM' },
  { id: 3, userId: 4, name: 'Charlie', avatar: 'https://picsum.photos/seed/3/200/200', type: CallType.Voice, direction: CallDirection.Incoming, timestamp: 'Yesterday, 6:00 PM' },
];

export const THEMES: Theme[] = [
  {
    name: 'Light',
    colors: {
      primary: '#008069',
      'primary-focus': '#005c4b',
      'primary-content': '#ffffff',
      background: '#f0f2f5',
      'background-content': '#111b21',
      'background-alt': '#ffffff',
      'bubble-sent': '#dcf8c6',
      'bubble-sent-content': '#000000',
      'bubble-received': '#ffffff',
      'bubble-received-content': '#000000',
      'icon-primary': '#54656f',
      'icon-secondary': '#8696a0',
    },
  },
  {
    name: 'Dark',
    colors: {
      primary: '#00a884',
      'primary-focus': '#008069',
      'primary-content': '#ffffff',
      background: '#111b21',
      'background-content': '#e9edef',
      'background-alt': '#202c33',
      'bubble-sent': '#005c4b',
      'bubble-sent-content': '#ffffff',
      'bubble-received': '#202c33',
      'bubble-received-content': '#ffffff',
      'icon-primary': '#aebac1',
      'icon-secondary': '#8696a0',
    },
  },
  {
    name: 'Blue',
    colors: {
      primary: '#3b82f6',
      'primary-focus': '#2563eb',
      'primary-content': '#ffffff',
      background: '#f1f5f9',
      'background-content': '#0f172a',
      'background-alt': '#ffffff',
      'bubble-sent': '#bfdbfe',
      'bubble-sent-content': '#1e3a8a',
      'bubble-received': '#ffffff',
      'bubble-received-content': '#0f172a',
      'icon-primary': '#475569',
      'icon-secondary': '#64748b',
    },
  },
   {
    name: 'Purple',
    colors: {
      primary: '#8b5cf6',
      'primary-focus': '#7c3aed',
      'primary-content': '#ffffff',
      background: '#f5f3ff',
      'background-content': '#1e1b4b',
      'background-alt': '#ffffff',
      'bubble-sent': '#ddd6fe',
      'bubble-sent-content': '#4c1d95',
      'bubble-received': '#ffffff',
      'bubble-received-content': '#1e1b4b',
      'icon-primary': '#5b21b6',
      'icon-secondary': '#a78bfa',
    },
  },
];
