/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface AdSenseUnitProps {
  slotId: string;
  format: 'banner' | 'square' | 'leaderboard';
  adsenseClientId?: string;
}

/**
 * AdSense delivery is managed via Google AdSense Auto-Ads loaded in index.html.
 * Placeholder/mock ads are intentionally omitted to comply with AdSense Program Policies.
 */
export default function AdSenseUnit(_props: AdSenseUnitProps) {
  return null;
}
