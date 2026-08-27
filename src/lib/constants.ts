export const SESSION_COOKIE = "mathflow_session";

export const EXAM_LABELS = {
  LGS: "LGS",
  TYT: "TYT",
  AYT: "AYT",
} as const;

export const DIFFICULTY_LABELS = {
  EASY: "Kolay",
  MEDIUM: "Orta",
  HARD: "Zor",
} as const;

export const DIFFICULTY_COLORS = {
  EASY: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  MEDIUM: "bg-amber-100 text-amber-700 ring-amber-200",
  HARD: "bg-rose-100 text-rose-700 ring-rose-200",
} as const;

export const studentNavigation = [
  { href: "/dashboard", label: "Ana Sayfa" },
  { href: "/question-bank", label: "Soru Bankası" },
  { href: "/pdfs", label: "PDF'ler" },
  { href: "/daily-question", label: "Günün Sorusu" },
  { href: "/flashcards", label: "Formül Kartları" },
  { href: "/progress", label: "Net Takibi" },
  { href: "/leaderboard", label: "Liderlik" },
  { href: "/profile", label: "Profil" },
];

export const mobileNavigation = [
  { href: "/dashboard", label: "Ana Sayfa" },
  { href: "/question-bank", label: "Sorular" },
  { href: "/daily-question", label: "Günün Sorusu" },
  { href: "/progress", label: "İlerleme" },
  { href: "/profile", label: "Profil" },
];

export const adminNavigation = [
  { href: "/yonetim", label: "Kontrol Paneli" },
  { href: "/yonetim/pdfs", label: "PDF Yönetimi" },
  { href: "/yonetim/questions", label: "Soru Yönetimi" },
  { href: "/yonetim/videos", label: "Video Yönetimi" },
  { href: "/yonetim/categories", label: "Kategori Yönetimi" },
  { href: "/yonetim/outcomes", label: "Kazanım Yönetimi" },
  { href: "/yonetim/daily-question", label: "Günün Sorusu" },
  { href: "/yonetim/flashcards", label: "Formül Kartları" },
  { href: "/yonetim/users", label: "Kullanıcılar" },
  { href: "/yonetim/comments", label: "Yorumlar" },
  { href: "/yonetim/badges", label: "Rozetler" },
  { href: "/yonetim/analytics", label: "Analitik" },
  { href: "/yonetim/settings", label: "Ayarlar" },
];
