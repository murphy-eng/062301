import React, { useState } from "react";
import { InquiryForm } from "../types";
import { 
  Send, ShieldCheck, Mail, Phone, User, CalendarDays, 
  CheckCircle, Landmark, Compass, Building, MessageSquare, ArrowRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormProps {
  initialSubject?: string;
  initialServiceType?: "A" | "B" | "both" | "general" | null;
  onClose?: () => void;
}

export default function ContactForm({ initialSubject = "", initialServiceType, onClose }: ContactFormProps) {
  const [formData, setFormData] = useState<InquiryForm>({
    name: "",
    email: "",
    phone: "",
    serviceInterest: initialServiceType && ["A", "B", "both"].includes(initialServiceType)
      ? (initialServiceType as "A" | "B" | "both") 
      : "both",
    budget: "1.5億 - 3億日圓 (約 NT$3150萬 - 6300萬)",
    message: initialSubject 
      ? `您好，我對貴司的這一物件非常感興趣：\n「${initialSubject}」\n希望能進一步索取相關未公開格局圖、信託資料與融資成數說明，謝謝！` 
      : "您好，我正在進行日系資產配置評估，希望與您的專業顧問取得聯繫，諮詢合規置產及全包式代辦管理業務。",
    agreeToPrivacy: true
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [serialNumber, setSerialNumber] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.agreeToPrivacy) {
      return;
    }
    setLoading(true);
    
    // Simulate API request
    setTimeout(() => {
      const generatedSerial = "SKE-" + Math.floor(100000 + Math.random() * 900000);
      setSerialNumber(generatedSerial);
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="bg-white border-2 border-gold-300 rounded-sm p-6 lg:p-10 shadow-2xl relative overflow-hidden" id="inquiry-form-section">
      <div className="absolute top-0 left-0 w-2 h-full bg-japan-blue"></div>
      
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            key="form"
          >
            {/* Form Titles */}
            <div className="mb-8 border-b border-gray-150 pb-5">
              <span className="bg-gold-500 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 tracking-wider rounded-sm font-mono uppercase inline-block mb-2">
                RESERVATION FORM
              </span>
              <h3 className="font-serif font-bold text-2xl text-slate-950">
                專屬貴賓一對一 ｜ 置產託管線上預約
              </h3>
              <p className="text-xs text-gray-700 font-sans mt-1">
                送出後，我方專屬雙語（國語 ＆ 日本語）宅建代表與持牌律師顧問，將在 24 小時內與您聯繫。
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label htmlFor="form-name" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <User className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>貴賓姓名 (お名前) <strong className="text-japan-red">*</strong></span>
                  </label>
                  <input
                    id="form-name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="例如：林先生 / 陳小姐"
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-300 bg-cream"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="form-phone" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <Phone className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>聯絡電話 (電話番号) <strong className="text-japan-red">*</strong></span>
                  </label>
                  <input
                    id="form-phone"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="請輸入：+886-9XX-XXX-XXX"
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-300 bg-cream"
                  />
                </div>

                {/* Email */}
                <div className="sm:col-span-2">
                  <label htmlFor="form-email" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <Mail className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>常用電子信箱 (メールアドレス) <strong className="text-japan-red">*</strong></span>
                  </label>
                  <input
                    id="form-email"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="例如：customer@example.com"
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-300 bg-cream"
                  />
                </div>

                {/* Segment Interest */}
                <div>
                  <label htmlFor="form-interest" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <Compass className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>主要諮詢項目 (ご相談内容) <strong className="text-japan-red">*</strong></span>
                  </label>
                  <select
                    id="form-interest"
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value as "A" | "B" | "both" })}
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm bg-cream focus:border-gold-500"
                  >
                    <option value="both">兩大板塊皆關注 (東京豪宅 ＆ 神奈川民宿)</option>
                    <option value="A">【A項】東京都心 1億元以上奢華豪宅仲介</option>
                    <option value="B">【B項】神奈川縣民宿與簡易宿所資格/託管</option>
                  </select>
                </div>

                {/* Budget selection */}
                <div>
                  <label htmlFor="form-budget" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <Landmark className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>投資配置預算規模 (ご予算) <strong className="text-japan-red">*</strong></span>
                  </label>
                  <select
                    id="form-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm bg-cream focus:border-gold-500"
                  >
                    <option value="1億日圓以下">1億日圓以下 (特別資質預約)</option>
                    <option value="1億 - 1.5億日圓 (約 NT$2100萬 - 3150萬)">1億 - 1.5億日圓 (約 NT$2100萬 - 3150萬)</option>
                    <option value="1.5億 - 3億日圓 (約 NT$3150萬 - 6300萬)">1.5億 - 3億日圓 (約 NT$3150萬 - 6300萬)</option>
                    <option value="3億 - 5億日圓 (約 NT$6300萬 - 1億500萬)">3億 - 5億日圓 (約 NT$6300萬 - 1億500萬)</option>
                    <option value="5億日圓以上 (約 NT$1億500萬以上)">5億日圓以上 (約 NT$1億500萬以上)</option>
                  </select>
                </div>

                {/* Message Box */}
                <div className="sm:col-span-2">
                  <label htmlFor="form-message" className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center">
                    <MessageSquare className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>詳細諮詢要點 (ご要望・メッセージ)</span>
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="請在此輸入您的需求備註，例如期望地段、對貸款成數的特殊要求等..."
                    className="w-full text-xs p-3 border border-gray-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-300 bg-cream font-sans"
                  />
                </div>

              </div>

              {/* Privacy protection tick */}
              <div className="flex items-start space-x-2 bg-slate-50 p-3.5 border border-gray-200 rounded-sm">
                <input
                  type="checkbox"
                  required
                  id="form-privacy"
                  checked={formData.agreeToPrivacy}
                  onChange={(e) => setFormData({ ...formData, agreeToPrivacy: e.target.checked })}
                  className="w-4.5 h-4.5 accent-japan-blue mt-0.5 rounded cursor-pointer"
                />
                <label htmlFor="form-privacy" className="text-[11px] text-gray-600 leading-normal cursor-pointer">
                  我已閱讀並同意三協興產的<strong>「隱私安全保障規章（個人情報保護方針）」</strong>。
                  三協承諾：所有諮詢紀錄均進入內部高等加密系统，絕不洩漏給第三方機構，確保外資對手交易與資產調撥的高度私密防護。
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-between pt-2">
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 text-xs font-semibold rounded-sm tracking-wider hover:bg-gray-50 cursor-pointer"
                  >
                    取消關閉
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-8 py-3 bg-gradient-to-r from-japan-blue to-japan-teal hover:from-japan-teal hover:to-japan-blue text-white text-xs font-bold uppercase tracking-widest rounded-sm shadow-md hover:shadow-xl transition-all flex items-center space-x-2 ml-auto cursor-pointer ${
                    loading ? "opacity-60 cursor-not-allowed" : "hover:scale-102 active:scale-98"
                  }`}
                  id="submit-inquiry-btn"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>加密儲存傳輸中...</span>
                    </>
                  ) : (
                    <>
                      <span>送出預約專屬諮詢</span>
                      <Send className="w-4 h-4 text-white" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key="success"
            className="text-center py-10"
            id="submission-success-modal"
          >
            <div className="w-16 h-16 bg-emerald-100 border border-emerald-400 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center space-x-1.5 bg-gold-100 border border-gold-300 text-gold-800 text-xs font-mono font-bold px-3 py-1 rounded mb-4">
              <span>掛號處理序號：{serialNumber}</span>
            </div>

            <h3 className="font-serif font-bold text-2.5xl text-slate-900 mb-3">
              線上預約成功！(送信が完了しました)
            </h3>
            
            <p className="max-w-md mx-auto text-xs md:text-sm text-gray-700 leading-relaxed mb-8">
              感謝貴賓 <strong className="text-slate-900">{formData.name}</strong> 的預約託付。
              本系統已成功將您的投資預算 <strong className="text-gold-700 font-serif">{formData.budget}</strong> 
              及諮詢要點寫入三協銀行級加密客戶系統。
              我們將會指派負責 {formData.serviceInterest === "A" ? "東京都心一億元豪宅仲介" : formData.serviceInterest === "B" ? "神奈川民宿合規與託管" : "整合性資產配置"} 的首席雙語宅建代表，於 24 小時之內親自與您取得電話聯繫。
            </p>

            <div className="bg-slate-50 border border-gray-250 p-6 rounded-sm max-w-lg mx-auto text-left mb-8">
              <span className="text-[10px] text-gold-600 font-mono tracking-widest font-bold uppercase block mb-1">
                MEMORANDUM & INSTANT CHANNELS
              </span>
              <p className="text-xs text-slate-800 mb-3 font-semibold">
                如果您需要極速即時諮詢，以下通道已為您雙向開通：
              </p>
              <ul className="text-xs text-gray-600 space-y-2 font-mono">
                <li>🟢 <strong>專員 Line ID (中華海外對口專線):</strong> <span className="text-slate-900 select-all font-semibold hover:bg-gold-50 px-1 py-0.5">sankyo-estate-tw</span></li>
                <li>🟡 <strong>專員 WeChat (極速直撥):</strong> <span className="text-slate-900 select-all font-semibold hover:bg-gold-50 px-1 py-0.5">sankyo_estate</span></li>
                <li>🔵 <strong>東銀座本社登記電話:</strong> <span className="text-slate-900 font-semibold select-all font-mono">03-6280-1760</span></li>
              </ul>
            </div>

            <div className="flex justify-center space-x-3">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    ...formData,
                    name: "",
                    phone: "",
                    email: ""
                  });
                }}
                className="px-5 py-2.5 border border-gold-300 text-gold-800 hover:bg-gold-50 text-xs font-semibold rounded-sm transition-all cursor-pointer"
              >
                再次提交諮詢表單
              </button>
              {onClose && (
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-japan-blue text-white text-xs font-bold rounded-sm hover:bg-japan-teal transition-all cursor-pointer"
                >
                  關閉本視窗
                </button>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
