export interface TokyoProperty {
  id: string;
  title: string;
  titleJa: string;
  priceJpy: number; // in JPY, e.g., 180000000 (1.8亿)
  priceTwd: number; // in TWD, approximate
  area: string; // e.g., "港區", "澀谷區", "千代田區", "新宿區"
  address: string;
  layout: string; // e.g., "3LDK", "2LDK"
  sizeSqm: number;
  builtYear: number;
  image: string;
  highlights: string[];
  description: string;
  station: string;
}

export interface KanagawaMinpaku {
  id: string;
  title: string;
  titleJa: string;
  location: string; // e.g., "箱根", "鎌倉", "江之島", "橫濱"
  priceJpy: number;
  priceTwd: number;
  licenseStatus: "completed" | "processing" | "needs_renovation";
  expectedYield: number; // e.g., 8.5 for 8.5%
  rating: number;
  image: string;
  highlights: string[];
  description: string;
  hasLicense: boolean;
  roomsCount: number;
}

export interface NewsItem {
  id: string;
  date: string;
  category: "東京房地產" | "神奈川民宿" | "公司公告" | "法規更新";
  title: string;
  summary: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  serviceInterest: "A" | "B" | "both";
  budget: string;
  message: string;
  agreeToPrivacy: boolean;
}
