'use client';

import { 
  TrendingUp, 
  Wheat, 
  Droplet, 
  BarChart3, 
  Lightbulb, 
  ShieldCheck, 
  Layers,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const FEATURE_IMPORTANCES = [
  { feature: 'Production_Lag_1 (Prior Season District Output)', importance: 0.642, category: 'Historical Spatial Baseline' },
  { feature: 'Punjab_Wheat_Area_Sown_1000Ha', importance: 0.118, category: 'Acreage Dynamics' },
  { feature: 'Fert_Wheat_Nutrient_Tons', importance: 0.084, category: 'Agronomic Input' },
  { feature: 'Cereal yield (kg per hectare)', importance: 0.051, category: 'Productivity' },
  { feature: 'Observed_Annual_Mean_Temp_C', importance: 0.038, category: 'Climatic Driver' },
  { feature: 'District Spatial Fixed Effects (Dummies)', importance: 0.032, category: 'Geographic Infrastructure' },
  { feature: 'Agriculture Value Added (% of GDP)', importance: 0.019, category: 'Macroeconomic' },
  { feature: 'Livestock Asses & Horses Population', importance: 0.016, category: 'Rural Mechanization' },
];

export default function AgriculturalInsightsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Crop Intelligence & Machine Learning Interpretability</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Punjab Agricultural Insights
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">
          Analytical evaluation of the key drivers shaping wheat output in Punjab, derived from empirical feature importance analysis of the Gradient Boosting Regressor.
        </p>
      </div>

      {/* Model Feature Importance Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Empirical Feature Importance Ranking</h3>
            <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded">
              GradientBoostingRegressor (150 Estimators)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Gini importance / mean decrease in impurity across all decision trees in the ensemble.
          </p>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={FEATURE_IMPORTANCES}
              margin={{ top: 10, right: 30, left: 160, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 0.7]} stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
              <YAxis type="category" dataKey="feature" stroke="#334155" fontSize={10} width={160} />
              <Tooltip formatter={(v) => [`${(v * 100).toFixed(1)}%`, 'Relative Weight']} />
              <Bar dataKey="importance" fill="#059669" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="p-3 w-fit rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
            <Wheat className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900">Historical Lag Dominance</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Prior season output (<code>Production_Lag_1</code>) contributes <strong>64.2%</strong> of model decision weight. 
            This reflects strong structural path dependence: canal irrigation networks, soil salinity profiles, and farm land allocation change incrementally over decades.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="p-3 w-fit rounded-xl bg-amber-50 text-amber-700 border border-amber-100">
            <Droplet className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900">Fertilizer Supply Dynamics</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Total nutrient tons of fertilizer applied to wheat (<code>Fert_Wheat_Nutrient_Tons</code>) ranks as the 3rd most critical indicator. 
            Balanced N:P:K applications during the first irrigation (crown root initiation) remain the chief determinant of tillering density.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="p-3 w-fit rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
            <Layers className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900">Spatial Baseline Awareness</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            By encoding the 37 districts with one-hot spatial dummies, the algorithm captures district-specific geographic advantages (e.g. fertile Indus basin alluvial soils in Bahawalnagar and Faisalabad vs rainfed Barani soils in Attock and Chakwal).
          </p>
        </div>
      </div>

      {/* Policy & Strategic Recommendations */}
      <div className="bg-slate-900 rounded-2xl p-7 text-white shadow-md space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Strategic Recommendations for Punjab Agriculture
          </span>
          <h3 className="text-xl font-bold text-white mt-1">
            Data-Driven Interventions for Provincial Food Security
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1.5">
            <h5 className="font-bold text-white flex items-center">
              <ShieldCheck className="h-4 w-4 text-emerald-400 mr-1.5" />
              Terminal Heat Risk Mitigation
            </h5>
            <p className="leading-relaxed">
              Promote heat-tolerant wheat cultivars (e.g., Akbar-2019, Dilkash-2020) in southern Punjab divisions (Bahawalpur, Multan, D.G. Khan) where temperatures during March grain filling spike above 30°C.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1.5">
            <h5 className="font-bold text-white flex items-center">
              <Lightbulb className="h-4 w-4 text-amber-400 mr-1.5" />
              Targeted Input Delivery
            </h5>
            <p className="leading-relaxed">
              Deploy subsidized Diammonium Phosphate (DAP) and Urea prioritized for high-lag elasticity districts (Rahim Yar Khan, Faisalabad) where fertilizer availability directly buffers annual harvest variations.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/predict"
            className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
          >
            <span>Simulate custom fertilizer or temperature scenarios on the Prediction Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
