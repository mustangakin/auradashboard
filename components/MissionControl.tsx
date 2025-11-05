
import React from 'react';
import type { Call } from '../types';
import { kpiData } from '../constants'; // kpiData can remain static for now
import KpiCard from './KpiCard';
import CallVolumeChart from './CallVolumeChart';
import CallOutcomesChart from './CallOutcomesChart';
import RecentCallsTable from './RecentCallsTable';
import { ChevronDown } from './icons/NavIcons';

interface MissionControlProps {
  allCalls: Call[];
  setSelectedCall: (call: Call | null) => void;
  selectedCallId?: string | null;
}

const MissionControl: React.FC<MissionControlProps> = ({ allCalls, setSelectedCall, selectedCallId }) => {
  const handleSelectCall = (callId: string) => {
    const call = allCalls.find(c => c.id === callId);
    setSelectedCall(call || null);
  };
  
  return (
    <div className="space-y-6 lg:space-y-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-brand-text-primary">Mission Control</h1>
        <div className="relative">
          <button className="flex items-center gap-2 bg-brand-surface border border-brand-border px-4 py-2 rounded-md text-sm text-brand-text-primary hover:bg-opacity-80">
            Last 7 Days
            <ChevronDown />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6">
        <div className="lg:col-span-3 bg-brand-surface border border-brand-border rounded-lg p-4 md:p-6">
          <CallVolumeChart />
        </div>
        <div className="lg:col-span-2 bg-brand-surface border border-brand-border rounded-lg p-4 md:p-6">
          <CallOutcomesChart />
        </div>
      </div>
      
      <RecentCallsTable 
        calls={allCalls} 
        onRowClick={handleSelectCall}
        selectedCallId={selectedCallId}
      />
    </div>
  );
};

export default MissionControl;
