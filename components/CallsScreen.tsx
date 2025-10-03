
import React, { useContext } from 'react';
import { MOCK_CALLS } from '../constants';
import type { CallRecord } from '../types';
import { CallType, CallDirection } from '../types';
import { CallIcon, VideoIcon } from './icons';
import { ThemeContext } from '../App';

const CallDirectionIcon: React.FC<{ direction: CallDirection }> = ({ direction }) => {
  const color = direction === CallDirection.Missed ? 'text-red-500' : 'text-[var(--color-primary)]';
  const rotation = direction === CallDirection.Incoming ? 'rotate-180' : '-rotate-45';
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 mr-2 ${color}`}>
        <path fillRule="evenodd" d={`M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z`} clipRule="evenodd" transform={rotation} />
    </svg>
  );
};


interface CallLogItemProps {
  call: CallRecord;
}

const CallLogItem: React.FC<CallLogItemProps> = ({ call }) => {
  const isMissed = call.direction === CallDirection.Missed;

  return (
    <div className="flex items-center p-3 hover:bg-[var(--color-background)] transition-colors duration-200 cursor-pointer border-b border-[var(--color-background)]">
      <img src={call.avatar} alt={call.name} className="w-12 h-12 rounded-full mr-4" />
      <div className="flex-1">
        <p className={`font-medium ${isMissed ? 'text-red-500' : ''}`}>{call.name}</p>
        <div className="flex items-center text-sm text-[var(--color-icon-secondary)] mt-1">
            <CallDirectionIcon direction={call.direction} />
            <span>{call.timestamp}</span>
        </div>
      </div>
      <button className="text-[var(--color-primary)]">
        {call.type === CallType.Video ? <VideoIcon className="w-6 h-6" /> : <CallIcon className="w-6 h-6" />}
      </button>
    </div>
  );
};

const CallsScreen: React.FC = () => {
    const theme = useContext(ThemeContext);
  return (
    <div className="bg-[var(--color-background-alt)] h-full">
      {MOCK_CALLS.map((call) => (
        <CallLogItem key={call.id} call={call} />
      ))}
       <div className="absolute bottom-24 right-4">
            <button className="w-14 h-14 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center shadow-lg text-white">
                <CallIcon className="w-7 h-7" />
            </button>
        </div>
    </div>
  );
};

export default CallsScreen;
