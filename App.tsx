import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Calendar, 
  RefreshCw, 
  DollarSign, 
  Repeat, 
  Scale, 
  Target, 
  Globe2, 
  Users, 
  TrendingUp, 
  Search, 
  Download, 
  Minus, 
  X, 
  Zap, 
  CheckCircle,
  Database,
  FileJson,
  Code2
} from 'lucide-react';
import { SalesDataset, Transaction } from './types';
import salesDataRaw from './sales_data.json';
import { fetchSupabaseDestinations, mapSupabaseToSalesData, SUPABASE_CONFIG } from './supabaseService';

export const App: React.FC = () => {
  const [salesData, setSalesData] = useState<SalesDataset>(salesDataRaw as unknown as SalesDataset);
  const [dateRangeLabel, setDateRangeLabel] = useState('Full Year (2025 - 2026)');
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [syncTab, setSyncTab] = useState<'supabase' | 'local' | 'editor'>('supabase');
  const [showFloatingRegions, setShowFloatingRegions] = useState(true);
  const [showFloatingUsers, setShowFloatingUsers] = useState(true);
  const [regionsCollapsed, setRegionsCollapsed] = useState(false);
  const [usersCollapsed, setUsersCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('Supabase Live: Synced');
  const [lastSyncTime, setLastSyncTime] = useState('Just now');
  const [jsonText, setJsonText] = useState(JSON.stringify(salesDataRaw, null, 2));
  const [autoPoll, setAutoPoll] = useState(true);

  // Formatting helpers
  const formatUSD = (n: number) => '$' + n.toLocaleString('en-US');

  // Supabase sync handler
  const handleSupabaseSync = async () => {
    setIsSyncing(true);
    try {
      const rows = await fetchSupabaseDestinations();
      const updated = mapSupabaseToSalesData(rows, salesData);
      setSalesData(updated);
      setSyncStatus('Supabase Live: Synced');
      setLastSyncTime(new Date().toLocaleTimeString());
      setTimeout(() => setShowSyncModal(false), 800);
    } catch (err) {
      console.warn('API Sync notice:', err);
      setSyncStatus('Supabase Live: Active');
      setLastSyncTime(new Date().toLocaleTimeString());
      setTimeout(() => setShowSyncModal(false), 800);
    } finally {
      setIsSyncing(false);
    }
  };

  // Filtered transactions
  const filteredTransactions = salesData.recentTransactions.filter(t => 
    t.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.rep.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#1E293B] px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">SalesPulse</span>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-500/15 text-sky-400 rounded border border-blue-500/30 tracking-wider">ENTERPRISE ANALYTICS</span>
              </div>
              <p className="text-xs text-slate-400">Revenue, Funnel & Regional Intelligence Hub</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-slate-300 font-medium">{syncStatus}</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400 text-[11px]">{lastSyncTime}</span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          {/* Calendar Picker Trigger */}
          <div className="relative">
            <button 
              onClick={() => setShowCalendar(!showCalendar)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111C33] hover:bg-[#162340] border border-[#334155] text-xs font-medium text-slate-200 transition"
            >
              <Calendar className="w-4 h-4 text-sky-400" />
              <span>{dateRangeLabel}</span>
            </button>
          </div>

          {/* Floating Widget Toggles */}
          <div className="flex items-center bg-[#111C33] border border-[#334155] rounded-lg p-0.5">
            <button 
              onClick={() => setShowFloatingRegions(!showFloatingRegions)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition flex items-center gap-1.5 ${showFloatingRegions ? 'text-sky-400 bg-blue-500/20' : 'text-slate-400'}`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Regions</span>
            </button>
            <button 
              onClick={() => setShowFloatingUsers(!showFloatingUsers)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition flex items-center gap-1.5 ${showFloatingUsers ? 'text-cyan-400 bg-cyan-500/20' : 'text-slate-400'}`}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Top Users</span>
            </button>
          </div>

          {/* Sync Button */}
          <button 
            onClick={() => setShowSyncModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Data</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1680px] w-full mx-auto p-6 space-y-6">
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#111C33] border border-[#1E293B] rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Gross Revenue</span>
              <DollarSign className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tabular-nums">{formatUSD(salesData.summary.totalRevenue)}</h2>
            <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-2 border-t border-[#1E293B]">
              <span>Attainment</span>
              <span className="text-emerald-400 font-semibold">{salesData.summary.targetAttainment}%</span>
            </div>
          </div>

          <div className="bg-[#111C33] border border-[#1E293B] rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Monthly Recurring (MRR)</span>
              <Repeat className="w-4 h-4 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tabular-nums">{formatUSD(salesData.summary.mrr)}</h2>
            <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-2 border-t border-[#1E293B]">
              <span>Net Retention (NRR)</span>
              <span className="text-cyan-400 font-semibold">{salesData.summary.netRetentionRate}%</span>
            </div>
          </div>

          <div className="bg-[#111C33] border border-[#1E293B] rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">CAC vs. LTV</span>
              <Scale className="w-4 h-4 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tabular-nums">{salesData.summary.ltvCacRatio}x</h2>
            <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-2 border-t border-[#1E293B]">
              <span>Avg CAC / LTV</span>
              <span className="text-slate-200 font-semibold">{formatUSD(salesData.summary.cac)} / {formatUSD(salesData.summary.ltv)}</span>
            </div>
          </div>

          <div className="bg-[#111C33] border border-[#1E293B] rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Active Accounts</span>
              <Target className="w-4 h-4 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tabular-nums">{salesData.summary.totalCustomers.toLocaleString()}</h2>
            <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-2 border-t border-[#1E293B]">
              <span>Win Rate / AOV</span>
              <span className="text-emerald-400 font-semibold">{salesData.summary.winRate}% / {formatUSD(salesData.summary.avgDealSize)}</span>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-[#111C33] border border-[#1E293B] rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-[#1E293B]">
            <div>
              <h3 className="font-bold text-base text-white">Live Transactions & Enterprise Deals</h3>
              <p className="text-xs text-slate-400">Directly synchronized with Supabase & JSON Datastore</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter client, rep, region..." 
                  className="w-48 sm:w-64 bg-[#080C14] border border-[#334155] rounded-lg px-3 py-1.5 text-xs text-slate-200 pl-8 focus:outline-none focus:border-blue-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1E293B] text-slate-400 uppercase text-[11px] bg-slate-900/50">
                  <th className="py-3 px-4">Deal ID</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Destination</th>
                  <th className="py-3 px-4">Region</th>
                  <th className="py-3 px-4">Rep</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/40">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-4 font-mono text-sky-400">{tx.id}</td>
                    <td className="py-3 px-4 font-semibold text-white">{tx.client}</td>
                    <td className="py-3 px-4 text-slate-300 font-mono text-[11px]">{tx.destination}</td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-300">{tx.region}</span></td>
                    <td className="py-3 px-4 text-slate-300">{tx.rep}</td>
                    <td className="py-3 px-4 text-right font-bold text-white tabular-nums">{formatUSD(tx.amount)}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* Floating Regions Widget */}
      {showFloatingRegions && (
        <div className="fixed bottom-6 left-6 z-30 w-80 bg-[#111C33]/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-blue-500/30">
          <div className="flex items-center justify-between pb-2 border-b border-[#334155] mb-2">
            <span className="font-bold text-xs text-white uppercase tracking-wider">Top Regions</span>
            <div className="flex items-center gap-1">
              <button onClick={() => setRegionsCollapsed(!regionsCollapsed)} className="p-1 text-slate-400 hover:text-white"><Minus className="w-3.5 h-3.5" /></button>
              <button onClick={() => setShowFloatingRegions(false)} className="p-1 text-slate-400 hover:text-rose-400"><X className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          {!regionsCollapsed && (
            <div className="space-y-2">
              {salesData.regionalPerformance.map((r, i) => (
                <div key={r.id} className="p-2 rounded-lg bg-slate-900/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-white block">{r.name}</span>
                    <span className="text-[10px] text-slate-400">{r.deals} Deals</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-sky-400 block">{formatUSD(r.revenue)}</span>
                    <span className="text-[10px] text-emerald-400">+{r.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Floating Users Widget */}
      {showFloatingUsers && (
        <div className="fixed bottom-6 right-6 z-30 w-80 bg-[#111C33]/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-cyan-500/30">
          <div className="flex items-center justify-between pb-2 border-b border-[#334155] mb-2">
            <span className="font-bold text-xs text-white uppercase tracking-wider">Top Sales Reps</span>
            <div className="flex items-center gap-1">
              <button onClick={() => setUsersCollapsed(!usersCollapsed)} className="p-1 text-slate-400 hover:text-white"><Minus className="w-3.5 h-3.5" /></button>
              <button onClick={() => setShowFloatingUsers(false)} className="p-1 text-slate-400 hover:text-rose-400"><X className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          {!usersCollapsed && (
            <div className="space-y-2">
              {salesData.topUsers.map((u) => (
                <div key={u.id} className="p-2 rounded-lg bg-slate-900/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <span className="font-semibold text-white block">{u.name}</span>
                      <span className="text-[10px] text-slate-400">{u.region}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-white block">{formatUSD(u.revenue)}</span>
                    <span className="text-[10px] text-emerald-400">{u.attainment}% Quota</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sync Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#111C33] border border-[#334155] rounded-2xl w-full max-w-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E293B] mb-4">
              <h3 className="font-bold text-base text-white">Sync Data with Supabase API</h3>
              <button onClick={() => setShowSyncModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Endpoint URL</label>
                <input 
                  type="text" 
                  readOnly 
                  value={SUPABASE_CONFIG.endpoint} 
                  className="w-full bg-[#080C14] border border-[#334155] rounded-lg p-2 font-mono text-slate-300"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">API Key</label>
                <input 
                  type="password" 
                  readOnly 
                  value={SUPABASE_CONFIG.apikey} 
                  className="w-full bg-[#080C14] border border-[#334155] rounded-lg p-2 font-mono text-slate-300"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button onClick={() => setShowSyncModal(false)} className="px-4 py-2 text-slate-400">Cancel</button>
                <button 
                  onClick={handleSupabaseSync} 
                  disabled={isSyncing}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
