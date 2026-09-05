import cover from "@/assets/cover.jpg";
import nature from "@/assets/nature.jpg";
import childrenMadinah from "@/assets/children-madinah.jpg";
import familySalam from "@/assets/family-salam.jpg";
import architecture from "@/assets/architecture.jpg";
import wudu from "@/assets/wudu.jpg";
import ramadan from "@/assets/ramadan.jpg";
import quran from "@/assets/quran.jpg";
import lanternBook from "@/assets/lantern-book.jpg";
import logo from "@/assets/app-logo.jpg";
import { rabiPages, rabiChapterReviewData } from "./rabi";
import type { ChapterReviewData } from "@/components/book/ChapterReview";

export const images = {
  logo,
  cover,
  nature,
  childrenMadinah,
  familySalam,
  architecture,
  wudu,
  ramadan,
  quran,
  lanternBook,
};

export type Bi = { en: string; ur: string };

export type Block =
  | { t: "h"; text: Bi }
  | { t: "p"; text: Bi }
  | { t: "img"; src: string; alt: Bi; side: "left" | "right" }
  | { t: "ayah"; ar: string; ref: Bi; text: Bi }
  | { t: "hadith"; ref: Bi; text: Bi; narrator?: Bi }
  | { t: "story"; title: Bi; text: Bi }
  | { t: "callout"; title: Bi; text: Bi }
  | { t: "apply"; items: Bi[] }
  | { t: "list"; items: Bi[] }
  | { t: "table"; head: Bi[]; rows: Bi[][] }
  | { t: "arabic-counting-100" };

export type Question =
  | { type: "mcq"; q: Bi; options: Bi[]; answer: number }
  | { type: "tf"; q: Bi; answer: boolean }
  | { type: "fill"; q: Bi; answer: Bi };

export type Quiz = { id: string; title: Bi; questions: Question[] };

export type Page =
  | { kind: "cover" }
  | { kind: "back" }
  | { kind: "toc" }
  | { kind: "content"; topic: string; title: Bi; blocks: Block[] }
  | { kind: "quiz"; topic: string; quiz: Quiz }
  | { kind: "quran-lab" }
  | { kind: "certificate" }
  | { kind: "chapter-review"; data: ChapterReviewData };

export const strings = {
  title: { en: "Ikhlaqiat-o-Ibadat", ur: "اخلاقیات و عبادات" },
  subtitle: {
    en: "Written by International Learn Quran Academy",
    ur: "تحریر: انٹرنیشنل لرن قرآن اکیڈمی",
  },
  tagline: {
    en: "Islamic Ethics, Worship & Character — Interactive Illustrated Book",
    ur: "اخلاقیات، عبادات اور سیرتِ رسول ﷺ — بچوں کے لیے انٹرایکٹو کتاب",
  },
  toc: { en: "Table of Contents", ur: "فہرستِ مضامین" },
  page: { en: "Page", ur: "صفحہ" },
  hadith: { en: "Noble Hadith", ur: "حدیثِ مبارکہ" },
  story: { en: "Inspiring Story", ur: "ایمان افروز واقعہ" },
  ayah: { en: "Quranic Ayah", ur: "قرآنی آیت" },
  apply: { en: "Practise It Today", ur: "آج ہی عمل کریں" },
  quiz: { en: "Quick Check", ur: "فوری جائزہ" },
  check: { en: "Check Answers", ur: "جوابات دیکھیں" },
  retry: { en: "Try Again", ur: "دوبارہ کوشش" },
  score: { en: "Score", ur: "اسکور" },
  true: { en: "True", ur: "درست" },
  false: { en: "False", ur: "غلط" },
  typeHere: { en: "Type your answer…", ur: "اپنا جواب لکھیں…" },
};

/* ================================================================== */
/* CHAPTER 1 — FUNDAMENTALS OF FAITH & THE 5 PILLARS OF ISLAM         */
/* ================================================================== */

const c1t1: Page[] = [
  {
    kind: "content",
    topic: "1.1",
    title: { en: "1.1 Who is Allah?", ur: "١.١ اللہ کون ہے؟" },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Creator and His Infinite Blessings",
          ur: "خالقِ کائنات اور اس کی بے شمار نعمتیں",
        },
      },
      {
        t: "img",
        src: nature,
        side: "right",
        alt: {
          en: "A starry night sky above mountains and clear running stream",
          ur: "پہاڑوں اور شفاف چشمے کے اوپر چمکتے ستاروں والا آسمان",
        },
      },
      {
        t: "p",
        text: {
          en: "Allah is the One true God who created everything in existence — the majestic mountains, vast blue oceans, the tiniest ant, and billions of shining stars. Nobody created Allah; He has no beginning, no end, and no partners. Believing that Allah is One and alone is called Tawheed (توحید). It is the very foundation and most precious truth of our faith.",
          ur: "اللہ وہ واحد و یکتا ذات ہے جس نے کائنات کی ہر چیز کو عدم سے وجود بخشا — بلند و بالا پہاڑ، گہرے سمندر، ننھی چیونٹی اور اربوں چمکتے ستارے۔ اللہ کو کسی نے نہیں بنایا، وہ ہمیشہ سے ہے اور ہمیشہ رہے گا۔ اللہ کو اکیلا، بے شریک اور لائقِ عبادت ماننا ’توحید‘ کہلاتا ہے۔ یہی ہمارے دین کی سب سے مضبوط بنیاد ہے۔",
        },
      },
      {
        t: "p",
        text: {
          en: "Look at your daily life: cool fresh water when you are thirsty, nourishing food, the loving hug of your parents, eyes to observe beauty, and a beating heart. Each of these is a pure gift from Allah. A grateful young Muslim always says 'Alhamdulillah' (الحمد للہ), and gratitude fills the heart with lasting joy.",
          ur: "اپنے دن بھر کی نعمتوں پر غور کریں: پیاس میں ٹھنڈا میٹھا پانی، دسترخوان پر مزیدار کھانا، والدین کا سایۂ شفقت، دیکھنے والی آنکھیں اور دھڑکتا ہوا دل۔ یہ سب اللہ کا احسان ہیں۔ شکر گزار بچہ ہر نعمت پر ’الحمد للہ‘ کہتا ہے، اور شکر گزار دل ہمیشہ خوش اور پرسکون رہتا ہے۔",
        },
      },
      {
        t: "ayah",
        ar: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        ref: { en: "Surah Ibrahim 14:7", ur: "سورۃ ابراہیم ١٤:٧" },
        text: {
          en: "“If you are grateful, I will surely grant you more!”",
          ur: "’’اگر تم شکر ادا کرو گے تو میں تمہیں اور زیادہ نعمتیں عطا کروں گا۔‘‘",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih Muslim 2734", ur: "صحیح مسلم ٢٧٣٤" },
        text: {
          en: "The Prophet ﷺ said: “Allah is truly pleased with a servant who eats a morsel and praises Him for it, or drinks a sip and praises Him for it.”",
          ur: "نبی کریم ﷺ نے فرمایا: ’’اللہ اپنے اس بندے سے بے حد خوش ہوتا ہے جو کھانے کا لقمہ کھائے تو اللہ کا شکر ادا کرے، یا پانی کا گھونٹ پیے تو اللہ کی حمد کرے۔‘‘",
        },
      },
      {
        t: "story",
        title: {
          en: "The Night Abu Dharr Contemplated the Stars",
          ur: "حضرت ابوذر غفاریؓ اور ستاروں بھری رات",
        },
        text: {
          en: "Sayyiduna Abu Dharr al-Ghifari (RA) loved sitting in the peaceful desert under the open night sky. Looking at the countless shining stars arranged in celestial order, tears rolled down his cheeks in awe of Allah's majesty. In the morning he shared: 'I looked at the heavens, and my whole soul proclaimed: Allah!' From that night onward, he thanked Allah for every single blessing.",
          ur: "حضرت ابوذر غفاری رضی اللہ عنہ رات کے سناٹے میں صحرا کے کھلے آسمان تلے بیٹھ کر غور و فکر کرتے تھے۔ ایک رات ستاروں کی بے مثال ترتیب دیکھ کر ان کی آنکھوں سے آنسو جاری ہو گئے۔ صبح انہوں نے فرمایا: ’میں نے آسمان کی وسعتوں کو دیکھا تو میری روح پکار اٹھی: صرف اللہ!‘ اس رات کے بعد وہ پانی کے ایک گھونٹ پر بھی سجدۂ شکر بجا لاتے۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Say 'Alhamdulillah' after every meal, drink, and when waking up.",
            ur: "ہر کھانے، پینے اور صبح بیدار ہونے پر مسکرا کر ’الحمد للہ‘ کہیں۔",
          },
          {
            en: "Name 3 unique blessings before going to bed each night.",
            ur: "ہر رات سونے سے پہلے اللہ کی دی ہوئی تین خاص نعمتوں کو یاد کر کے شکر کریں۔",
          },
          {
            en: "Express gratitude to your parents and teachers for their care.",
            ur: "اپنے والدین اور اساتذہ کا ان کی محنت اور پیار پر دل سے شکریہ ادا کریں۔",
          },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "1.1",
    quiz: {
      id: "q1.1",
      title: { en: "Quiz — Who is Allah?", ur: "فوری جائزہ — اللہ کون ہے؟" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "Believing that Allah is One with no partners is called:",
            ur: "اللہ تعالیٰ کو ایک اور بے شریک ماننا کیا کہلاتا ہے؟",
          },
          options: [
            { en: "Tawheed", ur: "توحید" },
            { en: "Sabr", ur: "صبر" },
            { en: "Amanah", ur: "امانت" },
            { en: "Salam", ur: "سلام" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "Which Quranic Ayah promises an increase in blessings for gratitude?",
            ur: "کس سورۃ میں شکر کرنے پر نعمتوں میں اضافے کا وعدہ ہے؟",
          },
          options: [
            { en: "Surah Al-Fatihah", ur: "سورۃ الفاتحہ" },
            { en: "Surah Ibrahim (14:7)", ur: "سورۃ ابراہیم (١٤:٧)" },
            { en: "Surah Al-Ikhlas", ur: "سورۃ الاخلاص" },
            { en: "Surah An-Nas", ur: "سورۃ الناس" },
          ],
          answer: 1,
        },
        {
          type: "tf",
          q: {
            en: "Allah has neither parents, nor children, nor any partners.",
            ur: "اللہ کی نہ کوئی اولاد ہے، نہ والدین، اور نہ کوئی شریک۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "Which blessed Arabic name of Allah means 'The Creator' of all existence?",
            ur: "اللہ تعالیٰ کا کون سا مبارک نام تمام کائنات کے 'پیدا فرمانے والے' کے معنی میں ہے؟",
          },
          options: [
            { en: "Al-Khaliq (الخالق)", ur: "الخالق" },
            { en: "Al-Malik", ur: "الملک" },
            { en: "As-Salam", ur: "السلام" },
            { en: "Al-Ghafoor", ur: "الغفور" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Saying 'Alhamdulillah' expresses heartfelt gratitude to Allah for His endless bounties.",
            ur: "’الحمد للہ‘ کہہ کر ہم اللہ تعالیٰ کی بے شمار نعمتوں کا دل سے شکر ادا کرتے ہیں۔",
          },
          answer: true,
        },
      ],
    },
  },
];

const c1t2: Page[] = [
  {
    kind: "content",
    topic: "1.2",
    title: {
      en: "1.2 Knowing Prophet Muhammad ﷺ",
      ur: "١.٢ پیارے نبی حضرت محمد مصطفیٰ ﷺ کی پہچان",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Final Messenger and Mercy to All",
          ur: "آخری رسول اور تمام جہانوں کے لیے سراپا رحمت",
        },
      },
      {
        t: "p",
        text: {
          en: "Prophet Muhammad ﷺ is the beloved last messenger sent by Allah to guide humanity to truth, justice, and kindness. He was born in Makkah in the Banu Hashim clan of Quraysh. His father Abdullah had passed away before his birth, and his loving mother Sayyidah Aminah passed away when he was six years old. Allah protected, purified, and raised him with pristine character.",
          ur: "حضرت محمد مصطفیٰ ﷺ اللہ کے آخری نبی اور رسول ہیں جنہیں تمام انسانوں کے لیے ہدایت، عدل اور رحمت بنا کر بھیجا گیا۔ آپ ﷺ مکہ مکرمہ میں قریش کے معزز قبیلے بنو ہاشم میں پیدا ہوئے۔ آپ کے والد حضرت عبداللہ کا انتقال آپ کی ولادت سے پہلے ہو چکا تھا، اور والدہ ماجدہ حضرت آمنہ کا وصال آپ کے بچپن میں ہوا۔ اللہ تعالیٰ نے خود آپ کی تربیت فرمائی۔",
        },
      },
      {
        t: "story",
        title: { en: "Ten Years with the Prophet ﷺ", ur: "حضرت انس بن مالکؓ کا دس سالہ تجربہ" },
        text: {
          en: "Sayyiduna Anas (RA) served the Prophet ﷺ for ten years in Madinah. He related: 'Never once did the Prophet ﷺ say 'Uff' to me, nor did he ever angrily reprimand me for anything I did or failed to do.' He treated everyone with unmatched patience, radiant smiles, and profound gentleness.",
          ur: "حضرت انس بن مالک رضی اللہ عنہ نے مدینہ منورہ میں دس سال تک رسول اللہ ﷺ کی خدمت کی۔ وہ فرماتے ہیں کہ آپ ﷺ نے ان دس برسوں میں کبھی مجھے جھڑکا نہیں اور نہ کبھی غصے میں فرمایا کہ تم نے یہ کیوں کیا۔ آپ ﷺ ہمیشہ مسکرا کر بات کرتے اور ہر ایک کا احترام فرماتے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 6247", ur: "صحیح البخاری ٦٢٤٧" },
        text: {
          en: "Sayyiduna Anas (RA) narrated: 'The Prophet ﷺ used to pass by children and greet them warmly with Salam.'",
          ur: "حضرت انسؓ فرماتے ہیں: ’’نبی کریم ﷺ جب بھی بچوں کے پاس سے گزرتے تو انہیں شفقت سے سلام فرماتے تھے۔‘‘",
        },
      },
    ],
  },
  {
    kind: "quiz",
    topic: "1.2",
    quiz: {
      id: "q1.2",
      title: { en: "Quiz — Knowing the Prophet ﷺ", ur: "فوری جائزہ — نبی کریم ﷺ کی سیرت" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "What was the name of the Prophet's ﷺ mother?",
            ur: "نبی کریم ﷺ کی والدہ ماجدہ کا کیا نام تھا؟",
          },
          options: [
            { en: "Sayyidah Aminah (RA)", ur: "حضرت سیدہ آمنہ رضی اللہ عنہا" },
            { en: "Sayyidah Khadijah (RA)", ur: "حضرت خدیجہ رضی اللہ عنہا" },
            { en: "Sayyidah Fatimah (RA)", ur: "حضرت فاطمہ رضی اللہ عنہا" },
            { en: "Sayyidah Halimah (RA)", ur: "حضرت حلیمہ رضی اللہ عنہا" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Prophet Muhammad ﷺ is the final and last Messenger of Allah.",
            ur: "حضرت محمد ﷺ اللہ تعالیٰ کے آخری رسول اور خاتم النبیین ہیں۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "In which blessed city was Prophet Muhammad ﷺ born?",
            ur: "پیارے نبی حضرت محمد ﷺ کس مبارک شہر میں پیدا ہوئے؟",
          },
          options: [
            { en: "Makkah Al-Mukarramah", ur: "مکہ مکرمہ" },
            { en: "Madinah Al-Munawwarah", ur: "مدینہ منورہ" },
            { en: "Ta'if", ur: "طائف" },
            { en: "Jerusalem (Al-Quds)", ur: "بیت المقدس" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "What honorable title was given to Prophet Muhammad ﷺ due to his unmatched honesty?",
            ur: "دیانت داری اور سچائی کی وجہ سے آپ ﷺ کو کون سا مبارک لقب دیا گیا تھا؟",
          },
          options: [
            {
              en: "As-Sadiq & Al-Amin (The Truthful & Trustworthy)",
              ur: "الصادق اور الامین (سچے اور امانت دار)",
            },
            { en: "Al-Hakim", ur: "الحکیم" },
            { en: "Al-Kabir", ur: "الکبیر" },
            { en: "Al-Qawi", ur: "القوی" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Prophet Muhammad ﷺ always treated children with utmost love, gentleness, and warm Salam.",
            ur: "نبی کریم ﷺ بچوں کے ساتھ بے پناہ شفقت، پیار اور سلام سے پیش آتے تھے۔",
          },
          answer: true,
        },
      ],
    },
  },
];

