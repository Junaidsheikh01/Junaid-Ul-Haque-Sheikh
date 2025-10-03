
import React, { useContext } from 'react';
import { MOCK_STATUSES } from '../constants';
import type { StatusUpdate } from '../types';
import { ThemeContext } from '../App';
import { CameraIcon } from './icons';


interface StatusCircleProps {
  status: StatusUpdate;
  isMyStatus?: boolean;
}

const StatusCircle: React.FC<StatusCircleProps> = ({ status, isMyStatus }) => {
  const ringColor = !status.viewed && !isMyStatus ? 'border-[var(--color-primary)]' : 'border-gray-400';
  
  return (
    <div className="flex items-center p-3 hover:bg-[var(--color-background)] transition-colors duration-200 cursor-pointer">
      <div className={`relative p-0.5 rounded-full border-2 ${ringColor}`}>
        <img src={status.avatar} alt={status.name} className="w-14 h-14 rounded-full" />
        {isMyStatus && (
            <div className="absolute bottom-0 right-0 bg-[var(--color-primary)] rounded-full w-6 h-6 flex items-center justify-center border-2 border-[var(--color-background-alt)]">
                 <span className="text-white font-bold text-lg leading-none">+</span>
            </div>
        )}
      </div>
      <div className="ml-4">
        <p className="font-medium">{status.name}</p>
        <p className="text-sm text-[var(--color-icon-secondary)]">{status.timestamp}</p>
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
    <div className="px-4 py-2 bg-[var(--color-background)]">
        <h3 className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wider">{title}</h3>
    </div>
);


const StatusScreen: React.FC = () => {
    const theme = useContext(ThemeContext);
    const myStatus = MOCK_STATUSES[0];
    const recentUpdates = MOCK_STATUSES.slice(1).filter(s => !s.viewed);
    const viewedUpdates = MOCK_STATUSES.slice(1).filter(s => s.viewed);
  
    return (
      <div className="bg-[var(--color-background-alt)] h-full">
        <StatusCircle status={myStatus} isMyStatus />
        
        {recentUpdates.length > 0 && <SectionHeader title="Recent updates" />}
        {recentUpdates.map((status) => (
          <StatusCircle key={status.userId} status={status} />
        ))}
        
        {viewedUpdates.length > 0 && <SectionHeader title="Viewed updates" />}
        {viewedUpdates.map((status) => (
          <StatusCircle key={status.userId} status={status} />
        ))}

        <div className="absolute bottom-24 right-4 flex flex-col items-center space-y-4">
            <button className="w-12 h-12 bg-[var(--color-background)] rounded-2xl flex items-center justify-center shadow-lg text-[var(--color-icon-primary)]">
                <span className="text-2xl">✏️</span>
            </button>
            <button className="w-14 h-14 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center shadow-lg text-white">
                <CameraIcon className="w-7 h-7" />
            </button>
        </div>
      </div>
    );
};

export default StatusScreen;
