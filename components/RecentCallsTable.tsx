
import React from 'react';
import type { Call } from '../types';
import { CallOutcome } from '../types';

interface RecentCallsTableProps {
  calls: Call[];
  onRowClick: (callId: string) => void;
  selectedCallId?: string | null;
}

const outcomePillClasses: Record<CallOutcome, string> = {
  [CallOutcome.Resolved]: 'bg-green-500/20 text-green-400 border border-green-500/30',
  [CallOutcome.Escalated]: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  [CallOutcome.Unresolved]: 'bg-red-500/20 text-red-400 border border-red-500/30',
};

const RecentCallsTable: React.FC<RecentCallsTableProps> = ({ calls, onRowClick, selectedCallId }) => {
  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg">
      <div className="p-4 md:p-6">
         <h3 className="text-lg font-semibold text-brand-text-primary">Recent Calls</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-brand-border">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">Call ID</th>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">Intent</th>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">Outcome</th>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">CSAT</th>
              <th className="px-6 py-3 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {calls.map((call) => (
              <tr 
                key={call.id} 
                className={`cursor-pointer transition-colors ${selectedCallId === call.id ? 'bg-brand-accent/20' : 'hover:bg-brand-surface/50'}`} 
                onClick={() => onRowClick(call.id)}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-brand-text-secondary">{call.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-primary">{call.timestamp}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-primary font-mono">{call.intent}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${outcomePillClasses[call.outcome]}`}>
                    {call.outcome}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-primary">{call.csat}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-primary">{call.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentCallsTable;