// Topic 1.3: THE FIVE PILLARS OF ISLAM (Fixed as explicitly requested by user)
const c1t3: Page[] = [
  {
    kind: "content",
    topic: "1.3",
    title: { en: "1.3 The 5 Pillars of Islam (ارکانِ اسلام)", ur: "١.٣ اسلام کے ۵ بنیادی ارکان" },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Five Sturdy Pillars that Support Islam",
          ur: "اسلام کی پرشکوہ عمارت کے ۵ بنیادی ستون",
        },
      },
      {
        t: "img",
        src: lanternBook,
        side: "right",
        alt: {
          en: "An ornate lantern glowing next to an open book of Islamic knowledge",
          ur: "اسلامی کتاب اور نورانی لالٹین",
        },
      },
      {
        t: "p",
        text: {
          en: "Just as a beautiful house requires strong foundation pillars to stand firm, the religion of Islam is built upon Five Essential Pillars. Every Muslim practises these five pillars throughout life with dedication, love, and devotion to Allah.",
          ur: "جس طرح ایک مضبوط عمارت کو قائم رکھنے کے لیے مضبوط ستونوں کی ضرورت ہوتی ہے، اسی طرح دینِ اسلام کی پوری عمارت پانچ بنیادی ارکان (Pillars of Islam) پر قائم ہے۔ ہر مسلمان مرد اور عورت پر ان ارکان کی پابندی لازم ہے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 8; Sahih Muslim 16", ur: "صحیح البخاری ٨؛ صحیح مسلم ١٦" },
        narrator: {
          en: "Sayyiduna Abdullah ibn Umar (RA)",
          ur: "حضرت عبداللہ بن عمر رضی اللہ عنہما",
        },
        text: {
          en: "The Messenger of Allah ﷺ said: 'Islam is built upon five pillars: Testifying that there is no god worthy of worship except Allah and Muhammad is His Messenger (Shahadah), establishing prayer (Salah), giving mandatory charity (Zakat), fasting during Ramadan (Sawm), and performing pilgrimage to the House of Allah (Hajj).'",
          ur: "رسول اللہ ﷺ نے فرمایا: ’’اسلام کی بنیاد پانچ چیزوں پر ہے: اس بات کی گواہی دینا کہ اللہ کے سوا کوئی معبود نہیں اور محمد ﷺ اللہ کے رسول ہیں (شہادت)، نماز قائم کرنا (صلاۃ)، زکوٰۃ ادا کرنا، رمضان کے روزے رکھنا (صوم)، اور بیت اللہ کا حج کرنا۔‘‘",
        },
      },
      {
        t: "table",
        head: [
          { en: "Pillar", ur: "رکن" },
          { en: "Arabic Name", ur: "عربی نام" },
          { en: "Meaning & Purpose", ur: "مطلب اور مقصد" },
        ],
        rows: [
          [
            { en: "1. Declaration of Faith", ur: "۱. کلمۂ شہادت" },
            { en: "Ash-Shahadah (الشَّهَادَة)", ur: "الشَّهَادَة" },
            {
              en: "Bearing witness with tongue & heart that Allah is One and Muhammad ﷺ is His Messenger.",
              ur: "زبان اور دل سے اللہ کی توحید اور محمد ﷺ کی رسالت کا اقرار۔",
            },
          ],
          [
            { en: "2. Daily Prayer", ur: "۲. نماز" },
            { en: "As-Salah (الصَّلَاة)", ur: "الصَّلَاة" },
            {
              en: "Performing the 5 daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) facing the Qiblah.",
              ur: "روزانہ ۵ وقت کی نماز قبلہ رخ ہو کر باقاعدگی سے ادا کرنا۔",
            },
          ],
          [
            { en: "3. Annual Obligatory Charity", ur: "۳. زکوٰۃ" },
            { en: "Az-Zakat (الزَّكَاة)", ur: "الزَّكَاة" },
            {
              en: "Giving 2.5% of saved wealth annually to support the poor, orphans, and needy.",
              ur: "صاحبِ نصاب مسلمانوں کا غریبوں اور ضرورت مندوں کو ڈھائی فیصد مال دینا۔",
            },
          ],
          [
            { en: "4. Fasting in Ramadan", ur: "۴. روزہ" },
            { en: "As-Sawm (الصَّوْم)", ur: "الصَّوْم" },
            {
              en: "Abstaining from food and drink from dawn until sunset during the blessed month of Ramadan.",
              ur: "رمضان المبارک میں صبح صادق سے غروبِ آفتاب تک کھانے پینے سے رکنا۔",
            },
          ],
          [
            { en: "5. Pilgrimage to Makkah", ur: "۵. حج" },
            { en: "Al-Hajj (الحَجّ)", ur: "الحَجّ" },
            {
              en: "Visiting the Holy Ka'bah in Makkah once in a lifetime for those who are physically and financially able.",
              ur: "صاحبِ استطاعت پر زندگی میں ایک بار بیت اللہ شریف کا مبارک سفر۔",
            },
          ],
        ],
      },
      {
        t: "callout",
        title: {
          en: "Difference: 5 Pillars of Islam vs 6 Articles of Iman",
          ur: "اہم فرق: ۵ ارکانِ اسلام اور ۶ ارکانِ ایمان",
        },
        text: {
          en: "The 5 Pillars of Islam are outward physical actions of worship (Shahadah, Salah, Zakat, Sawm, Hajj). The 6 Articles of Iman are inward beliefs in the heart (Belief in Allah, His Angels, His Books, His Messengers, the Last Day, and Divine Destiny). Together, they complete a Muslim's faith and deeds!",
          ur: "ارکانِ اسلام ظاہری جسمانی و مالی عبادات ہیں (کلمہ، نماز، زکوٰۃ، روزہ، حج)۔ جبکہ ارکانِ ایمان دل کے باطنی عقائد ہیں (اللہ، فرشتوں، آسمانی کتابوں، رسولوں، قیامت اور تقدیر پر یقین)۔ دونوں مل کر ایک کامل مومن بناتے ہیں۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Recite the Kalimah Shahadah every morning with deep understanding.",
            ur: "ہر صبح کلمۂ شہادت زبان سے دہرائیں اور اس کے معنی پر غور کریں۔",
          },
          {
            en: "Start learning the steps and recitations of Salah with your family.",
            ur: "گھر والوں کے ساتھ نماز کا طریقہ اور سورتیں یاد کریں۔",
          },
          {
            en: "Keep a small Sadaqah charity box at home to help those in need.",
            ur: "اپنے گھر میں صدقہ کا چھوٹا ڈبہ رکھیں اور غریبوں کی مدد کی عادت ڈالیں۔",
          },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "1.3",
    quiz: {
      id: "q1.3",
      title: { en: "Quiz — The 5 Pillars of Islam", ur: "فوری جائزہ — اسلام کے ۵ ارکان" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "How many basic pillars does Islam have?",
            ur: "اسلام کے بنیادی ارکان کتنے ہیں؟",
          },
          options: [
            { en: "Three", ur: "تین" },
            { en: "Four", ur: "چار" },
            { en: "Five (5)", ur: "پانچ (۵)" },
            { en: "Seven", ur: "سات" },
          ],
          answer: 2,
        },
        {
          type: "mcq",
          q: {
            en: "Which pillar of Islam is performed 5 times every single day?",
            ur: "کون سا رکن روزانہ پانچ بار ادا کیا جاتا ہے؟",
          },
          options: [
            { en: "Salah (Prayer)", ur: "نماز (صلاۃ)" },
            { en: "Zakat (Charity)", ur: "زکوٰۃ" },
            { en: "Hajj (Pilgrimage)", ur: "حج" },
            { en: "Sawm (Fasting)", ur: "روزہ" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "In which blessed Islamic month do Muslims fast from dawn to sunset?",
            ur: "مسلمان کس مبارک مہینے میں فرض روزے رکھتے ہیں؟",
          },
          options: [
            { en: "Shawwal", ur: "شوال" },
            { en: "Ramadan", ur: "رمضان المبارک" },
            { en: "Muharram", ur: "محرم" },
            { en: "Safar", ur: "صفر" },
          ],
          answer: 1,
        },
        {
          type: "tf",
          q: {
            en: "Hajj is obligatory on every Muslim who is physically and financially able.",
            ur: "حج ہر اس مسلمان پر فرض ہے جو اس کی جسمانی اور مالی استطاعت رکھتا ہو۔",
          },
          answer: true,
        },
        {
          type: "fill",
          q: {
            en: "The first pillar of Islam is the ______ of faith (Shahadah).",
            ur: "اسلام کا پہلا رکن کلمۂ ______ ہے۔",
          },
          answer: { en: "declaration", ur: "شہادت" },
        },
      ],
    },
  },
];

