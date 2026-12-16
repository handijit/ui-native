import { formatDecimal } from "../helpers/number.helper";

/**
 * Every string a component shows or announces by itself, in Turkish. An app changes them through
 * `LabelsProvider`; components never hard-code text.
 */
export const DEFAULT_LABELS = {
  close: "Kapat",
  back: "Geri",
  clear: "Temizle",
  loading: "Yükleniyor",
  showPassword: "Şifreyi göster",
  hidePassword: "Şifreyi gizle",
  more: "Diğer işlemler",
  required: "zorunlu",
  retry: "Yeniden dene",
  offline: "İnternet bağlantısı yok.",
  increase: "Artır",
  decrease: "Azalt",
  selected: "seçili",
  search: "Ara",
  ratingOf: (value: number, max: number) =>
    `${max} üzerinden ${String(value).replace(".", ",")}`,
  stepOf: (current: number, total: number) => `Adım ${current} / ${total}`,
  characterCount: (count: number, max: number) => `${count} / ${max}`,
  addPhoto: "Fotoğraf ekle",
  remove: "Kaldır",
  // --- form controls (group A) ---
  currency: "TL",
  selectPlaceholder: "Seçin",
  removeItem: (name: string) => `Kaldır: ${name}`,
  // --- end form controls ---
  // --- surfaces and feedback (group B) ---
  cancel: "Vazgeç",
  send: "Gönder",
  attach: "Dosya ekle",
  message: "Mesaj",
  messagePlaceholder: "Mesaj yazın",
  emptyValue: "–",
  countOverflow: (max: number) => `${max}+`,
  newCount: (count: string) => `${count} yeni`,
  notifications: "Bildirimler",
  pageOf: (current: number, total: number) => `Sayfa ${current} / ${total}`,
  percent: (value: number) => `%${value}`,
  stepDone: "tamamlandı",
  stepCurrent: "şu anki adım",
  timelineDone: "Tamamlandı",
  timelineCurrent: "Sürüyor",
  timelinePending: "Bekliyor",
  timelineFailed: "Başarısız",
  chatMine: "Siz",
  chatSending: "Gönderiliyor",
  chatSent: "Gönderildi",
  chatDelivered: "İletildi",
  chatRead: "Okundu",
  chatFailed: "Gönderilemedi",
  // --- end surfaces and feedback ---
  // --- 0.2.0 ---
  newDot: "yeni",
  longPressHint: "Diğer seçenekler için basılı tutun",
  oldPrice: "eski fiyat",
  discountOff: (percent: number) => `%${formatDecimal(percent)} indirim`,
  // --- end 0.2.0 ---
  // --- 0.3.0 ---
  longPressAction: "Diğer seçenekler",
  openLink: (name: string) => `Aç: ${name}`,
  // --- end 0.3.0 ---
  // --- 0.4.0 ---
  noResults: "Eşleşen sonuç yok.",
  resultCount: (count: number) => `${count} sonuç`,
  // --- end 0.4.0 ---
  // --- 0.7.0 ---
  datePlaceholder: "GG.AA.YYYY",
  dateHint: "Gün, ay ve yıl; örneğin 16.12.2026",
  // --- end 0.7.0 ---
} as const;

export type Labels = {
  [K in keyof typeof DEFAULT_LABELS]: (typeof DEFAULT_LABELS)[K] extends (
    ...args: infer A
  ) => string
    ? (...args: A) => string
    : string;
};
