
import React from 'react';
import type { Call } from '../types';
import { liveAgents } from '../constants';

interface DetailsPanelProps {
  selectedCall: Call | null;
}

const LiveAgentStatus: React.FC = () => {
    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Online': return 'bg-green-400';
            case 'On a Call': return 'bg-yellow-400';
            default: return 'bg-gray-400';
        }
    };
    return (
        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-text-primary mb-4">Live Agent Status</h3>
            <ul className="space-y-3">
                {liveAgents.map(agent => (
                     <li key={agent.name} className="flex items-center justify-between text-sm">
                        <span className="text-brand-text-primary">{agent.name}</span>
                        <div className="flex items-center gap-2">
                           <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}></div>
                           <span className="text-brand-text-secondary">{agent.status}</span>
                        </div>
                     </li>
                ))}
            </ul>
        </div>
    );
};

const CallDetails: React.FC<{ call: Call }> = ({ call }) => {
  return (
    <div className="space-y-6">
        <h2 className="text-xl font-bold text-brand-text-primary truncate">
            Call Details: <span className="text-brand-text-secondary font-mono text-lg">{call.id}</span>
        </h2>
        
        <div className="bg-brand-surface border border-brand-border rounded-lg p-4 space-y-3">
             <h3 className="text-md font-semibold text-brand-text-primary mb-2">Call Summary</h3>
             <div className="text-sm">
                <strong className="text-brand-text-secondary">Customer Intent: </strong>
                <span className="text-brand-text-primary">{call.summary.intent}</span>
             </div>
             <div className="text-sm">
                <strong className="text-brand-text-secondary">Action Taken: </strong>
                <span className="text-brand-text-primary">{call.summary.action}</span>
             </div>
             <div className="text-sm">
                <strong className="text-brand-text-secondary">Outcome: </strong>
                <span className="text-brand-text-primary">{call.summary.outcome}</span>
             </div>
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-4">
             <h3 className="text-md font-semibold text-brand-text-primary mb-3">Success Evaluation</h3>
             <pre className="bg-brand-bg p-3 rounded-md text-xs text-brand-text-primary overflow-x-auto">
                <code>{JSON.stringify(call.evaluation, null, 2)}</code>
             </pre>
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-4">
            <h3 className="text-md font-semibold text-brand-text-primary mb-3">Full Transcript</h3>
            <div className="bg-brand-bg p-3 rounded-md text-xs h-64 overflow-y-auto whitespace-pre-wrap text-brand-text-secondary font-mono leading-relaxed">
                {call.transcript}
            </div>
        </div>

    </div>
  );
};

const DetailsPanel: React.FC<DetailsPanelProps> = ({ selectedCall }) => {
  return (
    <aside className="hidden lg:block w-96 flex-shrink-0 bg-brand-bg border-l border-brand-border p-6 overflow-y-auto">
      {selectedCall ? <CallDetails call={selectedCall} /> : <LiveAgentStatus />}
    </aside>
  );
};

export default DetailsPanel;
