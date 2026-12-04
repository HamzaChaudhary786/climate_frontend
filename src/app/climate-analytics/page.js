'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { LoadingSpinner, ErrorMessage } from '@/components/States';
import { 
  CloudSun, 
  Thermometer, 
  Droplets, 
  AlertTriangle, 
  Calendar, 
  Info,
  Sun,
  CloudRain
} from 'lucide-react';
import { 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

export default function ClimateAnalyticsPage() {
  const [climateData, setClimateData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchClimateData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getClimateAnalytics();
      setClimateData(res);
    } catch (err) {
      setError(err.message || 'Failed to load climate analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClimateData();
  }, []);

  if (loading) return <LoadingSpinner message="Aggregating Punjab Climatology Data..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchClimateData} />;

  const annualTrends = climateData?.annual_climate_trends || [];
  const monthlyAverages = climateData?.monthly_climate_averages || [];
  const tempSummary = climateData?.temperature_summary || {};
  const rainSummary = climateData?.rainfall_summary || {};

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <CloudSun className="h-3.5 w-3.5" />
          <span>Provincial Meteorological Indicators</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Climate & Weather Analytics
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">
          Historical precipitation and thermal profiles of Punjab analyzed in relation to the winter Rabi wheat cultivation calendar.
        </p>
      </div>

      {/* Crucial Data Limitation Methodology Notice */}
      <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200/90 flex items-start space-x-3 text-amber-900 shadow-xs">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <span className="font-bold text-amber-950 block">Important Dataset Limitation & Methodology Context</span>
          <p className="text-amber-900/90 leading-relaxed">
            {climateData?.data_limitation_notice || 
              "Rainfall_MM and Temperature_C were found to exhibit no district-level spatial differentiation across the 108 available year-month groups (2008–2016). Therefore, they represent shared provincial climate indicators for Punjab rather than micro-climatic district station recordings."}
          </p>
        </div>
      </div>

      {/* Climate Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Provincial Mean Temp</span>
            <div className="p-2 rounded-lg bg-orange-50 text-orange-600 border border-orange-100">
              <Thermometer className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900">{tempSummary.overall_mean_c} °C</span>
            <p className="text-xs text-slate-500 mt-1">
              Historical annual average
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Annual Mean Rainfall</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Droplets className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900">{rainSummary.overall_mean_mm} mm</span>
            <p className="text-xs text-slate-500 mt-1">
              Annual cumulative precipitation
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Thermal Span</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
              <Sun className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900">{tempSummary.min_recorded_annual_c} – {tempSummary.max_recorded_annual_c} °C</span>
            <p className="text-xs text-slate-500 mt-1">
              Annual mean boundary range
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rainfall Span</span>
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
              <CloudRain className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900">{rainSummary.min_recorded_annual_mm} – {rainSummary.max_recorded_annual_mm} mm</span>
            <p className="text-xs text-slate-500 mt-1">
              Driest vs wettest recorded year
            </p>
          </div>
        </div>
      </div>

      {/* Annual Climatology Dual-Axis Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Annual Rainfall & Temperature Trajectory (2008–2016)</h3>
          <p className="text-xs text-slate-500">Dual-axis annual cumulative precipitation (mm) and mean annual temperature (°C)</p>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={annualTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
              <YAxis yAxisId="left" stroke="#3b82f6" fontSize={11} label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft', fill: '#3b82f6', fontSize: 10 }} />
              <YAxis yAxisId="right" orientation="right" stroke="#f97316" fontSize={11} domain={[18, 24]} label={{ value: 'Temp (°C)', angle: 90, position: 'insideRight', fill: '#f97316', fontSize: 10 }} />
              <Tooltip formatter={(value, name) => [value, name === 'annual_rainfall_mm' ? 'Annual Rainfall (mm)' : 'Mean Temp (°C)']} />
              <Legend />
              <Bar yAxisId="left" dataKey="annual_rainfall_mm" name="Annual Rainfall (mm)" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="mean_temperature_c" name="Mean Temperature (°C)" stroke="#ea580c" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Seasonal Climatology */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Punjab Monthly Climatology Cycle (Jan – Dec)</h3>
          <p className="text-xs text-slate-500">Average monthly cycle highlighting the Kharif monsoon peaks and Rabi wheat cultivation window</p>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyAverages} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month_name" stroke="#94a3b8" fontSize={11} />
              <YAxis yAxisId="rain" stroke="#3b82f6" fontSize={11} />
              <YAxis yAxisId="temp" orientation="right" stroke="#f97316" fontSize={11} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="rain" dataKey="avg_rainfall_mm" name="Avg Rainfall (mm)" fill="#60a5fa" radius={[3, 3, 0, 0]} />
              <Line yAxisId="temp" type="monotone" dataKey="avg_temperature_c" name="Avg Temperature (°C)" stroke="#c2410c" strokeWidth={2.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agro-Climatic Insights & Wheat Phenology */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
          <h4 className="text-sm font-bold text-slate-900 flex items-center">
            <span className="h-2 w-2 rounded-full bg-emerald-600 mr-2"></span>
            Rabi Sowing Period (November – December)
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Punjab wheat requires moderate temperatures (18–22°C) during germination and tillering. 
            Adequate residual soil moisture from late Kharif rainfall significantly accelerates early canopy establishment.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
          <h4 className="text-sm font-bold text-slate-900 flex items-center">
            <span className="h-2 w-2 rounded-full bg-amber-600 mr-2"></span>
            Terminal Grain Filling (March – April)
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Abrupt heat spikes during grain filling (terminal heat stress) accelerate maturity prematurely, reducing grain weight. 
            The PACIS model factors annual mean thermal indices to capture this vulnerability.
          </p>
        </div>
      </div>
    </div>
  );
}
