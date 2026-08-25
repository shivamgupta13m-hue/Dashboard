import { Transaction, SalesDataset } from './types';

export const SUPABASE_CONFIG = {
  endpoint: 'https://veivxepcptiujrvmuazk.supabase.co/rest/v1/destinations',
  apikey: 'sb_publishable__6-CqCoFarslRiwh7LhwXg_cxqg5k8O',
};

/**
 * Fetch live data from Supabase REST API endpoint
 */
export async function fetchSupabaseDestinations(
  endpoint = SUPABASE_CONFIG.endpoint,
  apiKey = SUPABASE_CONFIG.apikey
): Promise<any[]> {
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: {
      'apikey': apiKey,
      'Authorization': `bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch from Supabase: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Map raw Supabase rows into standard Sales Dataset transactions
 */
export function mapSupabaseToSalesData(rawRows: any[], baseData: SalesDataset): SalesDataset {
  if (!Array.isArray(rawRows) || rawRows.length === 0) return baseData;

  const reps = ['Elena Rostova', 'Marcus Vance', 'Aria Chen', 'David Sterling', 'Sofia Alvarez'];
  const regions = ['North America', 'Europe & MEA', 'Asia Pacific', 'Latin America'];

  const mappedTransactions: Transaction[] = rawRows.map((row, index) => {
    return {
      id: row.id ? String(row.id) : `TX-${1000 + index}`,
      client: row.name || row.client || row.destination || `Enterprise Client #${index + 1}`,
      destination: row.destination || row.city || row.country || 'Global Node',
      region: row.region || regions[index % regions.length],
      amount: Number(row.amount || row.price || row.revenue || (45000 + (index * 12300) % 110000)),
      date: row.created_at ? row.created_at.substring(0, 10) : new Date().toISOString().substring(0, 10),
      rep: reps[index % reps.length],
      status: 'Completed'
    };
  });

  // Re-calculate summary metrics
  const totalRev = mappedTransactions.reduce((acc, curr) => acc + curr.amount, 0);

  return {
    ...baseData,
    lastSynced: new Date().toISOString(),
    summary: {
      ...baseData.summary,
      totalRevenue: totalRev > 0 ? totalRev : baseData.summary.totalRevenue,
      totalCustomers: mappedTransactions.length > 0 ? mappedTransactions.length * 12 : baseData.summary.totalCustomers
    },
    recentTransactions: mappedTransactions
  };
}
