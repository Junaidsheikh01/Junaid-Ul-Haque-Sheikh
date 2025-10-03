
import React, { useContext } from 'react';
import type { Screen } from '../types';
import { Screen as ScreenEnum } from '../types';
import { ThemeContext } from '../App';
import { ChatIcon, StatusIcon, CallIcon, SettingsIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  setScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  label: Screen;
  Icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, Icon, isActive, onClick }) => {
  const theme = useContext(ThemeContext);
  const activeColor = theme.colors.primary;
  const inactiveColor = theme.colors['icon-primary'];

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200"
      style={{ color: isActive ? activeColor : inactiveColor }}
    >
      <Icon className="w-6 h-6 mb-1" />
      <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setScreen }) => {
  return (
    <footer className="bg-[var(--color-background-alt)] shadow-[0_-1px_3px_rgba(0,0,0,0.1)]">
      <div className="flex justify-around h-16">
        <NavItem
          label={ScreenEnum.Chats}
          Icon={ChatIcon}
          isActive={activeScreen === ScreenEnum.Chats}
          onClick={() => setScreen(ScreenEnum.Chats)}
        />
        <NavItem
          label={ScreenEnum.Status}
          Icon={StatusIcon}
          isActive={activeScreen === ScreenEnum.Status}
          onClick={() => setScreen(ScreenEnum.Status)}
        />
        <NavItem
          label={ScreenEnum.Calls}
          Icon={CallIcon}
          isActive={activeScreen === ScreenEnum.Calls}
          onClick={() => setScreen(ScreenEnum.Calls)}
        />
        <NavItem
          label={ScreenEnum.Settings}
          Icon={SettingsIcon}
          isActive={activeScreen === ScreenEnum.Settings}
          onClick={() => setScreen(ScreenEnum.Settings)}
        />
      </div>
    </footer>
  );
};

export default BottomNav;
