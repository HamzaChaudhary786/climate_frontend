'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Sprout, 
  MapPin, 
  CloudSun, 
  TrendingUp, 
  Database, 
  Info,
  Wheat,
  Activity,
  Layers
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Wheat Prediction', href: '/predict', icon: Sprout, highlight: true },
  { name: 'District Analytics', href: '/district-analytics', icon: MapPin },
  { name: 'Climate Analytics', href: '/climate-analytics', icon: CloudSun },
  { name: 'Agri Insights', href: '/agricultural-insights', icon: TrendingUp },
  { name: 'Historical Data', href: '/historical-data', icon: Database },
  { name: 'About PACIS', href: '/about', icon: Info },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-200 flex flex-col shrink-0 min-h-screen">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center space-x-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
          <Wheat className="h-6 w-6" />
        </div>
        <div>
          <span className="font-bold text-lg tracking-tight text-white block">PACIS</span>
          <span className="text-[11px] text-emerald-400 font-medium tracking-wide uppercase block">Punjab Intelligence</span>
        </div>
      </div>

      {/* Model Spec Badge */}
      <div className="mx-4 my-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-medium text-slate-300">Model Engine</span>
        </div>
        <span className="text-[11px] font-mono bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-800">
          GBR R²: 0.96
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : item.highlight
                  ? 'text-emerald-300 hover:bg-emerald-950/40 hover:text-white'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-white' : item.highlight ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>{item.name}</span>
              {item.highlight && !isActive && (
                <span className="ml-auto text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">
                  AI
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Punjab Districts</span>
          <span className="font-semibold text-slate-200">37 Official</span>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
          <span>Benchmark Window</span>
          <span className="font-semibold text-slate-200">2008 – 2020</span>
        </div>
      </div>
    </aside>
  );
}
