import React from "react";
import { Landmark, Phone, CalendarCheck, MapPin, Building, ChevronRight, Compass } from "lucide-react";

interface NavbarProps {
  currentView: "home" | "tokyo" | "kanagawa" | "about";
  setView: (view: "home" | "tokyo" | "kanagawa" | "about") => void;
  onOpenInquiry: () => void;
}

export default function Navbar({ currentView, setView, onOpenInquiry }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-japan-blue border-b-2 border-gold-300 text-white shadow-md">
      {/* Top reassuring banner - similar to Taisho's comforting support info */}
      <div className="bg-gold-800 text-gold-100 text-xs py-2 px-4 flex justify-between items-center border-b border-gold-700/50">
        <div className="flex items-center space-x-3">
          <span className="bg-gold-500 text-slate-950 font-semibold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase font-mono">
            Big Advance #1760
          </span>
          <span className="hidden sm:inline">三協興產株式會社推薦代理 | 千葉信用金庫及地方銀行對口夥伴</span>
        </div>
        <div className="flex items-center space-x-4">
          <a href="tel:080-4943-1760" className="flex items-center hover:text-white transition-colors duration-200">
            <Phone className="w-3.5 h-3.5 mr-1" />
            <span className="font-mono">聯絡專線 (日文/中文): 080-4943-1760</span>
          </a>
          <span className="text-gold-300">|</span>
          <span className="text-[11px] font-sans">JP / TW 雙語整合支援</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo and Brand */}
        <div 
          onClick={() => setView("home")} 
          className="flex items-center space-x-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="bg-gradient-to-br from-gold-300 to-gold-600 p-2.5 rounded-sm shadow-inner text-slate-950 group-hover:scale-105 transition-transform duration-300">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <h1 className="font-serif font-bold text-lg md:text-xl tracking-wider text-white group-hover:text-gold-300 transition-colors duration-300">
                三協エステート
              </h1>
              <span className="text-xs text-gold-300 font-serif">Sankyo Estate Ltd.</span>
            </div>
            <p className="text-[10px] text-gray-300 tracking-widest font-sans uppercase">
              日本合規房地產仲介 ＆ 民宿牌照託管專家
            </p>
          </div>
        </div>

        {/* Navigation Categories */}
        <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2">
          <button
            id="nav-home-btn"
            onClick={() => setView("home")}
            className={`px-3 py-2 text-xs md:text-sm font-medium rounded-sm transition-all duration-300 ${
              currentView === "home"
                ? "bg-gold-500 text-slate-950 font-semibold"
                : "text-gray-300 hover:text-white hover:bg-slate-800"
            }`}
          >
            首頁門戶 Gate
          </button>

          <button
            id="nav-tokyo-btn"
            onClick={() => setView("tokyo")}
            className={`px-3 py-2 text-xs md:text-sm font-medium rounded-sm transition-all duration-300 flex items-center space-x-1 ${
              currentView === "tokyo"
                ? "bg-gold-500 text-slate-950 font-semibold"
                : "text-gray-300 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>A. 東京都心豪宅 (1億+)</span>
          </button>

          <button
            id="nav-kanagawa-btn"
            onClick={() => setView("kanagawa")}
            className={`px-3 py-2 text-xs md:text-sm font-medium rounded-sm transition-all duration-300 flex items-center space-x-1 ${
              currentView === "kanagawa"
                ? "bg-gold-500 text-slate-950 font-semibold"
                : "text-gray-300 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>B. 神奈川民宿 / 旅館</span>
          </button>

          <button
            id="nav-about-btn"
            onClick={() => setView("about")}
            className={`px-3 py-2 text-xs md:text-sm font-medium rounded-sm transition-all duration-300 ${
              currentView === "about"
                ? "bg-gold-500 text-slate-950 font-semibold"
                : "text-gray-300 hover:text-white hover:bg-japan-teal"
            }`}
          >
            公司簡介
          </button>

          <button
            id="nav-inquiry-btn"
            onClick={onOpenInquiry}
            className="ml-2 px-4 py-2 text-xs md:text-sm bg-gradient-to-r from-japan-red to-[#da4f49] hover:from-[#da4f49] hover:to-japan-red text-white font-semibold rounded-sm shadow-md flex items-center space-x-1.5 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <CalendarCheck className="w-4 h-4 text-white animate-pulse" />
            <span>預約諮詢</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
