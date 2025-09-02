
import React from 'react';
import { KPI } from '../types';

interface KPICardProps {
  kpi: KPI;
}

const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md flex items-center space-x-4">
      <div className={`p-3 rounded-full ${kpi.color}`}>
        {kpi.icon}
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{kpi.title}</p>
        <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{kpi.value}</p>
      </div>
    </div>
  );
};

export default KPICard;
