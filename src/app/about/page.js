'use client';

import { 
  Wheat, 
  Cpu, 
  Database, 
  ShieldCheck, 
  CheckCircle, 
  Layers, 
  Terminal, 
  Server, 
  Globe 
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Wheat className="h-3.5 w-3.5" />
          <span>System Architecture & Technical Documentation</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          About PACIS Platform
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Punjab Agricultural & Climate Intelligence System (PACIS) — An enterprise-grade AI/ML intelligence platform for wheat production forecasting and agro-climate analytics.
        </p>
      </div>

      {/* Mission & Overview */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center">
          <ShieldCheck className="h-5 w-5 text-emerald-600 mr-2" />
          Platform Mission & Objectives
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          Punjab produces over 75% of Pakistan&apos;s wheat supply, making provincial harvest predictions central to national food security, grain procurement price fixing, and reserve logistics. 
          PACIS bridges official historical agricultural statistics with audited supervised machine learning models to provide transparent, interpretable, and reproducible district-level production forecasts.
        </p>
      </div>

      {/* Machine Learning Specifications */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <Cpu className="h-5 w-5 text-emerald-600 mr-2" />
            Machine Learning Model Architecture
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Empirically selected from comparative benchmarking against Random Forest and XGBoost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">Algorithm & Hyperparameters</span>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>Algorithm:</strong> Scikit-learn <code>GradientBoostingRegressor</code></li>
              <li>• <strong>Estimators (Trees):</strong> 150 boosting stages</li>
              <li>• <strong>Learning Rate:</strong> 0.05 (conservative shrinkage)</li>
              <li>• <strong>Max Tree Depth:</strong> 4 levels</li>
              <li>• <strong>Random Seed:</strong> 42 (fully reproducible)</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">Evaluation & Validation Benchmark</span>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>Primary Target:</strong> <code>District_Wheat_Production_1000MT</code></li>
              <li>• <strong>Holdout Test Year:</strong> 2016 Spatial Validation Split</li>
              <li>• <strong>Test R² Score:</strong> <strong className="text-emerald-700">0.9602</strong> (96.02% variance explained)</li>
              <li>• <strong>Test RMSE:</strong> <strong className="text-emerald-700">52.83</strong> thousand metric tons</li>
              <li>• <strong>Training R²:</strong> 0.9958 (RMSE: 16.80)</li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900 space-y-1">
          <span className="font-bold block">Target Variable Clarification:</span>
          <p className="leading-relaxed">
            The prediction target strictly represents <strong>District Total Wheat Production in 1000 Metric Tons</strong>, NOT wheat yield per hectare. 
            For instance, a prediction of 541.20 corresponds to 541,200 metric tons of wheat.
          </p>
        </div>
      </div>

      {/* Dataset & Spatial Features */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center">
          <Database className="h-5 w-5 text-emerald-600 mr-2" />
          Master Dataset & Spatial Feature Engineering
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          The PACIS training corpus was compiled from official Punjab crop reporting and climate monitoring databases, spanning 13 harvest seasons (2008–2020) across all 37 districts (5,772 raw monthly observations).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-1">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-800 block">51 Feature Inputs</span>
            <p className="text-slate-500 mt-1">15 core agricultural, climate, and macroeconomic indicators + 36 spatial district dummy columns.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-800 block">Attock Baseline</span>
            <p className="text-slate-500 mt-1">Attock serves as the unpenalized reference category (<code>drop_first=True</code>) when all 36 dummy variables equal 0.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-800 block">Shared Climate Context</span>
            <p className="text-slate-500 mt-1">Rainfall and temperature time-series are recorded as provincial indicators across 108 year-month groups.</p>
          </div>
        </div>
      </div>

      {/* Technology Stack & Production Topology */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center">
          <Server className="h-5 w-5 text-emerald-600 mr-2" />
          Production Technology Stack
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold">
              <Terminal className="h-4 w-4 text-emerald-600" />
              <span>Backend & Machine Learning API</span>
            </div>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>Framework:</strong> Python FastAPI + Uvicorn</li>
              <li>• <strong>Serialization:</strong> Joblib (model & feature order persistence)</li>
              <li>• <strong>Validation:</strong> Pydantic v2 (strict request validation)</li>
              <li>• <strong>Hosting Target:</strong> Render Cloud Web Service</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold">
              <Globe className="h-4 w-4 text-emerald-600" />
              <span>Frontend Intelligence Dashboard</span>
            </div>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>Framework:</strong> Next.js (App Router, JavaScript)</li>
              <li>• <strong>Styling:</strong> Tailwind CSS (Emerald & Slate Palette)</li>
              <li>• <strong>Visualization:</strong> Recharts Interactive Visualizations</li>
              <li>• <strong>Hosting Target:</strong> Vercel Platform</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
