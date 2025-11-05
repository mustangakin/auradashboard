
export enum CallOutcome {
  Resolved = 'Resolved',
  Escalated = 'Escalated',
  Unresolved = 'Unresolved'
}

export interface Call {
  id: string;
  timestamp: string;
  intent: string;
  outcome: CallOutcome;
  csat: string;
  duration: string;
  summary: {
    intent: string;
    action: string;
    outcome: string;
  };
  evaluation: {
    is_successful: boolean;
    success_score: number;
    reasoning: string;
  };
  transcript: string;
}

export interface Agent {
  name: string;
  status: 'Online' | 'On a Call' | 'Offline';
}
