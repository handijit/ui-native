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
  ratingOf: (value: number, max: number) => `${max} üzerinden ${value}`,
  stepOf: (current: number, total: number) => `Adım ${current} / ${total}`,
  characterCount: (count: number, max: number) => `${count} / ${max}`,
  addPhoto: "Fotoğraf ekle",
  remove: "Kaldır",
  // --- form controls (group A) ---
  // --- end form controls ---
  // --- surfaces and feedback (group B) ---
  // --- end surfaces and feedback ---
} as const;

export type Labels = {
  [K in keyof typeof DEFAULT_LABELS]: (typeof DEFAULT_LABELS)[K] extends (
    ...args: infer A
  ) => string
    ? (...args: A) => string
    : string;
};
