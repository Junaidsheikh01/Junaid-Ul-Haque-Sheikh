
import React from 'react';

const Icon: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`w-6 h-6 ${className}`}
  >
    {children}
  </svg>
);

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon className={className}>
    <path
      fillRule="evenodd"
      d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z"
      clipRule="evenodd"
    />
  </Icon>
);

export const MoreVertIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon className={className}>
    <path
      fillRule="evenodd"
      d="M12 1.5a2.25 2.25 0 00-2.25 2.25v.75A2.25 2.25 0 0012 6.75h.75a2.25 2.25 0 002.25-2.25v-.75A2.25 2.25 0 0012.75 1.5h-.75zM12 9a2.25 2.25 0 00-2.25 2.25v.75a2.25 2.25 0 002.25 2.25h.75a2.25 2.25 0 002.25-2.25v-.75A2.25 2.25 0 0012.75 9h-.75zm0 7.5a2.25 2.25 0 00-2.25 2.25v.75a2.25 2.25 0 002.25 2.25h.75a2.25 2.25 0 002.25-2.25v-.75A2.25 2.25 0 0012.75 16.5h-.75z"
      clipRule="evenodd"
    />
  </Icon>
);

export const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}>
        <path d="M12 1.25a.75.75 0 01.75.75v2.5a.75.75 0 01-1.5 0V2a.75.75 0 01.75-.75zM7.5 3.75a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0V3.75zM16.5 3.75a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0V3.75z" />
        <path fillRule="evenodd" d="M1.5 8.25a.75.75 0 01.75-.75h19.5a.75.75 0 01.75.75v9a3 3 0 01-3 3H3.75a3 3 0 01-3-3v-9zm.75 9a1.5 1.5 0 011.5-1.5h16.5a1.5 1.5 0 011.5 1.5v-7.5H2.25v7.5z" clipRule="evenodd" />
    </Icon>
);


export const ChatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon className={className}>
    <path
      fillRule="evenodd"
      d="M4.848 2.771A49.144 49.144 0 0112 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 01-3.476.383.39.39 0 00-.297.15l-2.755 4.133a.75.75 0 01-1.248 0l-2.755-4.133a.39.39 0 00-.297-.15 48.9 48.9 0 01-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97z"
      clipRule="evenodd"
    />
  </Icon>
);

export const StatusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
    </Icon>
);

export const CallIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}>
        <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.298-.083.465a7.48 7.48 0 003.429 3.429c.167.081.364.052.465-.083l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
    </Icon>
);

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}>
        <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.542a.5.5 0 01-.63.465l-2.02-.75c-.88-.328-1.87.28-2.066 1.182A49.049 49.049 0 002.25 12c0 .894.07 1.77.202 2.618.196.902.986 1.63 2.066 1.182l2.02-.75a.5.5 0 01.63.465c.15.879.933 1.542 1.85 1.542h1.844c.917 0 1.699-.663 1.85-1.542a.5.5 0 01.63-.465l2.02.75c.88.328 1.87-.28 2.066-1.182.133-.848.202-1.724.202-2.618 0-.894-.07-1.77-.202-2.618-.196-.902-.986-1.63-2.066-1.182l-2.02.75a.5.5 0 01-.63-.465A1.88 1.88 0 0012.922 2.25h-1.844zM12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" clipRule="evenodd" />
    </Icon>
);


export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" /></Icon>
);

export const DoubleCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-4 h-4 ${className}`}>
        <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M8.22 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h11.44l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" transform="translate(-5)" />
    </svg>
);


export const BackIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" /></Icon>
);

export const VideoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" /></Icon>
);

export const PaperclipIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path fillRule="evenodd" d="M18.97 3.659a2.25 2.25 0 00-3.182 0l-10.5 10.5a.75.75 0 001.06 1.06l10.5-10.5a.75.75 0 011.06 0l-1.5 1.5a.75.75 0 001.06 1.06l1.5-1.5a2.25 2.25 0 000-3.182z" clipRule="evenodd" /><path fillRule="evenodd" d="M8.625 6.938a.75.75 0 00-1.06 1.06l6.75 6.75a.75.75 0 001.06-1.06l-6.75-6.75zM5.25 12.375a.75.75 0 00-1.06 1.06l6.75 6.75a.75.75 0 001.06 0l-1.5-1.5a.75.75 0 00-1.06-1.06l1.5 1.5-5.69-5.69z" clipRule="evenodd" /></Icon>
);

export const EmojiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM8.25 9.75a.75.75 0 000 1.5h.01a.75.75 0 000-1.5H8.25zm5.25.75a.75.75 0 01.75-.75h.01a.75.75 0 010 1.5h-.01a.75.75 0 01-.75-.75zm.75 3.75a.75.75 0 00-1.5 0v.5c0 .621-.504 1.125-1.125 1.125h-1.75c-.621 0-1.125-.504-1.125-1.125v-.5a.75.75 0 00-1.5 0v.5A2.625 2.625 0 009.75 18h1.75A2.625 2.625 0 0014.125 15v-.5z" clipRule="evenodd" /></Icon>
);

export const MicIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" /><path d="M6 10.5a.75.75 0 01.75.75v.5a5.25 5.25 0 0010.5 0v-.5a.75.75 0 011.5 0v.5a6.75 6.75 0 01-13.5 0v-.5a.75.75 0 01.75-.75zM12 21a.75.75 0 01.75-.75h.01a.75.75 0 010 1.5H12a.75.75 0 01-.75-.75z" /></Icon>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
    <Icon className={className}><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></Icon>
);
