"use client";

import { useEffect, useState } from "react";
import { Vazirmatn } from "next/font/google";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
});

const frames = ["home", "book", "player"] as const;
type Frame = (typeof frames)[number];

const chapters = [
  ["۰۱", "درخواست", "شنوندگان کتاب را درخواست می‌کنند و تقاضا جمع می‌شود."],
  ["۰۲", "شیوهٔ اجرا", "جامعه دربارهٔ صدا، لحن، سرعت و فضاسازی نظر می‌دهد."],
  ["۰۳", "فراخوان گوینده", "برای هر نسخه فقط چند جایگاه محدود باز می‌شود."],
  ["۰۴", "انتخاب", "حمایت جامعه و بازبینی کیفی نوا، با هم گوینده را انتخاب می‌کنند."],
  ["۰۵", "نسخهٔ رسمی", "فصل‌ها منتشر می‌شوند و شنوندگان گوش می‌دهند و امتیاز می‌دهند."],
];

const speeds = ["۰٫۸", "۱", "۱٫۲", "۱٫۵", "۲"];
const sleeps = ["خاموش", "۱۵ دقیقه", "۳۰ دقیقه", "۴۵ دقیقه", "پایان فصل"];

const NavaStudy = () => {
  const [frame, setFrame] = useState<Frame>("home");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.18);
  const [speed, setSpeed] = useState("۱");
  const [speedOpen, setSpeedOpen] = useState(false);
  const [sleep, setSleep] = useState("خاموش");
  const [sleepOpen, setSleepOpen] = useState(false);
  const [bookTab, setBookTab] = useState("نسخه‌ها");

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setProgress((value) => (value >= 1 ? 0.04 : value + 0.03));
    }, 200);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Nava pages">
        {[
          ["home", "Home"],
          ["book", "Book"],
          ["player", "Player"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={frame === id}
            onClick={() => setFrame(id as Frame)}
            className={`min-h-11 px-4 text-xs tracking-wide ${
              frame === id ? "bg-paper text-ink" : "border border-white/15 text-mist"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={`${vazir.className} overflow-hidden rounded-xl border border-black/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)]`}>
        <div className="flex items-center gap-2 border-b border-black/10 bg-[#f7f4ee] px-4 py-2 text-[11px] text-[#7a7268]" dir="rtl">
          <span>نوا</span>
          <span className="mr-auto rounded-full border border-[#e4ded3] px-2 py-0.5">نمونه</span>
        </div>
        <div className="max-h-[74vh] overflow-y-auto" dir="rtl">
          {frame === "home" && <HomeFrame />}
          {frame === "book" && <BookFrame tab={bookTab} setTab={setBookTab} />}
          {frame === "player" && (
            <PlayerFrame
              playing={playing}
              progress={progress}
              speed={speed}
              speedOpen={speedOpen}
              sleep={sleep}
              sleepOpen={sleepOpen}
              onToggle={() => setPlaying((value) => !value)}
              onSpeed={() => {
                setSpeedOpen((value) => !value);
                setSleepOpen(false);
              }}
              onPickSpeed={(value) => {
                setSpeed(value);
                setSpeedOpen(false);
              }}
              onSleep={() => {
                setSleepOpen((value) => !value);
                setSpeedOpen(false);
              }}
              onPickSleep={(value) => {
                setSleep(value);
                setSleepOpen(false);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const Logo = ({ dark = false }: { dark?: boolean }) => (
  <span className="inline-flex items-center gap-2">
    <span className="flex size-8 items-center justify-center gap-[3px] rounded-[9px] bg-[#c2452d]">
      <span className="h-2 w-[3px] rounded-sm bg-white" />
      <span className="h-4 w-[3px] rounded-sm bg-white" />
      <span className="h-[11px] w-[3px] rounded-sm bg-white" />
    </span>
    <span className={`text-2xl font-black ${dark ? "text-[#f3efe8]" : "text-[#1c1a17]"}`}>نوا</span>
  </span>
);

const SiteHeader = ({ dark = false }: { dark?: boolean }) => (
  <header className={`sticky top-0 z-10 flex h-[68px] items-center justify-between border-b px-4 ${dark ? "border-[#3a352f] bg-[#1c1a17] text-[#f3efe8]" : "border-[#e4ded3] bg-white text-[#1c1a17]"}`}>
    <div className="flex items-center gap-6">
      <Logo dark={dark} />
      <nav className={`hidden gap-5 text-sm md:flex ${dark ? "text-[#a9a196]" : "text-[#4a443d]"}`}>
        {["کشف", "درخواست کتاب", "پروژه‌ها", "کتابخانه"].map((item, index) => (
          <span key={item} className={index === 0 && !dark ? "border-b-2 border-[#c2452d] py-5 text-[#1c1a17]" : ""}>
            {item}
          </span>
        ))}
      </nav>
    </div>
    <span className={`hidden rounded-full border px-3 py-1.5 text-xs sm:inline ${dark ? "border-[#3a352f]" : "border-[#e4ded3] text-[#7a7268]"}`}>
      جستجو
    </span>
  </header>
);

const HomeFrame = () => (
  <div className="bg-[#f7f4ee] text-[#1c1a17]">
    <SiteHeader />
    <section className="grid gap-8 px-5 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="text-sm text-[#7a7268]">کتاب صوتی، به انتخاب شنوندگان</p>
        <h2 className="mt-3 text-4xl font-extrabold leading-[1.35]">
          کتاب بعدی را
          <span className="block">با صدای خودت انتخاب کن.</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-8 text-[#4a443d]">
          در نوا شنوندگان تعیین می‌کنند کدام کتاب صوتی شود و چطور روایت شود. گویندگان برای جایگاه‌های محدود هر نسخه رقابت می‌کنند و بهترین تفسیر، با بازبینی کیفی نوا، به نسخهٔ رسمی تبدیل می‌شود.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-[#c2452d] px-4 py-2.5 text-white">درخواست کتاب</span>
          <span className="rounded-full border border-[#cec6b7] bg-white px-4 py-2.5">کشف کتاب‌های صوتی</span>
        </div>
      </div>
      <aside className="rounded-[18px] border border-[#e4ded3] bg-white p-5">
        <p className="text-xs text-[#7a7268]">پروژهٔ زنده · نمونه</p>
        <h3 className="mt-2 text-xl font-extrabold">فانوس مسی</h3>
        <p className="mt-1 text-sm text-[#4a443d]">نویسندهٔ نمونه</p>
        <p className="mt-4 text-sm">۲۴ نفر این کتاب را خواسته‌اند</p>
        <p className="text-sm text-[#4a443d]">۳ جایگاه گوینده، ۸ متقاضی</p>
        <div className="mt-4 flex h-8 items-end gap-1">
          {[8, 14, 10, 18, 12, 16, 9, 15].map((height, index) => (
            <span key={index} className="w-1.5 rounded-sm bg-[#c2452d]" style={{ height }} />
          ))}
        </div>
      </aside>
    </section>
    <section className="border-t border-[#e4ded3] px-5 py-8">
      <div className="grid gap-3 sm:grid-cols-5">
        {chapters.map(([n, title, text]) => (
          <article key={title} className="rounded-[14px] border border-[#e4ded3] bg-white p-3">
            <p className="text-xs text-[#7a7268]">{n}</p>
            <h3 className="mt-2 text-sm font-bold">{title}</h3>
            <p className="mt-2 text-xs leading-6 text-[#4a443d]">{text}</p>
          </article>
        ))}
      </div>
    </section>
    <section className="mx-5 mb-8 rounded-[18px] bg-[#1c1a17] p-6 text-[#f3efe8]">
      <h3 className="text-2xl font-extrabold">کتابی که دوست دارید هنوز صوتی نشده؟</h3>
      <p className="mt-2 max-w-xl text-sm leading-7 text-[#a9a196]">
        درخواستش را ثبت کنید. هر درخواست به یک تقاضای جمعی اضافه می‌شود.
      </p>
      <div className="mt-4 flex max-w-lg overflow-hidden rounded-full bg-white text-[#1c1a17]">
        <span className="flex-1 px-4 py-3 text-sm text-[#7a7268]">نام کتاب یا نویسنده را بنویسید…</span>
        <span className="bg-[#c2452d] px-4 py-3 text-sm text-white">درخواست کتاب</span>
      </div>
    </section>
  </div>
);

const BookFrame = ({ tab, setTab }: { tab: string; setTab: (tab: string) => void }) => (
  <div className="bg-[#f7f4ee] text-[#1c1a17]">
    <SiteHeader />
    <div className="px-5 pt-5 text-xs text-[#7a7268]">خانه / کتاب‌ها / فانوس مسی</div>
    <section className="flex flex-col gap-6 px-5 py-6 md:flex-row">
      <div className="flex h-52 w-36 shrink-0 items-end rounded-[14px] bg-[#c2452d] p-3 text-white">
        <span className="text-sm font-bold">فانوس مسی</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-[#1c1a17] px-3 py-1 text-white">کتاب</span>
          <span className="rounded-full bg-[#efeae1] px-3 py-1 text-[#4a443d]">داستان</span>
          <span className="rounded-full border border-[#e4ded3] px-3 py-1">نمونه</span>
        </div>
        <h2 className="mt-3 text-4xl font-extrabold leading-tight">فانوس مسی</h2>
        <p className="mt-2 text-sm text-[#4a443d]">نویسنده: نویسندهٔ نمونه</p>
        <p className="mt-3 max-w-xl text-sm leading-8 text-[#4a443d]">
          یک کتاب نمونه برای نشان دادن صفحهٔ کتاب. هر کتاب می‌تواند چند نسخهٔ صوتی با شیوهٔ اجرا و گویندگان متفاوت داشته باشد.
        </p>
        <p className="mt-3 text-sm font-semibold">۱ نسخهٔ منتشرشده · ۱ نسخه در حال شکل‌گیری</p>
        <span className="mt-3 inline-block rounded-full bg-[#dcefea] px-3 py-1 text-xs text-[#1f6b5c]">حقوق انتشار تأیید شده</span>
      </div>
    </section>
    <div className="mx-5 rounded-xl border border-[#e4ded3] bg-white px-4 py-3 text-sm text-[#4a443d]">
      کتاب با نسخهٔ صوتی فرق دارد. امتیاز و نظرها همیشه به یک نسخهٔ مشخص تعلق دارند.
    </div>
    <div className="mx-5 mt-6 flex flex-wrap gap-4 border-b border-[#e4ded3] text-sm">
      {["نسخه‌ها", "درباره", "نظرها", "پیشنهادها", "شیوهٔ اجرا"].map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setTab(item)}
          className={`min-h-11 border-b-2 ${tab === item ? "border-[#c2452d] font-semibold" : "border-transparent text-[#7a7268]"}`}
        >
          {item}
        </button>
      ))}
    </div>
    <div className="grid gap-6 px-5 py-6 lg:grid-cols-[1fr_280px]">
      <div className="rounded-[14px] border border-[#e4ded3] bg-white p-4">
        {tab === "نسخه‌ها" && (
          <div>
            <p className="text-xs text-[#7a7268]">نسخهٔ رسمی</p>
            <h3 className="mt-1 text-lg font-bold">روایت آرام</h3>
            <p className="mt-1 text-sm text-[#4a443d]">گویندهٔ نمونه · ۱۲ فصل</p>
          </div>
        )}
        {tab === "درباره" && <p className="text-sm leading-8 text-[#4a443d]">متن دربارهٔ کتاب، به‌عنوان نمونه.</p>}
        {tab === "نظرها" && <p className="text-sm text-[#7a7268]">هنوز نظری ثبت نشده.</p>}
        {tab === "پیشنهادها" && <p className="text-sm text-[#4a443d]">یک پیشنهاد اجرا: صدای نزدیک، سرعت آرام.</p>}
        {tab === "شیوهٔ اجرا" && <p className="text-sm text-[#4a443d]">ترجیح جامعه: روایت آرام، بدون موسیقی زمینه.</p>}
      </div>
      <aside className="rounded-[14px] border border-[#e4ded3] bg-white p-4">
        <p className="text-sm font-bold">مسیر این نسخه</p>
        <ol className="mt-3 space-y-2 text-sm">
          {["جمع شدن تقاضا", "شیوهٔ اجرا", "فراخوان", "انتخاب", "تولید"].map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${index < 4 ? "bg-[#c2452d]" : "bg-[#e4ded3]"}`} />
              {step}
            </li>
          ))}
        </ol>
      </aside>
    </div>
  </div>
);

