'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { 
  Sprout, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Sliders, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Info, 
  Wheat,
  RotateCcw
} from 'lucide-react';

const PUNJAB_DISTRICTS = [
  "Attock", "Bahawalnagar", "Bahawalpur", "Bhakkar", "Chakwal", "Chiniot",
  "D.G.Khan", "Faisalabad", "Gujranwala", "Gujrat", "Hafizabad", "Islamabad",
  "Jhang", "Jhelum", "Kasur", "Khanewal", "Khushab", "Lahore", "Layyah",
  "Lodhran", "Mandi Baha-ud-Din", "Mianwali", "Multan", "Muzaffargarh",
  "Nankana Sahib", "Narowal", "Okara", "Pakpattan", "Rahim Yar Khan",
  "Rajanpur", "Rawalpindi", "Sahiwal", "Sargodha", "Sheikhupura",
  "Sialkot", "T.T.Singh", "Vehari"
];

const PREDICTION_YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

export default function PredictPage() {
  const [district, setDistrict] = useState('Lahore');
  const [year, setYear] = useState(2021);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [fetchingFeatures, setFetchingFeatures] = useState(false);
  const [isHistoricalBaseline, setIsHistoricalBaseline] = useState(false);

  // Form input states
  const [formData, setFormData] = useState({
    production_lag_1: '',
    observed_annual_mean_temp_c: '',
    fert_wheat_nutrient_tons: '',
    punjab_wheat_area_sown_1000ha: '',
    cereal_yield_kg_per_ha: '',
    agri_forestry_value_added_pct_gdp: '',
    livestock_asses_1000: '',
    punjab_wheat_area_index: '',
  });

  // Result & UI states
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Fetch official indicators when district or year changes
  const loadOfficialFeatures = async (selectedDistrict, selectedYear) => {
    setFetchingFeatures(true);
    setError(null);
    try {
      const data = await api.getDistrictFeatures(selectedDistrict, selectedYear);
      const feat = data.features;
      setIsHistoricalBaseline(data.is_historical);
      setFormData({
        production_lag_1: feat.Production_Lag_1 ? feat.Production_Lag_1.toString() : '0',
        observed_annual_mean_temp_c: feat.Observed_Annual_Mean_Temp_C ? feat.Observed_Annual_Mean_Temp_C.toString() : '25.0',
        fert_wheat_nutrient_tons: feat.Fert_Wheat_Nutrient_Tons ? feat.Fert_Wheat_Nutrient_Tons.toString() : '2000',
        punjab_wheat_area_sown_1000ha: feat.Punjab_Wheat_Area_Sown_1000Ha ? feat.Punjab_Wheat_Area_Sown_1000Ha.toString() : '9200',
        cereal_yield_kg_per_ha: feat['Cereal yield (kg per hectare)'] ? feat['Cereal yield (kg per hectare)'].toString() : '2850',
        agri_forestry_value_added_pct_gdp: feat['Agriculture, forestry, and fishing, value added (% of GDP)'] ? feat['Agriculture, forestry, and fishing, value added (% of GDP)'].toString() : '23.5',
        livestock_asses_1000: feat.Livestock_Asses_1000 ? feat.Livestock_Asses_1000.toString() : '5000',
        punjab_wheat_area_index: feat.Punjab_Wheat_Area_Index ? feat.Punjab_Wheat_Area_Index.toString() : '104.0',
      });
    } catch (err) {
      console.error('Failed to load official features:', err);
    } finally {
      setFetchingFeatures(false);
    }
  };

  useEffect(() => {
    loadOfficialFeatures(district, year);
  }, [district, year]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const payload = {
      district,
      year: parseInt(year, 10),
      production_lag_1: formData.production_lag_1 !== '' ? parseFloat(formData.production_lag_1) : null,
      observed_annual_mean_temp_c: formData.observed_annual_mean_temp_c !== '' ? parseFloat(formData.observed_annual_mean_temp_c) : null,
      fert_wheat_nutrient_tons: formData.fert_wheat_nutrient_tons !== '' ? parseFloat(formData.fert_wheat_nutrient_tons) : null,
      punjab_wheat_area_sown_1000ha: formData.punjab_wheat_area_sown_1000ha !== '' ? parseFloat(formData.punjab_wheat_area_sown_1000ha) : null,
      cereal_yield_kg_per_ha: formData.cereal_yield_kg_per_ha !== '' ? parseFloat(formData.cereal_yield_kg_per_ha) : null,
      agri_forestry_value_added_pct_gdp: formData.agri_forestry_value_added_pct_gdp !== '' ? parseFloat(formData.agri_forestry_value_added_pct_gdp) : null,
      livestock_asses_1000: formData.livestock_asses_1000 !== '' ? parseFloat(formData.livestock_asses_1000) : null,
      punjab_wheat_area_index: formData.punjab_wheat_area_index !== '' ? parseFloat(formData.punjab_wheat_area_index) : null,
    };

    try {
      const response = await api.predictWheat(payload);
      if (response.success && response.prediction) {
        setResult(response.prediction);
      } else {
        setError('Prediction engine did not return a valid result.');
      }
    } catch (err) {
      setError(err.message || 'Error occurred while generating prediction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sprout className="h-3.5 w-3.5" />
          <span>Machine Learning Inference Engine</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          District Wheat Production Forecast
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">
          Generate high-accuracy wheat production forecasts for any Punjab district.
          Input values are auto-populated from official historical baselines with support for interactive climate/agricultural scenario testing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Prediction Form Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs">
          <form onSubmit={handlePredict} className="space-y-6">
            {/* Primary Controls: District & Year */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
                  <MapPin className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                  Target District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                >
                  {PUNJAB_DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
                  <Calendar className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                  Harvest / Crop Year
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value, 10))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                >
                  {PREDICTION_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y} {y <= 2020 ? '(Historical Benchmark)' : '(Future Forecast)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Official Baseline Information Badge */}
            <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-100 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  {fetchingFeatures ? (
                    'Retrieving verified official indicators...'
                  ) : isHistoricalBaseline ? (
                    <>Loaded official recorded indicators for <strong>{district} in {year}</strong>.</>
                  ) : (
                    <>Loaded latest baseline indicators for <strong>{district}</strong>.</>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => loadOfficialFeatures(district, year)}
                disabled={fetchingFeatures}
                className="text-emerald-700 font-bold hover:underline flex items-center space-x-1"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Key Model Features Inputs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center">
                  <Wheat className="h-3.5 w-3.5 mr-1 text-amber-600" />
                  Key Agricultural & Climate Predictors
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold flex items-center space-x-1"
                >
                  <Sliders className="h-3 w-3" />
                  <span>{showAdvanced ? 'Hide Advanced' : 'Show All Features'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Previous Year Production (Lag 1)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={formData.production_lag_1}
                      onChange={(e) => handleInputChange('production_lag_1', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400">1000 MT</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Annual Mean Temperature
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={formData.observed_annual_mean_temp_c}
                      onChange={(e) => handleInputChange('observed_annual_mean_temp_c', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400">°C</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Wheat Fertilizer Usage
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={formData.fert_wheat_nutrient_tons}
                      onChange={(e) => handleInputChange('fert_wheat_nutrient_tons', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400">Nutrient Tons</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Punjab Wheat Area Sown
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={formData.punjab_wheat_area_sown_1000ha}
                      onChange={(e) => handleInputChange('punjab_wheat_area_sown_1000ha', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400">1000 Ha</span>
                  </div>
                </div>
              </div>

              {/* Advanced Indicators Collapsible */}
              {showAdvanced && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Cereal Yield
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={formData.cereal_yield_kg_per_ha}
                        onChange={(e) => handleInputChange('cereal_yield_kg_per_ha', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900"
                      />
                      <span className="absolute right-3 top-2 text-[10px] text-slate-400">kg/ha</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Agriculture Value Added (% GDP)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={formData.agri_forestry_value_added_pct_gdp}
                        onChange={(e) => handleInputChange('agri_forestry_value_added_pct_gdp', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900"
                      />
                      <span className="absolute right-3 top-2 text-[10px] text-slate-400">%</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Livestock Asses
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={formData.livestock_asses_1000}
                        onChange={(e) => handleInputChange('livestock_asses_1000', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900"
                      />
                      <span className="absolute right-3 top-2 text-[10px] text-slate-400">1000</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Wheat Area Index
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={formData.punjab_wheat_area_index}
                        onChange={(e) => handleInputChange('punjab_wheat_area_index', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-medium text-slate-900"
                      />
                      <span className="absolute right-3 top-2 text-[10px] text-slate-400">Index</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            {/* Action Button */}
            <button
              type="submit"
              disabled={loading || fetchingFeatures}
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Running Gradient Boosting Inference...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Generate Wheat Prediction for {district}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Prediction Results & Explanation Card */}
        <div className="lg:col-span-5 space-y-6">
          {result ? (
            <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                ML Model Output
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Forecasted Wheat Production
                </span>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-4xl font-extrabold text-emerald-800 tracking-tight">
                    {result.predicted_production_1000mt.toLocaleString()}
                  </span>
                  <span className="text-sm font-bold text-slate-600">
                    {result.unit}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  Equivalent to <strong>{result.production_in_metric_tons?.toLocaleString()} Metric Tons</strong>
                </p>
              </div>

              {/* Target & District Metadata */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">District & Year</span>
                  <span className="font-bold text-slate-800">{result.district} ({result.year})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Model Target Variable</span>
                  <span className="font-bold text-slate-800">Total Production (1000 MT)</span>
                </div>
              </div>

              {/* Historical Validation / Deviation (if available) */}
              {result.historical_actual_1000mt !== null && (
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Official Recorded Production:</span>
                    <strong className="text-slate-900 font-mono">{result.historical_actual_1000mt.toLocaleString()} 1000 MT</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Model Variance (Delta):</span>
                    <span className={`font-mono font-bold ${result.comparison_delta_1000mt >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {result.comparison_delta_1000mt >= 0 ? `+${result.comparison_delta_1000mt}` : result.comparison_delta_1000mt} 1000 MT ({result.comparison_pct}%)
                    </span>
                  </div>
                </div>
              )}

              {/* Domain Explanation */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 block">Analytical Intelligence Summary</span>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {result.explanation}
                </p>
              </div>

              {/* Features Used Transparency Table */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Features Transmitted to Gradient Boosting Engine</span>
                <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-100 text-xs divide-y divide-slate-100">
                  {Object.entries(result.features_used || {}).map(([key, val]) => (
                    <div key={key} className="flex justify-between p-2 px-3 hover:bg-slate-50">
                      <span className="text-slate-600 truncate pr-2">{key}</span>
                      <span className="font-mono font-semibold text-slate-900">{typeof val === 'number' ? val.toLocaleString() : val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                <Sprout className="h-6 w-6" />
              </div>
              <h4 className="text-base font-bold text-slate-800">Awaiting Prediction Request</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Select a target district and crop year, review the auto-retrieved baseline indicators, and click &ldquo;Generate Wheat Prediction&rdquo; to execute inference.
              </p>
            </div>
          )}

          {/* Technical Note Callout */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs space-y-1">
            <div className="flex items-center space-x-1 font-bold">
              <Info className="h-3.5 w-3.5 text-amber-700" />
              <span>Target Definition Notice</span>
            </div>
            <p className="text-[11px] text-amber-800/90 leading-normal">
              Predictions represent <strong>Total Wheat Production in 1000 Metric Tons</strong>, not yield per hectare. 
              The Gradient Boosting Regressor retains strict feature order and one-hot spatial baseline awareness (with Attock as the unpenalized reference district).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
