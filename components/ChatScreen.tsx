
import React, { useState, useRef, useEffect, useContext } from 'react';
import type { Message, Chat } from '../types';
import { MessageStatus } from '../types';
import { MOCK_CHATS } from '../constants';
import { BackIcon, VideoIcon, CallIcon, MoreVertIcon, PaperclipIcon, EmojiIcon, MicIcon, SendIcon } from './icons';
import { ThemeContext } from '../App';

interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isSent }) => {
  const alignment = isSent ? 'justify-end' : 'justify-start';
  const bubbleColors = isSent
    ? 'bg-[var(--color-bubble-sent)] text-[var(--color-bubble-sent-content)]'
    : 'bg-[var(--color-bubble-received)] text-[var(--color-bubble-received-content)]';
  
  return (
    <div className={`flex ${alignment} my-1`}>
      <div className={`px-3 py-2 rounded-lg max-w-xs md:max-w-md ${bubbleColors} shadow-sm`}>
        <p className="text-sm">{message.text}</p>
        <div className="flex justify-end items-center mt-1">
          <p className="text-xs text-[var(--color-icon-secondary)] mr-1">{message.timestamp}</p>
        </div>
      </div>
    </div>
  );
};


interface ChatScreenProps {
  chatId: number;
  onBack: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ chatId, onBack }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const theme = useContext(ThemeContext);

  useEffect(() => {
    const foundChat = MOCK_CHATS.find((c) => c.id === chatId);
    setChat(foundChat || null);
  }, [chatId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  if (!chat) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-background)] bg-cover bg-center" style={{ backgroundImage: "url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')" }}>
       <header className="bg-[var(--color-primary)] text-[var(--color-primary-content)] flex items-center p-3 shadow-md z-10">
        <button onClick={onBack} className="mr-2">
          <BackIcon className="w-6 h-6" />
        </button>
        <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full mr-3" />
        <div className="flex-1">
          <h2 className="text-base font-semibold">{chat.name}</h2>
          <p className="text-xs opacity-80">online</p>
        </div>
        <div className="flex items-center space-x-3">
          <VideoIcon className="w-6 h-6" />
          <CallIcon className="w-6 h-6" />
          <MoreVertIcon className="w-6 h-6" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {chat.messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isSent={msg.senderId === 1} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-2 flex items-center space-x-2 bg-[var(--color-background)]">
        <div className="flex-1 flex items-center bg-[var(--color-background-alt)] rounded-full px-3 py-2">
          <button className="text-[var(--color-icon-secondary)]">
            <EmojiIcon />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Message"
            className="flex-1 bg-transparent border-none focus:ring-0 outline-none mx-2 text-sm"
          />
          <button className="text-[var(--color-icon-secondary)]">
            <PaperclipIcon />
          </button>
        </div>
        <button
          className="w-12 h-12 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: theme.colors.primary }}
        >
          {newMessage ? <SendIcon /> : <MicIcon />}
        </button>
      </div>
    </div>
  );
};


export default ChatScreen;
