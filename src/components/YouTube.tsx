import { useState } from 'react';
import { PlayCircle, ArrowUpRight } from 'lucide-react';
import { YoutubeIcon } from './BrandIcons';
import { LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

type VideoCategory = 'teaching' | 'research' | 'publication' | 'abdimas' | 'support';
type VideoFilter = 'all' | VideoCategory;

type VideoMeta = {
  duration: string;
  href?: string;
  src?: string;
  thumb?: string;
  cat: VideoCategory;
};

const CATEGORY_ORDER: VideoCategory[] = ['teaching', 'research', 'publication', 'abdimas', 'support'];

const VIDEO_META: VideoMeta[] = [
  // Seri kuliah CBK1BAB4 — Pengajaran
  { duration: '4:22', href: 'https://www.youtube.com/watch?v=ZexV-95pnIs', thumb: `${import.meta.env.BASE_URL}videos/bk01-berpikir-komputasional-thumb.jpg`, cat: 'teaching' },
  { duration: '4:09', href: 'https://www.youtube.com/watch?v=jQF_ioSy1KI', thumb: `${import.meta.env.BASE_URL}videos/bk02-dekomposisi-thumb.jpg`, cat: 'teaching' },
  { duration: '4:09', href: 'https://www.youtube.com/watch?v=qP1H0ork7K8', thumb: `${import.meta.env.BASE_URL}videos/bk03-pola-abstraksi-thumb.jpg`, cat: 'teaching' },
  { duration: '4:11', href: 'https://www.youtube.com/watch?v=y7Fiec4R2cs', thumb: `${import.meta.env.BASE_URL}videos/bk04-algoritma-thumb.jpg`, cat: 'teaching' },
  { duration: '4:11', href: 'https://www.youtube.com/watch?v=Z1cAZxJuBWw', thumb: `${import.meta.env.BASE_URL}videos/bk05-tipe-data-thumb.jpg`, cat: 'teaching' },
  { duration: '3:59', href: 'https://www.youtube.com/watch?v=uniHU83EXYo', thumb: `${import.meta.env.BASE_URL}videos/bk06-percabangan-thumb.jpg`, cat: 'teaching' },
  { duration: '4:05', href: 'https://www.youtube.com/watch?v=nUS9UHeIQBY', thumb: `${import.meta.env.BASE_URL}videos/bk07-perulangan-thumb.jpg`, cat: 'teaching' },
  { duration: '4:08', href: 'https://www.youtube.com/watch?v=oZVRmWkswMM', thumb: `${import.meta.env.BASE_URL}videos/bk08-kombinasi-thumb.jpg`, cat: 'teaching' },
  { duration: '4:39', href: 'https://www.youtube.com/watch?v=mEysjAFwe6I', thumb: `${import.meta.env.BASE_URL}videos/bk09-pencarian-thumb.jpg`, cat: 'teaching' },
  { duration: '4:50', href: 'https://www.youtube.com/watch?v=lcbpoGIRX94', thumb: `${import.meta.env.BASE_URL}videos/bk10-graf-thumb.jpg`, cat: 'teaching' },
  // Seri kuliah CBK4OBB3 Sistem Informasi — Pengajaran
  { duration: '5:40', href: 'https://www.youtube.com/watch?v=__Nex7dWBPQ', thumb: `${import.meta.env.BASE_URL}videos/si01-thumb.jpg`, cat: 'teaching' },
  { duration: '5:31', href: 'https://www.youtube.com/watch?v=IKxVIINIneY', thumb: `${import.meta.env.BASE_URL}videos/si02-thumb.jpg`, cat: 'teaching' },
  { duration: '5:08', href: 'https://www.youtube.com/watch?v=yhqKsL1oaXo', thumb: `${import.meta.env.BASE_URL}videos/si03-thumb.jpg`, cat: 'teaching' },
  { duration: '5:47', href: 'https://www.youtube.com/watch?v=cmC_RJ78cLM', thumb: `${import.meta.env.BASE_URL}videos/si04-thumb.jpg`, cat: 'teaching' },
  { duration: '4:58', href: 'https://www.youtube.com/watch?v=IkpiAMA7J6U', thumb: `${import.meta.env.BASE_URL}videos/si05-thumb.jpg`, cat: 'teaching' },
  { duration: '5:13', href: 'https://www.youtube.com/watch?v=alOCrOVYUEY', thumb: `${import.meta.env.BASE_URL}videos/si06-thumb.jpg`, cat: 'teaching' },
  { duration: '5:22', href: 'https://www.youtube.com/watch?v=_1N1jQ67R90', thumb: `${import.meta.env.BASE_URL}videos/si07-thumb.jpg`, cat: 'teaching' },
  { duration: '5:06', href: 'https://www.youtube.com/watch?v=Qc7jN4GeBU0', thumb: `${import.meta.env.BASE_URL}videos/si08-thumb.jpg`, cat: 'teaching' },
  { duration: '5:17', href: 'https://www.youtube.com/watch?v=fEsdv2CFJi0', thumb: `${import.meta.env.BASE_URL}videos/si09-thumb.jpg`, cat: 'teaching' },
  { duration: '5:20', href: 'https://www.youtube.com/watch?v=FPlnrnUV6Jo', thumb: `${import.meta.env.BASE_URL}videos/si10-thumb.jpg`, cat: 'teaching' },
  { duration: '5:28', href: 'https://www.youtube.com/watch?v=Km3Fe13_blM', thumb: `${import.meta.env.BASE_URL}videos/si11-thumb.jpg`, cat: 'teaching' },
  { duration: '5:30', href: 'https://www.youtube.com/watch?v=KD3chYS2bFI', thumb: `${import.meta.env.BASE_URL}videos/si12-thumb.jpg`, cat: 'teaching' },
  { duration: '5:18', href: 'https://www.youtube.com/watch?v=fTJu7a28WhU', thumb: `${import.meta.env.BASE_URL}videos/si13-thumb.jpg`, cat: 'teaching' },
  { duration: '5:14', href: 'https://www.youtube.com/watch?v=jsxiKkyZhXc', thumb: `${import.meta.env.BASE_URL}videos/si14-thumb.jpg`, cat: 'teaching' },
  { duration: '5:24', href: 'https://www.youtube.com/watch?v=eXkwD9pm5e8', thumb: `${import.meta.env.BASE_URL}videos/si15-thumb.jpg`, cat: 'teaching' },
  { duration: '5:42', href: 'https://www.youtube.com/watch?v=ih0T1AOzZ08', thumb: `${import.meta.env.BASE_URL}videos/si16-thumb.jpg`, cat: 'teaching' },
  // Profil & roadmap riset
  { duration: '4:33', href: 'https://www.youtube.com/watch?v=hW6olp0uems', thumb: `${import.meta.env.BASE_URL}videos/profil-roadmap-thumb.jpg`, cat: 'research' },
  // Diseminasi publikasi RAG kampus
  { duration: '4:07', href: LINKS.videoRag, thumb: 'https://i.ytimg.com/vi/qEa4Pg19rYs/maxresdefault.jpg', cat: 'publication' },
  { duration: '5:01', href: 'https://www.youtube.com/watch?v=E2vnzCkWfN8', thumb: `${import.meta.env.BASE_URL}videos/ws-vqo-thumb.jpg`, cat: 'publication' },
  { duration: '4:35', href: 'https://www.youtube.com/watch?v=ssFUTYDbqzI', thumb: `${import.meta.env.BASE_URL}videos/anxiety-thumb.jpg`, cat: 'publication' },
  // Pemberdayaan UMKM
  { duration: '6:32', href: 'https://www.youtube.com/watch?v=QsMEf5Y9I5w', thumb: `${import.meta.env.BASE_URL}videos/umkm-ai-hemat-thumb.jpg`, cat: 'abdimas' },
  // Segera hadir
  { duration: '', cat: 'teaching' },
  { duration: '', cat: 'abdimas' },
];

export default function YouTube() {
  const { t } = useLang();
  const [active, setActive] = useState<VideoFilter>('all');
  const videos = VIDEO_META.map((meta, i) => ({
    ...meta,
    title: t.youtube.titles[i],
    desc: t.youtube.descs[i],
    duration: meta.duration || t.youtube.comingSoon,
  }));
  const counts = CATEGORY_ORDER.reduce<Record<VideoCategory, number>>(
    (acc, c) => ({ ...acc, [c]: videos.filter((v) => v.cat === c).length }),
    { teaching: 0, research: 0, publication: 0, abdimas: 0, support: 0 },
  );
  const visibleCats = CATEGORY_ORDER.filter((c) => counts[c] > 0);
  const filtered = active === 'all' ? videos : videos.filter((v) => v.cat === active);

  const tabCls = (isActive: boolean) =>
    `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
      isActive
        ? 'border-brand bg-brand text-white shadow-sm'
        : 'border-gray-200 bg-white text-navy hover:border-brand/40 hover:text-brand-800'
    }`;

  return (
    <section id="youtube" className="defer-render bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-ember">{t.youtube.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t.youtube.title}</h2>
            <p className="mt-3 text-base text-navy-muted">{t.youtube.tagline}</p>
            <p className="mt-3 max-w-2xl border-l-4 border-brand/40 bg-brand/5 px-4 py-2.5 text-xs leading-relaxed text-navy-muted">
              {t.youtube.aiDisclosure}
            </p>
          </div>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600/40"
          >
            <YoutubeIcon className="h-5 w-5" aria-hidden />
            {t.youtube.visit}
          </a>
        </div>

        <div
          role="group"
          aria-label={t.youtube.catLabel}
          className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button type="button" onClick={() => setActive('all')} aria-pressed={active === 'all'} className={tabCls(active === 'all')}>
            {t.youtube.categories.all}
            <span className={active === 'all' ? 'text-white/75' : 'text-navy-muted'}>{videos.length}</span>
          </button>
          {visibleCats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={tabCls(active === c)}
            >
              {t.youtube.categories[c]}
              <span className={active === c ? 'text-white/75' : 'text-navy-muted'}>{counts[c]}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => {
            const cardCls =
              'group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg';
            const body = (
              <>
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-navy via-navy-light to-brand">
                  {v.src ? (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={v.thumb}
                      className="absolute inset-0 h-full w-full object-cover"
                    >
                      <source src={v.src} type="video/mp4" />
                      <track
                        kind="subtitles"
                        src={`${import.meta.env.BASE_URL}videos/umkm-ai-hemat.vtt`}
                        srcLang="id"
                        label="Bahasa Indonesia"
                      />
                      {v.title}
                    </video>
                  ) : (
                    <>
                      {v.thumb && (
                        <img
                          src={v.thumb}
                          alt={v.title}
                          width={1280}
                          height={720}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                      />
                      <div className="relative grid h-full place-items-center">
                        <span className="relative flex h-12 w-12 items-center justify-center">
                          <span
                            aria-hidden
                            className="absolute inline-flex h-full w-full rounded-full bg-white/25 motion-safe:animate-ping"
                          />
                          <PlayCircle
                            className="relative h-12 w-12 text-white/90 drop-shadow-lg transition group-hover:scale-110"
                            aria-hidden
                          />
                        </span>
                      </div>
                    </>
                  )}
                  <span className="absolute left-2 top-2 rounded-full bg-navy/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                    {t.youtube.categories[v.cat]}
                  </span>
                  <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {v.duration}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold leading-snug text-navy">{v.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-muted">{v.desc}</p>
                  {(v.href || v.src) && (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-brand">
                      {v.src ? t.youtube.watchHere : t.youtube.watch}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  )}
                </div>
              </>
            );
            return v.href ? (
              <a
                key={v.title + v.href}
                href={v.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardCls} hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40`}
              >
                {body}
              </a>
            ) : (
              <article key={v.title} className={cardCls}>
                {body}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
