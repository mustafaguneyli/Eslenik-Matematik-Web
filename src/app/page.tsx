import Link from "next/link";
import { startOfDay } from "date-fns";
import { ArrowRight, BookOpenText, CirclePlay, Flame, Layers3, Sparkles, Trophy } from "lucide-react";

import { LeaderboardPanel } from "@/components/study/leaderboard-panel";
import { StudyResourceCard } from "@/components/study/resource-card";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { db } from "@/lib/db";
import { getLandingPageData, getLeaderboard } from "@/lib/queries";

export default async function LandingPage() {
  const [data, leaderboard, dailyQuestion, flashcards] = await Promise.all([
    getLandingPageData(),
    getLeaderboard(undefined, 7),
    db.dailyQuestion.findFirst({
      where: {
        publishedFor: { gte: startOfDay(new Date()) },
        isActive: true,
      },
      include: { exam: true },
      orderBy: { publishedFor: "asc" },
    }),
    db.flashcard.findMany({
      where: { status: "PUBLISHED" },
      include: { exam: true, topic: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
  ]);

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-3 lg:flex">
          <Link href="/pdfs">
            <Button variant="ghost">PDF&apos;ler</Button>
          </Link>
          <Link href="/question-bank">
            <Button variant="ghost">Soru Bankası</Button>
          </Link>
          <Link href="/daily-question">
            <Button variant="ghost">Günün Sorusu</Button>
          </Link>
          <Link href="/dashboard">
            <Button>Çalışmaya Başla</Button>
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-16 pt-6 lg:px-8 lg:pt-8">
        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="overflow-hidden bg-gradient-to-br from-[#123b95] via-[#1f5fe0] to-[#0f9f8f] p-0 text-white">
            <div className="grid-pattern h-full p-6 md:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                    <Sparkles className="h-4 w-4" />
                    Girişsiz, hızlı ve odaklı matematik çalışma alanı
                  </div>
                  <div className="space-y-4">
                    <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight md:text-6xl">
                      Siteye gir, sınavını seç ve birkaç saniyede çözmeye başla.
                    </h1>
                    <p className="max-w-2xl text-base leading-8 text-white/78 md:text-lg">
                      PDF setleri, soru modu, günün sorusu, çözüm videoları ve formül kartları aynı akışta.
                      Öğrencinin dikkati tasarıma değil çalışmaya gitsin.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/dashboard">
                      <Button size="lg" className="bg-white text-[#123b95] hover:bg-[#eef4ff]">
                        Misafir Olarak Başla
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/pdfs">
                      <Button variant="ghost" size="lg" className="border border-white/14 bg-white/10 text-white hover:bg-white/16">
                        PDF&apos;leri İncele
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="space-y-4 rounded-[30px] border border-white/12 bg-white/10 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white/76">Bugün platformda</p>
                    <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-semibold">{data.latestPdfs.length} yeni içerik</span>
                  </div>
                  {data.latestPdfs.slice(0, 3).map((pdf) => (
                    <div key={pdf.id} className="rounded-[24px] bg-white/10 p-4">
                      <p className="text-sm text-white/68">{pdf.exam.name}</p>
                      <p className="mt-2 text-lg font-semibold">{pdf.title}</p>
                      <p className="mt-1 text-sm text-white/70">
                        {pdf.topic.name} · {pdf.questionCount} soru
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Sınav Seçimi</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">Doğrudan doğru içeriğe geç</h2>
              <p className="text-sm leading-7 text-[var(--muted)]">
                LGS, TYT ve AYT içerikleri ayrı akışlarda hazır. Gereksiz yönlendirme yok.
              </p>
            </div>
            <div className="grid gap-4">
              {data.exams.map((exam) => (
                <Link key={exam.id} href={`/question-bank?exam=${exam.type}`}>
                  <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-0.5 hover:border-[#c9d8f8]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">{exam.name}</p>
                        <p className="mt-2 text-3xl font-bold text-[var(--foreground)]">{exam.type}</p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--muted)]">
                        {exam.publishedPdfCount} PDF
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {exam.description ?? "İlgili konu ve PDF setlerine tek tıkla ulaş."}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exam.highlightedTopics.map((topic) => (
                        <span key={topic.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[var(--foreground)]">
                          {topic.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <Card className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff3e8] text-[#c46a0f]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c46a0f]">Günün Sorusu</p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                  Kısa bir odak turu ile güne başla
                </h2>
              </div>
            </div>
            {dailyQuestion ? (
              <div className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                    {dailyQuestion.exam.name}
                  </span>
                  <span className="text-sm text-[var(--muted)]">Bugüne özel yayınlandı</span>
                </div>
                <p className="mt-4 text-lg font-semibold leading-8 text-[var(--foreground)]">{dailyQuestion.questionText}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/daily-question">
                    <Button>Şimdi Çöz</Button>
                  </Link>
                  {dailyQuestion.videoUrl ? (
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--muted)]">
                      <CirclePlay className="h-4 w-4 text-[var(--accent)]" />
                      Video çözüm mevcut
                    </span>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="rounded-[30px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
                Bugün için aktif soru bulunmuyor. Yeni içerik hazır olduğunda burada görünecek.
              </div>
            )}
          </Card>

          <Card className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <Layers3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Konu Başlıkları</p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                  Hangi alandan başlamak istiyorsun?
                </h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {data.exams.map((exam) => (
                <div key={exam.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                  <p className="text-sm font-semibold text-[var(--foreground)]">{exam.name}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exam.highlightedTopics.map((topic) => (
                      <span key={topic.id} className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                        {topic.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Popüler ve Yeni PDF&apos;ler</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
                Çalışmaya hemen başlanabilecek setler
              </h2>
            </div>
            <Link href="/pdfs">
              <Button variant="ghost">Tüm PDF&apos;leri Gör</Button>
            </Link>
          </div>
          <div className="grid gap-6 xl:grid-cols-3">
            {data.featuredPdfs.map((pdf) => (
              <StudyResourceCard
                key={pdf.id}
                title={pdf.title}
                description={pdf.description}
                examLabel={pdf.exam.name}
                subjectLabel={pdf.subject.name}
                topicLabel={pdf.topic.name}
                difficulty={pdf.difficulty}
                questionCount={pdf.questionCount}
                viewCount={pdf.viewCount}
                coverImage={pdf.coverImage}
                detailHref={`/pdfs/${pdf.slug}`}
                questionHref={`/question-mode/${pdf.slug}`}
                viewerHref={`/pdfs/${pdf.slug}/viewer`}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <LeaderboardPanel
            title="Haftalık Liderlik"
            description="Anonim rumuzlarla bu hafta en çok soru çözen öğrenciler."
            entries={leaderboard.slice(0, 8)}
            periodLabel="Son 7 Gün"
          />

          <Card className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <BookOpenText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Formül Kartları</p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                  Hızlı tekrar için kısa kartlar
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              {flashcards.map((card) => (
                <div key={card.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                      {card.exam?.name ?? "Genel"}
                    </span>
                    {card.topic ? <span className="text-sm text-[var(--muted)]">{card.topic.name}</span> : null}
                  </div>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Ön Yüz</p>
                  <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">{card.front}</p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Arka Yüz</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{card.back}</p>
                </div>
              ))}
            </div>

            <Link href="/flashcards">
              <Button className="w-full">
                Kartlara Git
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "PDF, soru ve video tek akışta",
              description: "Öğrenci içerik arasında kaybolmadan aynı sayfa düzeniyle ilerler.",
              icon: CirclePlay,
            },
            {
              title: "Basit, temiz ve hızlı",
              description: "Yoğun efektler yerine anlaşılır kartlar ve net çağrılar kullanılır.",
              icon: Sparkles,
            },
            {
              title: "Çalışma motivasyonu görünür",
              description: "Liderlik, seri ve ilerleme bileşenleri öğrenciyi baskılamadan yönlendirir.",
              icon: Trophy,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title} className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="text-sm leading-7 text-[var(--muted)]">{item.description}</p>
              </Card>
            );
          })}
        </section>
      </main>
    </div>
  );
}
