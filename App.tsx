
import React, { useState, useMemo, useEffect } from 'react';
import type { Screen, Theme } from './types';
import { Screen as ScreenEnum } from './types';
import { THEMES } from './constants';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ChatList from './components/ChatList';
import StatusScreen from './components/StatusScreen';
import CallsScreen from './components/CallsScreen';
import SettingsScreen from './components/SettingsScreen';
import ChatScreen from './components/ChatScreen';

export const ThemeContext = React.createContext<Theme>(THEMES[0]);

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(ScreenEnum.Chats);
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [theme, setTheme] = useState<Theme>(THEMES[0]);

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }, [theme]);

  const handleSelectChat = (chatId: number) => {
    setSelectedChatId(chatId);
    setActiveScreen(ScreenEnum.ChatScreen);
  };

  const handleBack = () => {
    setSelectedChatId(null);
    setActiveScreen(ScreenEnum.Chats);
  };

  const themeProviderValue = useMemo(() => theme, [theme]);

  const renderScreen = () => {
    if (activeScreen === ScreenEnum.ChatScreen && selectedChatId) {
      return <ChatScreen chatId={selectedChatId} onBack={handleBack} />;
    }

    switch (activeScreen) {
      case ScreenEnum.Chats:
        return <ChatList onSelectChat={handleSelectChat} />;
      case ScreenEnum.Status:
        return <StatusScreen />;
      case ScreenEnum.Calls:
        return <CallsScreen />;
      case ScreenEnum.Settings:
        return <SettingsScreen currentTheme={theme} setTheme={setTheme} />;
      default:
        return <ChatList onSelectChat={handleSelectChat} />;
    }
  };

  return (
    <ThemeContext.Provider value={themeProviderValue}>
      <div className="w-full h-full max-w-md mx-auto flex flex-col font-sans bg-[var(--color-background)] text-[var(--color-background-content)] overflow-hidden shadow-2xl">
        <Header activeScreen={activeScreen} />
        <main className="flex-1 overflow-y-auto">
          {renderScreen()}
        </main>
        {activeScreen !== ScreenEnum.ChatScreen && (
          <BottomNav activeScreen={activeScreen} setScreen={setActiveScreen} />
        )}
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
