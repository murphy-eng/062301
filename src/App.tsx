import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ServiceSplitHero from "./components/ServiceSplitHero";
import TokyoProperties from "./components/TokyoProperties";
import KanagawaMinpakuComp from "./components/KanagawaMinpaku";
import AboutCompany from "./components/AboutCompany";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { NEWS_DATA } from "./data";
import { 
  Building2, Compass, ShieldCheck, Newspaper, Sparkles, Phone, MessageSquare, 
  MapPin, CheckCircle2, TrendingUp, HelpCircle, X, ChevronRight, Volume2, Globe 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "tokyo" | "kanagawa" | "about">("home");
  const [inquiryModalOpen, setInquiryModalOpen] = useState<boolean>(false);
  const [inquirySubject, setInquirySubject] = useState<string>("");
  const [inquiryServiceType, setInquiryServiceType] = useState<"A" | "B" | "both" | "general">("general");

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentView]);

  const handleOpenInquiry = (subject: string = "", serviceType: "A" | "B" | "both" | "general" = "general") => {
    setInquirySubject(subject);
    setInquiryServiceType(serviceType);
    setInquiryModalOpen(true);
  };

  const activeNewsFiltered = NEWS_DATA;

  return (
    <div className="min-h-screen flex flex-col bg-cream japanese-linen relative text-slate-900 selection:bg-gold-200">
      
      {/* Top Reassuring Ticker Bar (Similar to Taisho's product status updates) */}
      <div className="bg-slate-950 text-white py-1.5 overflow-hidden text-[11px] font-medium border-b border-gold-300 relative z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 shrink-0 bg-gold-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[9px] uppercase font-mono">
            LIVE INDEX
          </div>
          <div className="flex-1 overflow-hidden relative mx-4 hidden md:block">
            <div className="animate-marquee whitespace-nowrap text-gold-200 inline-block">
              ✦ 【東京不動產指標】港區與千代田區1億元以上高奢住宅月交易年增32.5%  
              &nbsp;&nbsp;&nbsp;&nbsp;✦ 【金融消息】三協推薦客戶千葉信用金庫外籍買家貸款成數保證通道順暢  
              &nbsp;&nbsp;&nbsp;&nbsp;✦ 【民宿特許】箱根強羅、鎌倉極樂寺旅館業365天簡易宿所照取得件數創歷史佳績  
              &nbsp;&nbsp;&nbsp;&nbsp;✦ 【安心託管】每次客退配有100%專業清掃及防焰基準現檢 
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gold-300 font-mono text-[10px]">
            <span>匯率參考：1 JPY ≈ 0.21 TWD</span>
            <span className="hidden sm:inline border-l border-white/20 pl-3">東京都知事(2)第9820号</span>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView}
        onOpenInquiry={() => handleOpenInquiry("", "both")}
      />

      {/* VIEWPORT AREA with native framer animations */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentView === "home" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              key="home"
            >
              {/* BRAND TRUST BANNER (大正製藥製藥級精緻安心承諾) */}
              <div className="bg-japan-blue text-white py-10 py-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-japan-blue via-japan-teal/50 to-japan-blue opacity-90 z-0"></div>
                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-8 text-center lg:text-left space-y-4">
                    <div className="inline-flex items-center space-x-2 bg-gold-400/20 border border-gold-300/40 text-gold-300 text-xs px-3.5 py-1 rounded-sm tracking-widest font-mono uppercase font-semibold">
                      <span>SANKYO ESTATE & KOSAN (三協興產)</span>
                    </div>
                    <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-5.5xl text-white tracking-wider leading-tight">
                      製藥級嚴謹。金融級誠信。
                    </h2>
                    <p className="max-w-2xl text-xs md:text-sm text-gray-300 leading-relaxed font-sans">
                      我們參考大正製藥百年信賴的「安心品質」準則，拒絕一切誇大虛擬回報與瑕疵物件。
                      為您精準分流：<strong>東京都心 1 億元日圓以上永久產權極致奢邸</strong>，以及<strong>神奈川鎌倉、箱根度假勝地民泊牌照合規取得與託管</strong>。
                      透過 Big Advance 信用金庫戰略網絡，實現資產安全與永續增值。
                    </p>
                  </div>

                  <div className="lg:col-span-4 bg-slate-950/40 border border-gold-500/20 p-5 rounded text-xs space-y-3.5 shadow-md">
                    <div className="text-gold-300 font-serif font-bold text-sm tracking-wider border-b border-gold-500/10 pb-1.5">
                      當期重點融資承諾 (融資支援)
                    </div>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center space-x-2">
                        <span className="text-gold-400">✔</span>
                        <span>對接千葉信用金庫（Chiba Shinkin Bank）</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-gold-400">✔</span>
                        <span>外籍買家豪宅或合法民宿，貸款成數 50% - 60%</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-gold-400">✔</span>
                        <span>利率約 1.8% 起，資深宅建仕親自代書送件</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* CORE SPLIT ENTREWAY FOR A VS B */}
              <ServiceSplitHero 
                onSelectTokyo={() => setCurrentView("tokyo")}
                onSelectKanagawa={() => setCurrentView("kanagawa")}
              />

              {/* LIVE MARKET INFORMATION AND REGULATORY NEWS */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="news-section">
                <div className="text-center mb-10">
                  <span className="text-xs text-gold-600 bg-gold-100 border border-gold-300 px-3 py-1 uppercase tracking-widest rounded-full font-mono font-bold">
                    MARKET & REGULATION NEWS 
                  </span>
                  <h3 className="font-serif font-bold text-2.5xl md:text-3.5xl text-slate-950 mt-3.5">
                    最新日本不動產與民泊新法動態
                  </h3>
                  <div className="w-12 h-1 bg-gold-500 mx-auto mt-3"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {activeNewsFiltered.map((news) => (
                    <div 
                      key={news.id}
                      className="bg-white border border-gold-150 p-6 rounded-sm shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-gray-400 font-mono tracking-wider">
                            {news.date}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                            news.category === "東京房地產" 
                              ? "bg-amber-100 text-amber-900 border border-amber-300" 
                              : news.category === "神奈川民宿"
                              ? "bg-teal-100 text-teal-900 border border-teal-300"
                              : "bg-blue-100 text-blue-900 border border-blue-300"
                          }`}>
                            {news.category}
                          </span>
                        </div>
                        
                        <h4 className="font-serif font-bold text-base text-slate-950 leading-snug hover:text-gold-600 transition-colors cursor-pointer"
                            onClick={() => {
                              if (news.category === "東京房地產") setCurrentView("tokyo");
                              else setCurrentView("kanagawa");
                            }}
                        >
                          {news.title}
                        </h4>
                        
                        <p className="text-xs text-gray-600 leading-relaxed font-sans line-clamp-3">
                          {news.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-100 text-right mt-4">
                        <button
                          onClick={() => {
                            if (news.category === "東京房地產") setCurrentView("tokyo");
                            else setCurrentView("kanagawa");
                          }}
                          className="text-gold-600 hover:text-gold-800 text-xs font-semibold flex items-center space-x-1 ml-auto"
                        >
                          <span>查看該業務版塊詳情</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BANK TRUST COLLABORATION SECTION (千葉信用金庫 / Big Advance) */}
              <div className="bg-white py-16 px-4 border-t border-b border-gold-200">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  
                  <div className="lg:col-span-5 relative">
                    <div className="bg-gold-50 p-6 md:p-8 rounded-sm border-2 border-gold-300 shadow-lg text-center relative z-10">
                      <div className="absolute top-4 left-4 bg-japan-red text-white text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-sm font-bold">
                        BIG ADVANCE APPROVED
                      </div>
                      <h4 className="font-serif font-bold text-2xl text-slate-950 mt-4">
                        三協興產 ｜ 商務認證 #1760
                      </h4>
                      <p className="text-[11px] text-gray-500 font-mono mt-1">SANKYO ESTATE & SHINKIN CO-CHANNEL</p>
                      <hr className="border-gold-200 my-4" />
                      <p className="text-xs text-slate-800 leading-relaxed text-left">
                        作為日本少數獲得商務配對平台 “Big Advance” 深度信貸保證之合規成員（由千葉信用金庫為主要推薦代理），我司所代理之東京都豪邸與神奈川之民宿物業，在外資開戶、海外直撥匯款、置產信託基金登記以及低利成數商業貸款具有綠色快速對接通道。
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <span className="text-xs text-gold-500 font-mono tracking-widest font-bold uppercase block">
                      SECURE FINANCIAL CHANNEL DIRECTORY
                    </span>
                    <h3 className="font-serif font-bold text-2.5xl md:text-3.5xl text-slate-950">
                      對接日本地方信託，破解「海外買家」貸款痛點
                    </h3>
                    <p className="text-xs md:text-sm text-gray-700 leading-relaxed font-sans">
                      跨國投資房產最棘手的就是「資金對接」與「銀行開戶與融資」。傳統大銀行對於非日本居民審查手續繁複。
                      三協透過長年深耕在地的 <strong>信用金庫 (Shinkin Bank) 戰略代理</strong>，為海外持股之公司法人或符合高資信之高階投資客群，配備專案銀行對抗融資。
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-950">法人名義置產開戶：</h4>
                          <p className="text-[11px] text-gray-500 mt-1">代辦設立日本合同會社/株式會社，極速開通日本商業帳戶收租。</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-950">利息與融資保證：</h4>
                          <p className="text-[11px] text-gray-500 mt-1">合約金庫融資利率一般年利 1.8% - 2.5%，資深宅建仕包辦文書送審。</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* HOME CONTACT REGISTRATION BLOCK */}
              <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="text-center mb-8">
                  <span className="text-xs text-gold-600 bg-gold-100 border border-gold-300 px-3 py-1 uppercase tracking-widest rounded-full font-mono font-bold">
                    SECURED INQUIRY SYSTEM
                  </span>
                  <h3 className="font-serif font-bold text-2.5xl text-slate-900 mt-3">
                    即刻與三協團隊攜手開啟配置旅程
                  </h3>
                </div>
                <ContactForm initialServiceType="both" />
              </div>
            </motion.div>
          )}

          {/* VIEWPORT A: TOKYO LUXURY PORTFOLIO */}
          {currentView === "tokyo" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              key="tokyo"
            >
              <TokyoProperties 
                onSelectProperty={(prop) => handleOpenInquiry(`詢問豪邸物業：${prop.title} (${(prop.priceJpy/100000000).toFixed(1)}億日圓)`, "A")}
                onOpenInquiry={handleOpenInquiry}
              />
            </motion.div>
          )}

          {/* VIEWPORT B: KANAGAWA MINSHUKU & REGULATION */}
          {currentView === "kanagawa" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              key="kanagawa"
            >
              <KanagawaMinpakuComp 
                onOpenInquiry={handleOpenInquiry}
              />
            </motion.div>
          )}

          {/* VIEWPORT ABOUT */}
          {currentView === "about" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              key="about"
            >
              <AboutCompany />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* CORE MODAL FOR INQUIRIES Popups */}
      <AnimatePresence>
        {inquiryModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full"
            >
              {/* Close Button */}
              <button
                onClick={() => setInquiryModalOpen(false)}
                className="absolute top-4 right-4 bg-slate-950/20 text-slate-800 hover:bg-slate-950/80 hover:text-white p-1 rounded-full transition-colors z-30 cursor-pointer"
                title="關閉視窗"
              >
                <X className="w-5 h-5" />
              </button>

              <ContactForm 
                initialSubject={inquirySubject}
                initialServiceType={inquiryServiceType === "general" ? "both" : inquiryServiceType}
                onClose={() => setInquiryModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <Footer setView={setCurrentView} />

    </div>
  );
}
