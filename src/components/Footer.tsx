import React from "react";
import { Landmark, ShieldAlert, ShieldCheck, Mail, Phone, MapPin, Building2 } from "lucide-react";

interface FooterProps {
  setView: (v: "home" | "tokyo" | "kanagawa" | "about") => void;
}

export default function Footer({ setView }: FooterProps) {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-japan-blue text-gray-300 border-t-4 border-gold-500 font-sans mt-auto" id="footer-container">
      {/* Upper informative row - matching Japanese real estate style */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/10 text-xs text-gray-400">
        
        {/* Branch 1 */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex items-center space-x-2 text-white font-serif font-bold text-sm">
            <Building2 className="w-4 h-4 text-gold-300" />
            <span>東京銀座 本社 (Tokyo Headquarter)</span>
          </div>
          <p className="leading-relaxed">
            〒104-0061 東京都中央區銀座五丁目8番15號 銀座三協大樓 2F<br/>
            電話: +81 (0)3-6280-1760 ｜ 聯絡信箱: tokyo-info@sankyo-estate.com
          </p>
          <p className="text-[10px] leading-normal text-gray-500">
            * 業務主對口: 東京都心五區（港區、千代田、澀谷、新宿、中央）一億日元到十億日元以內高淨值豪華地契配置
          </p>
        </div>

        {/* Branch 2 */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex items-center space-x-2 text-white font-serif font-bold text-sm">
            <MapPin className="w-4 h-4 text-gold-300" />
            <span>神奈川箱根 運營所 (Kanagawa Branch)</span>
          </div>
          <p className="leading-relaxed">
            〒250-0408 神奈川縣足柄下郡箱根町強羅1300-45 強羅名泉會館 2F<br/>
            電話: +81 (0)80-4943-1760 ｜ 聯絡信箱: kanagawa-minshuku@sankyo-estate.com
          </p>
          <p className="text-[10px] leading-normal text-gray-500">
            * 業務主對口: 箱根、鎌倉、江之島、湘南海岸民宿新法登記、古民房消防抗震改裝、全年簡易宿所簡易持照委託託管
          </p>
        </div>

        {/* Credentials and partner credits */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex items-center space-x-2 text-white font-serif font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-gold-300" />
            <span>平台安全保障與信用夥伴</span>
          </div>
          <p className="leading-relaxed">
            三協エステート為日本 <strong>Big Advance</strong> 企業媒合網絡推薦認證企業 (序列號 #1760)，
            對手金融信貸由 <strong>千葉信用金庫 (Chiba Shinkin Bank)</strong>、橫濱銀行等信用金融機構戰略合作護航。
          </p>
          <div className="bg-slate-900 border border-gold-500/20 px-3 py-1.5 rounded text-[10px] text-gold-300 font-serif font-semibold">
            東京都知事(2)第9820号 ｜ 國土交通大臣(住宅宿泊管理業者)登録第国-2795号
          </div>
        </div>

      </div>

      {/* Main navigation footer rows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        
        {/* Brand identity */}
        <div className="flex items-center space-x-2">
          <div className="bg-gold-500 p-1.5 rounded-xs text-slate-950 font-serif font-bold">三協</div>
          <div>
            <span className="font-serif font-bold text-white tracking-widest text-sm">三協エステート 株式會社</span>
            <p className="text-[9px] text-gray-500 font-mono">Sankyo Estate & Kosan | Big Advance Platform #1760</p>
          </div>
        </div>

        {/* Footer shortcuts */}
        <div className="flex flex-wrap justify-center gap-4 text-gray-400">
          <button onClick={() => setView("home")} className="hover:text-gold-300 transition-colors">首頁 Gate 門戶</button>
          <span>•</span>
          <button onClick={() => setView("tokyo")} className="hover:text-gold-300 transition-colors">A. 東京一億元豪邸</button>
          <span>•</span>
          <button onClick={() => setView("kanagawa")} className="hover:text-gold-300 transition-colors">B. 神奈川民宿及簡易宿所</button>
          <span>•</span>
          <button onClick={() => setView("about")} className="hover:text-gold-300 transition-colors">公司基本會計規章</button>
        </div>

      </div>

      {/* Extreme Bottom Legal and copyright bar */}
      <div className="bg-slate-950 text-[10px] text-gray-500 py-4 border-t border-white/5 text-center px-4">
        <div className="max-w-7xl mx-auto space-y-1">
          <p className="font-sans leading-relaxed">
            【免責與合規聲明】本網站所提供之所有不動產收益試算及貸款條件，均依照日本 2018 年住宅宿泊事業法、簡易宿所相關消防條例、及對口銀行公布之外國人融資標準利率公式進行模型計算。實際成交之產權登記、貸款利率、民宿收益可能依個案、各自治體政策及客戶資產信譽而有所變動。
          </p>
          <p className="font-mono">
            &copy; {currentYear} 三協エステート (Sankyo Estate Ltd.). All rights reserved. Powered by Big Advance Network #1760. Licensed Real Estate Broker under Tokyo Prefecture Metropolitan Govt.
          </p>
        </div>
      </div>
    </footer>
  );
}
