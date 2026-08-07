export const initialCases = [
  {
    caseId: 'CAS-0001234',
    title: 'Unable to access portal',
    customer: 'Contoso Ltd.',
    owner: 'You',
    product: 'Security Copilot',
    status: 'Initial Contact Pending',
    lastActivity: '2h ago',
    hoursSinceCustomerReply: 3,
    hoursSinceEngineerReply: 28,
    daysWaitingCustomer: 0,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'B',
    detectedAt: '08/05/2026 10:15 AM',
    timeline: [
      { label: 'Email received from customer', time: '2h ago' },
      { label: 'Case assigned to engineer', time: '1d ago' }
    ]
  },
  {
    caseId: 'CAS-0001240',
    title: 'Issue with licence',
    customer: 'Fabrikam Inc.',
    owner: 'You',
    product: 'Security for AI',
    status: 'Initial Contact Pending',
    lastActivity: '4h ago',
    hoursSinceCustomerReply: 6,
    hoursSinceEngineerReply: 14,
    daysWaitingCustomer: 0,
    daysWaitingPG: 0,
    dueToday: true,
    severity: 'C',
    detectedAt: '08/05/2026 09:40 AM',
    timeline: [
      { label: 'Customer asked entitlement question', time: '4h ago' },
      { label: 'Routing updated', time: '1d ago' }
    ]
  },
  {
    caseId: 'CAS-0000987',
    title: 'Need logs for analysis',
    customer: 'Contoso Ltd.',
    owner: 'You',
    product: 'Defender XDR',
    status: 'Waiting on Customer Response',
    lastActivity: '1d ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 8,
    daysWaitingCustomer: 4,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'B',
    detectedAt: '08/05/2026 10:15 AM',
    timeline: [
      { label: 'Email sent to customer', time: '08/04/2026 09:10 AM' },
      { label: 'Customer did not respond', time: '08/05/2026 09:00 AM' },
      { label: 'Reminder sent', time: '08/05/2026 09:00 AM' }
    ]
  },
  {
    caseId: 'CAS-0001102',
    title: 'Error on data sync',
    customer: 'Contoso Ltd.',
    owner: 'You',
    product: 'MDASH',
    status: 'Investigation',
    lastActivity: '1h ago',
    hoursSinceCustomerReply: 2,
    hoursSinceEngineerReply: 2,
    daysWaitingCustomer: 0,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'C',
    detectedAt: '08/05/2026 11:10 AM',
    timeline: [
      { label: 'Engineer started investigation', time: '1h ago' },
      { label: 'Diagnostic data attached', time: '2h ago' }
    ]
  },
  {
    caseId: 'CAS-0001108',
    title: 'Performance issue',
    customer: 'Litware',
    owner: 'You',
    product: 'Security Copilot',
    status: 'Investigation',
    lastActivity: '2h ago',
    hoursSinceCustomerReply: 3,
    hoursSinceEngineerReply: 5,
    daysWaitingCustomer: 0,
    daysWaitingPG: 0,
    dueToday: true,
    severity: 'B',
    detectedAt: '08/05/2026 10:45 AM',
    timeline: [
      { label: 'Perf trace requested', time: '2h ago' },
      { label: 'Customer uploaded screenshot', time: '5h ago' }
    ]
  },
  {
    caseId: 'CAS-0001116',
    title: 'API timeout error',
    customer: 'Wide World Importers',
    owner: 'You',
    product: 'MDASH',
    status: 'Investigation',
    lastActivity: '3h ago',
    hoursSinceCustomerReply: 4,
    hoursSinceEngineerReply: 10,
    daysWaitingCustomer: 0,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'C',
    detectedAt: '08/05/2026 08:15 AM',
    timeline: [
      { label: 'API logs reviewed', time: '3h ago' },
      { label: 'Repro requested', time: '6h ago' }
    ]
  },
  {
    caseId: 'CAS-0000991',
    title: 'Information requested',
    customer: 'Fabrikam Inc.',
    owner: 'You',
    product: 'Security Store',
    status: 'Waiting on Customer Response',
    lastActivity: '2d ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 12,
    daysWaitingCustomer: 2,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'C',
    detectedAt: '08/04/2026 04:30 PM',
    timeline: [
      { label: 'Engineer requested tenant details', time: '2d ago' },
      { label: 'No customer update yet', time: '1d ago' }
    ]
  },
  {
    caseId: 'CAS-0000998',
    title: 'Need environment details',
    customer: 'Northwind Traders',
    owner: 'You',
    product: 'Perception',
    status: 'Waiting on Customer Response',
    lastActivity: '3d ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 18,
    daysWaitingCustomer: 3,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'B',
    detectedAt: '08/04/2026 12:00 PM',
    timeline: [
      { label: 'Environment details requested', time: '3d ago' },
      { label: 'Reminder suggested', time: '1d ago' }
    ]
  },
  {
    caseId: 'CAS-0000890',
    title: 'Bug fix in progress',
    customer: 'CSS PG Team',
    owner: 'You',
    product: 'Security Copilot',
    status: 'Pending on PG',
    lastActivity: '6h ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 6,
    daysWaitingCustomer: 0,
    daysWaitingPG: 5,
    dueToday: false,
    severity: 'A',
    detectedAt: '08/05/2026 07:05 AM',
    timeline: [
      { label: 'ICM linked to PG', time: '6h ago' },
      { label: 'Engineering acknowledged', time: '4h ago' }
    ]
  },
  {
    caseId: 'CAS-0000901',
    title: 'Known issue fix',
    customer: 'CSS PG Team',
    owner: 'Nina',
    product: 'Security Copilot',
    status: 'Pending on PG',
    lastActivity: '2d ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 36,
    daysWaitingCustomer: 0,
    daysWaitingPG: 8,
    dueToday: false,
    severity: 'B',
    detectedAt: '08/03/2026 03:40 PM',
    timeline: [
      { label: 'PG fix ETA requested', time: '2d ago' },
      { label: 'No new PG update', time: '1d ago' }
    ]
  },
  {
    caseId: 'CAS-0000765',
    title: 'Fix deployed, please confirm',
    customer: 'Contoso Ltd.',
    owner: 'You',
    product: 'Security Copilot',
    status: 'Waiting on Customer Confirmation',
    lastActivity: '2h ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 4,
    daysWaitingCustomer: 1,
    daysWaitingPG: 0,
    dueToday: false,
    severity: 'C',
    detectedAt: '08/05/2026 10:12 AM',
    timeline: [
      { label: 'Fix deployed', time: '2h ago' },
      { label: 'Customer confirmation requested', time: '1h ago' }
    ]
  },
  {
    caseId: 'CAS-0000772',
    title: 'Resolution provided',
    customer: 'Fabrikam Inc.',
    owner: 'You',
    product: 'Security Store',
    status: 'Waiting on Customer Confirmation',
    lastActivity: '1d ago',
    hoursSinceCustomerReply: 0,
    hoursSinceEngineerReply: 16,
    daysWaitingCustomer: 1,
    daysWaitingPG: 0,
    dueToday: true,
    severity: 'C',
    detectedAt: '08/04/2026 11:20 AM',
    timeline: [
      { label: 'Mitigation shared', time: '1d ago' },
      { label: 'Customer validation pending', time: '16h ago' }
    ]
  }
];
