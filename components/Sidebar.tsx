
import React from 'react';
import { Rocket, BarChart, Sliders, CreditCard } from './icons/NavIcons';

const FlagIQLogo: React.FC = () => (
    <div className="flex items-center gap-3 px-4">
        <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 86L22 14" stroke="#F3F3F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 14C22 14 28.5 10 35 14C41.5 18 48 22 54.5 22C61 22 67.5 20 74 22C80.5 24 85 28 85 28V60C85 60 80.5 64 74 60C67.5 56 61 52 54.5 52C48 52 41.5 56 35 52C28.5 48 22 44 22 44" fill="#E53935"/>
            <path d="M40 28V46" stroke="#F3F3F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 37H55" stroke="#F3F3F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M55 37L75 28" stroke="#F3F3F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M55 37L75 46" stroke="#F3F3F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="36" cy="28" r="4" fill="#F3F3F6"/>
            <circle cx="80" cy="28" r="4" fill="#F3F3F6"/>
            <circle cx="80" cy="46" r="4" fill="#F3F3F6"/>
            <circle cx="36" cy="46" r="4" fill="#F3F3F6"/>
        </svg>
        <span className="text-xl font-bold text-brand-text-primary">FlagIQ</span>
    </div>
);

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <a href="#" className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${active ? 'bg-brand-accent text-white' : 'text-brand-text-secondary hover:bg-brand-surface hover:text-brand-text-primary'}`}>
    {icon}
    <span>{label}</span>
  </a>
);

const UserProfile: React.FC = () => (
    <div className="flex items-center gap-3 p-3">
        <div className="w-10 h-10 rounded-full bg-indigo-300 flex items-center justify-center font-bold text-indigo-800">
            JD
        </div>
        <div className="flex-1">
            <p className="text-sm font-semibold text-brand-text-primary">John Doe</p>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <p className="text-xs text-brand-text-secondary">Online</p>
            </div>
        </div>
    </div>
);


const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-brand-bg border-r border-brand-border p-4">
      <div className="flex-1">
        <div className="mb-8">
            <FlagIQLogo />
        </div>
        <nav className="flex flex-col gap-2">
            <NavItem icon={<Rocket />} label="Mission Control" active />
            <NavItem icon={<BarChart />} label="Call Analytics" />
            <NavItem icon={<Sliders />} label="Agent Configuration" />
            <NavItem icon={<CreditCard />} label="Billing" />
        </nav>
      </div>
      <div className="mt-auto">
        <UserProfile />
      </div>
    </aside>
  );
};

export default Sidebar;
