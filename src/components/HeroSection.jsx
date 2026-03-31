import React from 'react';
import Navbar from './Navbar';
import { ChevronDown, DashboardIcon, AnalyticsIcon, UsersIcon, WalletIcon, CalendarIcon, SettingsIcon } from './Icons';

// ─── Mini Charts ─────────────────────────────────────────────────────────────

const AreaChart = () => {
  const points = [
    [0, 80], [30, 60], [60, 70], [90, 30], [120, 50], [150, 20],
    [180, 40], [210, 15], [240, 35], [270, 45], [300, 10], [330, 25],
    [360, 30], [390, 55], [420, 20], [450, 35], [480, 45], [510, 15],
    [540, 40], [570, 25], [600, 50], [630, 20], [660, 30], [690, 40],
  ];
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${line} L690,100 L0,100 Z`;
  return (
    <svg viewBox="0 0 700 100" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7b39fc" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#7b39fc" stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      <path d={area} fill="url(#chartGrad)"/>
      <path d={line} fill="none" stroke="#7b39fc" strokeWidth="2"/>
    </svg>
  );
};

const BarChart = () => {
  const bars = [35, 55, 45, 70, 60, 80, 50, 65, 75, 40, 85, 55];
  return (
    <svg viewBox="0 0 240 80" className="w-full h-full" preserveAspectRatio="none">
      {bars.map((h, i) => (
        <rect key={i} x={i * 20} y={80 - h} width="14" height={h} rx="2" fill={i === 5 ? '#7b39fc' : '#2d2650'}/>
      ))}
    </svg>
  );
};

// ─── Hero Content ─────────────────────────────────────────────────────────────

const HeroContent = () => (
  <div className="relative z-10 flex flex-col items-center text-center mt-32 px-6">
    <div className="glass-pill flex items-center gap-2 px-2 h-[38px] mb-8">
      <span className="bg-[#7b39fc] text-white font-cabin font-medium text-[12px] rounded-[6px] px-2 py-0.5">New</span>
      <span className="font-cabin font-medium text-[14px] text-white pr-2">Say Hello to Datacore v3.2</span>
    </div>

    <h1 className="font-instrument text-white text-5xl md:text-[96px] max-w-[900px]" style={{ lineHeight: 1.05 }}>
      Book your perfect stay instantly{' '}
      <span className="font-instrument" style={{ fontStyle: 'italic', letterSpacing: '0.01em' }}>and</span>{' '}
      hassle‑free
    </h1>

    <p className="font-inter font-normal text-[18px] text-white/70 mt-6 max-w-[662px] leading-relaxed">
      Discover handpicked hotels, resorts, and stays across your favorite destinations.
      Enjoy exclusive deals, fast booking, and 24/7 support.
    </p>

    <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
      <button className="font-cabin font-medium text-[16px] text-white bg-[#7b39fc] rounded-[10px]
                   px-7 py-3.5 hover:bg-[#6a2ef0] transition-colors duration-200
                   shadow-[0_6px_28px_rgba(123,57,252,0.4)] cursor-pointer">
        Book a Free Demo
      </button>
      <button className="font-cabin font-medium text-[16px] text-[#f6f7f9] bg-[#2b2344] rounded-[10px]
                   px-7 py-3.5 hover:bg-[#382f57] transition-colors duration-200
                   shadow-[0_4px_18px_rgba(0,0,0,0.3)] cursor-pointer">
        Get Started Now
      </button>
    </div>
  </div>
);

// ─── Dashboard Preview ───────────────────────────────────────────────────────

const DashboardPreview = () => {
  const sidebarItems = [
    { icon: <DashboardIcon />, label: 'Dashboard', active: true },
    { icon: <AnalyticsIcon />, label: 'Analytics', active: false },
    { icon: <UsersIcon />, label: 'Customers', active: false },
    { icon: <WalletIcon />, label: 'Billing', active: false },
    { icon: <CalendarIcon />, label: 'Schedule', active: false },
    { icon: <SettingsIcon />, label: 'Settings', active: false },
  ];

  const statCards = [
    { label: 'Total Revenue', value: '$48,250', change: '+12.5%', up: true },
    { label: 'Active Bookings', value: '1,284', change: '+8.2%', up: true },
    { label: 'Customer Rating', value: '4.92', change: '+0.3%', up: true },
    { label: 'Conversion Rate', value: '3.24%', change: '-1.1%', up: false },
  ];

  const tableRows = [
    { id: '#B-4821', guest: 'Sarah Mitchell', room: 'Deluxe Suite', checkIn: 'Mar 28, 2026', status: 'Confirmed', amount: '$450' },
    { id: '#B-4820', guest: 'James Rodriguez', room: 'Ocean View', checkIn: 'Mar 27, 2026', status: 'Pending', amount: '$320' },
    { id: '#B-4819', guest: 'Emily Chen', room: 'Penthouse', checkIn: 'Mar 26, 2026', status: 'Confirmed', amount: '$890' },
    { id: '#B-4818', guest: 'Michael Park', room: 'Standard', checkIn: 'Mar 25, 2026', status: 'Completed', amount: '$180' },
    { id: '#B-4817', guest: 'Lisa Thompson', room: 'Family Suite', checkIn: 'Mar 24, 2026', status: 'Confirmed', amount: '$560' },
  ];

  const statusColor = (s) => {
    if (s === 'Confirmed') return 'bg-emerald-500/15 text-emerald-400';
    if (s === 'Pending') return 'bg-amber-500/15 text-amber-400';
    return 'bg-blue-500/15 text-blue-400';
  };

  return (
    <div className="relative z-10 w-full flex justify-center px-4 md:px-10 -mt-4 md:mt-8 pb-4">
      <div className="dashboard-frame w-full max-w-[1100px] rounded-xl overflow-hidden border border-white/[0.08]
                      shadow-[0_32px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(123,57,252,0.08)]">
        <div className="flex h-[520px] md:h-[540px] bg-[#0c0a14]">

          {/* Sidebar */}
          <div className="hidden md:flex flex-col w-[200px] bg-[#0f0d18] border-r border-white/[0.06] py-4 px-3 shrink-0">
            <div className="flex items-center gap-2 px-2 mb-6">
              <div className="w-7 h-7 rounded-lg bg-[#7b39fc] flex items-center justify-center">
                <span className="text-white font-manrope font-bold text-[11px]">D</span>
              </div>
              <span className="font-manrope font-semibold text-white/90 text-[13px]">Datacore</span>
            </div>
            <div className="flex flex-col gap-1">
              {sidebarItems.map((item) => (
                <div key={item.label}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-inter transition-colors
                    ${item.active ? 'bg-[#7b39fc]/15 text-[#a78bfa]' : 'text-white/40 hover:text-white/60 hover:bg-white/[0.03]'}`}>
                  {item.icon}{item.label}
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 px-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7b39fc] to-[#a855f7] flex items-center justify-center">
                  <span className="text-white text-[10px] font-semibold">JD</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/80 text-[11px] font-inter font-medium">John Doe</span>
                  <span className="text-white/30 text-[10px] font-inter">Admin</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-white/[0.06]">
              <div>
                <h2 className="font-manrope font-semibold text-white text-[15px]">Dashboard Overview</h2>
                <p className="font-inter text-white/30 text-[11px] mt-0.5">Welcome back, John</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                  <span className="text-white/25 text-[11px] font-inter">Search...</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {statCards.map((card) => (
                  <div key={card.label} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3.5">
                    <p className="font-inter text-white/35 text-[11px] mb-1">{card.label}</p>
                    <p className="font-manrope font-bold text-white text-[20px] md:text-[22px] leading-none">{card.value}</p>
                    <span className={`inline-block mt-1.5 text-[10px] font-inter font-medium px-1.5 py-0.5 rounded-md
                      ${card.up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                      {card.change}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-inter text-white/80 text-[13px] font-medium">Revenue Overview</p>
                      <p className="font-inter text-white/30 text-[10px] mt-0.5">Last 30 days</p>
                    </div>
                    <div className="flex items-center gap-1 bg-white/[0.05] rounded-lg px-2 py-1">
                      <span className="text-white/40 text-[10px] font-inter">Monthly</span>
                      <ChevronDown stroke="rgba(255,255,255,0.4)" />
                    </div>
                  </div>
                  <div className="h-[90px]"><AreaChart /></div>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-inter text-white/80 text-[13px] font-medium">Bookings</p>
                    <span className="text-[#7b39fc] text-[10px] font-inter font-medium">+24%</span>
                  </div>
                  <div className="h-[90px]"><BarChart /></div>
                </div>
              </div>

              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                  <p className="font-inter text-white/80 text-[13px] font-medium">Recent Bookings</p>
                  <button className="text-[#7b39fc] text-[11px] font-inter font-medium hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/[0.06]">
                        {['Booking', 'Guest', 'Room', 'Check-in', 'Status', 'Amount'].map((h, i) => (
                          <th key={h} className={`text-${i === 5 ? 'right' : 'left'} text-white/25 text-[10px] font-inter font-medium px-4 py-2.5 uppercase tracking-wider
                            ${(h === 'Room' || h === 'Check-in') ? 'hidden md:table-cell' : ''}`}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map((row) => (
                        <tr key={row.id} className="border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 text-white/50 text-[11px] font-inter font-mono">{row.id}</td>
                          <td className="px-4 py-2.5 text-white/80 text-[11px] font-inter font-medium">{row.guest}</td>
                          <td className="px-4 py-2.5 text-white/40 text-[11px] font-inter hidden md:table-cell">{row.room}</td>
                          <td className="px-4 py-2.5 text-white/40 text-[11px] font-inter hidden md:table-cell">{row.checkIn}</td>
                          <td className="px-4 py-2.5">
                            <span className={`text-[10px] font-inter font-medium px-2 py-0.5 rounded-full ${statusColor(row.status)}`}>{row.status}</span>
                          </td>
                          <td className="px-4 py-2.5 text-right text-white/70 text-[12px] font-inter font-semibold">{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Hero Section ─────────────────────────────────────────────────────────────

const HeroSection = () => (
  <section className="relative w-full overflow-hidden flex flex-col pb-16" style={{ minHeight: '100vh' }}>
    <video
      className="absolute inset-0 w-full h-full object-cover"
      src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4"
      autoPlay loop muted playsInline preload="auto"
    />
    <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#08060e] to-transparent z-[1] pointer-events-none" />
    <Navbar />
    <HeroContent />
    <DashboardPreview />
  </section>
);

export default HeroSection;
