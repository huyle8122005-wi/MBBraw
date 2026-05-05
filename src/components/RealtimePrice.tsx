import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

interface RealtimePriceProps {
  onPriceChange?: (price: number) => void;
}

export const RealtimePrice: React.FC<RealtimePriceProps> = ({ onPriceChange }) => {
  const [price, setPrice] = useState(24500);
  const [change, setChange] = useState(1.2);
  const [data, setData] = useState(Array.from({ length: 20 }, () => ({ value: 24000 + Math.random() * 1000 })));
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Mock price fluctuation
      const newPrice = price + (Math.random() - 0.45) * 100;
      const newChange = ((newPrice - 24000) / 24000) * 100;
      
      setPrice(newPrice);
      setChange(newChange);
      
      setData(prev => {
        const newData = [...prev.slice(1), { value: newPrice }];
        return newData;
      });

      if (onPriceChange) {
        onPriceChange(newPrice);
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, [price, onPriceChange]);

  const isUp = change >= 0;

  return (
    <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-lg relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h2 className="text-textMuted font-semibold mb-2 uppercase tracking-wide text-xs">Giá hiện tại MBB</h2>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-black text-textMain tracking-tighter">
              {price.toLocaleString('vi-VN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-xl font-bold text-textMuted">VND</span>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-lg shadow-sm ${isUp ? 'bg-success/10 text-success border border-success/20' : 'bg-danger/10 text-danger border border-danger/20'}`}>
          {isUp ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
          {Math.abs(change).toFixed(2)}%
        </div>
      </div>
      
      <div className="h-32 w-full -mx-4 -mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0.2}/>
                <stop offset="95%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <YAxis domain={['dataMin', 'dataMax']} hide />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={isUp ? "#10b981" : "#ef4444"} 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
