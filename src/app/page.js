'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import StatCard from '@/components/StatCard';
import { LoadingSpinner, ErrorMessage } from '@/components/States';
import { 
  Wheat, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Sprout, 
  ArrowUpRight, 
  Thermometer, 
  Droplets,
  Layers,
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [productionData, setProductionData] = useState(null);
  const [climateData, setClimateData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [ovRes, prodRes, climRes] = await Promise.all([
        api.getAnalyticsOverview(),
        api.getProductionAnalytics(),
        api.getClimateAnalytics(),
      ]);
      setOverview(ovRes.data);
      setProductionData(prodRes);
      setClimateData(climRes);
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard intelligence metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading Punjab Agricultural Intelligence..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchDashboardData} />;

  // Prepare top 10 districts data for bar chart
  const top10Districts = productionData?.district_rankings?.slice(0, 10).map(d => ({
    district: d.district,
    avg_production: d.avg_production_1000mt,
    latest_production: d.latest_production_1000mt,
  })) || [];

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 p-7 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Wheat className="h-3.5 w-3.5" />
            <span>Punjab Agricultural Intelligence Dashboard</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
            Forecasting Punjab&apos;s Wheat Production
          </h2>
          <p className="mt-2 text-sm text-emerald-100/90 leading-relaxed">
            PACIS synthesizes 13 years of official agro-climate, fertilizer, and macroeconomic indicators 
            with an audited Gradient Boosting model (R² = 0.9602) to deliver accurate district-level crop intelligence.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/predict"
              className="inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition"
            >
              <Sprout className="h-4 w-4" />
              <span>Generate Wheat Prediction</span>
            </Link>
            <Link
              href="/district-analytics"
              className="inline-flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition"
            >
              <span>Explore 37 Districts</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Monitored Districts"
          value={overview?.total_districts || 37}
          unit="Districts"
          subtitle="All 9 Administrative Divisions"
          icon={MapPin}
          color="emerald"
        />
        <StatCard
          title="Latest Provincial Output"
          value={overview?.latest_provincial_total_1000mt ? (overview.latest_provincial_total_1000mt / 1000).toFixed(2) : '19.40'}
          unit="Million MT"
          subtitle={`Recorded for ${overview?.latest_year || 2020}`}
          icon={Wheat}
          color="amber"
        />
        <StatCard
          title="Average District Output"
          value={overview?.all_time_avg_district_production_1000mt ? overview.all_time_avg_district_production_1000mt.toLocaleString() : '507.9'}
          unit="1000 MT"
          subtitle="Per district per season"
          icon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="Historical Span"
          value={`${overview?.historical_years_range?.[0]}–${overview?.historical_years_range?.[1]}`}
          unit={`${overview?.total_historical_records} Records`}
          subtitle="Official Master Agro-Climate Data"
          icon={Calendar}
          color="purple"
        />
      </div>

      {/* Top Producing & Lowest Districts Spotlight */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start space-x-4">
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Highest Producing District</span>
            <h4 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {overview?.highest_producing_district?.district} ({overview?.highest_producing_district?.division} Division)
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Historical average of <strong>{overview?.highest_producing_district?.mean_production_1000mt?.toLocaleString()} thousand metric tons</strong> per season.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start space-x-4">
          <div className="p-3 rounded-xl bg-slate-100 text-slate-600 border border-slate-200">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Urban / Federal Territory District</span>
            <h4 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {overview?.lowest_producing_district?.district}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Federal capital territory baseline averaging <strong>{overview?.lowest_producing_district?.mean_production_1000mt?.toLocaleString()} thousand MT</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Total Annual Wheat Production Trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Punjab Total Wheat Production Trend</h3>
              <p className="text-xs text-slate-500">Aggregate provincial production (1000 Metric Tons) by year</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">
              2008 – 2020
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionData?.total_by_year || []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="prodGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip 
                  formatter={(value) => [`${value.toLocaleString()} 1000 MT`, 'Total Production']}
                  labelFormatter={(l) => `Year ${l}`}
                />
                <Area type="monotone" dataKey="total_production_1000mt" stroke="#059669" strokeWidth={2.5} fillOpacity={1} fill="url(#prodGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 10 Wheat Producing Districts Bar Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Top 10 Districts Wheat Output</h3>
              <p className="text-xs text-slate-500">Historical average output (1000 Metric Tons)</p>
            </div>
            <Link href="/district-analytics" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center">
              All Rankings <ArrowUpRight className="h-3 w-3 ml-0.5" />
            </Link>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={top10Districts} margin={{ top: 10, right: 10, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="district" stroke="#94a3b8" fontSize={10} angle={-35} textAnchor="end" interval={0} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip formatter={(value) => [`${value.toLocaleString()} 1000 MT`, 'Average Output']} />
                <Bar dataKey="avg_production" fill="#047857" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Shared Climate Indicators Overview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <Thermometer className="h-4 w-4 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900">Provincial Climate Baseline</h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Shared meteorological indicators across Punjab (2008–2016 verified monthly window)
            </p>
          </div>
          <Link
            href="/climate-analytics"
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center"
          >
            Detailed Climate Charts <ArrowUpRight className="h-3 w-3 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">Annual Mean Temperature</span>
            <span className="text-xl font-bold text-slate-900 mt-1 block">
              {climateData?.temperature_summary?.overall_mean_c || '20.7'} °C
            </span>
            <span className="text-[11px] text-slate-400">
              Range: {climateData?.temperature_summary?.min_recorded_annual_c} – {climateData?.temperature_summary?.max_recorded_annual_c} °C
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">Annual Rainfall Average</span>
            <span className="text-xl font-bold text-slate-900 mt-1 block">
              {climateData?.rainfall_summary?.overall_mean_mm || '325.2'} mm
            </span>
            <span className="text-[11px] text-slate-400">
              Range: {climateData?.rainfall_summary?.min_recorded_annual_mm} – {climateData?.rainfall_summary?.max_recorded_annual_mm} mm
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">ML Model Alignment</span>
            <span className="text-xl font-bold text-emerald-700 mt-1 block">
              R² 0.9602
            </span>
            <span className="text-[11px] text-slate-400">
              Tested on 2016 spatial test holdout
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
