import React, { useState } from "react";
import { TOKYO_PROPERTIES, TOKYO_FAQ } from "../data";
import { TokyoProperty } from "../types";
import { 
  DollarSign, MapPin, Space, Building, Calendar, ArrowUpRight, 
  Search, SlidersHorizontal, Eye, HelpCircle, ChevronDown, Calculator, Landmark, Sparkles 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TokyoPropertiesProps {
  onSelectProperty: (property: TokyoProperty) => void;
  onOpenInquiry: (propertyTitle?: string, serviceType?: "A" | "B") => void;
}

export default function TokyoProperties({ onSelectProperty, onOpenInquiry }: TokyoPropertiesProps) {
  const [selectedArea, setSelectedArea] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(1000000000); // Max 10亿
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Mortgage Calculator state
  const [propPrice, setPropPrice] = useState<number>(320000000); // 3.2亿 default
  const [downpaymentPercent, setDownpaymentPercent] = useState<number>(40); // 40% self-funded
  const [loanTerm, setLoanTerm] = useState<number>(25); // years
  const [interestRate, setInterestRate] = useState<number>(2.1); // %

  const filteredProperties = TOKYO_PROPERTIES.filter(p => {
    const matchesArea = selectedArea === "All" || p.area === selectedArea;
    const matchesPrice = p.priceJpy <= maxPrice;
    return matchesArea && matchesPrice;
  });

  // Calculate results for mortgage estimator
  const loanAmountJpy = propPrice * (1 - downpaymentPercent / 100);
  const monthlyRate = (interestRate / 100) / 12;
  const totalMonths = loanTerm * 12;
  
  let monthlyPaymentJpy = 0;
  if (monthlyRate > 0) {
    monthlyPaymentJpy = (loanAmountJpy * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                         (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    monthlyPaymentJpy = loanAmountJpy / totalMonths;
  }

  const twdRate = 0.21; // Estimate conversion rate
  const loanAmountTwd = loanAmountJpy * twdRate;
  const monthlyPaymentTwd = monthlyPaymentJpy * twdRate;
  const estimatedClosingCosts = propPrice * 0.065; // ~6.5% standard Japanese closing cost
  const estimatedClosingCostsTwd = estimatedClosingCosts * twdRate;

  return (
    <div className="bg-cream min-h-screen py-10 px-4 sm:px-6 lg:px-8 japanese-grid" id="tokyo-properties-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold-600 bg-gold-100 border border-gold-300 font-mono text-xs px-3 py-1 uppercase tracking-widest rounded-full">
            SERVICE DIVISION A 
          </span>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-slate-950 mt-3">
            東京都心中奢豪邸仲介
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-gray-700 leading-relaxed font-sans">
            嚴選一億日圓至十億日圓頂級資產，專注東京都心五區（港、千代田、澀谷、新宿、中央）的高端物業配置，為大中華區精英買家引薦珍稀永久產權豪貴戶。
          </p>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Dynamic Interactive Filter Panel - Japanese Compact Styling */}
        <div className="bg-white border-2 border-gold-200 p-6 shadow-md mb-12 rounded-sm" id="search-filter-panel">
          <div className="flex items-center space-x-2 text-gold-800 font-serif font-semibold border-b border-gold-100 pb-3 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-gold-500" />
            <span>精確物件篩選 (高級物件検索)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Filter Area */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                選擇行政區區域 (エリア)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {["All", "港區", "千代田區", "澀谷區", "新宿區"].map(area => (
                  <button
                    key={area}
                    onClick={() => setSelectedArea(area)}
                    className={`px-3 py-1.5 text-xs rounded-sm border transition-all duration-300 ${
                      selectedArea === area
                        ? "bg-japan-blue text-white border-japan-blue font-semibold"
                        : "bg-cream text-gray-700 border-gray-200 hover:border-gold-300"
                    }`}
                  >
                    {area === "All" ? "不限區域 (全エリア)" : area}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Price */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                預算上限: <span className="text-gold-600 font-mono font-bold">{(maxPrice / 100000000).toFixed(1)}億日圓</span> 以下
              </label>
              <input
                type="range"
                min={200000000}
                max={1000000000}
                step={50000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold-500 h-2 bg-gray-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                <span>2億日圓</span>
                <span>6億日圓</span>
                <span>10億日圓</span>
              </div>
            </div>

            {/* Micro Quick Indicators */}
            <div className="bg-gold-50 p-4 border border-gold-200 rounded-sm flex flex-col justify-center">
              <span className="text-[10px] text-gold-800 uppercase tracking-widest font-mono font-semibold block mb-1">
                STATUS INDICATOR
              </span>
              <p className="text-xs text-gray-700 font-sans">
                符合當前篩選條件之東京都心一億元豪邸共 <span className="text-gold-600 font-serif font-bold text-base">{filteredProperties.length}</span> 戶
              </p>
            </div>
          </div>
        </div>

        {/* PROPERTY GRID CATALOGUE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map(prop => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={prop.id}
                className="bg-white border border-gold-100 rounded-sm overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                id={`tokyo-card-${prop.id}`}
              >
                {/* Main Visual */}
                <div className="relative h-64 overflow-hidden group">
                  <img 
                    src={prop.image} 
                    alt={prop.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-japan-blue/90 border border-gold-300 text-white text-[10px] font-mono tracking-wider px-2.5 py-1 uppercase rounded-sm">
                    {prop.area} · 高級物件
                  </div>
                  <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-sm">
                    {prop.station.split(" ")[0]}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-gold-600 font-serif italic mb-1 block">
                      {prop.titleJa}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-slate-900 line-clamp-1 pb-3 border-b border-gray-100">
                      {prop.title}
                    </h3>
                    
                    {/* Technical Specs List */}
                    <div className="grid grid-cols-2 gap-4 my-4 text-xs">
                      <div className="flex items-center text-gray-600">
                        <MapPin className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                        <span className="line-clamp-1">{prop.address}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Space className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                        <span>面積: <strong className="text-slate-800">{prop.sizeSqm} m²</strong> (約{Math.round(prop.sizeSqm * 0.3025)}坪)</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Building className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                        <span>格局: <strong className="text-slate-800">{prop.layout}</strong></span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                        <span>竣工: <strong className="text-slate-800">{prop.builtYear} 年</strong></span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                      {prop.description}
                    </p>

                    {/* Highlights Tags */}
                    <div className="flex flex-wrap gap-1 mb-6">
                      {prop.highlights.map((hlt, idx) => (
                        <span 
                          key={idx} 
                          className="bg-gold-50 border border-gold-200/50 text-gold-800 text-[10px] px-2 py-0.5 rounded-sm"
                        >
                          ✦ {hlt}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Financial Footer */}
                  <div className="bg-slate-50 p-4 border border-gray-100 rounded-sm flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-mono">
                        PRICING ASSET VALUE
                      </span>
                      <div className="flex items-baseline space-x-2">
                        <span className="font-serif font-bold text-lg text-japan-red">
                          {(prop.priceJpy / 100000000).toFixed(2)}億日圓
                        </span>
                        <span className="text-gray-500 text-xs">
                          (約 NT$ {(prop.priceTwd / 10000).toFixed(0)} 萬)
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setPropPrice(prop.priceJpy);
                          const element = document.getElementById("mortgage-calculator");
                          if (element) element.scrollIntoView({ behavior: "smooth" });
                        }}
                        title="試算本案房貸"
                        className="p-2 border border-gold-300 text-gold-700 hover:bg-gold-50 bg-white rounded-sm transition-colors duration-200 cursor-pointer"
                      >
                        <Calculator className="w-4 h-4" />
                      </button>
                      
                      <button 
                        onClick={() => onOpenInquiry(`諮詢【A. 東京豪宅】：${prop.title}`, "A")}
                        className="bg-japan-blue hover:bg-japan-teal text-white text-xs font-semibold px-4 py-2 rounded-sm flex items-center space-x-1 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
                      >
                        <span>索取詳情</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredProperties.length === 0 && (
            <div className="col-span-2 bg-white border border-gray-200 p-12 text-center rounded-sm">
              <p className="text-gray-500 text-sm font-sans">無符合此預算及區域範圍的豪宅物件。請調整篩選器或直洽專員获取未公開隱藏物件。</p>
              <button 
                onClick={() => { setSelectedArea("All"); setMaxPrice(1000000000); }}
                className="mt-4 px-4 py-2 bg-gold-500 text-slate-950 font-semibold text-xs rounded-sm shadow-xs hover:bg-gold-600 transition-all cursor-pointer"
              >
                重設篩選
              </button>
            </div>
          )}
        </div>


        {/* INTERACTIVE MORTGAGE & LOAN ESTIMATOR SECTION */}
        <div id="mortgage-calculator" className="bg-japan-blue text-white border-2 border-gold-300 rounded-sm p-6 lg:p-10 mb-16 shadow-xl relative overflow-hidden">
          {/* Traditional wave vector background effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex items-center space-x-2.5 pb-4 border-b border-white/10 mb-6">
            <Calculator className="w-6 h-6 text-gold-300 shrink-0" />
            <div>
              <h3 className="font-serif font-bold text-xl md:text-2.5xl text-white">
                東京奢華物業 ｜ 融資與資金試算工具
              </h3>
              <p className="text-gold-200 text-xs">
                日本地方信用金庫及對口銀行海外投資者貸款標準公式預算
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
            
            {/* Input Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:col-span-6 gap-6">
              
              {/* Property Price Selector */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  1. 物件購入預算金額
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <input
                    type="range"
                    min={150000000}
                    max={1000000000}
                    step={10000000}
                    value={propPrice}
                    onChange={(e) => setPropPrice(Number(e.target.value))}
                    className="flex-grow accent-gold-300 cursor-pointer h-1"
                  />
                  <span className="font-mono text-gold-300 font-bold text-sm shrink-0 bg-slate-950/40 px-3 py-1 rounded border border-gold-500/20">
                    {(propPrice / 100000000).toFixed(1)} 億日圓
                  </span>
                </div>
              </div>

              {/* Downpayment slider */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  2. 買家自備首付成數 (<span className="text-gold-300 font-mono font-bold">{downpaymentPercent}%</span>)
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <input
                    type="range"
                    min={35}
                    max={70}
                    step={5}
                    value={downpaymentPercent}
                    onChange={(e) => setDownpaymentPercent(Number(e.target.value))}
                    className="flex-grow accent-gold-300 cursor-pointer h-1"
                  />
                  <span className="font-mono text-gold-300 font-bold text-sm shrink-0 bg-slate-950/40 px-3 py-1 rounded border border-gold-500/20">
                    借貸 {100 - downpaymentPercent}%
                  </span>
                </div>
                <span className="text-[10px] text-gray-300 block">
                  * 信託/信用金庫外國人貸款基準首付比通常為 40%-50%
                </span>
              </div>

              {/* Term */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  3. 貸款歸還年限: <span className="text-gold-300 font-mono font-bold">{loanTerm} 年</span>
                </label>
                <input
                  type="range"
                  min={15}
                  max={30}
                  step={1}
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full accent-gold-300 cursor-pointer h-1"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-1">
                  <span>15年</span>
                  <span>20年</span>
                  <span>25年</span>
                  <span>30年</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  4. 合約借貸利率 (信用金庫平均): <span className="text-gold-300 font-mono font-bold">{interestRate}%</span>
                </label>
                <input
                  type="range"
                  min={1.5}
                  max={3.2}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-gold-300 cursor-pointer h-1"
                />
              </div>

            </div>

            {/* Calculations Dashboard Visuals - High Density Japanese Grid style */}
            <div className="lg:col-span-6 bg-slate-950 p-6 md:p-8 rounded-sm border border-gold-300/40 relative">
              <div className="absolute top-4 right-4">
                <Landmark className="w-10 h-10 text-gold-300/10" />
              </div>
              
              <h4 className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase mb-4 border-b border-white/5 pb-2">
                RECONCILIATION SUMMARY ｜ 置產融資試算總表 
              </h4>

              <div className="space-y-4">
                {/* Loan Amount */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">信貸貸款總額:</span>
                  <div className="text-right">
                    <span className="font-mono text-white font-semibold">
                      {(loanAmountJpy / 10000).toLocaleString()} 萬日圓
                    </span>
                    <span className="block text-[10px] text-gray-400">
                      (約 NT$ {(loanAmountTwd / 10000).toFixed(0)} 萬)
                    </span>
                  </div>
                </div>

                {/* Capital self-funded */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">需備首付款金額 ({downpaymentPercent}%):</span>
                  <div className="text-right">
                    <span className="font-mono text-white font-semibold">
                      {((propPrice * downpaymentPercent) / 1000000).toFixed(0)} 萬日圓
                    </span>
                    <span className="block text-[10px] text-gray-400">
                      (約 NT$ {((propPrice * downpaymentPercent * twdRate) / 10000).toFixed(0)} 萬)
                    </span>
                  </div>
                </div>

                {/* Overheads / Closing Costs */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">預估前期諸費用 (約6.5%):</span>
                  <div className="text-right text-gold-300 font-semibold text-xs font-mono">
                    <span>{(estimatedClosingCosts / 10000).toFixed(0)} 萬日圓</span>
                    <span className="block text-[9px] text-gray-400">
                      (印花利息、宅建稅、司法書士登記費, 約 NT$ {(estimatedClosingCostsTwd / 10000).toFixed(0)} 萬)
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 my-4 h-[1px]"></div>

                {/* Monthly Installment */}
                <div className="flex justify-between items-center">
                  <span className="text-gold-200 font-serif font-semibold text-sm">
                    預估每月房貸本息攤還:
                  </span>
                  <div className="text-right bg-gradient-to-l from-gold-900/40 p-2.5 rounded border border-gold-500/20">
                    <span className="font-mono text-xl text-gold-300 font-bold">
                      {Math.round(monthlyPaymentJpy).toLocaleString()} 円
                    </span>
                    <span className="block text-[11px] text-white">
                      (約 NT$ {Math.round(monthlyPaymentTwd).toLocaleString()} 元 / 月)
                    </span>
                  </div>
                </div>

                {/* Break-even advice */}
                <div className="bg-slate-900 border border-gold-300/20 p-3 mt-4 text-[11px] text-gray-300 rounded">
                  <p>
                    💡 <strong className="text-gold-300">三協優化評估：</strong>
                    本案總首期資金(首付+諸開銷)約需 {( (propPrice * downpaymentPercent + estimatedClosingCosts) / 1000000).toFixed(0)} 萬日圓。
                    以東京港區、澀谷區一億豪宅現行平均租金年回報率約 4.5% 試算，月租金收益預計可覆蓋大部分月度攤還，是極具抗通膨避險色彩的高價值資產。
                  </p>
                </div>
              </div>

              {/* Call inquiry with calculated budget */}
              <button
                onClick={() => onOpenInquiry(`試算諮詢【A. 東京豪宅】：預算 ${(propPrice / 100000000).toFixed(1)}億日圓，首付 ${downpaymentPercent}%，預計貸款年限 ${loanTerm} 年`, "A")}
                className="w-full mt-6 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-900 font-bold text-xs uppercase tracking-widest rounded-sm shadow-md transition-all cursor-pointer"
              >
                線上索取該預算非公開物業名冊
              </button>

            </div>

          </div>

        </div>


        {/* TOKYO MARKET PROPERTY FAQS */}
        <div className="bg-white border border-gold-200 rounded-sm p-6 lg:p-10 mb-10">
          <div className="text-center mb-8">
            <span className="text-[10px] text-gold-600 uppercase tracking-widest font-mono font-bold">
              KNOWLEDGE HUB & REGULATION
            </span>
            <h3 className="font-serif font-bold text-2xl text-slate-900 mt-1">
              東京置產與合規融資指南 (FAQ)
            </h3>
            <div className="w-10 h-0.5 bg-gold-500 mx-auto mt-2"></div>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {TOKYO_FAQ.map((faq, idx) => (
              <div 
                key={idx} 
                className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center text-left py-2 font-serif font-semibold text-slate-800 hover:text-gold-600 transition-colors cursor-pointer"
                >
                  <span className="flex items-start">
                    <HelpCircle className="w-4 h-4 mr-2.5 text-gold-500 shrink-0 mt-1" />
                    <span className="text-sm md:text-base">{faq.question}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${activeFaq === idx ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pl-6.5 text-xs md:text-sm text-gray-600 leading-relaxed pt-2">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
