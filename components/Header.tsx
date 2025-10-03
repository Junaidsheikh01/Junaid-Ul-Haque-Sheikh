
import React from 'react';
import type { Screen } from '../types';
import { SearchIcon, MoreVertIcon, CameraIcon } from './icons';

interface HeaderProps {
  activeScreen: Screen;
}

const Header: React.FC<HeaderProps> = ({ activeScreen }) => {
  return (
    <header className="bg-[var(--color-primary)] text-[var(--color-primary-content)] shadow-md z-10">
      <div className="flex items-center justify-between p-4 h-16">
        <h1 className="text-xl font-semibold tracking-wide">WhatsApp</h1>
        <div className="flex items-center space-x-4">
            <CameraIcon className="w-6 h-6" />
            <SearchIcon className="w-6 h-6" />
            <MoreVertIcon className="w-6 h-6" />
        </div>
      </div>
    </header>
  );
};

export default Header;
