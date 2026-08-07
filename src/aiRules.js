export function classifyCase(caseItem) {
  if (caseItem.status === 'Pending on PG' || caseItem.daysWaitingPG > 0) {
    return {
      risk: caseItem.daysWaitingPG >= 7 ? 'Overdue' : 'At Risk',
      confidence: caseItem.daysWaitingPG >= 7 ? 94 : 88,
      reason: `Pending with PG for ${caseItem.daysWaitingPG} day(s).`,
      recommendedAction: caseItem.daysWaitingPG >= 7 ? 'Escalate PG update and refresh customer comms' : 'Track PG progress and update customer',
      actionLabel: 'PG Working'
    };
  }

  if (caseItem.status === 'Waiting on Customer Confirmation') {
    return {
      risk: caseItem.daysWaitingCustomer >= 3 ? 'At Risk' : 'Healthy',
      confidence: 85,
      reason: 'Resolution or fix has been provided and customer confirmation is pending.',
      recommendedAction: 'Send confirmation reminder and prepare closure note',
      actionLabel: 'Awaiting confirmation'
    };
  }

  if (caseItem.daysWaitingCustomer >= 3) {
    return {
      risk: 'Overdue',
      confidence: 92,
      reason: `No customer response for ${caseItem.daysWaitingCustomer} day(s).`,
      recommendedAction: 'Follow up with customer and document next closure step',
      actionLabel: 'Waiting for customer'
    };
  }

  if (caseItem.status === 'Waiting on Customer Response') {
    return {
      risk: caseItem.daysWaitingCustomer >= 2 ? 'At Risk' : 'Healthy',
      confidence: 86,
      reason: `Engineer is waiting for customer input for ${caseItem.daysWaitingCustomer} day(s).`,
      recommendedAction: 'Send reminder if no response by next review window',
      actionLabel: 'Waiting for customer'
    };
  }

  if (caseItem.status === 'Initial Contact Pending' && caseItem.hoursSinceEngineerReply >= 24) {
    return {
      risk: 'Overdue',
      confidence: 95,
      reason: `Initial customer contact appears pending for ${caseItem.hoursSinceEngineerReply} hour(s).`,
      recommendedAction: 'Acknowledge initial contact and set next update expectation',
      actionLabel: 'Email received'
    };
  }

  if (caseItem.hoursSinceEngineerReply >= 24) {
    return {
      risk: 'At Risk',
      confidence: 82,
      reason: `Engineer action has not been updated for ${caseItem.hoursSinceEngineerReply} hour(s).`,
      recommendedAction: 'Review case and provide progress update',
      actionLabel: 'Engineer action needed'
    };
  }

  return {
    risk: caseItem.dueToday ? 'At Risk' : 'Healthy',
    confidence: 78,
    reason: caseItem.dueToday ? 'Case has an action due today.' : 'Case activity is within expected review window.',
    recommendedAction: caseItem.dueToday ? 'Complete due action today' : 'Continue investigation and keep timeline current',
    actionLabel: caseItem.status === 'Investigation' ? 'In Progress' : 'Email received'
  };
}

export function getKpis(cases) {
  return {
    myCases: cases.filter(c => c.owner === 'You').length,
    overdue: cases.filter(c => c.ai.risk === 'Overdue').length,
    dueToday: cases.filter(c => c.dueToday).length,
    atRisk: cases.filter(c => c.ai.risk === 'At Risk').length
  };
}

export function getPendingActions(cases) {
  return cases.filter(c => {
    const action = c.ai.recommendedAction.toLowerCase();
    return c.ai.risk === 'Overdue' || action.includes('follow up') || action.includes('acknowledge') || action.includes('review');
  });
}
