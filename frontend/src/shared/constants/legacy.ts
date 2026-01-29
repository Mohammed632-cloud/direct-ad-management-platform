/**
 * Legacy constants and helpers for Mirabel APIs.
 */

export const LEGACY_SOURCE_MCP = 'MCP';
export const LEGACY_CANCEL_OPTION_IMMEDIATELY = 'Immediately';
export const LEGACY_CANCEL_OPTION_SPECIFIC_DATE = 'SpecificDate';

/**
 * Map friendly status labels used in UI to legacy token filters.
 */
export function statusLabelToToken(label: string): string {
  const l = (label || '').toLowerCase();
  if (l === 'active') return 'IE=Active~';
  if (l === 'nonrenew') return 'IE=NonRenew~';
  if (l === 'renew') return 'EE=Renewed~';
  if (l === 'in trial' || l === 'intrial' || l === 'trial') return 'IE=InTrial~';
  if (l === 'future') return 'IE=Future~';
  if (l === 'expired') return 'IE=Expired~';
  if (l === 'cancelled' || l === 'canceled') return 'IE=Cancelled~';
  return '';
}


