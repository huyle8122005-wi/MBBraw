import React, { useEffect } from 'react';
import { X, Info, AlertCircle, Target } from 'lucide-react';

interface DetailContent {
  title: string;
  explanation: string;
  importance: string;
  risk: string;
}

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: DetailContent | null;
}

export const DetailModal: React.FC<DetailModalProps> = ({ isOpen, onClose, content }) => {
  // Prevent scrolling on body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen || !content) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        <div className="sticky top-0 bg-white/80 backdrop-blur-md px-8 py-5 border-b border-gray-100 flex items-center justify-between z-10">
          <h2 className="text-2xl font-black text-textMain pr-8">{content.title}</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-textMain transition-colors absolute right-6"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8 flex flex-col gap-8">
          <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all"></div>
            <div className="flex items-start gap-4 relative z-10">
              <Info className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg text-primary mb-2">Bản chất vấn đề</h3>
                <p className="text-textMuted leading-relaxed font-medium">{content.explanation}</p>
              </div>
            </div>
          </div>

          <div className="bg-success/5 border border-success/10 p-6 rounded-2xl">
            <div className="flex items-start gap-4">
              <Target className="w-6 h-6 text-success shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg text-success mb-2">Tác động đầu tư</h3>
                <p className="text-textMuted leading-relaxed font-medium">{content.importance}</p>
              </div>
            </div>
          </div>

          <div className="bg-danger/5 border border-danger/10 p-6 rounded-2xl">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-danger shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg text-danger mb-2">Rủi ro liên quan</h3>
                <p className="text-textMuted leading-relaxed font-medium">{content.risk}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
