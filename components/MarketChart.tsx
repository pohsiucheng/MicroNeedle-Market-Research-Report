
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Company } from '../types';

interface Props {
  companies: Company[];
}

const MarketChart: React.FC<Props> = ({ companies }) => {
  const barData = companies.slice(0, 10).map(c => ({
    name: c.name.split(' (')[0],
    revenue: c.revenue,
    color: '#1E3A8A'
  })).sort((a, b) => b.revenue - a.revenue);

  const pieData = companies.map(c => ({
    name: c.name.split(' (')[0],
    value: c.marketShare
  }));

  const COLORS = ['#1E3A8A', '#10B981', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F43F5E', '#F59E0B', '#10B981', '#94A3B8'];

  return (
    <div id="market-stats" className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-16 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div>
        <h3 className="text-xl font-bold text-deep-blue mb-6">Market Revenue Overview (Million USD)</h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical" margin={{ left: 40, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} style={{ fontSize: '12px' }} />
              <Tooltip 
                cursor={{ fill: '#f3f4f6' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="revenue" fill="#1E3A8A" radius={[0, 4, 4, 0]} barSize={25} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-deep-blue mb-6">Global Market Share Distribution (%)</h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MarketChart;