export const chapter1ReviewData: ChapterReviewData = {
  chapterId: "ch1-review",
  chapterTitle: {
    en: "Chapter 1 — Fundamentals of Faith & The 5 Pillars of Islam",
    ur: "باب ۱ — عقائدِ اسلام اور ۵ بنیادی ارکان",
  },
  mcqs: [
    {
      q: {
        en: "What is the foundational concept of Oneness of Allah called in Islam?",
        ur: "اسلام میں اللہ تعالیٰ کے ایک اور بے شریک ہونے کے عقیدے کو کیا کہتے ہیں؟",
      },
      options: [
        { en: "Tawheed", ur: "توحید" },
        { en: "Shirk", ur: "شرک" },
        { en: "Nifaq", ur: "نفاق" },
        { en: "Riya", ur: "ریاء" },
      ],
      answer: 0,
      explanation: {
        en: "Tawheed is the pure belief in the absolute Oneness of Allah.",
        ur: "توحید کا مطلب اللہ تعالیٰ کو ایک اور یکتا ماننا ہے۔",
      },
    },
    {
      q: {
        en: "How many basic Pillars of Islam are there?",
        ur: "اسلام کے کتنے بنیادی ارکان ہیں؟",
      },
      options: [
        { en: "3", ur: "۳" },
        { en: "5", ur: "۵" },
        { en: "6", ur: "۶" },
        { en: "7", ur: "۷" },
      ],
      answer: 1,
      explanation: {
        en: "Islam is built upon 5 Pillars: Shahadah, Salah, Zakat, Sawm, and Hajj.",
        ur: "اسلام کے ۵ ارکان ہیں: کلمہ، نماز، زکوٰۃ، روزہ اور حج۔",
      },
    },
    {
      q: {
        en: "What does a grateful Muslim say when receiving a blessing?",
        ur: "ایک شکر گزار مسلمان کسی بھی نعمت پر کیا کہتا ہے؟",
      },
      options: [
        { en: "Subhanallah", ur: "سبحان اللہ" },
        { en: "Alhamdulillah", ur: "الحمد للہ" },
        { en: "Astaghfirullah", ur: "استغفر اللہ" },
        { en: "Allahu Akbar", ur: "اللہ اکبر" },
      ],
      answer: 1,
      explanation: {
        en: "Alhamdulillah means 'All praise and thanks belong to Allah'.",
        ur: "الحمد للہ کا مطلب ہے تمام تعریفیں اللہ کے لیے ہیں۔",
      },
    },
    {
      q: {
        en: "Who was the companion that served the Prophet ﷺ for 10 years without a single scolding?",
        ur: "وہ کون سے صحابی ہیں جنہوں نے ۱۰ سال خدمت کی اور نبی ﷺ نے کبھی نہیں ڈانٹا؟",
      },
      options: [
        { en: "Sayyiduna Abu Bakr (RA)", ur: "حضرت ابوبکر صدیقؓ" },
        { en: "Sayyiduna Anas ibn Malik (RA)", ur: "حضرت انس بن مالکؓ" },
        { en: "Sayyiduna Ali (RA)", ur: "حضرت علیؓ" },
        { en: "Sayyiduna Bilal (RA)", ur: "حضرت بلالؓ" },
      ],
      answer: 1,
      explanation: {
        en: "Sayyiduna Anas (RA) served from childhood for a decade in Madinah.",
        ur: "حضرت انسؓ نے مدینہ میں ۱۰ سال خدمت کی سعادت حاصل کی۔",
      },
    },
    {
      q: {
        en: "How many obligatory daily prayers (Salah) are prescribed for Muslims?",
        ur: "مسلمانوں پر دن رات میں کتنی نمازیں فرض ہیں؟",
      },
      options: [
        { en: "3 prayers", ur: "۳ نمازیں" },
        { en: "5 prayers", ur: "۵ نمازیں" },
        { en: "7 prayers", ur: "۷ نمازیں" },
        { en: "10 prayers", ur: "۱۰ نمازیں" },
      ],
      answer: 1,
      explanation: {
        en: "The five prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha.",
        ur: "پانچ نمازیں: فجر، ظہر، عصر، مغرب اور عشاء ہیں۔",
      },
    },
    {
      q: {
        en: "What percentage of eligible saved wealth is given annually as Zakat?",
        ur: "صاحبِ نصاب مال پر سالانہ کتنے فیصد زکوٰۃ ادا کی جاتی ہے؟",
      },
      options: [
        { en: "1%", ur: "۱ فیصد" },
        { en: "2.5% (one-fortieth)", ur: "۲.۵ فیصد (چالیسواں حصہ)" },
        { en: "5%", ur: "۵ فیصد" },
        { en: "10%", ur: "۱۰ فیصد" },
      ],
      answer: 1,
      explanation: {
        en: "Zakat is exactly 2.5% on qualifying wealth held for one full lunar year.",
        ur: "زکوٰۃ کی شرح ڈھائی فیصد (2.5%) مقرر ہے۔",
      },
    },
    {
      q: {
        en: "Where do Muslims travel to perform the sacred pilgrimage of Hajj?",
        ur: "حج کی ادائیگی کے لیے مسلمان کس مقدس شہر کا سفر کرتے ہیں؟",
      },
      options: [
        { en: "Makkah al-Mukarramah", ur: "مکہ مکرمہ" },
        { en: "Madinah", ur: "مدینہ منورہ" },
        { en: "Jerusalem", ur: "بیت المقدس" },
        { en: "Cairo", ur: "قاہرہ" },
      ],
      answer: 0,
      explanation: {
        en: "Hajj is performed at the Ka'bah and surrounding sites in Makkah.",
        ur: "حج بیت اللہ شریف مکہ مکرمہ میں ادا کیا جاتا ہے۔",
      },
    },
    {
      q: {
        en: "Which Surah states: 'If you are grateful, I will surely increase you'?",
        ur: "کس سورۃ مبارکہ میں شکر گزاری پر نعمتیں بڑھانے کا ارشاد ہے؟",
      },
      options: [
        { en: "Surah Al-Baqarah", ur: "سورۃ البقرہ" },
        { en: "Surah Ibrahim (14:7)", ur: "سورۃ ابراہیم (١٤:٧)" },
        { en: "Surah Yasin", ur: "سورۃ یٰس" },
        { en: "Surah Al-Mulk", ur: "سورۃ الملک" },
      ],
      answer: 1,
      explanation: {
        en: "Surah Ibrahim ayah 7 teaches the immense power of gratitude.",
        ur: "سورۃ ابراہیم کی آیت ۷ میں شکر کا اجر بیان ہوا ہے۔",
      },
    },
    {
      q: {
        en: "What is the difference between Pillars of Islam and Articles of Iman?",
        ur: "ارکانِ اسلام اور ارکانِ ایمان میں بنیادی فرق کیا ہے؟",
      },
      options: [
        {
          en: "Islam is physical worship; Iman is heart beliefs",
          ur: "اسلام ظاہری عبادات ہیں اور ایمان دل کے عقائد ہیں",
        },
        { en: "They are completely identical", ur: "دونوں بالکل ایک جیسے ہیں" },
        { en: "Iman only applies to old people", ur: "ایمان صرف بڑوں کے لیے ہے" },
        { en: "Islam is optional", ur: "اسلام اختیاری ہے" },
      ],
      answer: 0,
      explanation: {
        en: "Islam includes physical deeds, whereas Iman governs internal conviction.",
        ur: "اسلام ظاہری اعمال اور ایمان قلبی یقین کا نام ہے۔",
      },
    },
    {
      q: {
        en: "When someone says 'As-Salamu Alaykum', what does it mean?",
        ur: "’السلام علیکم‘ کا کیا خوبصورت مطلب ہے؟",
      },
      options: [
        { en: "Good morning", ur: "صبح بخیر" },
        { en: "Peace and safety be upon you", ur: "تم پر سلامتی اور رحمت ہو" },
        { en: "See you later", ur: "پھر ملیں گے" },
        { en: "Be quiet", ur: "خاموش رہو" },
      ],
      answer: 1,
      explanation: {
        en: "Salam is a divine prayer of peace and security.",
        ur: "سلام امن و سلامتی کی ایک مبارک دعا ہے۔",
      },
    },
  ],
  questions: [
    {
      q: {
        en: "Name the Five Pillars of Islam in proper sequence.",
        ur: "اسلام کے پانچوں بنیادی ارکان کے نام ترتیب سے لکھیں۔",
      },
      answer: {
        en: "1. Shahadah (Declaration of Faith), 2. Salah (Prayer), 3. Zakat (Charity), 4. Sawm (Fasting), 5. Hajj (Pilgrimage).",
        ur: "۱. کلمۂ شہادت، ۲. نماز، ۳. زکوٰۃ، ۴. روزہ (رمضان)، ۵. حج۔",
      },
      hint: {
        en: "Think of the famous Hadith of Ibn Umar (RA).",
        ur: "حدیثِ جبریل یا ابن عمرؓ کو یاد کریں۔",
      },
    },
    {
      q: {
        en: "What is Tawheed, and why is it the core of Islam?",
        ur: "توحید کسے کہتے ہیں اور یہ اسلام کی سب سے اہم بنیاد کیوں ہے؟",
      },
      answer: {
        en: "Tawheed is the firm belief that Allah is One, without beginning or end, and has no partners. It is the core because all worship is solely for Him.",
        ur: "توحید کا مطلب ہے اللہ کو ایک اور بے شریک ماننا۔ تمام عبادات اور زندگی کا مقصد صرف اسی کی بندگی ہے۔",
      },
    },
    {
      q: {
        en: "How does saying 'Alhamdulillah' change a young Muslim's mindset?",
        ur: "روزانہ ’الحمد للہ‘ کہنے سے بچے کی سوچ پر کیا مثبت اثر پڑتا ہے؟",
      },
      answer: {
        en: "It fills the heart with gratitude, brings inner peace, removes greed, and invites more blessings from Allah.",
        ur: "یہ دل میں شکر گزاری پیدا کرتا ہے، بے چینی دور کرتا ہے اور اللہ کی نعمتوں میں برکت لاتا ہے۔",
      },
    },
    {
      q: {
        en: "Describe how Prophet Muhammad ﷺ showed affection to children.",
        ur: "پیارے نبی ﷺ بچوں کے ساتھ کیسی محبت و شفقت کا برتاؤ فرماتے تھے؟",
      },
      answer: {
        en: "He greeted them first with Salam, stroked their heads, smiled, made Duas for them, and carried his grandchildren with love.",
        ur: "آپ بچوں کو خود سلام کرتے، سر پر ہاتھ پھیرتے، مسکرا کر دعائیں دیتے اور کندھوں پر بٹھاتے۔",
      },
    },
    {
      q: {
        en: "Why is Salah called the pillar of the religion?",
        ur: "نماز کو دین کا ستون کیوں قرار دیا گیا ہے؟",
      },
      answer: {
        en: "Because it connects the servant to Allah 5 times daily, cleanses sins, and keeps the believer righteous.",
        ur: "کیونکہ نماز دن میں ۵ بار بندے کا تعلق اپنے رب سے جوڑتی ہے اور برائیوں سے روکتی ہے۔",
      },
    },
    {
      q: {
        en: "Who receives Zakat, and how does it help society?",
        ur: "زکوٰۃ کن لوگوں کو دی جاتی ہے اور اس سے معاشرے کو کیا فائدہ ہوتا ہے؟",
      },
      answer: {
        en: "Zakat is given to the poor, orphans, and needy. It purifies wealth, removes poverty, and spreads love.",
        ur: "زکوٰۃ غریبوں، یتیموں اور محتاجوں کو دی جاتی ہے جس سے معاشرے میں غربت کم اور محبت بڑھتی ہے۔",
      },
    },
    {
      q: {
        en: "What lessons do we learn from fasting during Ramadan?",
        ur: "رمضان کے روزے سے ہمیں کیا اخلاقی اور روحانی سبق ملتے ہیں؟",
      },
      answer: {
        en: "Self-discipline, patience (Sabr), empathy for the hungry, and increased closeness to Allah through Quran.",
        ur: "صبر و ضبط، بھوکوں کا احساس، گناہوں سے بچنا اور قرآن پاک سے قلبی لگاؤ۔",
      },
    },
    {
      q: { en: "Who is required to perform Hajj?", ur: "حج کس مسلمان پر فرض ہوتا ہے؟" },
      answer: {
        en: "Every adult Muslim who has the physical health and financial means to travel safely to Makkah.",
        ur: "ہر صاحبِ استطاعت بالغ مسلمان پر جو مکہ جانے کا مالی اور جسمانی خرچ اٹھا سکے۔",
      },
    },
    {
      q: {
        en: "Explain the story of Abu Dharr (RA) observing the night sky.",
        ur: "حضرت ابوذر غفاریؓ کا ستاروں کو دیکھ کر غور و فکر کرنے کا واقعہ بیان کریں۔",
      },
      answer: {
        en: "He looked at the vast starry sky, realized only a Great Creator could make such beauty, and praised Allah with full devotion.",
        ur: "انہوں نے ستاروں کی خوبصورتی دیکھ کر خالقِ حقیقی کی عظمت کا اقرار کیا اور ہر چھوٹی نعمت پر شکر گزار بنے۔",
      },
    },
    {
      q: {
        en: "How can children practise the lessons of Chapter 1 today?",
        ur: "بچے آج سے ہی باب ۱ کے اسباق پر کیسے عمل شروع کر سکتے ہیں؟",
      },
      answer: {
        en: "By praying on time, speaking the truth, saying Alhamdulillah, greeting with Salam, and showing kindness to everyone.",
        ur: "نماز کی عادت ڈال کر، ہمیشہ سچ بول کر، شکر ادا کر کے اور سلام میں پہل کر کے۔",
      },
    },
  ],
};

/* ================================================================== */
/* CHAPTER 2 — CHARACTER OF A YOUNG MUSLIM                            */
/* ================================================================== */