const PlayerFrame = ({
  playing,
  progress,
  speed,
  speedOpen,
  sleep,
  sleepOpen,
  onToggle,
  onSpeed,
  onPickSpeed,
  onSleep,
  onPickSleep,
}: {
  playing: boolean;
  progress: number;
  speed: string;
  speedOpen: boolean;
  sleep: string;
  sleepOpen: boolean;
  onToggle: () => void;
  onSpeed: () => void;
  onPickSpeed: (value: string) => void;
  onSleep: () => void;
  onPickSleep: (value: string) => void;
}) => (
  <div className="min-h-[36rem] bg-[#1c1a17] pb-10 text-[#f3efe8]">
    <SiteHeader dark />
    <div className="flex items-center justify-between px-5 py-4 text-xs text-[#a9a196]">
      <span>بازگشت</span>
      <span>کتابخانه · صفحهٔ نسخه</span>
    </div>
    <div className="mx-auto flex max-w-md flex-col items-center px-5">
      <div className="flex h-52 w-40 items-end rounded-[16px] bg-[#c2452d] p-3 shadow-2xl">
        <span className="text-sm font-bold">فانوس مسی</span>
      </div>
      <h2 className="mt-6 text-center text-2xl font-extrabold">فانوس مسی</h2>
      <p className="mt-1 text-sm text-[#a9a196]">فصل ۲، روایت آرام · نمونه</p>
      <div className="mt-6 h-1.5 w-full rounded-full bg-[#3a352f]">
        <div className="h-full rounded-full bg-[#c2452d]" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <div className="mt-2 flex w-full justify-between text-xs text-[#a9a196]">
        <span>۰۴:۱۲</span>
        <span>۱۸:۴۰</span>
      </div>
      <div className="mt-6 flex items-center gap-5 text-sm text-[#a9a196]">
        <span>بعدی</span>
        <span>۱۵+</span>
        <button type="button" onClick={onToggle} className="flex size-16 items-center justify-center rounded-full bg-[#f3efe8] text-lg text-[#1c1a17]">
          {playing ? "مکث" : "پخش"}
        </button>
        <span>۱۵−</span>
        <span>قبلی</span>
      </div>
      <div className="relative mt-6 flex gap-3 text-sm">
        <button type="button" onClick={onSpeed} className="rounded-[10px] border border-[#3a352f] px-3 py-2">
          {speed}×
        </button>
        <button type="button" onClick={onSleep} className="rounded-[10px] border border-[#3a352f] px-3 py-2">
          خواب · {sleep}
        </button>
        {speedOpen && (
          <div className="absolute top-12 right-0 min-w-28 rounded-[10px] border border-[#3a352f] bg-[#2a2622] py-1">
            {speeds.map((item) => (
              <button key={item} type="button" className="block w-full px-4 py-2 text-right hover:bg-[#3a352f]" onClick={() => onPickSpeed(item)}>
                {item}×
              </button>
            ))}
          </div>
        )}
        {sleepOpen && (
          <div className="absolute top-12 left-0 min-w-32 rounded-[10px] border border-[#3a352f] bg-[#2a2622] py-1">
            {sleeps.map((item) => (
              <button key={item} type="button" className="block w-full px-4 py-2 text-right hover:bg-[#3a352f]" onClick={() => onPickSleep(item)}>
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
      <ul className="mt-8 w-full divide-y divide-[#3a352f] text-sm">
        {["فصل ۱ · آغاز", "فصل ۲ · فانوس", "فصل ۳ · جاده"].map((chapter, index) => (
          <li key={chapter} className={`flex justify-between py-3 ${index === 1 ? "text-[#e5735a]" : "text-[#a9a196]"}`}>
            <span>{chapter}</span>
            <span>{index === 1 ? "در حال پخش" : "آماده"}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default NavaStudy;
