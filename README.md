# MathFlow

LGS, TYT ve AYT öğrencileri için geliştirilen modern matematik çalışma platformu.

## Özellikler

- Öğrenci tarafında görünür giriş olmadan misafir oturumu
- Öğrenci ana sayfası, soru bankası ve PDF kütüphanesi
- Dahili PDF görüntüleyici
- Soru kartı modu ve cevap kontrol akışı
- YouTube çözüm videoları
- Rumuz ile yorum paylaşımı, favoriler, yanlış sorular ve daha sonra çöz listeleri
- Günün sorusu, streak ve rozet sistemi
- Net hesaplayıcı ve deneme takibi
- Gizli yönetim girişi ve içerik yönetimi ekranları
- Firebase kuralları, indeksleri ve ortam değişkeni örnekleri

## Kurulum

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Uygulama ardından `http://localhost:3000` adresinde çalışır.

## Yönetim Girişi

- Yönetici girişi: `/yonetim-giris`
- Yerel örnek yönetici hesabı seed ile oluşturulur.

## Firebase Hazırlığı

- `.env.example` içinde hem yerel hem Firebase bağlantısı için gerekli değişkenler bulunur.
- `firestore.rules`, `storage.rules` ve `firestore.indexes.json` dosyaları Firebase tarafı için hazırdır.
- Mevcut yerel sürüm sıfır konfigürasyon geliştirme için Prisma + SQLite kullanmaya devam eder.
- PDF ve kapak yüklemeleri yerelde `public/uploads` altında saklanır.
