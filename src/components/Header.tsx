import { ShieldCheck } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-card border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-primary p-2.5 rounded-xl shadow-sm">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-black text-textMain tracking-tight">MBB Analytics</h1>
          <p className="text-xs text-textMuted font-medium">Professional FinTech Dashboard</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2 text-success bg-success/10 px-4 py-1.5 rounded-full font-semibold border border-success/20">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
          Thị trường mở cửa
        </div>
      </div>
    </header>
  );
};
