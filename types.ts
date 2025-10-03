
export enum Screen {
  Chats = 'Chats',
  Status = 'Status',
  Calls = 'Calls',
  Settings = 'Settings',
  ChatScreen = 'ChatScreen',
}

export interface User {
  id: number;
  name: string;
  avatar: string;
}

export enum MessageStatus {
  Sent = 'sent',
  Delivered = 'delivered',
  Read = 'read',
}

export interface Message {
  id: number;
  text: string;
  timestamp: string;
  senderId: number;
  status: MessageStatus;
}

export interface Chat {
  id: number;
  isGroup: boolean;
  name: string;
  avatar: string;
  messages: Message[];
  unreadCount: number;
}

export interface StatusUpdate {
  userId: number;
  name: string;
  avatar: string;
  timestamp: string;
  viewed: boolean;
}

export enum CallType {
  Voice = 'voice',
  Video = 'video',
}

export enum CallDirection {
  Incoming = 'incoming',
  Outgoing = 'outgoing',
  Missed = 'missed',
}

export interface CallRecord {
  id: number;
  userId: number;
  name: string;
  avatar: string;
  type: CallType;
  direction: CallDirection;
  timestamp: string;
}

export interface Theme {
  name: string;
  colors: {
    primary: string;
    'primary-focus': string;
    'primary-content': string;
    background: string;
    'background-content': string;
    'background-alt': string;
    'bubble-sent': string;
    'bubble-sent-content': string;
    'bubble-received': string;
    'bubble-received-content': string;
    'icon-primary': string;
    'icon-secondary': string;
  };
}
