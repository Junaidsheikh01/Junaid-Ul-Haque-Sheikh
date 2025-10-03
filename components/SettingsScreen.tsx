
import React, { useContext } from 'react';
import type { Theme } from '../types';
import { THEMES } from '../constants';
import { ThemeContext } from '../App';

interface SettingsScreenProps {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
}

const SettingsItem: React.FC<{ label: string, icon: string, sublabel?: string }> = ({ icon, label, sublabel }) => (
    <div className="flex items-center p-4 hover:bg-[var(--color-background)] cursor-pointer">
        <div className="text-2xl mr-4">{icon}</div>
        <div className="flex-1">
            <p className="text-base">{label}</p>
            {sublabel && <p className="text-sm text-[var(--color-icon-secondary)]">{sublabel}</p>}
        </div>
    </div>
);

const ThemeSelector: React.FC<SettingsScreenProps> = ({ currentTheme, setTheme }) => {
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wider mb-2">Theme</h3>
      <div className="flex items-center justify-around bg-[var(--color-background)] p-2 rounded-lg">
        {THEMES.map((theme) => (
          <button
            key={theme.name}
            onClick={() => setTheme(theme)}
            className={`w-10 h-10 rounded-full border-2 transition-transform duration-200 ${currentTheme.name === theme.name ? 'border-[var(--color-primary)] scale-110' : 'border-transparent'}`}
            style={{ backgroundColor: theme.colors.primary }}
            aria-label={`Select ${theme.name} theme`}
          />
        ))}
      </div>
    </div>
  );
};


const SettingsScreen: React.FC<SettingsScreenProps> = ({ currentTheme, setTheme }) => {
    const theme = useContext(ThemeContext);
  return (
    <div className="bg-[var(--color-background-alt)] h-full">
        <div className="flex items-center p-4 border-b border-[var(--color-background)]">
            <img src="https://picsum.photos/seed/me/200/200" alt="My Profile" className="w-16 h-16 rounded-full mr-4" />
            <div>
                <p className="text-lg font-semibold">John Doe</p>
                <p className="text-sm text-[var(--color-icon-secondary)]">Hey there! I am using WhatsApp.</p>
            </div>
        </div>

        <div className="divide-y divide-[var(--color-background)]">
            <SettingsItem icon="🔑" label="Account" sublabel="Privacy, security, change number" />
            <SettingsItem icon="💬" label="Chats" sublabel="Theme, wallpapers, chat history" />
            <SettingsItem icon="🔔" label="Notifications" sublabel="Message, group & call tones" />
            <SettingsItem icon="💾" label="Storage and data" sublabel="Network usage, auto-download" />
            <SettingsItem icon="❓" label="Help" sublabel="Help centre, contact us, privacy policy" />
        </div>
        
        <div className="mt-4">
             <ThemeSelector currentTheme={currentTheme} setTheme={setTheme} />
        </div>

        <div className="text-center p-4 mt-4">
            <p className="text-sm text-[var(--color-icon-secondary)]">from</p>
            <p className="font-semibold" style={{color: theme.colors.primary}}>FACEBOOK</p>
        </div>
    </div>
  );
};

export default SettingsScreen;
