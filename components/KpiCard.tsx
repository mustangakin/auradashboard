
import React from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ArrowUp, ArrowDown } from './icons/NavIcons';

interface KpiCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  data: { v: number }[];
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, changeType, data }) => {
  const isPositive = change.startsWith('+');
  const color = changeType === 'positive' ? (isPositive ? 'text-green-400' : 'text-red-400') : (isPositive ? 'text-red-400' : 'text-green-400');
  const icon = changeType === 'positive' ? (isPositive ? <ArrowUp /> : <ArrowDown />) : (isPositive ? <ArrowDown /> : <ArrowUp />);
  const gradientColor = changeType === 'positive' ? (isPositive ? '#34d399' : '#f87171') : (isPositive ? '#f87171' : '#34d399');


  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-4 flex flex-col justify-between h-40">
      <div>
        <p className="text-sm text-brand-text-secondary font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold text-brand-text-primary">{value}</p>
      </div>
      <div className="flex justify-between items-end">
        <div className={`flex items-center text-sm font-medium ${color}`}>
          {icon}
          <span>{change}</span>
        </div>
        <div className="w-24 h-10">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={`color-${gradientColor}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={gradientColor} stopOpacity={0.4}/>
                        <stop offset="95%" stopColor={gradientColor} stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke={gradientColor} strokeWidth={2} fillOpacity={1} fill={`url(#color-${gradientColor})`} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default KpiCard;
