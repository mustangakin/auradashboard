
import React from 'react';
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line } from 'recharts';
import { callVolumeData } from '../constants';

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-surface border border-brand-border p-3 rounded-md shadow-lg">
          <p className="font-bold text-brand-text-primary">{label}</p>
          <p className="text-sm text-blue-400">{`Total Calls: ${payload[0].value}`}</p>
          <p className="text-sm text-green-400">{`Successful Calls: ${payload[1].value}`}</p>
          <p className="text-sm text-brand-text-secondary">{`Success Rate: ${((payload[1].value / payload[0].value) * 100).toFixed(1)}%`}</p>
        </div>
      );
    }
    return null;
  };
  

const CallVolumeChart: React.FC = () => {
  return (
    <>
      <h3 className="text-lg font-semibold text-brand-text-primary mb-4">Call Volume & Success Rate</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={callVolumeData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2f2e38" />
            <XAxis dataKey="name" stroke="#9B9A9F" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" stroke="#9B9A9F" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="right" orientation="right" stroke="#9B9A9F" fontSize={12} tickLine={false} axisLine={false} domain={[0, 'dataMax + 50']} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{fontSize: "14px"}} />
            <Line yAxisId="left" type="monotone" dataKey="total" name="Total Calls" stroke="#60a5fa" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }}/>
            <Line yAxisId="left" type="monotone" dataKey="successful" name="Successful Calls" stroke="#4ade80" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default CallVolumeChart;