const c2t1: Page[] = [
  {
    kind: "content",
    topic: "2.1",
    title: {
      en: "2.1 A Day in the Life of a Young Muslim",
      ur: "٢.١ ایک مسلمان بچے کا باکردار دن",
    },
    blocks: [
      {
        t: "img",
        src: familySalam,
        side: "left",
        alt: {
          en: "A smiling boy greeting his loving grandparents at home",
          ur: "گھر میں دادا دادی کو مسکرا کر سلام کرتا ہوا بچہ",
        },
      },
      {
        t: "p",
        text: {
          en: "Zayd wakes up at dawn and says 'Alhamdulillah'. He begins every good action with 'Bismillah' — brushing his teeth, wearing clothes, and opening books. When meeting his elders, he offers a warm Salam and kisses their hands with respect. When his little sister needs help, he cares for her gently.",
          ur: "زید صبح سویرے بیدار ہو کر ’الحمد للہ‘ کہتا ہے۔ وہ ہر نیک کام ’بسم اللہ‘ سے شروع کرتا ہے — دانت صاف کرنا، کپڑے پہننا اور کتاب کھولنا۔ جب وہ اپنے بزرگوں سے ملتا ہے تو ادب سے سلام کہتا ہے اور ان کا احترام کرتا ہے۔ چھوٹی بہن کو پیار سے سنبھالتا ہے۔",
        },
      },
      {
        t: "hadith",
        ref: {
          en: "Sahih al-Bukhari 6094; Sahih Muslim 2607",
          ur: "صحیح البخاری ٦٠٩٤؛ صحیح مسلم ٢٦٠٧",
        },
        text: {
          en: "The Prophet ﷺ said: 'Truthfulness surely leads to righteousness, and righteousness leads directly to Paradise!'",
          ur: "رسول اللہ ﷺ نے فرمایا: ’’سچائی انسان کو نیکی کی طرف لے جاتی ہے اور نیکی سیدھی جنت کی طرف لے جاتی ہے!‘‘",
        },
      },
      {
        t: "story",
        title: {
          en: "Sayyiduna Abdul Qadir Jilani and the Robbers",
          ur: "حضرت شیخ عبدالقادر جیلانیؒ اور ڈاکوؤں کا واقعہ",
        },
        text: {
          en: "When young Abdul Qadir was travelling to Baghdad for studies, his mother stitched 40 gold coins inside his coat and made him promise never to lie. When fierce bandits stopped the caravan and demanded his belongings, the young boy truthfully revealed where his coins were hidden! Stunned by his honesty, the chief bandit wept, repented from crime, and his whole gang accepted Islam!",
          ur: "حضرت شیخ عبدالقادر جیلانی رحمۃ اللہ علیہ جب علم حاصل کرنے بغداد جا رہے تھے تو ان کی والدہ نے قمیض میں ۴۰ اشرفیاں سی دیں اور نصیحت کی کہ کبھی جھوٹ نہ بولنا۔ جب راستے میں ڈاکوؤں نے قافلہ لوٹا اور پوچھا کہ تمہارے پاس کیا ہے، تو انہوں نے سچ سچ بتا دیا۔ سردارِ ڈاکو اس سچائی سے اس قدر متاثر ہوا کہ تائب ہو گیا اور پوری گینگ نے گناہ چھوڑ دیے۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Always speak the truth, even when making an unintentional mistake.",
            ur: "ہمیشہ سچ بولیں، سچائی میں ہی عزت اور نجات ہے۔",
          },
          {
            en: "Return every borrowed pencil, eraser, or book safely.",
            ur: "کسی سے ادھار لی گئی چیز (پنسل، کتاب وغیرہ) حفاظت سے واپس کریں۔",
          },
          { en: "Never break a promise made to anyone.", ur: "کسی سے کیا گیا وعدہ کبھی نہ توڑیں۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.1",
    quiz: {
      id: "q2.1",
      title: {
        en: "Quiz — Daily Ethics & Truthfulness",
        ur: "فوری جائزہ — سچائی اور روزمرہ اخلاق",
      },
      questions: [
        {
          type: "mcq",
          q: {
            en: "According to Hadith, truthfulness leads to:",
            ur: "حدیث کے مطابق سچائی کس طرف لے جاتی ہے؟",
          },
          options: [
            { en: "Righteousness & Paradise", ur: "نیکی اور جنت" },
            { en: "Poverty", ur: "غربت" },
            { en: "Fear", ur: "خوف" },
            { en: "Trouble", ur: "مشکل" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Taking someone's property without permission is forbidden in Islam.",
            ur: "کسی کی چیز بغیر اجازت استعمال کرنا یا لینا اسلام میں منع ہے۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "What is keeping trusts and returning borrowed items safely called in Islam?",
            ur: "لوگوں کی امانتوں کی حفاظت کرنا اور چیزیں بحفاظت لوٹانا کیا کہلاتا ہے؟",
          },
          options: [
            { en: "Amanah (Trustworthiness)", ur: "امانت و دیانت داری" },
            { en: "Gheebah", ur: "غیبت" },
            { en: "Hasad", ur: "حسد" },
            { en: "Kibr", ur: "تکبر" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "A Muslim should always keep their promises and speak the truth in all circumstances.",
            ur: "ایک سچے مسلمان کو ہمیشہ اپنے وعدے پورے کرنے چاہئیں اور سچ بولنا چاہیے۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "Which great personality's truthfulness caused a whole gang of robbers to repent in Baghdad?",
            ur: "کس عظیم ہستی کے سچ بولنے پر ڈاکوؤں کے پورے گروہ نے توبہ کی؟",
          },
          options: [
            { en: "Sheikh Abdul Qadir Jilani (RA)", ur: "حضرت شیخ عبدالقادر جیلانیؒ" },
            { en: "Hatim Tai", ur: "حاتم طائی" },
            { en: "Ibn Battuta", ur: "ابن بطوطہ" },
            { en: "Al-Khwarizmi", ur: "الخوارزمی" },
          ],
          answer: 0,
        },
      ],
    },
  },
];

const c2t2: Page[] = [
  {
    kind: "content",
    topic: "2.2",
    title: {
      en: "2.2 Basic Islamic Etiquettes (آدابِ معاشرت)",
      ur: "٢.٢ بنیادی اسلامی آداب و اخلاق",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Etiquettes of Eating, Greeting, and Sneezing",
          ur: "کھانے پینے، سلام اور چھینک کے مسنون آداب",
        },
      },
      {
        t: "p",
        text: {
          en: "Islam teaches beautiful manners for every action. When eating: wash hands, recite 'Bismillah', sit down, use the right hand, and eat from what is directly in front of you. When drinking water, drink in three sips while seated.",
          ur: "اسلام ہر کام کے لیے خوبصورت آداب سکھاتا ہے۔ کھانا کھانے سے پہلے ہاتھ دھونا، ’بسم اللہ‘ پڑھنا، بیٹھ کر اور دائیں ہاتھ سے کھانا اور اپنے سامنے سے کھانا مسنون ہے۔ پانی ہمیشہ بیٹھ کر تین سانسوں میں پینا چاہیے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 5376", ur: "صحیح البخاری ٥٣٧٦" },
        text: {
          en: "The Prophet ﷺ told young Umar ibn Abi Salamah: 'O young boy! Mention Allah's name (say Bismillah), eat with your right hand, and eat from what is near you.'",
          ur: "رسول اللہ ﷺ نے حضرت عمر بن ابی سلمہؓ سے فرمایا: ’’اے پیارے بچے! اللہ کا نام لو (بسم اللہ کہو)، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ۔‘‘",
        },
      },
      {
        t: "table",
        head: [
          { en: "Situation", ur: "موقع" },
          { en: "Islamic Etiquette & Dua", ur: "مسنون دعا و ادب" },
        ],
        rows: [
          [
            { en: "Sneezing", ur: "چھینک آنے پر" },
            {
              en: "Say 'Alhamdulillah'. Listener replies 'Yarhamukallah'. Sneozer says 'Yahdikumullah'.",
              ur: "الحمد للہ کہیں۔ سننے والا ’یرحمک اللہ‘ کہے۔ چھینکنے والا جواباً ’یہدیکم اللہ‘ کہے۔",
            },
          ],
          [
            { en: "Entering Home", ur: "گھر داخل ہوتے وقت" },
            {
              en: "Say Salam loudly and enter with right foot first.",
              ur: "دایاں پاؤں اندر رکھیں اور گھر والوں کو سلام کہیں۔",
            },
          ],
          [
            { en: "Yawning", ur: "جمائی آنے پر" },
            {
              en: "Suppress it as much as possible and cover mouth with back of left hand.",
              ur: "جمائی کو روکیں اور بائیں ہاتھ کی پشت منہ پر رکھیں۔",
            },
          ],
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.2",
    quiz: {
      id: "q2.2",
      title: { en: "Quiz — Islamic Etiquettes", ur: "فوری جائزہ — اسلامی آداب" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "With which hand should a Muslim eat and drink?",
            ur: "مسلمان کو کس ہاتھ سے کھانا پینا چاہیے؟",
          },
          options: [
            { en: "Right hand", ur: "دایاں ہاتھ" },
            { en: "Left hand", ur: "بایاں ہاتھ" },
            { en: "Both hands together", ur: "دونوں ہاتھ" },
            { en: "Any hand", ur: "کوئی سا بھی" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "When someone sneezes and says Alhamdulillah, you should say Yarhamukallah.",
            ur: "جب کوئی چھینک کر الحمد للہ کہے تو سننے والے کو یرحمک اللہ کہنا چاہیے۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "What should you say before eating or drinking anything?",
            ur: "کھانا کھانے یا پانی پینے سے پہلے کیا پڑھنا سنت ہے؟",
          },
          options: [
            { en: "Bismillahir Rahmanir Raheem", ur: "بسم اللہ الرحمن الرحیم" },
            { en: "Astaghfirullah", ur: "استغفر اللہ" },
            { en: "Allahu Akbar", ur: "اللہ اکبر" },
            { en: "Subhanallah", ur: "سبحان اللہ" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "How should water be consumed according to the Sunnah?",
            ur: "سنت نبوی ﷺ کے مطابق پانی کیسے پینا چاہیے؟",
          },
          options: [
            { en: "Sitting down and in three calm sips", ur: "بیٹھ کر اور تین گھونٹوں میں" },
            { en: "Standing up in one big gulp", ur: "کھڑے ہو کر ایک ہی سانس میں" },
            { en: "While running", ur: "دوڑتے ہوئے" },
            { en: "With left hand", ur: "بائیں ہاتھ سے" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Saying As-Salamu 'Alaykum spreads peace, love, and goodwill among Muslims.",
            ur: "السلام علیکم کہنے سے مسلمانوں کے درمیان محبت اور امن پھیلتا ہے۔",
          },
          answer: true,
        },
      ],
    },
  },
];

const c2t3: Page[] = [
  {
    kind: "content",
    topic: "2.3",
    title: {
      en: "2.3 Character in Action — The Noble Sahaba",
      ur: "٢.٣ صحابہ کرام رضی اللہ عنہم کا شاندار کردار",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Role Models of Courage, Generosity, and Love",
          ur: "شجاعت، سخاوت اور ایثار کے درخشندہ مینار",
        },
      },
      {
        t: "story",
        title: {
          en: "Sayyiduna Abu Bakr's Secret Midnight Charity",
          ur: "حضرت ابوبکر صدیقؓ کی خفیہ خدمتِ خلق",
        },
        text: {
          en: "During his Caliphate, Sayyiduna Umar (RA) noticed that Abu Bakr (RA) would slip away into the outskirts of Madinah before Fajr. Umar followed secretly and discovered that Abu Bakr went into the tent of an elderly, blind woman to sweep her floor, bake her bread, and milk her goat without ever telling her who he was! Umar wept and said: 'You have set a standard almost impossible for anyone after you to match, O Abu Bakr!'",
          ur: "حضرت عمر فاروق رضی اللہ عنہ نے دیکھا کہ خلیفۃ المسلمین حضرت ابوبکر صدیق رضی اللہ عنہ روزانہ فجر سے پہلے مدینہ سے باہر ایک کٹیا میں جاتے ہیں۔ تحقیق کی تو معلوم ہوا کہ وہاں ایک نابینا بوڑھی عورت رہتی ہے، حضرت ابوبکرؓ اس کا گھر صاف کرتے، آٹا گوندھتے اور بکریاں دوہتے تاکہ اس کو تکلیف نہ ہو، اور اپنا نام تک نہ بتاتے!",
        },
      },
      {
        t: "story",
        title: {
          en: "Sayyiduna Uthman's Well of Rumah",
          ur: "حضرت عثمان غنیؓ اور میٹھے پانی کا کنواں",
        },
        text: {
          en: "When Muslims arrived in Madinah, drinking water was scarce. A well called Bir Rumah was owned by a seller who charged high prices. Sayyiduna Uthman (RA) purchased the well with his own wealth and made it completely free for all Muslims, travellers, and animals until the Day of Judgment!",
          ur: "مدینہ منورہ میں میٹھے پانی کی شدید کمی تھی۔ حضرت عثمان غنی رضی اللہ عنہ نے اپنی ذاتی رقم سے ’بئر رومہ‘ کنواں خرید کر تمام مسلمانوں، مسافروں اور جانوروں کے لیے قیامت تک کے لیے وقف اور مفت فرما دیا۔",
        },
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.3",
    quiz: {
      id: "q2.3",
      title: { en: "Quiz — Stories of the Sahaba", ur: "فوری جائزہ — صحابہ کرام کے واقعات" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "Who purchased the well of Bir Rumah for free public water in Madinah?",
            ur: "مدینہ میں بئرِ رومہ کنواں خرید کر کس صحابی نے وقف فرمایا؟",
          },
          options: [
            { en: "Sayyiduna Uthman (RA)", ur: "حضرت عثمان غنیؓ" },
            { en: "Sayyiduna Ali (RA)", ur: "حضرت علیؓ" },
            { en: "Sayyiduna Bilal (RA)", ur: "حضرت بلالؓ" },
            { en: "Sayyiduna Khalid (RA)", ur: "حضرت خالد بن ولیدؓ" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "The Sahaba were the noble companions who learned Islam directly from Prophet Muhammad ﷺ.",
            ur: "صحابہ کرام وہ عظیم ہستیاں ہیں جنہوں نے نبی کریم ﷺ سے براہِ راست دین سیکھا۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "Which Caliph secretly swept the house and milked the goat of an elderly blind woman?",
            ur: "کس خلیفۂ راشد نے نابینا بوڑھی عورت کے گھر جا کر خفیہ طور پر صفائی اور خدمت کی؟",
          },
          options: [
            { en: "Sayyiduna Abu Bakr As-Siddiq (RA)", ur: "حضرت ابوبکر صدیقؓ" },
            { en: "Sayyiduna Umar Farooq (RA)", ur: "حضرت عمر فاروقؓ" },
            { en: "Sayyiduna Uthman Ghani (RA)", ur: "حضرت عثمان غنیؓ" },
            { en: "Sayyiduna Ali Al-Murtaza (RA)", ur: "حضرت علی المرتضیٰؓ" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "Who was the first Mu'adhin of Islam known for his melodious and sincere Adhan?",
            ur: "اسلام کے پہلے مؤذن کون تھے جن کی اذان مدینہ میں گونجتی تھی؟",
          },
          options: [
            { en: "Sayyiduna Bilal Habashi (RA)", ur: "حضرت بلال حبشیؓ" },
            { en: "Sayyiduna Salman Farsi (RA)", ur: "حضرت سلمان فارسیؓ" },
            { en: "Sayyiduna Talha (RA)", ur: "حضرت طلحہؓ" },
            { en: "Sayyiduna Zubair (RA)", ur: "حضرت زبیرؓ" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Following the noble example and high moral conduct of the Sahaba brings success in both worlds.",
            ur: "صحابہ کرام رضی اللہ عنہم کے نقشِ قدم اور پاکیزہ اخلاق کو اپنانے میں دونوں جہانوں کی کامیابی ہے۔",
          },
          answer: true,
        },
      ],
    },
  },
];

export const chapter2ReviewData: ChapterReviewData = {
  chapterId: "ch2-review",
  chapterTitle: {
    en: "Chapter 2 — The Character & Etiquettes of a Young Muslim",
    ur: "باب ۲ — اسلامی اخلاق، آدابِ معاشرت اور سیرتِ صحابہ",
  },
  mcqs: [
    {
      q: {
        en: "With which phrase should a young Muslim start eating or studying?",
        ur: "ایک مسلمان بچے کو کھانا یا پڑھائی کس کلمے سے شروع کرنی چاہیے؟",
      },
      options: [
        { en: "Bismillah (In the Name of Allah)", ur: "بسم اللہ" },
        { en: "Alhamdulillah", ur: "الحمد للہ" },
        { en: "Allahu Akbar", ur: "اللہ اکبر" },
        { en: "Subhanallah", ur: "سبحان اللہ" },
      ],
      answer: 0,
      explanation: {
        en: "Starting with Bismillah brings Allah's blessing into every action.",
        ur: "ہر نیک کام بسم اللہ سے شروع کرنے میں برکت ہے۔",
      },
    },
    {
      q: {
        en: "Which hand is Sunnah to use when eating and drinking?",
        ur: "کھانے پینے کے لیے کون سا ہاتھ استعمال کرنا سنت ہے؟",
      },
      options: [
        { en: "Right hand", ur: "دایاں ہاتھ" },
        { en: "Left hand", ur: "بایاں ہاتھ" },
        { en: "Both hands equally", ur: "دونوں ہاتھ" },
        { en: "Neither", ur: "کوئی نہیں" },
      ],
      answer: 0,
      explanation: {
        en: "The Prophet ﷺ commanded us to eat and drink with the right hand.",
        ur: "پیارے نبی ﷺ نے دائیں ہاتھ سے کھانے کا حکم فرمایا۔",
      },
    },
    {
      q: {
        en: "What should you say when someone sneezes and says 'Alhamdulillah'?",
        ur: "جب کوئی چھینک کر ’الحمد للہ‘ کہے تو آپ کو کیا کہنا چاہیے؟",
      },
      options: [
        { en: "Yarhamukallah (May Allah have mercy on you)", ur: "یرحمک اللہ" },
        { en: "Jazakallahu Khayran", ur: "جزاک اللہ خیراً" },
        { en: "Barakallahu Feek", ur: "بارک اللہ فیک" },
        { en: "Subhanallah", ur: "سبحان اللہ" },
      ],
      answer: 0,
      explanation: {
        en: "Replying 'Yarhamukallah' is an Islamic right of your Muslim brother.",
        ur: "چھینک کے جواب میں یرحمک اللہ کہنا مسنون ہے۔",
      },
    },
    {
      q: {
        en: "What noble title was young Abdul Qadir Jilani's character famous for?",
        ur: "حضرت شیخ عبدالقادر جیلانیؒ کے واقعے سے کس خوبی کا سب سے بڑا سبق ملتا ہے؟",
      },
      options: [
        { en: "Complete Truthfulness (Never lying)", ur: "کامل سچائی (کبھی جھوٹ نہ بولنا)" },
        { en: "Fast running", ur: "تیز دوڑنا" },
        { en: "Hiding wealth", ur: "مال چھپانا" },
        { en: "Fighting", ur: "لڑائی کرنا" },
      ],
      answer: 0,
      explanation: {
        en: "His unwavering honesty caused the entire robber gang to repent.",
        ur: "ان کی سچائی کی برکت سے ڈاکو تائب ہوئے۔",
      },
    },
    {
      q: {
        en: "What did Sayyiduna Abu Bakr (RA) do secretly before dawn?",
        ur: "حضرت ابوبکر صدیق رضی اللہ عنہ فجر سے پہلے چھپ کر کیا خدمت کرتے تھے؟",
      },
      options: [
        {
          en: "Helped a blind elderly woman with chores",
          ur: "ایک نابینا بوڑھی عورت کا گھر صاف کرتے اور مدد کرتے",
        },
        { en: "Counted coins", ur: "پیسے گنتے" },
        { en: "Slept in the street", ur: "سوتے رہتے" },
        { en: "Wrote poetry", ur: "شاعری کرتے" },
      ],
      answer: 0,
      explanation: {
        en: "He cleaned her tent and prepared bread without revealing his identity.",
        ur: "وہ بغیر بتائے بوڑھی عورت کا گھر صاف اور مدد فرماتے تھے۔",
      },
    },
    {
      q: {
        en: "Who generously bought the sweet water well of Bir Rumah for everyone in Madinah?",
        ur: "کس صحابی نے مدینہ میں ’بئرِ رومہ‘ کنواں خرید کر سب کے لیے وقف فرمایا؟",
      },
      options: [
        { en: "Sayyiduna Uthman ibn Affan (RA)", ur: "حضرت عثمان بن عفان رضی اللہ عنہ" },
        { en: "Sayyiduna Abu Bakr (RA)", ur: "حضرت ابوبکر صدیقؓ" },
        { en: "Sayyiduna Ali (RA)", ur: "حضرت علیؓ" },
        { en: "Sayyiduna Hamzah (RA)", ur: "حضرت حمزہؓ" },
      ],
      answer: 0,
      explanation: {
        en: "Sayyiduna Uthman (RA) was known as Dhun-Nurayn and a great philanthropist.",
        ur: "حضرت عثمان غنیؓ نے سخاوت سے کنواں خرید کر وقف کیا۔",
      },
    },
    {
      q: {
        en: "What is the Sunnah way of drinking water?",
        ur: "پانی پینے کا مسنون طریقہ کیا ہے؟",
      },
      options: [
        {
          en: "Sit down, say Bismillah, and drink in 3 sips",
          ur: "بیٹھ کر، بسم اللہ پڑھ کر اور ۳ سانسوں میں پینا",
        },
        { en: "Gulp it down in one breath standing", ur: "کھڑے ہو کر ایک ہی سانس میں پینا" },
        { en: "Drink while running", ur: "دوڑتے ہوئے پینا" },
        { en: "Drink without looking", ur: "بغیر دیکھے پینا" },
      ],
      answer: 0,
      explanation: {
        en: "Drinking seated in three deliberate breaths is the healthy Sunnah.",
        ur: "بیٹھ کر تین سانسوں میں پینا سنتِ نبوی ہے۔",
      },
    },
    {
      q: {
        en: "When entering your home, what should you do first?",
        ur: "گھر میں داخل ہوتے وقت پہلا کام کیا کرنا چاہیے؟",
      },
      options: [
        { en: "Step with right foot and say Salam loudly", ur: "دایاں پاؤں رکھیں اور سلام کہیں" },
        { en: "Turn on the television", ur: "ٹی وی چلائیں" },
        { en: "Shout loudly", ur: "شور مچائیں" },
        { en: "Run to the kitchen", ur: "کچن کی طرف بھاگیں" },
      ],
      answer: 0,
      explanation: {
        en: "Greeting your family brings angelic peace into the home.",
        ur: "سلام کرنے سے گھر میں برکت اور رحمت آتی ہے۔",
      },
    },
    {
      q: {
        en: "How should a young Muslim treat younger siblings and friends?",
        ur: "چھوٹے بہن بھائیوں اور دوستوں کے ساتھ کیسا برتاؤ کرنا چاہیے؟",
      },
      options: [
        { en: "With gentleness, mercy, and smiling patience", ur: "شفقت، محبت اور نرمی سے" },
        { en: "By scolding them harshly", ur: "ڈانٹ ڈپٹ سے" },
        { en: "By snatching their toys", ur: "کھلونے چھین کر" },
        { en: "By ignoring them", ur: "نظر انداز کر کے" },
      ],
      answer: 0,
      explanation: {
        en: "Islam emphasizes showing mercy to the young and respect to elders.",
        ur: "چھوٹوں پر شفقت کرنا اسلام کی بنیادی تعلیم ہے۔",
      },
    },
    {
      q: {
        en: "What does the word 'Amanah' mean in Islamic character?",
        ur: "اسلام میں ’امانت‘ کا کیا مفہوم ہے؟",
      },
      options: [
        {
          en: "Trustworthiness and keeping trusts safe",
          ur: "امانت داری اور دوسروں کی چیزوں کی حفاظت",
        },
        { en: "Telling jokes", ur: "مذاق کرنا" },
        { en: "Buying new clothes", ur: "نئے کپڑے خریدنا" },
        { en: "Travelling abroad", ur: "سفر کرنا" },
      ],
      answer: 0,
      explanation: {
        en: "Amanah means safeguarding things, promises, and secrets entrusted to you.",
        ur: "امانت یعنی سپرد کی گئی چیز یا راز کی پوری حفاظت کرنا۔",
      },
    },
  ],
  questions: [
    {
      q: {
        en: "Explain why truthfulness (Sidq) is the foundation of good character.",
        ur: "سچائی (صدق) کو اچھے کردار کی بنیاد کیوں کہا گیا ہے؟",
      },
      answer: {
        en: "Because truthfulness builds trust, pleases Allah, purifies the heart, and leads directly to Paradise.",
        ur: "کیونکہ سچائی دل کو پاک کرتی ہے، رب کو راضی کرتی ہے اور سیدھی جنت کی طرف لے جاتی ہے۔",
      },
    },
    {
      q: {
        en: "List four Sunnah etiquettes of eating a meal.",
        ur: "کھانا کھانے کے چار مسنون آداب بیان کریں۔",
      },
      answer: {
        en: "1. Washing hands, 2. Saying Bismillah, 3. Sitting down and using right hand, 4. Eating from in front of you.",
        ur: "۱. ہاتھ دھونا، ۲. بسم اللہ پڑھنا، ۳. بیٹھ کر دائیں ہاتھ سے کھانا، ۴. اپنے سامنے سے کھانا۔",
      },
    },
    {
      q: {
        en: "What should you do if you accidentally break a friend's toy or pencil?",
        ur: "اگر غلطی سے کسی دوست کا کھلونا یا پنسل ٹوٹ جائے تو کیا کرنا چاہیے؟",
      },
      answer: {
        en: "Admit the mistake truthfully, apologize sincerely, and replace or fix it.",
        ur: "سچ سچ بتائیں، دل سے معافی مانگیں اور اس کا نقصان پورا کرنے کی کوشش کریں۔",
      },
    },
    {
      q: {
        en: "What did Sayyiduna Umar (RA) say when he found Abu Bakr (RA) helping the blind woman?",
        ur: "حضرت عمر فاروقؓ نے حضرت ابوبکرؓ کو بوڑھی عورت کی خدمت کرتے دیکھ کر کیا فرمایا؟",
      },
      answer: {
        en: "He said: 'You have left an impossible challenge for future leaders to follow in your footsteps, O Abu Bakr!'",
        ur: "انہوں نے رو کر فرمایا: ’اے ابوبکر! آپ نے اپنے بعد آنے والوں کے لیے بہت مشکل معیار قائم کر دیا ہے!‘",
      },
    },
    {
      q: {
        en: "How can you practice Amanah (trust) in your classroom?",
        ur: "سکول اور کلاس روم میں بچے امانت داری کا مظاہرہ کیسے کر سکتے ہیں؟",
      },
      answer: {
        en: "By taking care of school property, returning borrowed items on time, and not cheating in tests.",
        ur: "سکول کی چیزوں کا خیال رکھ کر، ادھار چیز وقت پر لوٹا کر اور امتحان میں نقل نہ کر کے۔",
      },
    },
    {
      q: {
        en: "What is the three-step etiquette of sneezing in Islam?",
        ur: "چھینک آنے پر اور سننے پر اسلامی آداب کے تین مراحل کیا ہیں؟",
      },
      answer: {
        en: "1. Sneozer says 'Alhamdulillah', 2. Listener replies 'Yarhamukallah', 3. Sneozer concludes 'Yahdikumullah'.",
        ur: "۱. چھینکنے والا کہے ’الحمد للہ‘، ۲. سننے والا کہے ’یرحمک اللہ‘، ۳. چھینکنے والا جواب دے ’یہدیکم اللہ‘۔",
      },
    },
    {
      q: {
        en: "Why did Sayyiduna Uthman (RA) buy the well of Bir Rumah?",
        ur: "حضرت عثمان غنیؓ نے بئرِ رومہ کنواں کیوں خریدا تھا؟",
      },
      answer: {
        en: "To provide free clean drinking water for all the Muslims of Madinah for Allah's pleasure.",
        ur: "تاکہ مدینہ منورہ کے تمام مسلمانوں کو مفت اور میٹھا پانی میسر آ سکے۔",
      },
    },
    {
      q: {
        en: "How should a young Muslim respond when feeling angry?",
        ur: "غصہ آنے کی صورت میں ایک مسلمان بچے کو کیا طریقہ اختیار کرنا چاہیے؟",
      },
      answer: {
        en: "Seek refuge in Allah from Shaytan (A'oodhu billah), sit down if standing, stay silent, or make Wudu.",
        ur: "تعوذ (اعوذ باللہ) پڑھے، کھڑا ہو تو بیٹھ جائے، خاموش رہے یا وضو کر لے۔",
      },
    },
    {
      q: {
        en: "What is the virtue of greeting people first with Salam?",
        ur: "سلام میں پہل کرنے والے کی کیا فضیلت ہے؟",
      },
      answer: {
        en: "The one who greets first is closest to Allah and free from arrogance.",
        ur: "پہلے سلام کرنے والا اللہ کے سب سے زیادہ قریب ہوتا ہے اور تکبر سے پاک ہوتا ہے۔",
      },
    },
    {
      q: {
        en: "Give two examples of how you will show respect to your grandparents this week.",
        ur: "اس ہفتے اپنے دادا دادی یا نانا نانی کے ساتھ ادب و احترام کی دو مثالیں دیں۔",
      },
      answer: {
        en: "1. Kissing their hands and asking for their Duas, 2. Listening attentively when they speak and serving them water.",
        ur: "۱. ان کے ہاتھ چوم کر دعائیں لینا، ۲. ان کی بات توجہ سے سننا اور پانی وغیرہ پیش کرنا۔",
      },
    },
  ],
};

/* ================================================================== */
/* CHAPTER 3 — PILLARS OF WORSHIP & THE HOLY QURAN                    */
/* ================================================================== */

const c3t1: Page[] = [
  {
    kind: "content",
    topic: "3.1",
    title: {
      en: "3.1 Salah — The Pillar of Faith & Wudu",
      ur: "٣.١ نماز — ایمان کا ستون اور وضو کا طریقہ",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Purification Before Standing Before Allah",
          ur: "اللہ کے حضور حاضری سے پہلے طہارت و وضو",
        },
      },
      {
        t: "img",
        src: wudu,
        side: "right",
        alt: {
          en: "A clean stream of pure water used for Wudu",
          ur: "وضو کے لیے بہتا ہوا پاک و شفاف پانی",
        },
      },
      {
        t: "p",
        text: {
          en: "Salah is the daily conversation between a servant and their Loving Creator. Before offering Salah, we perform Wudu (ablution) with clean water to purify our body and refresh our mind. Wudu washes away minor sins and brings light (Noor) on the Day of Judgment.",
          ur: "نماز بندے اور اس کے رب کے درمیان روزانہ کا پاکیزہ مکالمہ ہے۔ نماز سے پہلے ہم وضو کرتے ہیں جس سے جسم پاک اور دل و دماغ روشن ہو جاتے ہیں۔ وضو سے گناہ جھڑتے ہیں اور قیامت کے دن اعضاء چمکیں گے۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Prayer Name", ur: "نماز کا نام" },
          { en: "Time", ur: "وقت" },
          { en: "Fard Rak'ahs", ur: "فرض رکعتیں" },
        ],
        rows: [
          [
            { en: "Fajr", ur: "فجر" },
            { en: "Before sunrise", ur: "طلوعِ آفتاب سے پہلے" },
            { en: "2 Rak'ahs", ur: "۲ رکعتیں" },
          ],
          [
            { en: "Dhuhr", ur: "ظہر" },
            { en: "After midday sun", ur: "دوپہر سورج ڈھلنے کے بعد" },
            { en: "4 Rak'ahs", ur: "۴ رکعتیں" },
          ],
          [
            { en: "Asr", ur: "عصر" },
            { en: "Late afternoon", ur: "سہ پہر، غروب سے پہلے" },
            { en: "4 Rak'ahs", ur: "۴ رکعتیں" },
          ],
          [
            { en: "Maghrib", ur: "مغرب" },
            { en: "Right after sunset", ur: "غروبِ آفتاب کے فوراً بعد" },
            { en: "3 Rak'ahs", ur: "۳ رکعتیں" },
          ],
          [
            { en: "Isha", ur: "عشاء" },
            { en: "Night time", ur: "رات کی تاریکی چھانے پر" },
            { en: "4 Rak'ahs", ur: "۴ رکعتیں" },
          ],
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.1",
    quiz: {
      id: "q3.1",
      title: { en: "Quiz — Salah & Prayers", ur: "فوری جائزہ — نماز اور اوقات" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "How many Fard Rak'ahs are in the Maghrib prayer?",
            ur: "مغرب کی نماز میں کتنی فرض رکعتیں ہوتی ہیں؟",
          },
          options: [
            { en: "2", ur: "۲" },
            { en: "3", ur: "۳" },
            { en: "4", ur: "۴" },
            { en: "5", ur: "۵" },
          ],
          answer: 1,
        },
        {
          type: "tf",
          q: {
            en: "Wudu must be performed with clean, pure water.",
            ur: "وضو ہمیشہ پاک اور صاف پانی سے کیا جاتا ہے۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "How many obligatory (Fard) daily prayers are performed by Muslims?",
            ur: "مسلمانوں پر روزانہ کتنی فرض نمازیں مقرر ہیں؟",
          },
          options: [
            { en: "3", ur: "۳" },
            { en: "5 (Fajr, Dhuhr, Asr, Maghrib, Isha)", ur: "۵ (فجر، ظہر، عصر، مغرب، عشاء)" },
            { en: "7", ur: "۷" },
            { en: "10", ur: "۱۰" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: {
            en: "In which direction do all Muslims face when praying Salah?",
            ur: "تمام مسلمان نماز میں کس مبارک سمت رخ کرتے ہیں؟",
          },
          options: [
            {
              en: "The Holy Ka'bah in Makkah (Qiblah)",
              ur: "قبلہ رخ (مکہ مکرمہ میں کعبۃ اللہ کی طرف)",
            },
            { en: "Due East", ur: "مشرق کی طرف" },
            { en: "Due North", ur: "شمال کی طرف" },
            { en: "Any random direction", ur: "کسی بھی طرف" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Salah is the second pillar of Islam and the coolness of the eyes of believers.",
            ur: "نماز دین کا ستون اور مومنوں کی آنکھوں کی ٹھنڈک ہے۔",
          },
          answer: true,
        },
      ],
    },
  },
];

const c3t2: Page[] = [
  {
    kind: "content",
    topic: "3.2",
    title: {
      en: "3.2 Sawm (Fasting) & Zakat (Charity)",
      ur: "٣.٢ روزہ اور زکوٰۃ — تزکیۂ نفس اور سخاوت",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Spiritual Joy of Ramadan & Giving",
          ur: "رمضان المبارک کی برکات اور مال کی پاکیزگی",
        },
      },
      {
        t: "img",
        src: ramadan,
        side: "left",
        alt: {
          en: "Dates, water, and prayer beads prepared for Iftar",
          ur: "افطاری کے لیے کھجوریں، پانی اور تسبیح",
        },
      },
      {
        t: "p",
        text: {
          en: "During Ramadan, Muslims fast from dawn (Suhoor) to sunset (Iftar). Fasting teaches patience, thankfulness, and deep empathy for those who do not have enough food. At the same time, Zakat cleanses our earnings by ensuring the poor and vulnerable receive their rightful support.",
          ur: "رمضان المبارک میں مسلمان سحری سے افطاری تک اللہ کی رضا کے لیے روزے رکھتے ہیں۔ روزہ بھوک پیاس کا احساس، صبر اور شکر سکھاتا ہے۔ ساتھ ہی زکوٰۃ مال کو پاک کرتی ہے اور معاشرے کے غریبوں کو سہارا دیتی ہے۔",
        },
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.2",
    quiz: {
      id: "q3.2",
      title: { en: "Quiz — Sawm & Zakat", ur: "فوری جائزہ — روزہ اور زکوٰۃ" },
      questions: [
        {
          type: "mcq",
          q: {
            en: "The morning pre-dawn meal before starting a fast is called:",
            ur: "روزہ شروع کرنے سے پہلے صبح صادق کے کھانے کو کیا کہتے ہیں؟",
          },
          options: [
            { en: "Suhoor (Sehri)", ur: "سحری" },
            { en: "Iftar", ur: "افطاری" },
            { en: "Dinner", ur: "عشاء" },
            { en: "Walima", ur: "ولیمہ" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Giving charity removes sins and increases blessings in wealth.",
            ur: "صدقہ و زکوٰۃ دینے سے مال کم نہیں ہوتا بلکہ برکت بڑھتی ہے۔",
          },
          answer: true,
        },
        {
          type: "mcq",
          q: {
            en: "What is the evening meal to open and break the fast at sunset called?",
            ur: "غروبِ آفتاب کے وقت روزہ کھولنے والے کھانے کو کیا کہتے ہیں؟",
          },
          options: [
            { en: "Iftar (افطاری)", ur: "افطاری" },
            { en: "Suhoor", ur: "سحری" },
            { en: "Brunch", ur: "ناشتہ" },
            { en: "Dessert", ur: "مٹھائی" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: {
            en: "Giving Zakat is designed to purify wealth and support:",
            ur: "زکوٰۃ ادا کرنے کا مقصد مال کی پاکیزگی اور کس کی مدد کرنا ہے؟",
          },
          options: [
            { en: "The poor, needy, and vulnerable", ur: "غرباء، مساکین اور ضرورت مندوں کی" },
            { en: "Rich businessmen", ur: "امیر تاجروں کی" },
            { en: "Luxury stores", ur: "بڑے بازاروں کی" },
            { en: "Only oneself", ur: "صرف اپنی ذات کی" },
          ],
          answer: 0,
        },
        {
          type: "tf",
          q: {
            en: "Fasting in Ramadan instills patience, piety (Taqwa), and deep sympathy for the hungry.",
            ur: "رمضان کے روزے انسان میں صبر، تقویٰ اور ضرورت مندوں کی بھوک پیاس کا احساس پیدا کرتے ہیں۔",
          },
          answer: true,
        },
      ],
    },
  },
];

// Topic 3.3: Arabic Counting 1 to 100 & Quranic Numbers
const c3t3: Page[] = [
  {
    kind: "content",
    topic: "3.3",
    title: {
      en: "3.3 The Holy Quran & Arabic Numbers (1 to 20)",
      ur: "٣.٣ قرآن مجید اور عربی اعداد (۱ تا ۲۰)",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Eternal Word of Allah and Its Structure",
          ur: "کلامِ الٰہی کا تعارف اور قرآنی اعداد",
        },
      },
      {
        t: "img",
        src: quran,
        side: "right",
        alt: {
          en: "An illuminated Holy Quran resting on a carved wooden rehal",
          ur: "لکڑی کی خوبصورت رحل پر کھلا ہوا قرآن مجید",
        },
      },
      {
        t: "p",
        text: {
          en: "The Holy Quran is the miraculous, uncreated Word of Allah revealed to Prophet Muhammad ﷺ through Angel Jibreel over 23 years. It contains 114 Surahs, 30 Paras (Juz), 558 Rukus, 7 Manzils, and 6236 Ayahs. Understanding Arabic numbers from 1 to 100 helps you navigate the Quran, Ayah numbers, and Juz with confidence.",
          ur: "قرآن مجید اللہ تعالیٰ کا آخری کلام ہے جو حضرت جبریل امین کے ذریعے ۲۳ سال میں نازل ہوا۔ اس میں ۱۱۴ سورتیں، ۳۰ پارے، ۵۵۸ رکوع، ۷ منزلیں اور ۶۲۳۶ آیات ہیں۔ ۱ سے ۱۰۰ تک عربی اعداد کو سیکھنا آیات، پارے اور صفحات کی پہچان میں مددگار ہے۔",
        },
      },
      {
        t: "h",
        text: {
          en: "Fundamental Digits: 0 to 10 (مفرد ہندسے)",
          ur: "بنیادی مفرد ہندسے: ۰ تا ۱۰",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic Digit", ur: "عربی ہندسہ" },
          { en: "English Digit", ur: "انگریزی ہندسہ" },
          { en: "Word (English)", ur: "انگریزی لفظ" },
          { en: "Arabic / Urdu Name", ur: "عربی / اردو نام" },
        ],
        rows: [
          [
            { en: "٠", ur: "٠" },
            { en: "0", ur: "0" },
            { en: "Zero", ur: "Zero" },
            { en: "Sifr (صِفْر) / صفر", ur: "صِفْر / صفر" },
          ],
          [
            { en: "١", ur: "١" },
            { en: "1", ur: "1" },
            { en: "One", ur: "One" },
            { en: "Wahid (وَاحِد) / ایک", ur: "وَاحِد / ایک" },
          ],
          [
            { en: "٢", ur: "٢" },
            { en: "2", ur: "2" },
            { en: "Two", ur: "Two" },
            { en: "Ithnan (اِثْنَان) / دو", ur: "اِثْنَان / دو" },
          ],
          [
            { en: "٣", ur: "٣" },
            { en: "3", ur: "3" },
            { en: "Three", ur: "Three" },
            { en: "Thalathah (ثَلَاثَة) / تین", ur: "ثَلَاثَة / تین" },
          ],
          [
            { en: "٤", ur: "٤" },
            { en: "4", ur: "4" },
            { en: "Four", ur: "Four" },
            { en: "Arba'ah (أَرْبَعَة) / چار", ur: "أَرْبَعَة / چار" },
          ],
          [
            { en: "٥", ur: "٥" },
            { en: "5", ur: "5" },
            { en: "Five", ur: "Five" },
            { en: "Khamsah (خَمْسَة) / پانچ", ur: "خَمْسَة / پانچ" },
          ],
          [
            { en: "٦", ur: "٦" },
            { en: "6", ur: "6" },
            { en: "Six", ur: "Six" },
            { en: "Sittah (سِتَّة) / چھ", ur: "سِتَّة / چھ" },
          ],
          [
            { en: "٧", ur: "٧" },
            { en: "7", ur: "7" },
            { en: "Seven", ur: "Seven" },
            { en: "Sab'ah (سَبْعَة) / سات", ur: "سَبْعَة / سات" },
          ],
          [
            { en: "٨", ur: "٨" },
            { en: "8", ur: "8" },
            { en: "Eight", ur: "Eight" },
            { en: "Thamaniyah (ثَمَانِيَة) / آٹھ", ur: "ثَمَانِيَة / آٹھ" },
          ],
          [
            { en: "٩", ur: "٩" },
            { en: "9", ur: "9" },
            { en: "Nine", ur: "Nine" },
            { en: "Tis'ah (تِسْعَة) / نو", ur: "تِسْعَة / نو" },
          ],
          [
            { en: "١٠", ur: "١٠" },
            { en: "10", ur: "10" },
            { en: "Ten", ur: "Ten" },
            { en: "'Asharah (عَشَرَة) / دس", ur: "عَشَرَة / دس" },
          ],
        ],
      },
      {
        t: "h",
        text: {
          en: "Compound Numbers: 11 to 20 (مرکب اعداد)",
          ur: "مرکب اعداد: ۱۱ تا ۲۰",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic Digit", ur: "عربی ہندسہ" },
          { en: "English Digit", ur: "انگریزی ہندسہ" },
          { en: "Word (English)", ur: "انگریزی لفظ" },
          { en: "Arabic / Urdu Name", ur: "عربی / اردو نام" },
        ],
        rows: [
          [
            { en: "١١", ur: "١١" },
            { en: "11", ur: "11" },
            { en: "Eleven", ur: "Eleven" },
            { en: "Ahada 'Ashar (أَحَدَ عَشَرَ) / گیارہ", ur: "أَحَدَ عَشَرَ / گیارہ" },
          ],
          [
            { en: "١٢", ur: "١٢" },
            { en: "12", ur: "12" },
            { en: "Twelve", ur: "Twelve" },
            { en: "Ithna 'Ashar (اِثْنَا عَشَرَ) / بارہ", ur: "اِثْنَا عَشَرَ / بارہ" },
          ],
          [
            { en: "١٣", ur: "١٣" },
            { en: "13", ur: "13" },
            { en: "Thirteen", ur: "Thirteen" },
            { en: "Thalathata 'Ashar (ثَلَاثَةَ عَشَرَ) / تیرہ", ur: "ثَلَاثَةَ عَشَرَ / تیرہ" },
          ],
          [
            { en: "١٤", ur: "١٤" },
            { en: "14", ur: "14" },
            { en: "Fourteen", ur: "Fourteen" },
            { en: "Arba'ata 'Ashar (أَرْبَعَةَ عَشَرَ) / چودہ", ur: "أَرْبَعَةَ عَشَرَ / چودہ" },
          ],
          [
            { en: "١٥", ur: "١٥" },
            { en: "15", ur: "15" },
            { en: "Fifteen", ur: "Fifteen" },
            { en: "Khamsata 'Ashar (خَمْسَةَ عَشَرَ) / پندرہ", ur: "خَمْسَةَ عَشَرَ / پندرہ" },
          ],
          [
            { en: "١٦", ur: "١٦" },
            { en: "16", ur: "16" },
            { en: "Sixteen", ur: "Sixteen" },
            { en: "Sittata 'Ashar (سِتَّةَ عَشَرَ) / سولہ", ur: "سِتَّةَ عَشَرَ / سولہ" },
          ],
          [
            { en: "١٧", ur: "١٧" },
            { en: "17", ur: "17" },
            { en: "Seventeen", ur: "Seventeen" },
            { en: "Sab'ata 'Ashar (سَبْعَةَ عَشَرَ) / سترہ", ur: "سَبْعَةَ عَشَرَ / سترہ" },
          ],
          [
            { en: "١٨", ur: "١٨" },
            { en: "18", ur: "18" },
            { en: "Eighteen", ur: "Eighteen" },
            {
              en: "Thamaniyata 'Ashar (ثَمَانِيَةَ عَشَرَ) / اٹھارہ",
              ur: "ثَمَانِيَةَ عَشَرَ / اٹھارہ",
            },
          ],
          [
            { en: "١٩", ur: "١٩" },
            { en: "19", ur: "19" },
            { en: "Nineteen", ur: "Nineteen" },
            { en: "Tis'ata 'Ashar (تِسْعَةَ عَشَرَ) / انیس", ur: "تِسْعَةَ عَشَرَ / انیس" },
          ],
          [
            { en: "٢٠", ur: "٢٠" },
            { en: "20", ur: "20" },
            { en: "Twenty", ur: "Twenty" },
            { en: "'Ishrun (عِشْرُونَ) / بیس", ur: "عِشْرُونَ / بیس" },
          ],
        ],
      },
      {
        t: "callout",
        title: {
          en: "Pattern of Teens (۱۱ تا ۱۹ کے اصول)",
          ur: "عربی میں ۱۱ تا ۱۹ کا خوبصورت قاعدہ",
        },
        text: {
          en: "Notice that numbers from 11 to 19 in Arabic consist of two parts: the unit first, followed by ''Ashar' (عَشَرَ), which denotes ten! At 20, we arrive at the first decade: ''Ishrun' (عِشْرُونَ).",
          ur: "غور فرمائیں کہ ۱۱ سے ۱۹ تک کے اعداد دو اجزاء پر مشتمل ہیں: پہلے اکائی کا نام اور بعد میں 'عَشَرَ' (دس) آتا ہے۔ ۲۰ پر پہلی دہائی شروع ہوتی ہے جسے 'عِشْرُونَ' کہتے ہیں۔",
        },
      },
    ],
  },
  {
    kind: "content",
    topic: "3.3",
    title: {
      en: "3.3 Arabic Counting: 21 to 100 & Decades",
      ur: "٣.٣ عربی گنتی: ۲۱ تا ۱۰۰ اور دہائیاں",
    },
    blocks: [
      {
        t: "callout",
        title: {
          en: "The Golden Rule of Arabic Numbers (21 to 99)",
          ur: "عربی گنتی (۲۱ تا ۹۹) کا سنہری قاعدہ",
        },
        text: {
          en: "In Arabic, for numbers 21 to 99, the unit is spoken first, followed by the conjunction 'wa' (and / وَ), and then the decade! For example: 21 = Wahid wa-'Ishrun (وَاحِدٌ وَعِشْرُونَ) [literally: One and Twenty], 25 = Khamsah wa-'Ishrun (خَمْسَةٌ وَعِشْرُونَ), and 99 = Tis'ah wa-Tis'un (تِسْعَةٌ وَتِسْعُونَ). 100 is called Mi'ah (مِائَة).",
          ur: "عربی زبان میں ۲۱ سے ۹۹ تک کے مرکب اعداد میں پہلے اکائی کا ہندسہ، پھر حرف 'وَ' (اور)، اور پھر دہائی بولی جاتی ہے۔ جیسے ۲۱ = وَاحِدٌ وَعِشْرُونَ (اکیس)، ۲۵ = خَمْسَةٌ وَعِشْرُونَ (پچیس)، اور ۹۹ = تِسْعَةٌ وَتِسْعُونَ (ننانوے)۔ اور ۱۰۰ کو 'مِائَة' کہتے ہیں۔",
        },
      },
      {
        t: "h",
        text: {
          en: "The Decades: 10 to 100 (عقود: ۱۰ تا ۱۰۰)",
          ur: "عربی دہائیاں (عقود): ۱۰ تا ۱۰۰",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic Digit", ur: "عربی ہندسہ" },
          { en: "English Digit", ur: "انگریزی ہندسہ" },
          { en: "Word (English)", ur: "انگریزی لفظ" },
          { en: "Arabic / Urdu Name", ur: "عربی / اردو نام" },
        ],
        rows: [
          [
            { en: "١٠", ur: "١٠" },
            { en: "10", ur: "10" },
            { en: "Ten", ur: "Ten" },
            { en: "'Asharah (عَشَرَة) / دس", ur: "عَشَرَة / دس" },
          ],
          [
            { en: "٢٠", ur: "٢٠" },
            { en: "20", ur: "20" },
            { en: "Twenty", ur: "Twenty" },
            { en: "'Ishrun (عِشْرُونَ) / بیس", ur: "عِشْرُونَ / بیس" },
          ],
          [
            { en: "٣٠", ur: "٣٠" },
            { en: "30", ur: "30" },
            { en: "Thirty", ur: "Thirty" },
            { en: "Thalathun (ثَلَاثُونَ) / تیس", ur: "ثَلَاثُونَ / تیس" },
          ],
          [
            { en: "٤٠", ur: "٤٠" },
            { en: "40", ur: "40" },
            { en: "Forty", ur: "Forty" },
            { en: "Arba'un (أَرْبَعُونَ) / چالیس", ur: "أَرْبَعُونَ / چالیس" },
          ],
          [
            { en: "٥٠", ur: "٥٠" },
            { en: "50", ur: "50" },
            { en: "Fifty", ur: "Fifty" },
            { en: "Khamsun (خَمْسُونَ) / پچاس", ur: "خَمْسُونَ / پچاس" },
          ],
          [
            { en: "٦٠", ur: "٦٠" },
            { en: "60", ur: "60" },
            { en: "Sixty", ur: "Sixty" },
            { en: "Sittun (سِتُّونَ) / ساٹھ", ur: "سِتُّونَ / ساٹھ" },
          ],
          [
            { en: "٧٠", ur: "٧٠" },
            { en: "70", ur: "70" },
            { en: "Seventy", ur: "Seventy" },
            { en: "Sab'un (سَبْعُونَ) / ستر", ur: "سَبْعُونَ / ستر" },
          ],
          [
            { en: "٨٠", ur: "٨٠" },
            { en: "80", ur: "80" },
            { en: "Eighty", ur: "Eighty" },
            { en: "Thamanun (ثَمَانُونَ) / اسی", ur: "ثَمَانُونَ / اسی" },
          ],
          [
            { en: "٩٠", ur: "٩٠" },
            { en: "90", ur: "90" },
            { en: "Ninety", ur: "Ninety" },
            { en: "Tis'un (تِسْعُونَ) / نوے", ur: "تِسْعُونَ / نوے" },
          ],
          [
            { en: "١٠٠", ur: "١٠٠" },
            { en: "100", ur: "100" },
            { en: "One Hundred", ur: "One Hundred" },
            { en: "Mi'ah (مِائَة) / ایک سو", ur: "مِائَة / ایک سو" },
          ],
        ],
      },
      {
        t: "arabic-counting-100",
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.3",
    quiz: {
      id: "q3.3",
      title: {
        en: "Quiz — Quran Facts & Arabic Numbers 1 to 100",
        ur: "فوری جائزہ — قرآنی معلومات و عربی گنتی (۱ تا ۱۰۰)",
      },
      questions: [
        {
          type: "mcq",
          q: {
            en: "How many total Surahs are in the Holy Quran?",
            ur: "قرآن مجید میں کل کتنی سورتیں ہیں؟",
          },
          options: [
            { en: "104", ur: "١٠٤" },
            { en: "114", ur: "١١٤" },
            { en: "124", ur: "١٢٤" },
            { en: "144", ur: "١٤٤" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: {
            en: "How is the number 100 written in Arabic numerals and spoken in Arabic?",
            ur: "عدد ۱۰۰ کو عربی میں کیسے لکھا اور بولا جاتا ہے؟",
          },
          options: [
            { en: "١٠ - 'Asharah", ur: "١٠ - عَشَرَة" },
            { en: "٥٠ - Khamsun", ur: "٥٠ - خَمْسُونَ" },
            { en: "١٠٠ - Mi'ah", ur: "١٠٠ - مِائَة" },
            { en: "١٠٠٠ - Alf", ur: "١٠٠٠ - أَلْف" },
          ],
          answer: 2,
        },
        {
          type: "mcq",
          q: {
            en: "How many Paras (Juz) are in the Holy Quran?",
            ur: "قرآن مجید میں کل کتنے پارے (اجزاء) ہیں؟",
          },
          options: [
            { en: "20", ur: "۲۰" },
            { en: "25", ur: "۲۵" },
            { en: "30", ur: "۳۰" },
            { en: "40", ur: "۴۰" },
          ],
          answer: 2,
        },
        {
          type: "tf",
          q: {
            en: "In Arabic numbers from 21 to 99, the unit is spoken before the decade (e.g. 21 is Wahid wa-'Ishrun).",
            ur: "عربی زبان میں ۲۱ سے ۹۹ تک کے اعداد میں اکائی دہائی سے پہلے بولی جاتی ہے (جیسے ۲۱ = وَاحِدٌ وَعِشْرُونَ)۔",
          },
          answer: true,
        },
        {
          type: "fill",
          q: {
            en: "The Arabic numeral for the number 50 is ______.",
            ur: "عدد 50 (پچاس) کا عربی ہندسہ ______ ہے۔",
          },
          answer: { en: "٥٠", ur: "٥٠" },
        },
      ],
    },
  },
];

export const chapter3ReviewData: ChapterReviewData = {
  chapterId: "ch3-review",
  chapterTitle: {
    en: "Chapter 3 — Pillars of Worship, The Holy Quran & Arabic Numbers",
    ur: "باب ۳ — عبادات کے ارکان، قرآن مجید اور عربی اعداد",
  },
  mcqs: [
    {
      q: {
        en: "How many total Surahs are there in the Holy Quran?",
        ur: "قرآن مجید میں کل کتنی سورتیں ہیں؟",
      },
      options: [
        { en: "100", ur: "۱۰۰" },
        { en: "114", ur: "۱۱۴" },
        { en: "120", ur: "۱۲۰" },
        { en: "130", ur: "۱۳۰" },
      ],
      answer: 1,
      explanation: {
        en: "The Quran begins with Al-Fatihah and concludes with An-Nas (114 Surahs).",
        ur: "قرآن کی پہلی سورت الفاتحہ اور آخری سورت الناس ہے۔",
      },
    },
    {
      q: {
        en: "How many Manzils are there in the Holy Quran?",
        ur: "قرآن پاک میں کل کتنی منزلیں ہیں؟",
      },
      options: [
        { en: "5", ur: "۵" },
        { en: "7", ur: "۷" },
        { en: "14", ur: "۱۴" },
        { en: "30", ur: "۳۰" },
      ],
      answer: 1,
      explanation: {
        en: "The 7 Manzils enable a reader to complete the Quran in 7 days.",
        ur: "سات منزلیں ایک ہفتے میں ختمِ قرآن کے لیے مقرر ہیں۔",
      },
    },
    {
      q: {
        en: "What is the total number of Rukus in the Holy Quran?",
        ur: "قرآن مجید میں کل کتنے رکوع ہیں؟",
      },
      options: [
        { en: "500", ur: "۵۰۰" },
        { en: "558", ur: "۵۵۸" },
        { en: "600", ur: "۶۰۰" },
        { en: "700", ur: "۷۰۰" },
      ],
      answer: 1,
      explanation: {
        en: "There are 558 Rukus marking suitable prayer bowing points.",
        ur: "قرآن میں ۵۵۸ رکوع ہیں۔",
      },
    },
    {
      q: {
        en: "In the Ruku mark (ع), what does the middle number inside the belly represent?",
        ur: "رکوع کے نشان ’ع‘ کے پیٹ میں لکھا عدد کیا ظاہر کرتا ہے؟",
      },
      options: [
        { en: "Total Ayahs in this Ruku", ur: "اس رکوع کی کل آیات کی تعداد" },
        { en: "Surah number", ur: "سورت کا نمبر" },
        { en: "Page number", ur: "صفحہ نمبر" },
        { en: "Juz number", ur: "پارے کا نمبر" },
      ],
      answer: 0,
      explanation: {
        en: "The middle number indicates the number of Ayahs inside that Ruku.",
        ur: "درمیان والا عدد بتاتا ہے کہ اس رکوع میں کل کتنی آیات ہیں۔",
      },
    },
    {
      q: {
        en: "In the Ruku mark (ع), what does the top number represent?",
        ur: "رکوع کے نشان ’ع‘ کے اوپر والا عدد کیا ظاہر کرتا ہے؟",
      },
      options: [
        { en: "Ruku count in current Surah", ur: "موجودہ سورت کا رکوع نمبر" },
        { en: "Total words", ur: "کل الفاظ" },
        { en: "Para number", ur: "پارے کا نمبر" },
        { en: "Year", ur: "سال" },
      ],
      answer: 0,
      explanation: {
        en: "Top number shows the current Ruku of that specific Surah.",
        ur: "اوپر والا عدد سورت کے رکوع کا نمبر بتاتا ہے۔",
      },
    },
    {
      q: {
        en: "In the Ruku mark (ع), what does the bottom number represent?",
        ur: "رکوع کے نشان ’ع‘ کے نیچے والا عدد کیا ظاہر کرتا ہے؟",
      },
      options: [
        { en: "Cumulative Ruku count in the Juz/Para", ur: "پارے کا مجموعی رکوع نمبر" },
        { en: "Reader's age", ur: "قاری کی عمر" },
        { en: "Number of letters", ur: "حروف کی تعداد" },
        { en: "Ayah number", ur: "آیت نمبر" },
      ],
      answer: 0,
      explanation: {
        en: "Bottom number tracks total Rukus from the start of that Para.",
        ur: "نیچے والا عدد پارے کے شروع سے رکوع کی گنتی بتاتا ہے۔",
      },
    },
    {
      q: {
        en: "What does the symbol 'مـ' (Waqf Lazim) indicate during Quranic recitation?",
        ur: "تلاوت میں علامت ’مـ‘ (وقفِ لازم) کا کیا حکم ہے؟",
      },
      options: [
        { en: "Must stop here (Mandatory pause)", ur: "یہاں رکنا لازم اور ضروری ہے" },
        { en: "Do not stop", ur: "ہرگز نہ رکیں" },
        { en: "Skip the verse", ur: "آیت چھوڑ دیں" },
        { en: "Repeat 3 times", ur: "تین بار پڑھیں" },
      ],
      answer: 0,
      explanation: {
        en: "Waqf Lazim means pausing is required to prevent changing meaning.",
        ur: "وقفِ لازم پر نہ رکنے سے معنی بگڑ سکتا ہے۔",
      },
    },
    {
      q: {
        en: "What is the Arabic word for the digit 5 (٥)?",
        ur: "عربی ہندسے ۵ (5) کا لفظی نام کیا ہے؟",
      },
      options: [
        { en: "Wahid", ur: "واحد" },
        { en: "Thalathah", ur: "ثلاثہ" },
        { en: "Khamsah", ur: "خمسہ" },
        { en: "Sab'ah", ur: "سبعہ" },
      ],
      answer: 2,
      explanation: {
        en: "Khamsah means Five (5) in Arabic.",
        ur: "عربی میں پانچ کو خمسہ کہتے ہیں۔",
      },
    },
    {
      q: {
        en: "How many total Ayahs are in the Holy Quran (Kufic count)?",
        ur: "قرآن مجید میں کل کتنی آیاتِ مبارکہ ہیں؟",
      },
      options: [
        { en: "5000", ur: "۵۰۰۰" },
        { en: "6236", ur: "۶۲۳۶" },
        { en: "7000", ur: "۷۰۰۰" },
        { en: "114", ur: "۱۱۴" },
      ],
      answer: 1,
      explanation: {
        en: "The widely printed Kufic counting standard is 6236 Ayahs.",
        ur: "قرآن پاک میں کل ۶۲۳۶ آیاتِ مبارکہ ہیں۔",
      },
    },
    {
      q: {
        en: "What is the golden mnemonic to remember all 7 Manzils of Quran?",
        ur: "قرآن کی ۷ منزلیں یاد رکھنے کا مشہور کلمہ کون سا ہے؟",
      },
      options: [
        { en: "FAMI BI-SHAWQ (فَمِيْ بِشَوْقٍ)", ur: "فَمِيْ بِشَوْقٍ" },
        { en: "Alhamdulillah", ur: "الحمد للہ" },
        { en: "Subhanallah", ur: "سبحان اللہ" },
        { en: "Bismillah", ur: "بسم اللہ" },
      ],
      answer: 0,
      explanation: {
        en: "Fami Bi-Shawq stands for Fatihah, Ma'idah, Yunus, Bani Isra'il, Shu'ara, Saffat, Qaf.",
        ur: "ف (فاتحہ)، م (مائدہ)، ی (یونس)، ب (بنی اسرائیل)، ش (شعراء)، و (صافات)، ق (ق)۔",
      },
    },
  ],
  questions: [
    {
      q: {
        en: "Explain the purpose of the 7 Manzils in the Holy Quran.",
        ur: "قرآن پاک میں ۷ منزلیں بنانے کی کیا حکمت اور مقصد ہے؟",
      },
      answer: {
        en: "To allow a reader to recite one Manzil each day and complete the entire Quran in one week (7 days).",
        ur: "تاکہ قاری روزانہ ایک منزل پڑھ کر ایک ہفتے (۷ دن) میں پورا قرآن مکمل کر سکے۔",
      },
    },
    {
      q: {
        en: "Describe what each of the 3 numbers on the Ruku symbol (ع) means.",
        ur: "رکوع کے نشان ’ع‘ کے اوپر، درمیان اور نیچے والے تینوں اعداد کا مطلب بتائیں۔",
      },
      answer: {
        en: "Top = Ruku in Surah; Middle = Total Ayahs in this Ruku; Bottom = Cumulative Ruku in the Para.",
        ur: "اوپر = سورت کا رکوع نمبر؛ درمیان = اس رکوع کی کل آیات؛ نیچے = پارے کا مجموعی رکوع نمبر۔",
      },
    },
    {
      q: {
        en: "What does the Ayah circle marker (۝) represent?",
        ur: "آیت کے آخر میں گول دائرہ (۝) کیا ظاہر کرتا ہے؟",
      },
      answer: {
        en: "It marks the completion of an Ayah and contains the verse number in Arabic numerals.",
        ur: "یہ آیت کے اختتام کی علامت ہے اور اس کے اندر آیت کا نمبر درج ہوتا ہے۔",
      },
    },
    {
      q: {
        en: "Write Arabic digits from 0 to 9 in order.",
        ur: "عربی ہندسے ۰ سے ۹ تک ترتیب سے لکھیں۔",
      },
      answer: { en: "٠, ١, ٢, ٣, ٤, ٥, ٦, ٧, ٨, ٩", ur: "۰، ۱، ۲، ۳، ۴، ۵، ۶، ۷، ۸، ۹" },
    },
    {
      q: {
        en: "What is the difference between Waqf Lazim (مـ) and La Waqf (لا)?",
        ur: "وقفِ لازم (مـ) اور لا وقف (لا) کے حکم میں کیا فرق ہے؟",
      },
      answer: {
        en: "Waqf Lazim (مـ) means you MUST stop. La Waqf (لا) means do NOT stop mid-sentence.",
        ur: "وقفِ لازم (مـ) پر رکنا ضروری ہے جبکہ (لا) پر دورانِ جملہ نہیں رکنا چاہیے۔",
      },
    },
    {
      q: {
        en: "How many Fard prayers are there in 24 hours, and name them.",
        ur: "چوبیس گھنٹوں میں کتنی فرض نمازیں ہیں، نام لکھیں۔",
      },
      answer: {
        en: "5 prayers: Fajr (2), Dhuhr (4), Asr (4), Maghrib (3), Isha (4).",
        ur: "۵ نمازیں: فجر (۲)، ظہر (۴)، عصر (۴)، مغرب (۳)، عشاء (۴)۔",
      },
    },
    {
      q: {
        en: "What are the essential steps of Wudu?",
        ur: "وضو کے بنیادی فرائض و مراحل کیا ہیں؟",
      },
      answer: {
        en: "Washing face, washing arms to elbows, wiping head (Masah), and washing feet to ankles.",
        ur: "چہرہ دھونا، کہنیوں سمیت دونوں ہاتھ دھونا، سر کا مسح اور ٹخنوں سمیت پاؤں دھونا۔",
      },
    },
    {
      q: {
        en: "Why is Suhoor (Sehri) recommended before fasting?",
        ur: "روزہ رکھنے سے پہلے سحری کھانا کیوں مستحب اور بابرکت ہے؟",
      },
      answer: {
        en: "The Prophet ﷺ said there is blessing (Barakah) in Suhoor to give strength for worship.",
        ur: "کیونکہ نبی کریم ﷺ نے فرمایا کہ سحری کھانے میں برکت ہے۔",
      },
    },
    {
      q: {
        en: "How many Paras (Juz) are in the Holy Quran?",
        ur: "قرآن مجید میں کل کتنے پارے (اجزاء) ہیں؟",
      },
      answer: { en: "30 Paras (Juz).", ur: "قرآن پاک میں کل ۳۰ پارے ہیں۔" },
    },
    {
      q: {
        en: "How will you use the Arabic Numbers Tracing Slate in this book?",
        ur: "آپ اس کتاب میں دی گئی عربی گنتی سلیٹ کا استعمال کیسے کریں گے؟",
      },
      answer: {
        en: "By tracing Arabic digits 0 to 10 with my finger to master Arabic numeral writing.",
        ur: "انگلی سے سلیٹ پر بار بار لکھ کر عربی ہندسے بنانے کی مشق کروں گا۔",
      },
    },
  ],
};

/* ================================================================== */
/* COMPLETE CHAPTER METADATA & PAGE LIST                              */
/* ================================================================== */

export const chapters = [
  {
    id: "1",
    title: {
      en: "Chapter 1 — Fundamentals of Faith & The 5 Pillars of Islam",
      ur: "باب ١ — ایمان کی بنیادیں اور اسلام کے ۵ ارکان",
    },
    topics: [
      { id: "1.1", title: { en: "1.1 Who is Allah?", ur: "١.١ اللہ کون ہے؟" } },
      {
        id: "1.2",
        title: { en: "1.2 Knowing Prophet Muhammad ﷺ", ur: "١.٢ پیارے نبی ﷺ کی پہچان" },
      },
      { id: "1.3", title: { en: "1.3 The 5 Pillars of Islam", ur: "١.٣ اسلام کے ۵ ارکان" } },
      {
        id: "ch1-review",
        title: {
          en: "Chapter 1 Mega Review (10 MCQs + 10 Questions)",
          ur: "باب ۱ کا جامع جائزہ (۱۰ سوالات و جوابات)",
        },
      },
    ],
  },
  {
    id: "2",
    title: {
      en: "Chapter 2 — The Character & Etiquettes of a Young Muslim",
      ur: "باب ٢ — مسلمان بچے کا کردار اور آدابِ معاشرت",
    },
    topics: [
      {
        id: "2.1",
        title: { en: "2.1 A Day in the Life of a Young Muslim", ur: "٢.١ ایک مسلمان بچے کا دن" },
      },
      { id: "2.2", title: { en: "2.2 Basic Islamic Etiquettes", ur: "٢.٢ بنیادی اسلامی آداب" } },
      {
        id: "2.3",
        title: { en: "2.3 Character in Action — The Sahaba", ur: "٢.٣ صحابہ کرام کا شاندار کردار" },
      },
      {
        id: "ch2-review",
        title: {
          en: "Chapter 2 Mega Review (10 MCQs + 10 Questions)",
          ur: "باب ۲ کا جامع جائزہ (۱۰ سوالات و جوابات)",
        },
      },
    ],
  },
  {
    id: "3",
    title: {
      en: "Chapter 3 — Pillars of Worship, Holy Quran & Arabic Numbers",
      ur: "باب ٣ — ارکانِ عبادات، قرآن مجید اور عربی اعداد",
    },
    topics: [
      {
        id: "3.1",
        title: { en: "3.1 Salah — The Pillar of Faith & Wudu", ur: "٣.١ نماز اور وضو" },
      },
      {
        id: "3.2",
        title: { en: "3.2 Sawm (Fasting) & Zakat (Charity)", ur: "٣.٢ روزہ اور زکوٰۃ" },
      },
      {
        id: "3.3",
        title: {
          en: "3.3 Holy Quran & Arabic Numbers (1 to 100)",
          ur: "٣.٣ قرآن مجید اور عربی گنتی (۱ تا ۱۰۰)",
        },
      },
      {
        id: "quran-lab",
        title: {
          en: "Arabic Slate & Quranic Signs Masterclass",
          ur: "عربی سلیٹ، رکوع (ع) کے ۳ اعداد و ۷ منزلیں",
        },
      },
      {
        id: "ch3-review",
        title: {
          en: "Chapter 3 Mega Review (10 MCQs + 10 Questions)",
          ur: "باب ۳ کا جامع جائزہ (۱۰ سوالات و جوابات)",
        },
      },
    ],
  },
  {
    id: "4",
    title: {
      en: "Chapter 4 — Rabi' al-Awwal & Prophetic Seerah (10 Topics)",
      ur: "باب ٤ — ماہِ ربیع الاول اور سیرتِ رسول ﷺ (۱۰ موضوعات)",
    },
    topics: [
      {
        id: "4.1",
        title: { en: "4.1 The Month of Rabi' al-Awwal", ur: "٤.١ ماہِ ربیع الاول کی فضیلت" },
      },
      {
        id: "4.2",
        title: {
          en: "4.2 The Blessed Birth & Year of Elephant",
          ur: "٤.٢ ولادتِ باسعادت اور عام الفیل",
        },
      },
      { id: "4.3", title: { en: "4.3 As-Sadiq & Al-Amin", ur: "٤.٣ الصادق اور الامین" } },
      {
        id: "4.4",
        title: { en: "4.4 Rahma lil-'Alameen (Mercy to All)", ur: "٤.٤ تمام جہانوں کے لیے رحمت" },
      },
      { id: "4.5", title: { en: "4.5 Love & Care for Children", ur: "٤.٥ بچوں پر شفقت و پیار" } },
      {
        id: "4.6",
        title: { en: "4.6 Compassion for Animals & Nature", ur: "٤.٦ جانوروں اور پودوں پر رحم" },
      },
      {
        id: "4.7",
        title: { en: "4.7 Daily Sunnahs of the Prophet ﷺ", ur: "٤.٧ پیارے نبی ﷺ کی سنتیں" },
      },
      { id: "4.8", title: { en: "4.8 The Hijrah to Madinah", ur: "٤.٨ ہجرتِ مدینہ کا مبارک سفر" } },
      {
        id: "4.9",
        title: { en: "4.9 Blessings of Durood-o-Salam", ur: "٤.٩ درود و سلام کے فضائل" },
      },
      {
        id: "4.10",
        title: {
          en: "4.10 Celebrating with Good Deeds",
          ur: "٤.١٠ نیکیوں کے ساتھ ربیع الاول منانا",
        },
      },
      {
        id: "ch4-review",
        title: {
          en: "Chapter 4 Mega Review (10 MCQs + 10 Questions)",
          ur: "باب ۴ کا جامع جائزہ (۱۰ سوالات و جوابات)",
        },
      },
    ],
  },
  {
    id: "cert",
    title: {
      en: "Certificate of Islamic Ethics & Worship",
      ur: "سندِ فراغت برائے اخلاقیات و عبادات",
    },
    topics: [
      {
        id: "certificate",
        title: { en: "Official Academy Certificate & Stars", ur: "اکیڈمی سند اور ستارے" },
      },
    ],
  },
];

export const pages: Page[] = [
  { kind: "cover" },
  { kind: "toc" },
  ...c1t1,
  ...c1t2,
  ...c1t3,
  { kind: "chapter-review", data: chapter1ReviewData },
  ...c2t1,
  ...c2t2,
  ...c2t3,
  { kind: "chapter-review", data: chapter2ReviewData },
  ...c3t1,
  ...c3t2,
  ...c3t3,
  { kind: "quran-lab" },
  { kind: "chapter-review", data: chapter3ReviewData },
  ...rabiPages,
  { kind: "chapter-review", data: rabiChapterReviewData },
  { kind: "certificate" },
  { kind: "back" },
];

export function topicPageIndex(topicId: string) {
  return pages.findIndex((p) => {
    if (topicId === "certificate" && p.kind === "certificate") return true;
    if (topicId === "quran-lab" && p.kind === "quran-lab") return true;
    if (p.kind === "chapter-review" && p.data.chapterId === topicId) return true;
    return (p.kind === "content" || p.kind === "quiz") && p.topic === topicId;
  });
}
