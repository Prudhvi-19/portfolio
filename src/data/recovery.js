// A small fictional exercise. This is a read-only example, not a payment API.
export const cases = [
  {
    name: 'Lost reply',
    request: 'P-104',
    receipt: { reference: 'P-104', status: 'accepted' },
    confirmationSaved: false,
    reportFailed: false,
    suggestion: 'resubmit',
  },
  {
    name: 'Report failed',
    request: 'P-205',
    receipt: { reference: 'P-205', status: 'accepted' },
    confirmationSaved: true,
    reportFailed: true,
    suggestion: 'report',
  },
  {
    name: 'Wrong record',
    request: 'P-306',
    receipt: { reference: 'P-305', status: 'accepted' },
    confirmationSaved: false,
    reportFailed: false,
    suggestion: 'reconcile',
  },
];

export const actions = {
  resubmit: 'Send the payment again',
  reconcile: 'Save the confirmation',
  report: 'Regenerate the report',
  review: 'Hold for review',
  done: 'Leave completed work alone',
};

// Only a matching receipt can establish success. An error alone never proves
// that a previous attempt had no effect, so this exercise never resubmits.
export function nextStep({
  request,
  receipt,
  confirmationSaved,
  reportFailed,
}) {
  if (
    !request ||
    receipt?.reference !== request ||
    receipt.status !== 'accepted'
  ) {
    return 'review';
  }
  if (!confirmationSaved) return 'reconcile';
  if (reportFailed) return 'report';
  return 'done';
}
