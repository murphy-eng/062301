import React from "react";
import { Building, Compass, Sparkles, ShieldCheck, Gem, Landmark, Shield, HelpCircle, Check, ArrowRight, CornerDownRight } from "lucide-react";
import { motion } from "motion/react";

interface ServiceSplitHeroProps {
  onSelectTokyo: () => void;
  onSelectKanagawa: () => void;
}

export default function ServiceSplitHero({ onSelectTokyo, onSelectKanagawa }: ServiceSplitHeroProps) {
  return (
    <div className="relative bg-[#faf7f2] japanese-linen overflow-hidden" id="pabron-split-hero">
      
      {/* Dynamic top emblem and decorative border */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-500 via-japan-blue to-gold-500 z-30"></div>
      
      {/* Top Banner & Heading */}
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8 text-center relative z-20">
        <div className="inline-flex items-center space-x-2 bg-slate-900 text-gold-300 border border-gold-400 px-4 py-1.5 rounded-sm text-xs font-serif tracking-widest uppercase mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
          <span>大正製藥企業合規風 ｜ 日本房地產一對一安心分流門戶</span>
        </div>
        
        <h1 className="font-serif font-black text-3.5xl md:text-5xl lg:text-6xl text-slate-950 tracking-wider leading-tight">
          三協エステート <span className="text-gold-600">資產配置門戶</span>
        </h1>
        <p className="mt-3.5 max-w-2xl mx-auto text-xs md:text-sm text-gray-700 leading-relaxed font-sans">
          嚴循百年大正「誠信與安心」標準，將日本兩大主流高回報置產項目進行專業分流導航。
          點擊下方對應板塊，深入了解個別法規試算及合規投保路徑。
        </p>
      </div>

      {/* TWIN DUAL COLUMN SPLIT ENTRANCE - PABRON STYLE */}
      <div className="max-w-7xl mx-auto px-4 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-1.5 bg-white border border-gold-300/40 rounded-sm shadow-xl overflow-hidden relative">
          
          {/* Centered Overlapping Emblem */}
          <div className="hidden lg:flex absolute inset-y-0 left-1/2 -ml-10 items-center justify-center z-20 pointer-events-none">
            <div className="h-[90%] w-[1px] bg-gold-400/30"></div>
            <div className="absolute bg-[#121c33] border-4 border-gold-400 w-20 h-20 rounded-full shadow-lg flex flex-col items-center justify-center text-center">
              <span className="text-gold-300 font-serif font-bold text-xs tracking-widest">三協</span>
              <span className="text-[8px] text-white font-mono scale-90">SANKYO</span>
            </div>
          </div>

          {/* LEFT COLUMN: TOKYO LUXURY REAL ESTATE */}
          <motion.div 
            whileHover={{ scale: 1.002 }}
            className="flex flex-col justify-between p-6 sm:p-10 lg:p-12 bg-gradient-to-b from-[#fdfbf7] to-white relative group border-b lg:border-b-0 lg:border-r border-gold-200"
            id="pabron-col-tokyo"
          >
            {/* Background image shadow layer */}
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-15 transition-opacity duration-500 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=850&q=80" 
                alt="Tokyo skyline"
                className="w-full h-full object-cover grayscale scale-102 group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="relative z-10 space-y-6">
              
              {/* Box Header - Pabron Medicine Box Design style */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="bg-japan-blue text-white text-[10px] font-bold px-2 py-0.5 tracking-widest rounded-xs border border-white/10 uppercase inline-block font-serif">
                    系列 A ・ 高奢不動產
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono">CODE: TOKYO-LXR-100</div>
                </div>
                <div className="text-right">
                  <span className="text-gold-500 font-serif font-black text-4xl block leading-none">1<span>億</span></span>
                  <span className="text-[9px] text-gray-500 tracking-tighter">日圓起資產級距</span>
                </div>
              </div>

              {/* Title & Slogan */}
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-2.5xl md:text-3.5xl text-slate-950 tracking-wider">
                  東京都心豪宅・頂奢別墅
                </h3>
                <p className="text-gray-600 text-xs sm:text-xs">
                  專注於港區、涉谷、中央區、千代田區等一心地契之稀缺高奢別墅與塔樓仲介服務。
                </p>
              </div>

              {/* Pharmaceutical Specification Sheet (效能與用法) */}
              <div className="border border-gold-300/40 bg-gold-50/20 rounded-xs p-4.5 space-y-4">
                
                {/* 1. 効能・効果 (Indications & Efficacy) */}
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-japan-blue font-serif font-bold text-xs border-b border-gold-200 pb-1">
                    <span className="bg-japan-blue text-white font-serif px-1 py-0.2 rounded-xs text-[10px] scale-90">效能</span>
                    <span>資產增值・家族傳承・優化節稅</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-800">
                    <div className="flex items-center space-x-1">
                      <span className="text-gold-500">✦</span>
                      <span>港區、千代田核心豪邸</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-gold-500">✦</span>
                      <span>對接信用金庫低利融資</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-gold-500">✦</span>
                      <span>贈與稅、遺產稅合理優化</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-gold-500">✦</span>
                      <span>商業合同會社代辦設立</span>
                    </div>
                  </div>
                </div>

                {/* 2. 用法・用量 (Requirements / Ticket size) */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center space-x-1.5 text-amber-900 font-serif font-bold text-xs border-b border-gold-200 pb-1">
                    <span className="bg-amber-800 text-white font-serif px-1 py-0.2 rounded-xs text-[10px] scale-90">用法</span>
                    <span>適合高淨值家族辦公室、永久保值偏好者</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-gray-600">
                    適合擁有一億至十億日元以上預算之海外法人或個人，用於實體抗通膨資產配置或日本子公司之法人名義置產。
                  </p>
                </div>

                {/* 3. 保證成分 (Trust credentials) */}
                <div className="text-[10px] text-gray-500 flex items-center space-x-2 bg-white/60 px-2 py-1 rounded-xs">
                  <span className="text-gold-600 font-bold shrink-0">■ 誠信配方：</span>
                  <span>千葉信用金庫戰略信託管道 + 宅地建物取引士全套對名代書處理</span>
                </div>

              </div>

            </div>

            {/* CTA Entry Button - Pabron Yellow button hover effect */}
            <div className="mt-8 space-y-3">
              <button 
                onClick={onSelectTokyo}
                className="w-full bg-[#dfb12c] hover:bg-[#c99a22] text-slate-950 font-serif font-bold py-4 px-6 rounded-xs shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-between border-b-4 border-amber-800 cursor-pointer text-sm tracking-widest relative overflow-hidden"
              >
                <div className="absolute inset-0 w-1/12 bg-white/20 transform -skew-x-20 -translate-x-full group-hover:animate-sweep"></div>
                <span className="flex items-center space-x-2">
                  <Building className="w-4 h-4 shrink-0" />
                  <span>進入東京都心豪宅門戶 ──</span>
                </span>
                <span className="flex items-center space-x-1 font-mono text-xs">
                  <span>ENTER GATE A</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <div className="text-center text-[10px] text-gray-500">
                預約一對一客製高奢物件診斷 ｜ 登記東京都知事(2)第9820號
              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN: KANAGAWA MINSHUKU / RYOKAN */}
          <motion.div 
            whileHover={{ scale: 1.002 }}
            className="flex flex-col justify-between p-6 sm:p-10 lg:p-12 bg-gradient-to-b from-[#f5faf8] to-white relative group"
            id="pabron-col-kanagawa"
          >
            {/* Background image shadow layer */}
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-15 transition-opacity duration-500 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=850&q=80" 
                alt="Japanese Onsen Lodge"
                className="w-full h-full object-cover grayscale scale-102 group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="relative z-10 space-y-6">
              
              {/* Box Header - Pabron Medicine Box Design style */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="bg-japan-teal text-white text-[10px] font-bold px-2 py-0.5 tracking-widest rounded-xs border border-white/10 uppercase inline-block font-serif">
                    系列 B ・ 合規度假民宿
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono">CODE: KANA-MIN-365</div>
                </div>
                <div className="text-right">
                  <span className="text-japan-teal font-serif font-black text-4xl block leading-none">3,000<span>萬</span></span>
                  <span className="text-[9px] text-gray-500 tracking-tighter">日圓起可配置民泊</span>
                </div>
              </div>

              {/* Title & Slogan */}
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-2.5xl md:text-3.5xl text-slate-950 tracking-wider">
                  神奈川民泊・溫泉旅館
                </h3>
                <p className="text-gray-600 text-xs sm:text-xs">
                  箱根溫泉別墅、鎌倉・湘南海岸古民家、海景渡假屋之執照代辦與全代管營運。
                </p>
              </div>

              {/* Pharmaceutical Specification Sheet (效能與用法) */}
              <div className="border border-gold-300/40 bg-teal-50/20 rounded-xs p-4.5 space-y-4">
                
                {/* 1. 効能・効果 (Indications & Efficacy) */}
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-japan-teal font-serif font-bold text-xs border-b border-teal-200 pb-1">
                    <span className="bg-japan-teal text-white font-serif px-1 py-0.2 rounded-xs text-[10px] scale-90">效能</span>
                    <span>365天合法特許・穩定高收益・老屋自建託管</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-800">
                    <div className="flex items-center space-x-1">
                      <span className="text-japan-teal">✦</span>
                      <span>簡易宿所牌照代辦</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-japan-teal">✦</span>
                      <span>119消防抗震消防施工</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-japan-teal">✦</span>
                      <span>清潔/客訴 365天全托管</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-japan-teal">✦</span>
                      <span>實測回報率 8% - 12%</span>
                    </div>
                  </div>
                </div>

                {/* 2. 用法・用量 (Requirements / Ticket size) */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center space-x-1.5 text-teal-900 font-serif font-bold text-xs border-b border-teal-200 pb-1">
                    <span className="bg-teal-800 text-white font-serif px-1 py-0.2 rounded-xs text-[10px] scale-90">用法</span>
                    <span>適合注重現金流水、中階海外資產分散之客群</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-gray-600">
                    首付資金僅需一千萬台幣(約三千萬日元)起，即可配置箱根或鎌倉具備民宿執照之實體房產，一鍵開啟遠端收租生活。
                  </p>
                </div>

                {/* 3. 保證成分 (Trust credentials) */}
                <div className="text-[10px] text-gray-500 flex items-center space-x-2 bg-white/60 px-2 py-1 rounded-xs">
                  <span className="text-japan-teal font-bold shrink-0">■ 誠信配方：</span>
                  <span>國土交通部登錄 ｜ 住宅宿泊管理業者 ｜ 消防防焰特許保證商門</span>
                </div>

              </div>

            </div>

            {/* CTA Entry Button - Pabron Green/Teal button hover effect */}
            <div className="mt-8 space-y-3">
              <button 
                onClick={onSelectKanagawa}
                className="w-full bg-[#1c8c7c] hover:bg-[#147063] text-white font-serif font-bold py-4 px-6 rounded-xs shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-between border-b-4 border-teal-950 cursor-pointer text-sm tracking-widest relative overflow-hidden"
              >
                <div className="absolute inset-0 w-1/12 bg-white/20 transform -skew-x-20 -translate-x-full group-hover:animate-sweep"></div>
                <span className="flex items-center space-x-2">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>進入神奈川民宿及旅業 ──</span>
                </span>
                <span className="flex items-center space-x-1 font-mono text-xs">
                  <span>ENTER GATE B</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <div className="text-center text-[10px] text-gray-500">
                試算民宿投資淨回報 ｜ 住宅宿泊管理業者登錄第國-2795號
              </div>
            </div>

          </motion.div>

        </div>
      </div>

      {/* Decorative css styling for standard sweep effect inside Applet */}
      <style>{`
        @keyframes sweep {
          0% { transform: skewX(-20deg) translateX(-100%); }
          100% { transform: skewX(-20deg) translateX(1200%); }
        }
        .group-hover\\:animate-sweep:hover,
        .group:hover .group-hover\\:animate-sweep {
          animation: sweep 1.5s ease-out infinite;
        }
      `}</style>

    </div>
  );
}
