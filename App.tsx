
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MissionControl from './components/MissionControl';
import DetailsPanel from './components/DetailsPanel';
import type { Call } from './types';
import { useCallData } from './src/components/useCallData';

const App: React.FC = () => {
  const { calls: allCalls, loading, error } = useCallData();
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);

  return (
    <div className="flex h-screen w-full font-sans text-brand-text-primary bg-brand-bg overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <MissionControl 
          allCalls={allCalls} 
          setSelectedCall={setSelectedCall} 
          selectedCallId={selectedCall?.id} 
        />
      </main>
      <DetailsPanel selectedCall={selectedCall} />
    </div>
  );
};

export default App;
