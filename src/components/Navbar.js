'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Activity, Sprout, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Navbar({ title = 'Punjab Agricultural & Climate Intelligence System', subtitle = 'Enterprise Agro-Climate Analytics & Wheat Prediction Platform' }) {
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    let isMounted = true;
    api.checkHealth()
      .then((data) => {
        if (isMounted) {
          setBackendStatus(data.status === 'healthy' ? 'online' : 'degraded');
        }
      })
      .catch(() => {
        if (isMounted) {
          setBackendStatus('offline');
        }
      });
    return () => { isMounted = false; };
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div>
        <h1 className="text-lg font-bold text-slate-800 tracking-tight leading-none">{title}</h1>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>

      <div className="flex items-center space-x-3">
        {/* Backend Status Indicator */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-slate-50">
          {backendStatus === 'online' ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-slate-700">API: <strong className="text-emerald-700">Online</strong></span>
            </>
          ) : backendStatus === 'checking' ? (
            <>
              <Activity className="h-3.5 w-3.5 text-amber-500 animate-spin" />
              <span className="text-slate-500">Checking...</span>
            </>
          ) : (
            <>
              <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
              <span className="text-slate-700">API: <strong className="text-rose-600">Offline</strong></span>
            </>
          )}
        </div>

        {/* Quick Predict CTA */}
        <Link
          href="/predict"
          className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition"
        >
          <Sprout className="h-4 w-4" />
          <span>New Prediction</span>
        </Link>
      </div>
    </header>
  );
}
