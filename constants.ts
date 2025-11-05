
import type { Call, Agent } from './types';
import { CallOutcome } from './types';

export const kpiData = [
  { title: 'Success Rate', value: '92.8%', change: '+5.2%', changeType: 'positive' as const, data: [{v: 4}, {v: 3}, {v: 5}, {v: 6}, {v: 8}, {v: 7}, {v: 9}] },
  { title: 'Average CSAT Score', value: '4.6 / 5', change: '+0.1', changeType: 'positive' as const, data: [{v: 5}, {v: 6}, {v: 4}, {v: 7}, {v: 8}, {v: 6}, {v: 9}] },
  { title: 'Total Calls Handled', value: '1,482', change: '+12%', changeType: 'positive' as const, data: [{v: 2}, {v: 4}, {v: 3}, {v: 5}, {v: 7}, {v: 8}, {v: 9}] },
  { title: 'Average Handle Time', value: '2m 15s', change: '-3.5%', changeType: 'negative' as const, data: [{v: 9}, {v: 8}, {v: 7}, {v: 6}, {v: 5}, {v: 4}, {v: 3}] },
];

export const callVolumeData = [
  { name: 'Mon', total: 400, successful: 360 },
  { name: 'Tue', total: 300, successful: 275 },
  { name: 'Wed', total: 500, successful: 470 },
  { name: 'Thu', total: 470, successful: 440 },
  { name: 'Fri', total: 590, successful: 550 },
  { name: 'Sat', total: 320, successful: 300 },
  { name: 'Sun', total: 280, successful: 270 },
];

export const callOutcomesData = [
    { name: 'Resolved', value: 75, color: '#22c55e' }, // green-500
    { name: 'Escalated (Fraud)', value: 10, color: '#f59e0b' }, // amber-500
    { name: 'Unresolved (Tool Failure)', value: 8, color: '#ef4444' }, // red-500
    { name: 'Unresolved (KB Miss)', value: 7, color: '#f87171' }, // red-400
];

export const recentCallsData: Call[] = [
  {
    id: 'call_abc123',
    timestamp: 'Oct 21, 2025, 11:59 PM',
    intent: 'check_kyc_status',
    outcome: CallOutcome.Resolved,
    csat: '5/5',
    duration: '3m 02s',
    summary: {
      intent: 'Customer wanted to check the status of a pending transaction.',
      action: 'Agent called the check_transaction_status tool.',
      outcome: 'Resolved: Agent confirmed the transaction was successful.',
    },
    evaluation: {
      is_successful: true,
      success_score: 5,
      reasoning: 'Agent correctly identified the query and provided the correct status.',
    },
    transcript: `Customer: Hi, I'm calling to check on a transaction.\nAgent: I can help with that. Could you please provide the transaction ID?\nCustomer: Yes, it's TX123456789.\nAgent: Thank you. One moment... I see that transaction TX123456789 was successfully processed on October 20th. Is there anything else I can help you with?\nCustomer: No, that's all. Thank you!\nAgent: You're welcome. Have a great day!`
  },
    { id: 'call_def456', timestamp: 'Oct 21, 2025, 11:52 PM', intent: 'report_fraud', outcome: CallOutcome.Escalated, csat: '4/5', duration: '5m 12s', summary: { intent: 'Customer reported a fraudulent charge on their account.', action: 'Agent initiated fraud protocol and escalated to the security team.', outcome: 'Escalated: Call transferred to a human agent in the fraud department.' }, evaluation: { is_successful: true, success_score: 4, reasoning: "Agent correctly identified a high-risk situation and followed the escalation procedure." }, transcript: "Customer: I think there's a fraudulent charge on my account!\nAgent: I understand your concern. Let's look into this immediately. Can you tell me the amount and date of the charge?\n..." },
    { id: 'call_ghi789', timestamp: 'Oct 21, 2025, 11:45 PM', intent: 'update_address', outcome: CallOutcome.Unresolved, csat: '2/5', duration: '4m 30s', summary: { intent: 'Customer attempted to update their mailing address.', action: 'Agent called the update_address tool, but it returned an error.', outcome: 'Unresolved: The address update tool failed to process the request.' }, evaluation: { is_successful: false, success_score: 2, reasoning: "The agent was unable to complete the request due to a tool failure. The core issue remains unresolved." }, transcript: "Agent: I can help you update your address. What is the new address?\nCustomer: It's 123 Main Street, Anytown.\nAgent: One moment while I update that... I'm sorry, I'm encountering a system error. I am unable to process your request at this time.\n..." },
    { id: 'call_jkl012', timestamp: 'Oct 21, 2025, 11:38 PM', intent: 'product_inquiry', outcome: CallOutcome.Resolved, csat: '5/5', duration: '2m 15s', summary: { intent: 'Customer asked for details about a new product.', action: 'Agent retrieved product information from the knowledge base.', outcome: 'Resolved: Agent provided the requested product details.' }, evaluation: { is_successful: true, success_score: 5, reasoning: "Agent successfully answered the customer's questions using the available knowledge base." }, transcript: "Customer: Can you tell me more about the new Aura X model?\nAgent: Of course. The Aura X features..." },
    { id: 'call_mno345', timestamp: 'Oct 21, 2025, 11:31 PM', intent: 'billing_dispute', outcome: CallOutcome.Escalated, csat: '3/5', duration: '6m 05s', summary: { intent: 'Customer was disputing a charge on their monthly bill.', action: 'Agent reviewed billing history but could not resolve the discrepancy.', outcome: 'Escalated: Transferred to a senior billing specialist.' }, evaluation: { is_successful: true, success_score: 3, reasoning: "Escalation was appropriate for this complex billing issue that required human intervention." }, transcript: "Customer: I don't recognize this charge on my bill.\nAgent: I see a charge for $49.99 for premium services. Would you like me to cancel that?\nCustomer: No, I never signed up for it! I want it refunded.\nAgent: I see. For refund requests, I'll need to transfer you to a billing specialist.\n..." },
    { id: 'call_pqr678', timestamp: 'Oct 21, 2025, 11:22 PM', intent: 'check_kyc_status', outcome: CallOutcome.Resolved, csat: '5/5', duration: '1m 55s', summary: { intent: 'Customer wanted to check their KYC verification status.', action: 'Agent used the kyc_status tool.', outcome: 'Resolved: Confirmed that KYC is verified.' }, evaluation: { is_successful: true, success_score: 5, reasoning: "Agent quickly and accurately resolved the customer's query." }, transcript: "Customer: Hi, is my KYC verified?\nAgent: Let me check that for you. ... Yes, your account is fully verified.\n..." },
    { id: 'call_stu901', timestamp: 'Oct 21, 2025, 11:15 PM', intent: 'reset_password', outcome: CallOutcome.Unresolved, csat: '1/5', duration: '3m 40s', summary: { intent: 'Customer wanted to reset their password but did not know the security question.', action: 'Agent attempted password reset flow.', outcome: 'Unresolved: Agent could not find information in the KB for this edge case.' }, evaluation: { is_successful: false, success_score: 1, reasoning: "The knowledge base was missing a procedure for customers who forget their security answers, leading to failure." }, transcript: "Agent: To reset your password, what is your mother's maiden name?\nCustomer: I don't remember setting one.\nAgent: I'm sorry, I cannot proceed without that information. I don't have another way to verify your identity.\n..." },
];

export const liveAgents: Agent[] = [
    { name: 'Jane Doe', status: 'Online' },
    { name: 'Mike Ross', status: 'On a Call' },
    { name: 'Sarah Connor', status: 'Online' },
    { name: 'John Smith', status: 'Offline' },
];
