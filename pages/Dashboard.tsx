import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Clock, FileCheck, Shield, TrendingUp } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: string | number; icon: any; color: string; textColor?: string }> = ({ title, value, icon: Icon, color, textColor = 'text-white' }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <h3 className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} shadow-lg shadow-gray-200 dark:shadow-none`}>
        <Icon className={`w-6 h-6 ${textColor}`} />
      </div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const { stats, dailyStats, personas, theme } = useApp();

  // Prepare data for charts from real dailyStats
  const chartData = dailyStats.map(stat => ({
    name: new Date(stat.date).toLocaleDateString('en-US', { weekday: 'short' }),
    forms: stat.formsFilled,
    minutes: stat.timeSavedMinutes
  }));

  const gridColor = theme === 'dark' ? '#27272a' : '#f3f4f6';
  const textColor = theme === 'dark' ? '#9ca3af' : '#9ca3af';
  const tooltipBg = theme === 'dark' ? '#18181b' : '#ffffff';
  const tooltipBorder = theme === 'dark' ? '#27272a' : '#f3f4f6';
  const tooltipText = theme === 'dark' ? '#f9fafb' : '#111827';

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Welcome back! Here's how FormGenius is saving you time.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Total Forms Filled" 
          value={stats.formsFilled} 
          icon={FileCheck} 
          color="bg-brand-400"
          textColor="text-black"
        />
        <StatCard 
          title="Time Saved" 
          value={`${Math.floor(stats.timeSavedMinutes / 60)}h ${stats.timeSavedMinutes % 60}m`} 
          icon={Clock} 
          color="bg-gray-900 dark:bg-gray-700" 
        />
        <StatCard 
          title="Active Personas" 
          value={personas.length} 
          icon={TrendingUp} 
          color="bg-gray-900 dark:bg-gray-700" 
        />
        <StatCard 
          title="Privacy Score" 
          value="100%" 
          icon={Shield} 
          color="bg-gray-900 dark:bg-gray-700" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1 */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Weekly Activity (Forms)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: textColor}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: textColor}} />
                <Tooltip 
                  cursor={{fill: theme === 'dark' ? '#27272a' : '#f3f4f6'}}
                  contentStyle={{
                    borderRadius: '8px', 
                    border: `1px solid ${tooltipBorder}`, 
                    backgroundColor: tooltipBg,
                    color: tooltipText,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{ color: tooltipText }}
                />
                <Bar dataKey="forms" fill="#FACC15" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Time Saved (Minutes)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: textColor}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: textColor}} />
                <Tooltip 
                  contentStyle={{
                    borderRadius: '8px', 
                    border: `1px solid ${tooltipBorder}`, 
                    backgroundColor: tooltipBg,
                    color: tooltipText,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{ color: tooltipText }}
                />
                <Line 
                  type="monotone" 
                  dataKey="minutes" 
                  stroke="#EAB308" 
                  strokeWidth={3} 
                  dot={{r: 4, fill: '#EAB308', strokeWidth: 0}} 
                  activeDot={{r: 6, strokeWidth: 0}} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
