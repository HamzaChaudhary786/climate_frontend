'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { LoadingSpinner, ErrorMessage } from '@/components/States';
import { 
  Database, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Download,
  RotateCcw,
  Wheat
} from 'lucide-react';

export default function HistoricalDataPage() {
  const [records, setRecords] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [districtsList, setDistrictsList] = useState([]);
  const [yearsList, setYearsList] = useState([]);

  // Filter & Pagination States
  const [districtFilter, setDistrictFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecords = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        page_size: pageSize,
      };
      if (districtFilter) params.district = districtFilter;
      if (yearFilter) params.year = parseInt(yearFilter, 10);
      if (searchQuery) params.search = searchQuery;

      const res = await api.getHistoricalRecords(params);
      setRecords(res.records || []);
      setTotalRecords(res.total_records);
      setTotalPages(res.total_pages);
      if (res.districts) setDistrictsList(res.districts);
      if (res.years) setYearsList(res.years);
    } catch (err) {
      setError(err.message || 'Failed to fetch historical records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [page, pageSize, districtFilter, yearFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchRecords();
  };

  const handleResetFilters = () => {
    setDistrictFilter('');
    setYearFilter('');
    setSearchQuery('');
    setPage(1);
  };

  // CSV Export utility
  const handleExportCSV = () => {
    if (!records.length) return;
    const headers = ["District", "Division", "Year", "Production_1000MT", "Wheat_Area_Sown_1000Ha", "Fert_Wheat_Nutrient_Tons", "Annual_Mean_Temp_C", "Annual_Rainfall_MM"];
    const rows = records.map(r => [
      r.district,
      r.division,
      r.year,
      r.production_1000mt ?? '',
      r.wheat_area_sown_1000ha ?? '',
      r.fert_wheat_nutrient_tons ?? '',
      r.annual_mean_temp_c ?? '',
      r.annual_rainfall_mm ?? ''
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `pacis_historical_data_page_${page}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <Database className="h-3.5 w-3.5" />
            <span>Master Dataset Repository</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Official Punjab Historical Records
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse, search, and export the official 479 district-year historical agricultural records (2008–2020).
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          disabled={loading || !records.length}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-bold shadow-xs transition"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Page to CSV</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          {/* Keyword Search */}
          <div className="lg:col-span-5 relative">
            <Search className="h-4 w-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by district or division..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* District Dropdown */}
          <div className="lg:col-span-3">
            <select
              value={districtFilter}
              onChange={(e) => { setDistrictFilter(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">All Districts ({districtsList.length || 37})</option>
              {districtsList.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Year Dropdown */}
          <div className="lg:col-span-2">
            <select
              value={yearFilter}
              onChange={(e) => { setYearFilter(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">All Years</option>
              {yearsList.map(y => (
                <option key={y} value={y}>Year {y}</option>
              ))}
            </select>
          </div>

          {/* Reset Action */}
          <div className="lg:col-span-2 flex items-center space-x-2">
            <button
              type="submit"
              className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
            >
              Filter
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset Filters"
              className="p-2 border border-slate-300 rounded-xl hover:bg-slate-100 text-slate-600 transition"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {loading ? (
          <LoadingSpinner message="Retrieving database records..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchRecords} />
        ) : records.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No records matched your search criteria. Try resetting the filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">District</th>
                  <th className="py-3 px-4">Division</th>
                  <th className="py-3 px-4">Year</th>
                  <th className="py-3 px-4 text-right">Production (1000 MT)</th>
                  <th className="py-3 px-4 text-right">Area Sown (1000 Ha)</th>
                  <th className="py-3 px-4 text-right">Fertilizer (Nutrient Tons)</th>
                  <th className="py-3 px-4 text-right">Annual Mean Temp (°C)</th>
                  <th className="py-3 px-4 text-right">Rainfall (mm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {records.map((r, i) => (
                  <tr key={`${r.district}-${r.year}-${i}`} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">{r.district}</td>
                    <td className="py-3 px-4 text-slate-500">{r.division}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">{r.year}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-emerald-800">
                      {r.production_1000mt !== null ? r.production_1000mt.toLocaleString() : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {r.wheat_area_sown_1000ha !== null ? r.wheat_area_sown_1000ha.toLocaleString() : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {r.fert_wheat_nutrient_tons !== null ? r.fert_wheat_nutrient_tons.toLocaleString() : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-amber-800">
                      {r.annual_mean_temp_c !== null ? `${r.annual_mean_temp_c}°` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-blue-800">
                      {r.annual_rainfall_mm !== null ? r.annual_rainfall_mm : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <strong className="text-slate-900 font-mono">{records.length}</strong> of{' '}
            <strong className="text-slate-900 font-mono">{totalRecords}</strong> total records
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page <= 1 || loading}
              className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 disabled:opacity-40 transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-semibold text-slate-700">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || loading}
              className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 disabled:opacity-40 transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
