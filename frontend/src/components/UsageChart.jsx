import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const UsageChart = ({ data, type = "line" }) => {
    if (!data || data.length === 0) return <div>No Data Available</div>;

    return (
        <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                {type === 'line' ? 'Consumption Trend' : 'Weekly Comparison'}
            </h3>
            <div style={{ flex: 1, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    {type === 'line' ? (
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                axisLine={false}
                                tickLine={false}
                                stroke="#e5e7eb"
                                minTickGap={30}
                            />
                            <YAxis
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                axisLine={false}
                                tickLine={false}
                                stroke="#e5e7eb"
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ color: '#1e6f42' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="usage"
                                stroke="var(--color-primary)"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{ r: 6, fill: "var(--color-primary)", stroke: "white", strokeWidth: 2 }}
                            />
                        </LineChart>
                    ) : (
                        <BarChart data={data.slice(-7)}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip cursor={{ fill: '#f4f9f6' }} />
                            <Bar dataKey="usage" fill="var(--color-primary-light)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default UsageChart;
