import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

interface LineConfig {
    key: string;
    color: string;
    name: string;
    yAxisId?: 'left' | 'right';
}

interface LineChartComponentProps<T> {
  data: T[];
  lines: LineConfig[];
  xAxisKey: string;
}

const LineChartComponent = <T,>(
    { data, lines, xAxisKey }: LineChartComponentProps<T>
) => {
  const hasRightAxis = lines.some(line => line.yAxisId === 'right');
  
  const leftAxisColor = lines.find(l => !l.yAxisId || l.yAxisId === 'left')?.color || '#94a3b8';
  const rightAxisColor = lines.find(l => l.yAxisId === 'right')?.color || '#94a3b8';

  const [activeLines, setActiveLines] = useState<string[]>(lines.map(l => l.key));

  const handleLegendClick = (payload: { dataKey: string }) => {
    const { dataKey } = payload;
    setActiveLines(prevActiveLines => {
      if (prevActiveLines.includes(dataKey)) {
        return prevActiveLines.filter(key => key !== dataKey);
      } else {
        return [...prevActiveLines, dataKey];
      }
    });
  };

  const renderCustomLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="recharts-default-legend" style={{ margin: 0, padding: 0, textAlign: 'center' }}>
        {payload.map((entry: any, index: number) => {
          if (payload.findIndex((e: any) => e.dataKey === entry.dataKey) !== index) {
              return null;
          }
          const { dataKey, value, color } = entry;
          const isHidden = !activeLines.includes(dataKey);
          
          return (
            <li 
              key={`legend-item-${index}`} 
              onClick={() => handleLegendClick({ dataKey })}
              style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer', color: isHidden ? '#ccc' : color }}
            >
              <svg width="14" height="14" viewBox="0 0 32 32" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
                <rect width="32" height="32" fill={isHidden ? '#ccc' : color} rx="2" ry="2" />
              </svg>
              <span>{value}</span>
            </li>
          );
        })}
      </ul>
    );
  };
  
  // ✅ Had la fonction jdid li katgeneri tooltip wa7da
  const renderTooltipContent = (props: any) => {
    const { payload } = props;
    if (!payload || payload.length === 0) {
      return null;
    }

    const uniquePayload = payload.filter((item: any, index: number, self: any) => 
      index === self.findIndex((t: any) => (
        t.dataKey === item.dataKey
      ))
    );

    return (
      <div style={{
        backgroundColor: 'rgba(30, 41, 59, 0.9)', 
        borderColor: '#475569',
        borderRadius: '0.5rem',
        padding: '10px'
      }}>
        <p className="label" style={{ color: '#f1f5f9' }}>{props.label}</p>
        {uniquePayload.map((entry: any, index: number) => (
          <p key={`tooltip-${index}`} style={{ color: entry.color, margin: '5px 0' }}>
            {`${entry.name}: ${entry.value.toFixed(2)}`}
          </p>
        ))}
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 5,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
        <XAxis dataKey={xAxisKey} tick={{ fill: '#94a3b8' }} fontSize={12} />
        
        <YAxis 
            yAxisId="left" 
            orientation="left" 
            tick={{ fill: leftAxisColor }} 
            stroke={leftAxisColor}
            fontSize={12} 
        />
        
        {hasRightAxis && (
            <YAxis 
                yAxisId="right" 
                orientation="right" 
                tick={{ fill: rightAxisColor }} 
                stroke={rightAxisColor}
                fontSize={12} 
            />
        )}
        
        {/* ✅ Derna l'Tooltip personnalisée */}
        <Tooltip
          content={renderTooltipContent}
          contentStyle={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.9)', 
            borderColor: '#475569',
            borderRadius: '0.5rem',
          }}
          labelStyle={{ color: '#f1f5f9' }}
        />
        <Legend onClick={handleLegendClick} content={renderCustomLegend} />

        {lines.map((line) => (
          <React.Fragment key={line.key}>
            <Area 
                type="monotone" 
                dataKey={line.key}
                stroke={line.color}
                fill={line.color}
                fillOpacity={0.2}
                yAxisId={line.yAxisId || 'left'}
                hide={!activeLines.includes(line.key)}
                name={line.name}
            />
            <Line 
              type="monotone" 
              dataKey={line.key} 
              name={line.name} 
              stroke={line.color} 
              strokeWidth={2} 
              dot={false}
              yAxisId={line.yAxisId || 'left'} 
              hide={!activeLines.includes(line.key)}
            />
          </React.Fragment>
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;