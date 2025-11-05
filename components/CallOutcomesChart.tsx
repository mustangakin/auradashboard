
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { callOutcomesData } from '../constants';

const CallOutcomesChart: React.FC = () => {
    const totalCalls = 1482;

    return (
        <>
            <h3 className="text-lg font-semibold text-brand-text-primary mb-4">Call Outcomes</h3>
            <div className="h-72 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={callOutcomesData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                            nameKey="name"
                        >
                            {callOutcomesData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                            ))}
                        </Pie>
                         <Legend 
                            verticalAlign="bottom" 
                            align="center" 
                            iconSize={8}
                            wrapperStyle={{fontSize: "12px", paddingTop: "20px"}}
                            formatter={(value, entry) => <span className="text-brand-text-secondary">{value} ({entry.payload.value}%)</span>}
                         />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <p className="text-3xl font-bold text-brand-text-primary">{totalCalls}</p>
                        <p className="text-sm text-brand-text-secondary">Total Calls</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CallOutcomesChart;
