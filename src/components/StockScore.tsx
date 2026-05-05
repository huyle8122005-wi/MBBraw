import React from 'react';
import mbbData from '../data/mbb_data.json';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export const StockScore: React.FC = () => {
  const scoring = mbbData.scoring;
  
  const chartData = [
    { subject: 'Tăng trưởng', A: scoring.breakdown.growth, fullMark: 25 },
    { subject: 'Sinh lời', A: scoring.breakdown.profitability, fullMark: 25 },
    { subject: 'Rủi ro', A: 25 - scoring.breakdown.risk, fullMark: 25 },
    { subject: 'Định giá', A: scoring.breakdown.valuation, fullMark: 25 },
  ];

  return (
    <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-8 items-center">
      <div className="flex-1">
        <h2 className="text-textMuted font-bold mb-4 uppercase tracking-wider text-sm">Hệ thống chấm điểm AI</h2>
        <div className="flex items-end gap-4 mb-6">
          <div className="text-7xl font-black text-textMain leading-none tracking-tighter">
            {scoring.score}
          </div>
          <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-xl text-sm font-black border border-primary/20 mb-2 shadow-sm">
            {scoring.rating}
          </div>
        </div>
        <p className="text-textMuted text-base leading-relaxed mb-4">
          {scoring.summary}
        </p>
      </div>
      
      <div className="flex-1 h-64 w-full md:h-auto min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 13, fontWeight: 600 }} />
            <PolarRadiusAxis angle={30} domain={[0, 25]} hide />
            <Radar name="Score" dataKey="A" stroke="#005BAC" fill="#005BAC" fillOpacity={0.5} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
