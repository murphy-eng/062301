import React, { useState } from "react";
import { KANAGAWA_MINPAKUS, KANAGAWA_FAQ } from "../data";
import { KanagawaMinpaku } from "../types";
import { 
  Compass, MapPin, BadgeCheck, Percent, HelpCircle, ChevronDown, CheckSquare, 
  DollarSign, Calculator, Eye, AlertCircle, Sparkles, Building2, HelpCircleIcon 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface KanagawaMinpakuProps {
  onOpenInquiry: (subjectTitle?: string, serviceType?: "A" | "B") => void;
}

export default function KanagawaMinpakuComp({ onOpenInquiry }: KanagawaMinpakuProps) {
  const [selectedLocation, setSelectedLocation] = useState<string>("All");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Self-test matrix state
  const [hasFireSpecs, setHasFireSpecs] = useState<boolean>(false);
  const [isNewEarthquakeStd, setIsNewEarthquakeStd] = useState<boolean>(true);
  const [zoneType, setZoneType] = useState<"commercial" | "residential" | "restricted">("commercial");
  const [hasNeighborConsent, setHasNeighborConsent] = useState<boolean>(true);
  const [ownership, setOwnership] = useState<"owned" | "leased">("owned");

  // Revenue Calculator state
  const [nightPrice, setNightPrice] = useState<number>(35000); // ¥35,000 per night
  const [occupancyRate, setOccupancyRate] = useState<number>(75); // 75% occupancy
  const [rooms, setRooms] = useState<number>(3); // 3 rooms
  const [managementTier, setManagementTier] = useState<number>(18); // 15% - 20%托管費

  const filteredMinpakus = KANAGAWA_MINPAKUS.filter(p => {
    return selectedLocation === "All" || p.location === selectedLocation;
  });

  const getComplianceStatus = () => {
    if (zoneType === "restricted") {
      return {
        status: "critical",
        label: "法規限制區 (申請困難)",
        desc: "目標處於教育禁限制保護區或大樓規約明令禁止民宿。建議與三協專家預約，由我司法律團隊替您重啟合規選址與行政覆議。"
      };
    }
    if (!hasFireSpecs) {
      return {
        status: "warning",
        label: "消防未合規 (需局部改造二期工程)",
        desc: "未裝設自動火災報警器、避難煙霧引導燈或防焰防煙窗簾。我司一級建築士團隊可以代辦施工，15天內將消防改裝配置合規，為您取得牌照鋪平道路。"
      };
    }
    if (!isNewEarthquakeStd) {
      return {
        status: "warning",
        label: "舊耐震木構造 (需耐震補強評估)",
        desc: "屬於1981年以前舊抗震標準房屋。三協興產與地方銀行有配合，可協助申請「古民居再生低利貸款」，加固房屋結構取得牌照。"
      };
    }
    if (zoneType === "commercial" && hasNeighborConsent && ownership === "owned") {
      return {
        status: "excellent",
        label: "「簡易宿所執照」365天全年運營最優選！",
        desc: "完全符合旅館業簡易宿所申請資質！無天數限制。由三協代辦，最快45個工作日即可持牌，快速投產！"
      };
    }
    return {
      status: "good",
      label: "符合「民宿新法180天」住宅宿泊申報標準",
      desc: "符合180天新法。由我司託管大系統經營，在淡季進行合理自用、或由我司代切「極簡合規短租」，補足天數營益，實現租金最大化。"
    };
  };

  // Revenues Calculations
  const monthlyGrossJpy = nightPrice * (occupancyRate / 100) * 30 * rooms;
  const managementFeeJpy = monthlyGrossJpy * (managementTier / 100);
  const fixedCleaningJpy = rooms * 8 * 6000; // Estimated 8 cleaning cycles per room per month, ¥6000 each
  const estimatedTaxOverheadJpy = monthlyGrossJpy * 0.08; // Municipal taxes & basic insurance
  const netPassiveJpy = monthlyGrossJpy - managementFeeJpy - fixedCleaningJpy - estimatedTaxOverheadJpy;

  const twdRate = 0.21;
  const netPassiveTwd = netPassiveJpy * twdRate;

  return (
    <div className="bg-cream min-h-screen py-10 px-4 sm:px-6 lg:px-8 japanese-grid" id="kanagawa-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold-600 bg-gold-100 border border-gold-300 font-mono text-xs px-3 py-1 uppercase tracking-widest rounded-full">
            SERVICE DIVISION B
          </span>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-slate-950 mt-3">
            神奈川縣專營民宿與溫泉旅館專家
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-gray-700 leading-relaxed font-sans">
            主打箱根、鎌倉、湘南、江之島一線旅遊大熱景點。提供「房產選址＋合規消防抗震改建＋牌照申請代辦＋全包式代租託管」一體化出海方案。
          </p>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Dynamic Location Filter tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {["All", "箱根", "鎌倉", "江之島"].map(loc => (
            <button
              key={loc}
              onClick={() => setSelectedLocation(loc)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-sm border transition-all duration-300 cursor-pointer ${
                selectedLocation === loc
                  ? "bg-japan-teal text-white border-japan-teal shadow-md"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gold-300"
              }`}
            >
              {loc === "All" ? "全神奈川地區合規民宿案件" : `神奈川·${loc} 精選案`}
            </button>
          ))}
        </div>

        {/* MINSHUKU OPPORTUNITIES PORTFOLIO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredMinpakus.map(p => (
            <div 
              key={p.id}
              className="bg-white border border-gold-200 rounded-sm overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              id={`minshuku-card-${p.id}`}
            >
              {/* Visual wrapper */}
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Float Indicators and badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-1">
                  <span className="bg-japan-teal border border-gold-300 text-white text-[10px] font-mono font-semibold px-2.5 py-0.5 tracking-wider uppercase rounded-sm">
                    {p.location} 案件
                  </span>
                  {p.hasLicense ? (
                    <span className="bg-green-600 text-white text-[9px] px-2 py-0.5 font-bold flex items-center space-x-1 rounded-xs">
                      <BadgeCheck className="w-3 h-3 mr-0.5" />
                      <span>合法經營中 (簡易宿所)</span>
                    </span>
                  ) : (
                    <span className="bg-amber-500 text-slate-950 text-[9px] px-2 py-0.5 font-bold rounded-xs">
                      執照代辦中 (三協包辦工程)
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-xs text-xs text-white px-2 py-0.5 rounded-sm">
                  客房數: {p.roomsCount} 間 / 浴室附帶溫泉
                </div>
              </div>

              {/* Specific Listing Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs text-gold-600 block font-serif italic mb-1">{p.titleJa}</span>
                  <h3 className="font-serif font-bold text-xl text-slate-900 pb-3 border-b border-gray-100">{p.title}</h3>
                  
                  <div className="grid grid-cols-2 gap-3 my-4 bg-gold-50/50 p-3 border border-gold-150 rounded text-xs text-gray-700">
                    <div className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                      <span>景區地段: {p.location}熱門腹地</span>
                    </div>
                    <div className="flex items-center">
                      <Percent className="w-3.5 h-3.5 mr-1.5 text-gold-500 shrink-0" />
                      <span>代管月均回報率: <strong className="text-japan-red">{p.expectedYield}%</strong></span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed mb-4">{p.description}</p>
                  
                  {/* Highlights Bullet Tagging */}
                  <div className="flex flex-wrap gap-1 mb-6">
                    {p.highlights.map((hlt, i) => (
                      <span key={i} className="bg-slate-50 border border-gray-150 text-slate-800 text-[10px] px-2 py-0.5 rounded-sm">
                        ✓ {hlt}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Financial and Booking buttons */}
                <div className="bg-slate-50 p-4 border border-gray-150 rounded-sm flex justify-between items-center mt-3">
                  <div>
                    <span className="text-[9px] text-gray-500 font-mono tracking-wider block">OBJECT INVEST VALUE</span>
                    <div className="flex items-baseline space-x-1.5">
                      <strong className="text-japan-teal font-serif font-bold text-lg">
                        {(p.priceJpy / 10000).toLocaleString()} 萬日圓
                      </strong>
                      <span className="text-xs text-gray-500">
                        (約 NT$ {(p.priceTwd / 10000).toFixed(0)} 萬)
                      </span>
                    </div>
                  </div>

                  <div className="flex space-x-1">
                    <button
                      onClick={() => {
                        setNightPrice(p.location === "箱根" ? 45000 : 35000);
                        setRooms(p.roomsCount);
                        const element = document.getElementById("minshuku-calculator-box");
                        if (element) element.scrollIntoView({ behavior: "smooth" });
                      }}
                      title="模擬本案收益"
                      className="p-2 border border-gold-300 text-gold-700 bg-white hover:bg-gold-50 rounded-sm cursor-pointer"
                    >
                      <Calculator className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => onOpenInquiry(`諮詢【B. 神奈川民宿】：${p.title}`, "B")}
                      className="bg-japan-teal hover:bg-japan-blue text-white text-xs font-semibold px-4 py-2 rounded-sm transition-all shadow-xs cursor-pointer"
                    >
                      索取投資書
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


        {/* MINSHUKU & REGULATION SELF-TEST MATRIX (大正製藥精緻風格法規檢測) */}
        <div className="bg-white border-2 border-gold-200 rounded-sm p-6 lg:p-10 mb-12 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-gold-150 mb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 bg-gold-100 text-gold-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                <Sparkles className="w-3 h-3 animate-spin" />
                <span>一級建築士 ＆ 行政書士雙核邏輯</span>
              </div>
              <h3 className="font-serif font-bold text-xl md:text-2xl text-slate-900 mt-1">
                民宿與溫泉旅館 ｜ 日本合規自測矩陣
              </h3>
            </div>
            <p className="text-xs text-gray-500 mt-2 md:mt-0 font-mono">
              COMPLIANCE AUDIT PANEL v2026
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Input Questions (Interactive checks) */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs text-gray-600 leading-relaxed">
                如果您在神奈川（箱根、鎌倉等）已有關注的標的，或者手中有中古物件，可利用下方矩陣評估是否能合法取得 365 天經營執照（簡易宿所）或 180 天民宿新法牌照：
              </p>

              {/* Question 1: Zone Type */}
              <div className="bg-cream p-4 border border-gold-100 rounded-sm">
                <label className="block text-xs font-bold text-slate-800 mb-2">
                  Q1. 目標物件所在區域的「都市計畫用途地域」為何？
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setZoneType("commercial")}
                    className={`p-2.5 text-xs border rounded-xs font-medium text-left transition-all ${
                      zoneType === "commercial"
                        ? "bg-japan-teal text-white border-japan-teal shadow-xs font-semibold"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gold-300"
                    }`}
                  >
                    商業、準工業、準商業區 <span className="block text-[9px] text-gray-400 font-sans mt-0.5">(無營業天數限制)</span>
                  </button>
                  <button
                    onClick={() => setZoneType("residential")}
                    className={`p-2.5 text-xs border rounded-xs font-medium text-left transition-all ${
                      zoneType === "residential"
                        ? "bg-japan-teal text-white border-japan-teal shadow-xs font-semibold"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gold-300"
                    }`}
                  >
                    住宅第一/二類專用地域 <span className="block text-[9px] text-gray-400 font-sans mt-0.5">(限制上課日，依市規條例)</span>
                  </button>
                  <button
                    onClick={() => setZoneType("restricted")}
                    className={`p-2.5 text-xs border rounded-xs font-medium text-left transition-all ${
                      zoneType === "restricted"
                        ? "bg-japan-teal text-white border-japan-teal shadow-xs font-semibold"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gold-300"
                    }`}
                  >
                    保護禁限區 / 鄰近高規學校 <span className="block text-[9px] text-gray-400 font-sans mt-0.5">(法規禁絕或申請困難)</span>
                  </button>
                </div>
              </div>

              {/* Other Options Toggles (High quality interactive switches) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Fire checklist */}
                <div className="flex items-start space-x-3 p-3 bg-cream border border-gold-100 rounded-sm">
                  <input
                    type="checkbox"
                    id="checkbox-fire"
                    checked={hasFireSpecs}
                    onChange={(e) => setHasFireSpecs(e.target.checked)}
                    className="w-4.5 h-4.5 accent-japan-teal text-white mt-0.5 rounded cursor-pointer"
                  />
                  <div>
                    <label htmlFor="checkbox-fire" className="text-xs font-bold text-slate-800 cursor-pointer block">
                      配有合規消防與安全引導
                    </label>
                    <span className="text-[10px] text-gray-500 leading-tight block mt-0.5">
                      自動火警報知設備、逃生通道、噴淋龍頭。
                    </span>
                  </div>
                </div>

                {/* Earthquake toggle */}
                <div className="flex items-start space-x-3 p-3 bg-cream border border-gold-100 rounded-sm">
                  <input
                    type="checkbox"
                    id="checkbox-earthquake"
                    checked={isNewEarthquakeStd}
                    onChange={(e) => setIsNewEarthquakeStd(e.target.checked)}
                    className="w-4.5 h-4.5 accent-japan-teal text-white mt-0.5 rounded cursor-pointer"
                  />
                  <div>
                    <label htmlFor="checkbox-earthquake" className="text-xs font-bold text-slate-800 cursor-pointer block">
                      屬於1981年新耐震結構
                    </label>
                    <span className="text-[10px] text-gray-500 leading-tight block mt-0.5">
                      或已通過一級構造師之抗震結構補強工事評估。
                    </span>
                  </div>
                </div>

                {/* Condominium Rule check */}
                <div className="flex items-start space-x-3 p-3 bg-cream border border-gold-100 rounded-sm">
                  <input
                    type="checkbox"
                    id="checkbox-neighbor"
                    checked={hasNeighborConsent}
                    onChange={(e) => setHasNeighborConsent(e.target.checked)}
                    className="w-4.5 h-4.5 accent-japan-teal text-white mt-0.5 rounded cursor-pointer"
                  />
                  <div>
                    <label htmlFor="checkbox-neighbor" className="text-xs font-bold text-slate-800 cursor-pointer block">
                      公寓管理條例無明令禁止
                    </label>
                    <span className="text-[10px] text-gray-500 leading-tight block mt-0.5">
                      (管委會和週邊住戶無書面抗告排除)。
                    </span>
                  </div>
                </div>

                {/* Own status */}
                <div className="flex items-start space-x-3 p-3 bg-cream border border-gold-100 rounded-sm">
                  <input
                    type="checkbox"
                    id="checkbox-ownership"
                    checked={ownership === "owned"}
                    onChange={(e) => setOwnership(e.target.checked ? "owned" : "leased")}
                    className="w-4.5 h-4.5 accent-japan-teal text-white mt-0.5 rounded cursor-pointer"
                  />
                  <div>
                    <label htmlFor="checkbox-ownership" className="text-xs font-bold text-slate-800 cursor-pointer block">
                      置產買斷持有永久產權
                    </label>
                    <span className="text-[10px] text-gray-500 leading-tight block mt-0.5">
                      非向二房客承租轉租產權 ( owned property )。
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Compliance dynamic output */}
            <div className="lg:col-span-5 bg-slate-50 border-2 border-gold-300 p-6 rounded-sm flex flex-col justify-between">
              <div>
                <span className="text-[9px] text-gold-700 font-mono tracking-widest block font-bold uppercase mb-2">
                  METRIC DIAGNOSIS RESULT
                </span>
                
                <h4 className="font-serif font-bold text-lg text-slate-900 border-b border-gray-200 pb-2 mb-4">
                  現場測算專家評估意見
                </h4>

                {/* Dynamic Status box */}
                <div className={`p-4 rounded border mb-4 font-sans ${
                  getComplianceStatus().status === "excellent"
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                    : getComplianceStatus().status === "warning"
                    ? "bg-amber-50 border-amber-300 text-amber-950"
                    : getComplianceStatus().status === "critical"
                    ? "bg-rose-50 border-rose-300 text-rose-950"
                    : "bg-blue-50 border-blue-200 text-blue-950"
                }`}>
                  <div className="flex items-center space-x-2 font-bold text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{getComplianceStatus().label}</span>
                  </div>
                  <p className="text-xs mt-2 leading-relaxed">
                    {getComplianceStatus().desc}
                  </p>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  * 註：日本各自治體（箱根町、鎌倉市）多有獨立「民宿管理專屬細則」，有些地區在寒暑假大旺季住宅區禁止申報經營。委託三協興產，我們會出具專業行政書士正式法律報告，排除一切灰色盲區。
                </p>
              </div>

              <button
                onClick={() => onOpenInquiry(`諮詢日本民宿執照自測結果：【${getComplianceStatus().label}】，希望諮詢合規工程與代辦。`, "B")}
                className="w-full mt-6 py-2 bg-japan-teal hover:bg-japan-blue text-white text-xs font-semibold tracking-wider rounded-sm shadow-xs cursor-pointer"
              >
                免費獲取一對一持牌顧問合規分析報告
              </button>
            </div>

          </div>

        </div>


        {/* MINSHUKU MONTHLY CASHFLOW ESTIMATOR TOOL (民宿月度收益與託管費試算工具) */}
        <div id="minshuku-calculator-box" className="bg-japan-teal text-white border-2 border-gold-300 rounded-sm p-6 lg:p-10 mb-16 shadow-xl relative overflow-hidden">
          
          <div className="flex items-center space-x-2.5 pb-4 border-b border-white/10 mb-6">
            <Calculator className="w-6 h-6 text-gold-300 shrink-0" />
            <div>
              <h3 className="font-serif font-bold text-xl md:text-2.5xl text-white">
                神奈川民宿 ｜ 營益與運營託管實算
              </h3>
              <p className="text-gold-200 text-xs">
                基於箱根、鎌倉、湘南實際民宿物業及 OTA 平台抽成之財務動態模型
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
            
            {/* Direct Input sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:col-span-6 gap-6">
              
              {/* Average nightly rate */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  1. 平均每晚住宿單價 (客單價)
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <input
                    type="range"
                    min={15000}
                    max={120000}
                    step={25000}
                    value={nightPrice}
                    onChange={(e) => setNightPrice(Number(e.target.value))}
                    className="flex-grow accent-gold-300 cursor-pointer h-1"
                  />
                  <span className="font-mono text-gold-300 font-bold text-sm shrink-0 bg-slate-950/40 px-3 py-1 rounded border border-gold-500/20">
                    ¥{nightPrice.toLocaleString()} / 晚
                  </span>
                </div>
                <span className="text-[10px] text-gray-300 block">
                  * 鎌倉精緻和風民居一般 3.5萬-5.5萬，箱根高奢純溫泉簡易宿所 8萬-12萬
                </span>
              </div>

              {/* Occupancy Rate slider */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  2. 預期全年平均入宿率 (<span className="text-gold-300 font-mono font-bold">{occupancyRate}%</span>)
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <input
                    type="range"
                    min={45}
                    max={90}
                    step={5}
                    value={occupancyRate}
                    onChange={(e) => setOccupancyRate(Number(e.target.value))}
                    className="flex-grow accent-gold-300 cursor-pointer h-1"
                  />
                  <span className="font-mono text-gold-300 font-bold text-sm shrink-0 bg-slate-950/40 px-3 py-1 rounded border border-gold-500/20">
                    約 {Math.round(0.3 * occupancyRate)} 晚 / 月
                  </span>
                </div>
              </div>

              {/* Number of Rooms (or independent villas config) */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  3. 同時運營之房數或整棟客房配置: <span className="text-gold-300 font-mono font-bold">{rooms} 間房</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full accent-gold-300 cursor-pointer h-1"
                />
              </div>

              {/* Sankyo management tier package */}
              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1.5 uppercase tracking-wider">
                  4. 三協エステート 全代管服務佣金比例: <span className="text-gold-300 font-mono font-bold">{managementTier}%</span>
                </label>
                <input
                  type="range"
                  min={15}
                  max={25}
                  step={1}
                  value={managementTier}
                  onChange={(e) => setManagementTier(Number(e.target.value))}
                  className="w-full accent-gold-300 cursor-pointer h-1"
                />
                <span className="text-[10px] text-gray-300 block mt-1">
                  * 包含：多國客服上架、密碼鎖派送、24h社區噪音異常排解、五星清衛物聯網對接。
                </span>
              </div>

            </div>

            {/* Calculated Earnings display block */}
            <div className="lg:col-span-6 bg-slate-950 p-6 md:p-8 rounded-sm border border-gold-300/40">
              <h4 className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase mb-4 border-b border-white/5 pb-2">
                MONTHLY ESTATE SHEET ｜ 每月預期利潤結算 
              </h4>

              <div className="space-y-4">
                {/* Gross income */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">預計月度營業總額 (Gross Turnover):</span>
                  <span className="font-mono text-white font-semibold">
                    ¥ {Math.round(monthlyGrossJpy).toLocaleString()} 円
                  </span>
                </div>

                {/* Management fees */}
                <div className="flex justify-between items-center text-sm text-gray-300">
                  <span>三協全代管系統月服務費 ({managementTier}%):</span>
                  <span className="font-mono text-white">
                    - ¥ {Math.round(managementFeeJpy).toLocaleString()} 円
                  </span>
                </div>

                {/* Cleaning & Laundry package */}
                <div className="flex justify-between items-center text-sm text-gray-300">
                  <span>預估每次客退五星極致清潔費 (計次):</span>
                  <span className="font-mono text-white">
                    - ¥ {Math.round(fixedCleaningJpy).toLocaleString()} 円
                  </span>
                </div>

                {/* Local Taxes */}
                <div className="flex justify-between items-center text-sm text-gray-300">
                  <span>物業稅、水電瓦斯與消防險預扣 (約8%):</span>
                  <span className="font-mono text-white">
                    - ¥ {Math.round(estimatedTaxOverheadJpy).toLocaleString()} 円
                  </span>
                </div>

                <div className="border-t border-white/10 my-4 h-[1px]"></div>

                {/* Net Income passive */}
                <div className="flex justify-between items-center p-3.5 bg-gradient-to-r from-gold-950/50 to-japan-teal/30 border border-gold-500/20 rounded">
                  <div>
                    <span className="text-gold-200 font-serif font-bold text-xs uppercase block">
                      估計每月扣除託管後「淨被動利潤」:
                    </span>
                    <span className="text-[10px] text-gray-400 leading-tight block mt-0.5">
                      ( Net Passive Profit under Sankyo system )
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-2xl text-gold-300 font-bold block">
                      ¥ {Math.round(netPassiveJpy > 0 ? netPassiveJpy : 0).toLocaleString()} 円
                    </span>
                    <span className="text-xs text-white">
                      (約 NT$ {Math.round(netPassiveJpy > 0 ? netPassiveTwd : 0).toLocaleString()} 元)
                    </span>
                  </div>
                </div>

                {/* Break-even advice */}
                <div className="bg-slate-900 border border-gold-300/20 p-3 mt-4 text-[10px] text-gray-300 rounded">
                  <p>
                    📈 <strong className="text-gold-300">三協市場報告：</strong>
                    本測算模組採納湘南海岸、箱根強羅線實際民宿實操數據。
                    此被動淨利潤是在扣除所有清潔清掃、平台佣金、我司管家託管費以及水電諸開銷之後的「真實淨流入資金 (True cash inflow)」。
                    以購買 9500 萬日圓民宿試算，年純回報(Net Yield)可穩健達 <strong className="text-gold-300">{((netPassiveJpy * 12) / 95000000 * 100).toFixed(2)}%</strong> 左右，利潤極佳。
                  </p>
                </div>
              </div>

              {/* Call inquiry with calculated budget */}
              <button
                onClick={() => onOpenInquiry(`諮詢【B. 民宿投資】：希望尋找神奈川地區，目標月營收金額在 ¥ ${Math.round(monthlyGrossJpy/10000)}萬円、託管房數在 ${rooms}間 左右的項目。`, "B")}
                className="w-full mt-6 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-900 font-bold text-xs uppercase tracking-widest rounded-sm shadow-md transition-all cursor-pointer"
              >
                獲取該地區可持照高營收未公開物業清單
              </button>

            </div>

          </div>

        </div>


        {/* KANAGAWA FAQS */}
        <div className="bg-white border border-gold-200 rounded-sm p-6 lg:p-10 mb-10">
          <div className="text-center mb-8">
            <span className="text-[10px] text-gold-600 uppercase tracking-widest font-mono font-bold">
              LODGING FAQS & REGULATORY
            </span>
            <h3 className="font-serif font-bold text-2xl text-slate-900 mt-1">
              神奈川民宿與旅館業執照合規問答 (FAQ)
            </h3>
            <div className="w-10 h-0.5 bg-gold-500 mx-auto mt-2"></div>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {KANAGAWA_FAQ.map((faq, idx) => (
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
