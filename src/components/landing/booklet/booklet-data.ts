export type BookletItem = {
  id: string;
  title: string;
  subtitle: string;
  index: number;
  href: string;
  spineLabel: string;
  ink: string;
  paper: string;
  illustration: "guest" | "pdf" | "daily" | "progress" | "coaching";
};

export const ESLENIK_LOGO = "/brand/eslenik-logo.png";

export const BOOKLET_ITEMS: BookletItem[] = [
  {
    id: "guest",
    title: "MISAFIR GİRİŞ",
    subtitle: "Kayıt yok · hemen başla",
    index: 1001,
    href: "/oturum/misafir?next=/dashboard",
    spineLabel: "EM·01",
    ink: "#1e3a5f",
    paper: "#f4f0e8",
    illustration: "guest",
  },
  {
    id: "pdf",
    title: "PDF AKIŞI",
    subtitle: "Set · video · kaynak",
    index: 1002,
    href: "/pdfs",
    spineLabel: "EM·02",
    ink: "#0f4c44",
    paper: "#eef6f3",
    illustration: "pdf",
  },
  {
    id: "daily",
    title: "GÜNÜN SORUSU",
    subtitle: "Seri · baskısız ritim",
    index: 1003,
    href: "/daily-question",
    spineLabel: "EM·03",
    ink: "#7c3a12",
    paper: "#faf3ea",
    illustration: "daily",
  },
  {
    id: "coaching",
    title: "KOÇLUK",
    subtitle: "Net takibi · çalışma planı",
    index: 1004,
    href: "/progress",
    spineLabel: "EM·04",
    ink: "#5b21b6",
    paper: "#f6f1fc",
    illustration: "coaching",
  },
];

export const BOOKLET_TOTAL = BOOKLET_ITEMS.length;
