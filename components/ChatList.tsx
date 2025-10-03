
import React, { useContext } from 'react';
import { MOCK_CHATS } from '../constants';
import type { Chat } from '../types';
import { ThemeContext } from '../App';

interface ChatListItemProps {
  chat: Chat;
  onSelect: (id: number) => void;
}

const ChatListItem: React.FC<ChatListItemProps> = ({ chat, onSelect }) => {
  const theme = useContext(ThemeContext);
  const lastMessage = chat.messages[chat.messages.length - 1];

  return (
    <div
      className="flex items-center p-3 hover:bg-[var(--color-background)] transition-colors duration-200 cursor-pointer border-b border-[var(--color-background)]"
      onClick={() => onSelect(chat.id)}
    >
      <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full mr-4" />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="text-base font-medium truncate">{chat.name}</p>
          <p className="text-xs text-[var(--color-primary)] font-semibold">{lastMessage.timestamp}</p>
        </div>
        <div className="flex justify-between items-start mt-1">
          <p className="text-sm text-[var(--color-icon-secondary)] truncate">{lastMessage.text}</p>
          {chat.unreadCount > 0 && (
            <span
              className="ml-2 text-xs font-bold text-white rounded-full h-5 w-5 flex items-center justify-center"
              style={{ backgroundColor: theme.colors.primary }}
            >
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};


interface ChatListProps {
  onSelectChat: (id: number) => void;
}

const ChatList: React.FC<ChatListProps> = ({ onSelectChat }) => {
  return (
    <div className="bg-[var(--color-background-alt)] h-full">
      {MOCK_CHATS.map((chat) => (
        <ChatListItem key={chat.id} chat={chat} onSelect={onSelectChat} />
      ))}
    </div>
  );
};

export default ChatList;
