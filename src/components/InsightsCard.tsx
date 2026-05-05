import React from 'react';
import mbbData from '../data/mbb_data.json';
import { Lightbulb, AlertTriangle, CheckCircle, Info, ArrowRight } from 'lucide-react';

interface InsightsCardProps {
  onOpenDetail: (item: any) => void;
}

export const InsightsCard: React.FC<InsightsCardProps> = ({ onOpenDetail }) => {
  const topInsights = mbbData.insights.slice(0, 5);

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'positive': return <CheckCircle className="w-5 h-5 text-success" />;
      case 'negative': return <AlertTriangle className="w-5 h-5 text-danger" />;
      default: return <Info className="w-5 h-5 text-primary" />;
    }
  };

  const getImpactClass = (impact: string) => {
    switch (impact) {
      case 'positive': return 'border-success/30 bg-success/5 shadow-sm';
      case 'negative': return 'border-danger/30 bg-danger/5 shadow-sm';
      default: return 'border-primary/30 bg-primary/5 shadow-sm';
    }
  };

  return (
    <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="w-6 h-6 text-warning" />
        <h2 className="text-textMain font-bold text-xl">Top Insights</h2>
      </div>
      
      <div className="flex flex-col gap-4">
        {topInsights.map((insight, idx) => (
          <div key={idx} className={`p-5 rounded-2xl border ${getImpactClass(insight.impact)} flex flex-col md:flex-row gap-4 transition-all hover:shadow-md group`}>
            <div className="flex gap-4 flex-1">
              <div className="mt-0.5 shrink-0">
                {getImpactIcon(insight.impact)}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="font-bold text-textMain">{insight.title}</h3>
                  <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full ${insight.confidence === 'high' ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-600'}`}>
                    {insight.confidence} conf
                  </span>
                </div>
                <p className="text-textMuted text-sm leading-relaxed font-medium">{insight.content}</p>
              </div>
            </div>
            <button 
              onClick={() => onOpenDetail(insight)}
              className="mt-3 md:mt-0 shrink-0 self-start md:self-center px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-textMain font-semibold rounded-xl text-sm transition-colors flex items-center gap-2 shadow-sm"
            >
              Xem chi tiết <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
