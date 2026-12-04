'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { LoadingSpinner, ErrorMessage } from '@/components/States';
import { 
  MapPin, 
  TrendingUp, 
  Award, 
  BarChart2, 
  Layers, 
  Search,
  ArrowUpDown,
  SlidersHorizontal
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

export default function DistrictAnalyticsPage() {
  const [productionData, setProductionData] = useState(null);
  const [historicalRecords, setHistoricalRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Comparison State
  const [searchTerm, setSearchTerm] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('ALL');
  const [selectedDistrictA, setSelectedDistrictA] = useState('Bahawalnagar');
  const [selectedDistrictB, setSelectedDistrictB] = useState('Faisalabad');
  const [comparisonData, setComparisonData] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodRes, histRes] = await Promise.all([
        api.getProductionAnalytics(),
        api.getHistoricalRecords({ page: 1, page_size: 500 })
      ]);
      setProductionData(prodRes);
      setHistoricalRecords(histRes.records || []);
    } catch (err) {
      setError(err.message || 'Error loading district analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Compute comparison timeseries when district selection changes
  useEffect(() => {
    if (!historicalRecords.length) return;

    const years = [2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020];
    const recsA = historicalRecords.filter(r => r.district === selectedDistrictA);
    const recsB = historicalRecords.filter(r => r.district === selectedDistrictB);

    const mapA = Object.fromEntries(recsA.map(r => [r.year, r.production_1000mt]));
    const mapB = Object.fromEntries(recsB.map(r => [r.year, r.production_1000mt]));

    const chartPoints = years.map(yr => ({
      year: yr,
      [selectedDistrictA]: mapA[yr] || null,
      [selectedDistrictB]: mapB[yr] || null,
    }));

    setComparisonData(chartPoints);
  }, [selectedDistrictA, selectedDistrictB, historicalRecords]);

  if (loading) return <LoadingSpinner message="Calculating District Production Intelligence..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchData} />;

  const rankings = productionData?.district_rankings || [];
  const divisions = productionData?.division_breakdown || [];

  // Filter rankings
  const filteredRankings = rankings.filter(d => {
    const matchesSearch = d.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          d.division.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiv = divisionFilter === 'ALL' || d.division === divisionFilter;
    return matchesSearch && matchesDiv;
  });

  const uniqueDivisions = Array.from(new Set(rankings.map(r => r.division))).sort();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <MapPin className="h-3.5 w-3.5" />
          <span>Spatial & Administrative Breakdown</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          District-Level Wheat Analytics
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">
          Comparative historical production performance across all 37 Punjab districts and 9 administrative divisions.
        </p>
      </div>

      {/* Division Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {divisions.slice(0, 5).map((div, idx) => (
          <div key={div.division} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Rank #{idx + 1} Division
            </span>
            <span className="text-base font-bold text-slate-900 block mt-0.5">
              {div.division}
            </span>
            <span className="text-xs font-bold text-emerald-700 block mt-1">
              {(div.total_production_1000mt / 1000).toFixed(1)}M MT Total
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              {div.districts_count} Districts
            </span>
          </div>
        ))}
      </div>

      {/* Comparative Time-Series Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Head-to-Head District Historical Comparison</h3>
            <p className="text-xs text-slate-500">Comparing wheat production trajectories (1000 Metric Tons) across 2008–2020</p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="h-3 w-3 rounded-full bg-emerald-600 inline-block"></span>
              <select
                value={selectedDistrictA}
                onChange={(e) => setSelectedDistrictA(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 text-xs focus:ring-1 focus:ring-emerald-500"
              >
                {rankings.map(r => <option key={r.district} value={r.district}>{r.district}</option>)}
              </select>
            </div>

            <span className="text-xs font-bold text-slate-400">vs</span>

            <div className="flex items-center space-x-1.5 text-xs">
              <span className="h-3 w-3 rounded-full bg-amber-500 inline-block"></span>
              <select
                value={selectedDistrictB}
                onChange={(e) => setSelectedDistrictB(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 text-xs focus:ring-1 focus:ring-emerald-500"
              >
                {rankings.map(r => <option key={r.district} value={r.district}>{r.district}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={comparisonData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip formatter={(value, name) => [`${value?.toLocaleString()} 1000 MT`, name]} />
              <Legend />
              <Line type="monotone" dataKey={selectedDistrictA} stroke="#059669" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey={selectedDistrictB} stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Complete Rankings & Search Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div>
            <h3 className="text-base font-bold text-slate-900">Official Punjab District Rankings</h3>
            <p className="text-xs text-slate-500">Based on verified 13-year historical average production</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search district or division..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 w-52"
              />
            </div>

            {/* Division Filter */}
            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 font-medium focus:ring-1 focus:ring-emerald-500"
            >
              <option value="ALL">All Divisions (9)</option>
              {uniqueDivisions.map(div => (
                <option key={div} value={div}>{div} Division</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">District</th>
                <th className="py-3 px-4">Division</th>
                <th className="py-3 px-4 text-right">Average Output</th>
                <th className="py-3 px-4 text-right">Latest Output (2020)</th>
                <th className="py-3 px-4 text-right">Historical Peak</th>
                <th className="py-3 px-4 text-right">Historical Trough</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredRankings.map((r) => (
                <tr key={r.district} className="hover:bg-slate-50/80 transition">
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-[11px] font-bold ${
                      r.rank === 1 ? 'bg-amber-100 text-amber-800' :
                      r.rank === 2 ? 'bg-slate-200 text-slate-800' :
                      r.rank === 3 ? 'bg-amber-50 text-amber-900' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      #{r.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-900">{r.district}</td>
                  <td className="py-3 px-4 text-slate-500">{r.division}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-800">
                    {r.avg_production_1000mt.toLocaleString()} <span className="text-[10px] text-slate-400">1000 MT</span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono">
                    {r.latest_production_1000mt.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-700">
                    {r.max_production_1000mt.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-500">
                    {r.min_production_1000mt.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
