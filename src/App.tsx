import { useState } from 'react';
import { Header } from './components/Header';
import { RealtimePrice } from './components/RealtimePrice';
import { StockScore } from './components/StockScore';
import { InsightsCard } from './components/InsightsCard';
import { Chatbot } from './components/Chatbot';
import { DetailModal } from './components/DetailModal';
import mbbData from './data/mbb_data.json';
import { Building2, PieChart, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';

function App() {
  const [currentPrice, setCurrentPrice] = useState(24500);
  const [activeTab, setActiveTab] = useState('tab1');
  const [modalContent, setModalContent] = useState<any>(null);

  const handleOpenDetail = (item: any) => {
    if (item.details) {
      setModalContent({
        title: item.title,
        ...item.details
      });
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tab1':
        return (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="font-bold text-2xl text-textMain mb-4">Tổng quan MB Bank</h2>
              <p className="text-textMuted text-base leading-relaxed">{mbbData.overview}</p>
            </div>
            
            <div>
              <h2 className="font-bold text-xl text-textMain mb-6 flex items-center gap-2">
                <Building2 className="text-primary w-6 h-6" /> Lợi thế cạnh tranh
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mbbData.competitive_advantages.map((adv, idx) => (
                  <div key={idx} className="bg-card p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                    <h3 className="font-bold text-primary mb-4 text-lg">{adv.title}</h3>
                    <div className="space-y-3 flex-1">
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Nguyên nhân</p>
                        <p className="text-sm text-textMain font-medium">{adv.cause}</p>
                      </div>
                      <div className="w-full h-px bg-gray-100"></div>
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Kết quả</p>
                        <p className="text-sm text-textMain font-medium">{adv.effect}</p>
                      </div>
                      <div className="w-full h-px bg-gray-100"></div>
                      <div>
                        <p className="text-[11px] font-bold text-primary uppercase tracking-wider mb-1">Tác động đầu tư</p>
                        <p className="text-sm text-success font-bold">{adv.impact}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleOpenDetail(adv)}
                      className="mt-6 w-full py-2.5 px-4 bg-primary/5 hover:bg-primary/10 text-primary font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      Xem chi tiết <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'tab2':
        return (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="font-bold text-2xl text-textMain mb-6 flex items-center gap-2">
                <PieChart className="text-primary w-6 h-6" /> Mô hình kinh doanh
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-background rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-textMain mb-2">Nguồn thu</h3>
                  <p className="text-textMuted text-sm leading-relaxed">{mbbData.business_model.revenue}</p>
                </div>
                <div className="p-6 bg-background rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-textMain mb-2">CASA & NIM</h3>
                  <p className="text-textMuted text-sm leading-relaxed">{mbbData.business_model.casa_nim}</p>
                </div>
                <div className="p-6 bg-background rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-textMain mb-2">Ngân hàng số</h3>
                  <p className="text-textMuted text-sm leading-relaxed">{mbbData.business_model.digital_bank}</p>
                </div>
                <div className="p-6 bg-background rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-textMain mb-2">Hệ sinh thái</h3>
                  <p className="text-textMuted text-sm leading-relaxed">{mbbData.business_model.ecosystem}</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="font-bold text-xl text-textMain mb-6">Chỉ số tài chính cốt lõi</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(mbbData.financials).map(([key, value]) => (
                  <div key={key} className="p-4 bg-background rounded-xl border border-gray-200 text-center">
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">{key}</div>
                    <div className="text-base font-black text-primary">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'tab3':
        return (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4">
            <StockScore />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <InsightsCard onOpenDetail={handleOpenDetail} />
              </div>
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-card p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-success" />
                    <h2 className="text-textMain font-bold text-lg">Động lực (Growth)</h2>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {mbbData.growth_drivers.map((driver, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-textMuted font-medium items-start">
                        <span className="w-2 h-2 rounded-full bg-success mt-1.5 shrink-0"></span>
                        <span className="leading-relaxed">{driver}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-danger" />
                    <h2 className="text-textMain font-bold text-lg">Rủi ro (Risks)</h2>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {mbbData.risks.map((risk, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-textMuted font-medium items-start">
                        <span className="w-2 h-2 rounded-full bg-danger mt-1.5 shrink-0"></span>
                        <span className="leading-relaxed">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-textMain pb-24 font-sans selection:bg-primary/20">
      <Header />
      
      {/* Navigation Tabs */}
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-4">
        <div className="flex bg-white rounded-2xl p-1.5 shadow-sm border border-gray-200 w-fit">
          <button 
            onClick={() => setActiveTab('tab1')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'tab1' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-textMain hover:bg-gray-50'}`}
          >
            Tổng quan MB Bank
          </button>
          <button 
            onClick={() => setActiveTab('tab2')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'tab2' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-textMain hover:bg-gray-50'}`}
          >
            Mô hình kinh doanh
          </button>
          <button 
            onClick={() => setActiveTab('tab3')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'tab3' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-textMain hover:bg-gray-50'}`}
          >
            Đầu tư MBB
          </button>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-4">
        <div className="mb-8">
          <RealtimePrice onPriceChange={setCurrentPrice} />
        </div>
        
        {renderTabContent()}
      </main>

      <Chatbot currentPrice={currentPrice} activeTab={activeTab} />
      <DetailModal isOpen={!!modalContent} onClose={() => setModalContent(null)} content={modalContent} />
    </div>
  );
}

export default App;
