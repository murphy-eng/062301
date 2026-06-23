import React from "react";
import { Landmark, Award, ShieldCheck, Briefcase, FileBadge, CheckCircle, Users } from "lucide-react";

export default function AboutCompany() {
  const teamMembers = [
    {
      name: "鈴木 賢二 (Kenji Suzuki)",
      title: "代表取締役社長 / 創辦人",
      desc: "在日本不動產業界深耕 22 年，曾任職三井不動產核心資產部。專長一億日圓以上巨額物業、不良債權重整、以及大型溫泉旅館產權整合。具有國家『宅地建物取引士』與『不動產鑑定士』高資証書。",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "林 佩貞 (Pei-Chen Lin)",
      title: "海外投資部董事 / 首席對華服務專員",
      desc: "留學日本早稻田大學並於日本定居。雙母語資格，擁有12年跨國資產移轉、投資架構規劃及信託帳戶託管實務經驗。全力協助大中華區高淨值客戶與日本信用金庫進行低利貸款對接。",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "山口 拓海 (Takumi Yamaguchi)",
      title: "一級建築士 / 民宿抗震消防改造總監督",
      desc: "專攻日本民泊與旅館業法合規改造。主導過箱根、鎌倉超過 75 棟古民居、溫泉別墅的耐火、耐震補強與室內五星日系美學設計。深刻掌握各地消防現檢審查條款，確保100%持牌過關。",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div className="bg-cream py-12 px-4 sm:px-6 lg:px-8 japanese-grid" id="about-company-section">
      <div className="max-w-6xl mx-auto bg-white border-2 border-gold-200 shadow-xl rounded-sm p-6 lg:p-12">
        
        {/* Banner with stamp */}
        <div className="relative border-b-2 border-gold-300 pb-8 mb-8 text-center md:text-left">
          <div className="absolute top-0 right-0 hidden md:block bg-japan-red text-white font-serif font-bold p-3.5 border-4 border-white shadow-md rounded-full rotate-12 tracking-widest text-xs uppercase select-none">
            三協<br/>出品
          </div>
          <span className="text-xs text-gold-600 font-mono tracking-widest uppercase block font-bold">
            BIG ADVANCE #1760 APPROVED PARTNER
          </span>
          <h2 className="font-serif font-bold text-3xl md:text-4.5xl text-slate-950 mt-1.5">
            關於三協エステート ｜ 三協興產株式會社
          </h2>
          <p className="text-xs text-gray-500 font-mono mt-1">Sankyo Estate & Co., Ltd. - Corporate Registry & History</p>
        </div>

        {/* Corporate Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center space-x-2">
              <Landmark className="w-5 h-5 text-gold-500" />
              <span>「極致合規，穩健守護」的日系執念</span>
            </h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed mt-4 font-sans">
              我們深知海外置產的焦慮。在日圓處於黃金窗口的今天，市面充滿誇大收益、遊走在灰色法律地帶的黑心案件。
              三協エステート作為日本 <strong>Big Advance</strong> 企業信用媒合平台的正規合作夥伴，受地方信用金庫及日本宅建協會的嚴格合規查核。
            </p>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed mt-3 font-sans">
              在<strong>東京都心中奢物業（1億日圓以上）</strong>仲介領域，我們與各大知名地標建商與未公開家族信託對手盤對接，為買家爭取最頂尖的抗通膨永久地契；在<strong>神奈川縣民宿</strong>開發中，我們不搞擦邊球，主攻「旅館業簡易宿所」365天持牌運作，配合全托管清洁運營，真正幫您在海外建立長期高收益、抗通膨的合法被動現金流。
            </p>
          </div>

          <div className="bg-gold-50 p-6 border border-gold-200 rounded-sm">
            <h3 className="font-serif font-bold text-base text-slate-900 border-b border-gold-200 pb-2 mb-4">
              我們的四項核心合規承諾：
            </h3>
            <ul className="space-y-3 text-xs md:text-sm text-slate-800">
              <li className="flex items-start space-x-2.5">
                <CheckCircle className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span><strong>永久產權 (所有權保證)：</strong>所有仲介豪宅物件均為百分之百永久獨立產權，附帶日本司法書士地契登簿。</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span><strong>銀行渠道融資：</strong>藉由與信託合作關係，協助高資信外籍投資人申請日本在地地方信用金庫商業融資貸款。</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span><strong>100% 合規消防抗震：</strong>未持照民宿絕不託管上架。所有改造案均由我司一級建築士和行政書士雙核過過關，杜絕斷照風險。</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span><strong>一體化代管清潔：</strong>神奈川自有高規格物業清潔車隊與多國OTA訂房管家，足不出戶月度淨利即時到帳。</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Meet the professional Team */}
        <div className="border-t border-gray-150 pt-10 mb-12">
          <div className="text-center mb-8">
            <h3 className="font-serif font-bold text-2xl text-slate-900 flex items-center justify-center space-x-2">
              <Users className="w-5.5 h-5.5 text-gold-500" />
              <span>專業中日整合顧問團隊</span>
            </h3>
            <div className="w-10 h-[2px] bg-gold-500 mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-card border border-gray-150 rounded-sm overflow-hidden flex flex-col justify-between shadow-xs">
                <div>
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale-25 contrast-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-4 text-white">
                      <p className="font-serif font-bold text-base">{member.name}</p>
                      <p className="text-[10px] text-gold-300 font-mono tracking-wider">{member.title}</p>
                    </div>
                  </div>
                  <div className="p-4 text-xs text-gray-600 leading-relaxed font-sans">
                    {member.desc}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                  <span>三協興產 · APPROVED</span>
                  <Award className="w-3.5 h-3.5 text-gold-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Registry Specification Panel */}
        <div className="border-t border-gray-150 pt-10">
          <h3 className="font-serif font-bold text-lg text-slate-900 mb-4 text-center md:text-left">
            株式會社基本資質及公規登記表 (会社概要)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-800 border-collapse border border-gold-200">
              <tbody>
                <tr className="border-b border-gold-100 bg-gold-50/40">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold w-1/4">商號名稱 (会社名)</th>
                  <td className="p-3 font-sans font-medium">三協興產株式會社 (Sankyo Kosan / Sankyo Estate Co., Ltd.)</td>
                </tr>
                <tr className="border-b border-gold-100">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">登記本社地址 (本店)</th>
                  <td className="p-3 font-sans">〒104-0061 東京都中央区銀座五丁目8番15號 2樓 (銀座三協大樓)</td>
                </tr>
                <tr className="border-b border-gold-100 bg-gold-50/40">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">神奈川營業所地址 (支店)</th>
                  <td className="p-3 font-sans">〒250-0408 神奈川県足柄下郡箱根町強羅1300-45 (箱根強羅營運所)</td>
                </tr>
                <tr className="border-b border-gold-100">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">不動產仲介業執照 (免許証)</th>
                  <td className="p-3 font-sans">
                    東京都知事 (2) 第 9820 號<br/>
                    <span className="text-[10px] text-gray-500">(國土交通省房地產經營合規執照，保障跨國大額交易，宅地建物取引業者)</span>
                  </td>
                </tr>
                <tr className="border-b border-gold-100 bg-gold-50/40">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">民宿宿泊管理業執照 (登録証)</th>
                  <td className="p-3 font-sans">
                    國土交通大臣（住宅宿泊管理業者）登録番号第 国-2795 號<br/>
                    <span className="text-[10px] text-gray-500">(合法進行神奈川縣及全日本民宿託管、清掃運營、以及住客隱私代管執牌地位)</span>
                  </td>
                </tr>
                <tr className="border-b border-gold-100">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">加盟公會名稱 (加盟団体)</th>
                  <td className="p-3 font-sans flex flex-col space-y-1">
                    <span>(公社) 全日本不動産協会東京都本部會士</span>
                    <span>(公社) 不動産保証協会會士</span>
                    <span>(一般社) 住宅宿泊協会（JASHA）正會員</span>
                  </td>
                </tr>
                <tr className="bg-gold-50/40">
                  <th className="p-3 bg-gold-100/60 font-serif font-bold">對口融資信用金融機構</th>
                  <td className="p-3 font-sans">千葉信用金庫（Chiba Shinkin Bank）、橫濱銀行、東京之星銀行（針對海外買家低利置產商業通道）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
