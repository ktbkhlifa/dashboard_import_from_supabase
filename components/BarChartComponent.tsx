
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface BarData {
  name: string;
  value: number;
}

interface BarChartComponentProps {
  data: BarData[];
  colors: string[];
}

const BarChartComponent: React.FC<BarChartComponentProps> = ({ data, colors }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
        <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} fontSize={12} />
        <YAxis tick={{ fill: '#94a3b8' }} fontSize={12}/>
        <Tooltip
          contentStyle={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.9)', 
            borderColor: '#475569',
            borderRadius: '0.5rem',
           }}
           cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
        />
        <Bar dataKey="value" name="DLI (mol/m²/d)">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
