import type { Page } from "./book";
import type { ChapterReviewData } from "@/components/book/ChapterReview";
import rabiMoon from "@/assets/rabi-moon.jpg";
import springBloom from "@/assets/spring-bloom.jpg";
import dawnMadinah from "@/assets/dawn-madinah.jpg";
import childrenMadinah from "@/assets/children-madinah.jpg";
import familySalam from "@/assets/family-salam.jpg";
import natureImg from "@/assets/nature.jpg";
import lanternBook from "@/assets/lantern-book.jpg";

/* Chapter 4 — Rabi' al-Awwal: 10 Comprehensive Topics for Children */

// 4.1 The Blessed Month of Rabi' al-Awwal
const c4t1: Page[] = [
  {
    kind: "content",
    topic: "4.1",
    title: {
      en: "4.1 The Month of Rabi' al-Awwal",
      ur: "٤.١ ماہِ ربیع الاول — مبارک بہار کا مہینہ",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Why This Month is Beloved to All Muslims",
          ur: "یہ مہینہ تمام مسلمانوں کے لیے کیوں خاص اور پیارا ہے؟",
        },
      },
      {
        t: "img",
        src: rabiMoon,
        side: "right",
        alt: {
          en: "A luminous crescent moon glowing gently above Madinah",
          ur: "مدینہ منورہ کے اوپر چمکتا ہوا مبارک ہلال",
        },
      },
      {
        t: "p",
        text: {
          en: "Rabi' al-Awwal is the third month of the Islamic Hijri calendar, following Muharram and Safar. It is honoured as the month of spring and light because on the 12th of this month, our Beloved Prophet Muhammad ﷺ was born in Makkah al-Mukarramah as a supreme mercy to the entire universe.",
          ur: "ربیع الاول اسلامی ہجری سال کا تیسرا مبارک مہینہ ہے۔ محرم اور صفر کے بعد آنے والا یہ مہینہ دنیا بھر کے مسلمانوں کے دلوں کی بہار ہے، کیونکہ اسی مہینے کی ۱۲ تاریخ کو اللہ کے آخری اور سب سے پیارے رسول حضرت محمد مصطفیٰ ﷺ مکہ مکرمہ میں دنیا کو نور سے منور کرنے تشریف لائے۔",
        },
      },
      {
        t: "callout",
        title: { en: "Meaning of the Name 'Rabi''", ur: "لفظ ’ربیع‘ کا خوبصورت مطلب" },
        text: {
          en: "In Arabic, 'Rabi'' means spring — the season of blooming flowers, green meadows, and fresh life. Just as spring brings life to dry land, the arrival of the Prophet ﷺ brought spiritual life, kindness, and truth to all humanity.",
          ur: "عربی زبان میں ’ربیع‘ بہار کے خوشگوار موسم کو کہتے ہیں۔ جس طرح بہار خشک زمین کو سبزہ اور پھول عطا کرتی ہے، اسی طرح رسول اللہ ﷺ کی تشریف آوری نے ساری انسانیت کو علم، اخلاق، انصاف اور محبت کی ابدی بہار عطا فرمائی۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Key Detail", ur: "اہم معلومات" },
          { en: "Blessed Fact", ur: "مبارک حقیقت" },
        ],
        rows: [
          [
            { en: "Month Order", ur: "مہینے کا نمبر" },
            { en: "3rd Month of Hijri Calendar", ur: "اسلامی سال کا تیسرا مہینہ" },
          ],
          [
            { en: "Blessed Date of Birth", ur: "ولادت کی مبارک تاریخ" },
            { en: "12 Rabi' al-Awwal (Year of the Elephant)", ur: "۱۲ ربیع الاول (عام الفیل)" },
          ],
          [
            { en: "Day of the Week", ur: "ولادت کا مبارک دن" },
            { en: "Monday (Yawm al-Ithnayn)", ur: "پیر (دوشنبہ) کا دن" },
          ],
          [
            { en: "Birthplace", ur: "مبارک جائے پیدائش" },
            { en: "Makkah al-Mukarramah", ur: "مکہ مکرمہ" },
          ],
        ],
      },
    ],
  },
];

// 4.2 The Blessed Birth & The Year of the Elephant
const c4t2: Page[] = [
  {
    kind: "content",
    topic: "4.2",
    title: {
      en: "4.2 The Blessed Birth & The Year of Elephant",
      ur: "٤.٢ ولادتِ باسعادت اور عام الفیل کا سال",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Miraculous Year and Signs of Light",
          ur: "عام الفیل اور ولادت کے وقت ظاہر ہونے والے معجزات",
        },
      },
      {
        t: "img",
        src: springBloom,
        side: "left",
        alt: { en: "Flowers blossoming in an oasis", ur: "وادی میں کھلتے ہوئے بہار کے پھول" },
      },
      {
        t: "p",
        text: {
          en: "The Prophet ﷺ was born in the year 570 CE, famously known as 'Am al-Fil' (The Year of the Elephant). In this year, the tyrant king Abraha tried to destroy the Holy Ka'bah with an army of elephants, but Almighty Allah sent flocks of tiny birds (Ababil) carrying baked clay stones, completely destroying the army and protecting the Holy House.",
          ur: "پیارے نبی ﷺ کی ولادت سن ۵۷۰ء میں ہوئی، جسے ’عام الفیل‘ یعنی ہاتھی والا سال کہا جاتا ہے۔ اس سال یمن کے ظالم بادشاہ ابرہہ نے ہاتھیوں کے لشکر کے ساتھ بیت اللہ (کعبہ شریف) کو گرانے کی کوشش کی، لیکن اللہ تعالیٰ نے ننھے ابابیل پرندے بھیج کر کنکریاں برسائیں اور کعبہ کی حفاظت فرمائی۔",
        },
      },
      {
        t: "story",
        title: {
          en: "Sayyidah Aminah's Blessed Vision",
          ur: "حضرت بی بی آمنہ رضی اللہ عنہا کا مبارک مشاہدہ",
        },
        text: {
          en: "His noble mother, Sayyidah Aminah, shared that at the time of his birth, a divine light shone from her that illuminated the grand palaces of Syria (Sham). The grandfather, Abdul Muttalib, rejoiced, took the baby inside the Ka'bah, praised Allah, and named him 'Muhammad' (the Praised One) — a unique name never before given in Arabia!",
          ur: "آپ ﷺ کی والدہ ماجدہ حضرت سیدہ آمنہ رضی اللہ عنہا نے فرمایا کہ ولادت کے وقت ایک ایسا نور ظاہر ہوا جس سے شام کے محلات جگمگا اٹھے۔ دادا حضرت عبدالمطلب نے خوشی سے پوتے کو گود میں لیا، کعبہ کے اندر جا کر شکر ادا کیا اور آپ کا نام ’محمد‘ (جس کی تعریف کی جائے) رکھا۔",
        },
      },
    ],
  },
];

// 4.3 Pure Childhood & Youth — As-Sadiq & Al-Amin
const c4t3: Page[] = [
  {
    kind: "content",
    topic: "4.3",
    title: {
      en: "4.3 As-Sadiq & Al-Amin — The Truthful & Trustworthy",
      ur: "٤.٣ سچائی اور امانت — الصادق اور الامین",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "A Pure Character from Early Youth",
          ur: "بچپن اور جوانی سے ہی کامل سچائی اور دیانت داری",
        },
      },
      {
        t: "p",
        text: {
          en: "Even before receiving prophethood at age 40, young Muhammad ﷺ was renowned across all Arabia for his honesty, kindness, and unshakeable integrity. The people of Makkah universally titled him 'As-Sadiq' (The Completely Truthful) and 'Al-Amin' (The Trustworthy).",
          ur: "نبوت کے اعلان سے پہلے ہی آپ ﷺ مکہ بھر میں اپنی بے مثال سچائی، دیانت داری اور حسنِ اخلاق کی وجہ سے مشہور تھے۔ تمام اہلِ مکہ آپ کو یک زبان ہو کر ’الصادق‘ (ہمیشہ سچ بولنے والا) اور ’الامین‘ (امانت دار) کے مبارک القاب سے پکارتے تھے۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Always speak the truth, even if you made an accidental mistake.",
            ur: "ہمیشہ سچ بولیں، چاہے کوئی غلطی ہی کیوں نہ ہو گئی ہو؛ سچ نجات دلاتا ہے۔",
          },
          {
            en: "If someone entrusts you with a toy, book, or secret, keep it safe.",
            ur: "اگر کوئی آپ کو امانت (کتاب، کھلونا یا راز) دے تو اس کی پوری حفاظت کریں۔",
          },
          {
            en: "Never break a promise made to your parents, teachers, or friends.",
            ur: "اپنے والدین، اساتذہ اور دوستوں سے کیے گئے وعدے کو ہمیشہ پورا کریں۔",
          },
        ],
      },
    ],
  },
];

// 4.4 Mercy to All the Worlds — Rahma lil-Alameen
const c4t4: Page[] = [
  {
    kind: "content",
    topic: "4.4",
    title: {
      en: "4.4 Rahmat lil-'Alameen — Mercy to All",
      ur: "٤.٤ رحمۃ للعالمین — تمام جہانوں کے لیے رحمت",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Universal Compassion for Every Soul",
          ur: "ہر انسان، جانور اور کائنات کے لیے سراپا رحمت",
        },
      },
      {
        t: "ayah",
        ar: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
        text: {
          en: "And We have not sent you, [O Muhammad], except as a mercy to all the worlds.",
          ur: "اور ہم نے آپ کو تمام جہانوں کے لیے رحمت بنا کر ہی بھیجا ہے۔",
        },
        ref: {
          en: "Surah Al-Anbiya 21:107",
          ur: "سورۃ الانبیاء: ۱۰۷",
        },
      },
      {
        t: "p",
        text: {
          en: "The Prophet Muhammad ﷺ never took revenge for personal insults. Even when the people of Ta'if threw stones at him, he refused to pray against them, saying: 'O Allah! Guide my people, for they know not!' He brought freedom to the oppressed, dignity to orphans, and mercy to everyone.",
          ur: "پیارے نبی ﷺ نے اپنی ذات کے لیے کبھی کسی سے بدلہ نہیں لیا۔ جب طائف والوں نے آپ پر پتھر برسائے تو آپ نے بددعا کے بجائے فرمایا: ’اے اللہ! میری قوم کو ہدایت دے، کیونکہ وہ انجان ہیں۔‘ آپ ﷺ نے یتیموں کو سہارا دیا اور مظلوموں کو عزت بخشی۔",
        },
      },
    ],
  },
];

// 4.5 The Prophet's Love & Care for Children
const c4t5: Page[] = [
  {
    kind: "content",
    topic: "4.5",
    title: {
      en: "4.5 Love & Care for Children",
      ur: "٤.٥ پیارے نبی ﷺ کا بچوں سے بے مثال پیار و شفقت",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "How the Prophet ﷺ Cherished Young Hearts",
          ur: "بچوں کو گلے لگانا، دعائیں دینا اور مسکراہٹیں بانٹنا",
        },
      },
      {
        t: "img",
        src: childrenMadinah,
        side: "right",
        alt: {
          en: "Happy children in traditional clothing playing outdoors",
          ur: "خوشی سے کھیلتے ہوئے بچے",
        },
      },
      {
        t: "p",
        text: {
          en: "The Prophet ﷺ had a special tender love for children. When he passed by children playing in the streets of Madinah, he would warmly say Salam to them, pat their heads, smile gently, and make heartfelt Duas for them.",
          ur: "رسول اللہ ﷺ کو بچوں سے بے انتہا محبت تھی۔ جب آپ مدینہ کی گلیوں سے گزرتے اور بچے کھیل رہے ہوتے تو آپ خود آگے بڑھ کر انہیں سلام کرتے، ان کے سروں پر شفقت سے ہاتھ پھیرتے اور دعائیں دیتے۔",
        },
      },
      {
        t: "hadith",
        narrator: { en: "Sayyiduna Anas ibn Malik (RA)", ur: "حضرت انس بن مالک رضی اللہ عنہ" },
        text: {
          en: "I served the Prophet ﷺ for ten years. Never once did he say 'Uff' (a word of annoyance) to me, nor did he ever ask harshly, 'Why did you do this?' or 'Why did you not do that?'",
          ur: "میں نے دس سال تک رسول اللہ ﷺ کی خدمت کی۔ آپ نے کبھی مجھے ’اف‘ تک نہیں کہا، اور نہ کبھی ڈانٹ کر یہ پوچھا کہ تم نے یہ کام کیوں کیا یا کیوں نہیں کیا؟",
        },
        source: { en: "Sahih al-Bukhari & Muslim", ur: "صحیح بخاری و صحیح مسلم" },
      },
      {
        t: "p",
        text: {
          en: "He used to carry his beloved grandsons, Hasan and Husain (may Allah be pleased with them), on his shoulders, kissed them frequently, and let them ride on his back while he was in prayer!",
          ur: "آپ ﷺ اپنے نواسوں حضرت حسن اور حضرت حسین رضی اللہ عنہما کو اپنے کندھوں پر بٹھاتے، انہیں پیار سے چومتے، اور سجدے کی حالت میں وہ پیٹھ پر بیٹھ جاتے تو سجدہ لمبا فرما دیتے۔",
        },
      },
    ],
  },
];

// 4.6 Compassion for Animals & Nature
const c4t6: Page[] = [
  {
    kind: "content",
    topic: "4.6",
    title: {
      en: "4.6 Compassion for Animals & Nature",
      ur: "٤.٦ جانوروں اور پودوں پر رحم اور ماحولیات کی حفاظت",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Prophet's ﷺ Teachings on Mercy to Animals",
          ur: "بے زبان جانوروں کے حقوق اور درخت لگانے کی ترغیب",
        },
      },
      {
        t: "img",
        src: natureImg,
        side: "left",
        alt: {
          en: "A peaceful green garden with running water and birds",
          ur: "پرندوں اور پھلوں سے بھرا سرسبز باغ",
        },
      },
      {
        t: "p",
        text: {
          en: "Islam teaches profound kindness to all creatures. The Prophet ﷺ forbade overloading animals, starving them, or harming them for sport. He told the story of a person who entered Paradise simply because they gave water to a thirsty dog using their leather shoe!",
          ur: "نبی کریم ﷺ نے جانوروں پر ظلم کرنے، انہیں بھوکا پیاسا رکھنے یا بلاوجہ تکلیف دینے سے سختی سے منع فرمایا۔ آپ ﷺ نے ایک شخص کا واقعہ سنایا جسے صرف اس نیکی پر جنت ملی کہ اس نے پیاسے کتے کو اپنے چمڑے کے موزے سے پانی پلایا تھا۔",
        },
      },
      {
        t: "hadith",
        narrator: { en: "Sayyiduna Anas (RA)", ur: "حضرت انس رضی اللہ عنہ" },
        text: {
          en: "No Muslim plants a tree or sows a seed from which a bird, human, or animal eats, except that it is counted as an ongoing charity (Sadaqah) for them.",
          ur: "کوئی بھی مسلمان جب کوئی پودا لگاتا ہے یا بیج بوتا ہے، پھر اس میں سے کوئی پرندہ، انسان یا جانور کھاتا ہے تو وہ اس کے لیے صدقہ بن جاتا ہے۔",
        },
        source: { en: "Sahih al-Bukhari", ur: "صحیح بخاری" },
      },
    ],
  },
];

// 4.7 Daily Sunnahs to Practise
const c4t7: Page[] = [
  {
    kind: "content",
    topic: "4.7",
    title: {
      en: "4.7 Daily Sunnahs of the Prophet ﷺ",
      ur: "٤.٧ پیارے نبی ﷺ کی روزمرہ کی خوبصورت سنتیں",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Transform Every Habit into Worship",
          ur: "روزمرہ کے کاموں کو سنت کے مطابق ڈھالنا",
        },
      },
      {
        t: "img",
        src: familySalam,
        side: "right",
        alt: {
          en: "Family greeting each other with smiling faces",
          ur: "گھر والے ایک دوسرے کو مسکرا کر سلام کر رہے ہیں",
        },
      },
      {
        t: "p",
        text: {
          en: "A Sunnah is the beloved way, habit, or instruction of our Holy Prophet Muhammad ﷺ. When we follow his Sunnah with love, even ordinary daily routines like eating, sleeping, and smiling become rewarded acts of worship!",
          ur: "سنت پیارے نبی ﷺ کے پسندیدہ طریقے، عادات اور اقوال کو کہتے ہیں۔ جب ہم محبت کے ساتھ سنت پر عمل کرتے ہیں تو کھانا، پینا، سونا اور مسکرانا بھی اللہ کی عبادت اور ثواب بن جاتا ہے۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Daily Action", ur: "روزمرہ کا عمل" },
          { en: "Prophetic Sunnah", ur: "مبارک سنت طریقہ" },
        ],
        rows: [
          [
            { en: "Smiling", ur: "مسکرانا" },
            {
              en: "Smiling at your brother is an act of charity (Sadaqah).",
              ur: "کسی کے سامنے مسکرانا صدقہ ہے۔",
            },
          ],
          [
            { en: "Greeting", ur: "سلام کرنا" },
            {
              en: "Say 'As-Salamu Alaykum' first when meeting anyone.",
              ur: "پہل کر کے سلام کہنا۔",
            },
          ],
          [
            { en: "Eating & Drinking", ur: "کھانا اور پینا" },
            {
              en: "Say Bismillah, sit down, use right hand, and eat from in front.",
              ur: "بسم اللہ پڑھنا، بیٹھ کر اور دائیں ہاتھ سے کھانا۔",
            },
          ],
          [
            { en: "Sleeping", ur: "سونا" },
            {
              en: "Perform Wudu, dust the bed, and sleep on right side facing Qiblah.",
              ur: "باوضو ہونا، بستر جھاڑنا اور دائیں کروٹ سونا۔",
            },
          ],
          [
            { en: "Using Miswak", ur: "مسواک کرنا" },
            {
              en: "Cleaning teeth with Miswak cleans the mouth and pleases Allah.",
              ur: "مسواک سے دانت صاف کرنا منہ کو پاک اور رب کو راضی کرتا ہے۔",
            },
          ],
        ],
      },
    ],
  },
];

// 4.8 The Hijrah to Madinah in Rabi' al-Awwal
const c4t8: Page[] = [
  {
    kind: "content",
    topic: "4.8",
    title: {
      en: "4.8 The Blessed Hijrah in Rabi' al-Awwal",
      ur: "٤.٨ ماہِ ربیع الاول میں ہجرتِ مدینہ کا مبارک سفر",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The Journey that Changed Human History",
          ur: "مکہ سے مدینہ منورہ کا سفر اور انصار کا والہانہ استقبال",
        },
      },
      {
        t: "img",
        src: dawnMadinah,
        side: "left",
        alt: {
          en: "A golden sunrise over the blessed city of Madinah",
          ur: "مدینہ منورہ کے اوپر سنہری صبح کی روشنی",
        },
      },
      {
        t: "p",
        text: {
          en: "Rabi' al-Awwal is also the glorious month in which the Prophet ﷺ arrived in Madinah al-Munawwarah during the historic Hijrah! Together with his faithful companion Sayyiduna Abu Bakr As-Siddiq (RA), they reached the village of Quba on 12 Rabi' al-Awwal and built the very first Masjid of Islam.",
          ur: "ماہِ ربیع الاول وہ عظیم الشان مہینہ بھی ہے جس میں رسول اللہ ﷺ ہجرت فرما کر مدینہ منورہ تشریف لائے۔ اپنے جانثار ساتھی حضرت ابوبکر صدیق رضی اللہ عنہ کے ساتھ ۱۲ ربیع الاول کو قباء پہنچے اور اسلام کی پہلی مسجد (مسجد قباء) کی بنیاد رکھی۔",
        },
      },
      {
        t: "story",
        title: { en: "Tala'a al-Badru 'Alayna", ur: "طلع البدر علینا کا استقبالیہ ترانہ" },
        text: {
          en: "When the people and children of Madinah saw the Prophet ﷺ entering the city, they sang joyfully with duffs: 'The full moon has risen upon us from the valley of Wada'! Gratitude is obligatory upon us as long as one prays to Allah!'",
          ur: "جب مدینہ منورہ کے انصار اور چھوٹے بچوں نے پیارے نبی ﷺ کو تشریف لاتے دیکھا تو خوشی سے جھوم اٹھے اور دف بجا کر پڑھنے لگے: ’طلع البدر علينا من ثنيات الوداع، وجب الشكر علينا ما دعا لله داع‘ (ہم پر وداع کی گھاٹیوں سے چودھویں کا چاند طلوع ہوا، ہم پر اللہ کا شکر واجب ہے!)",
        },
      },
    ],
  },
];

// 4.9 The Great Virtues of Durood-o-Salam
const c4t9: Page[] = [
  {
    kind: "content",
    topic: "4.9",
    title: {
      en: "4.9 The Blessings of Durood-o-Salam",
      ur: "٤.٩ درود و سلام کے فضائل، برکات اور احادیث",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "Sending Blessings upon the Beloved Prophet ﷺ",
          ur: "پیارے نبی ﷺ پر کثرت سے درود و سلام بھیجنے کا حکم",
        },
      },
      {
        t: "img",
        src: lanternBook,
        side: "right",
        alt: {
          en: "A glowing lantern illuminating an open book",
          ur: "نورانی لالٹین اور کھلی ہوئی مبارک کتاب",
        },
      },
      {
        t: "ayah",
        ar: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا",
        text: {
          en: "Indeed, Allah and His angels send blessings upon the Prophet. O you who have believed, ask [Allah to confer] blessings upon him and salute him with a worthy salutation of peace.",
          ur: "بے شک اللہ اور اس کے فرشتے نبی (ﷺ) پر درود بھیجتے ہیں۔ اے ایمان والو! تم بھی ان پر خوب درود اور خوب سلام بھیجا کرو۔",
        },
        ref: {
          en: "Surah Al-Ahzab 33:56",
          ur: "سورۃ الاحزاب: ۵۶",
        },
      },
      {
        t: "hadith",
        narrator: { en: "Sayyiduna Abu Hurairah (RA)", ur: "حضرت ابوہریرہ رضی اللہ عنہ" },
        text: {
          en: "Whoever sends blessings upon me once, Allah will send ten blessings upon him, erase ten sins from him, and raise him ten ranks in Paradise!",
          ur: "جو مجھ پر ایک بار درود بھیجتا ہے، اللہ تعالیٰ اس پر دس رحمتیں نازل فرماتا ہے، اس کے دس گناہ مٹا دیتا ہے اور اس کے دس درجات بلند فرماتا ہے۔",
        },
        ref: { en: "Sahih Muslim & Sunan an-Nasa'i", ur: "صحیح مسلم و سنن نسائی" },
      },
      {
        t: "callout",
        title: {
          en: "A Beautiful Short Durood to Recite Daily",
          ur: "روزانہ کثرت سے پڑھنے کے لیے آسان درود شریف",
        },
        text: {
          en: "صَلَّى اللهُ عَلَى حَبِيْبِهِ مُحَمَّدٍ وَّآلِهِ وَسَلَّم — 'May Allah send peace and blessings upon His Beloved Muhammad and upon his family.' Recite it 100 times every day!",
          ur: "صَلَّى اللهُ عَلَى حَبِيْبِهِ مُحَمَّدٍ وَّآلِهِ وَسَلَّم (اللہ تعالیٰ اپنے پیارے حبیب محمد ﷺ اور آپ کی آل پر رحمتیں اور سلامتی نازل فرمائے)۔ روزانہ کم از کم ۱۰۰ بار پڑھیں۔",
        },
      },
    ],
  },
];

// 4.10 How to Celebrate Rabi' al-Awwal with Good Deeds
const c4t10: Page[] = [
  {
    kind: "content",
    topic: "4.10",
    title: {
      en: "4.10 Celebrating Rabi' al-Awwal with Good Deeds",
      ur: "٤.١٠ ربیع الاول کو نیکیوں اور سنت کے ساتھ منانا",
    },
    blocks: [
      {
        t: "h",
        text: {
          en: "The True Spirit of Love for the Prophet ﷺ",
          ur: "محبتِ رسول ﷺ کا حقیقی عملی مظاہرہ کیسے کریں؟",
        },
      },
      {
        t: "p",
        text: {
          en: "The best way to express gratitude and happiness for the birth of our Beloved Prophet ﷺ is to fill our lives with his noble character, follow his Sunnahs, and perform acts of kindness throughout Rabi' al-Awwal and all year round.",
          ur: "پیارے نبی ﷺ کی ولادت کی خوشی اور شکر گزاری کا سب سے خوبصورت طریقہ یہ ہے کہ ہم اپنی زندگیوں کو آپ کے پاکیزہ اخلاق سے سنواریں، سنتوں پر عمل کریں اور نیکیوں کے ذریعے دوسروں میں خوشیاں بانٹیں۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Read the Seerah (Life Story) of the Prophet ﷺ with your family every evening.",
            ur: "شام کے وقت گھر والوں کے ساتھ مل کر پیارے نبی ﷺ کی سیرتِ طیبہ کا مطالعہ کریں۔",
          },
          {
            en: "Feed the poor, share sweets with neighbours, and help orphans.",
            ur: "غریبوں کو کھانا کھلائیں، پڑوسیوں میں مٹھائی بانٹیں اور یتیم بچوں کی مدد کریں۔",
          },
          {
            en: "Fast on Mondays in gratitude to Allah, as the Prophet ﷺ used to do.",
            ur: "شکرانے کے طور پر پیر (دوشنبہ) کا نفلی روزہ رکھیں جیسا کہ پیارے نبی ﷺ رکھا کرتے تھے۔",
          },
          {
            en: "Adopt at least one new Sunnah habit (e.g. drinking water seated, smiling, using Miswak).",
            ur: "کم از کم ایک نئی سنت اپنی روزمرہ زندگی کا حصہ بنائیں (مثلاً بیٹھ کر پانی پینا، مسکرانا وغیرہ)۔",
          },
        ],
      },
    ],
  },
];

export const rabiPages: Page[] = [
  ...c4t1,
  ...c4t2,
  ...c4t3,
  ...c4t4,
  ...c4t5,
  ...c4t6,
  ...c4t7,
  ...c4t8,
  ...c4t9,
  ...c4t10,
];

export const rabiChapterReviewData: ChapterReviewData = {
  chapterId: "ch4-review",
  chapterTitle: {
    en: "Chapter 4 — The Merits of Rabi' al-Awwal & Prophetic Character",
    ur: "باب ۴ — ماہِ ربیع الاول، ولادتِ باسعادت اور سیرتِ طیبہ",
  },
  mcqs: [
    {
      q: {
        en: "Rabi' al-Awwal is which month of the Islamic Hijri calendar?",
        ur: "ربیع الاول اسلامی ہجری سال کا کون سا مہینہ ہے؟",
      },
      options: [
        { en: "1st Month", ur: "پہلا مہینہ" },
        { en: "3rd Month", ur: "تیسرا مہینہ" },
        { en: "9th Month", ur: "نواں مہینہ" },
        { en: "12th Month", ur: "بارہواں مہینہ" },
      ],
      answer: 1,
      explanation: {
        en: "Rabi' al-Awwal comes after Muharram (1st) and Safar (2nd).",
        ur: "ربیع الاول محرم اور صفر کے بعد تیسرے نمبر پر آتا ہے۔",
      },
    },
    {
      q: {
        en: "What is the literal meaning of the Arabic word 'Rabi''?",
        ur: "عربی زبان میں لفظ ’ربیع‘ کا لغوی معنی کیا ہے؟",
      },
      options: [
        { en: "Winter", ur: "سردی" },
        { en: "Spring", ur: "بہار" },
        { en: "Summer", ur: "گرمی" },
        { en: "Autumn", ur: "خزاں" },
      ],
      answer: 1,
      explanation: {
        en: "Rabi' translates to spring — the season of new life and blooming.",
        ur: "عربی میں ربیع کا مطلب بہار کا موسم ہے۔",
      },
    },
    {
      q: {
        en: "On which blessed day of the week was the Prophet ﷺ born?",
        ur: "پیارے نبی ﷺ کی ولادتِ باسعادت کس مبارک دن ہوئی؟",
      },
      options: [
        { en: "Friday (Jumu'ah)", ur: "جمعہ" },
        { en: "Monday (Ithnayn)", ur: "پیر (دوشنبہ)" },
        { en: "Sunday", ur: "اتوار" },
        { en: "Saturday", ur: "ہفتہ" },
      ],
      answer: 1,
      explanation: {
        en: "The Prophet ﷺ was born on Monday, 12th Rabi' al-Awwal.",
        ur: "آپ ﷺ کی ولادت پیر کے مبارک دن ہوئی۔",
      },
    },
    {
      q: {
        en: "In which blessed city was the Prophet Muhammad ﷺ born?",
        ur: "پیارے نبی ﷺ کس مبارک شہر میں پیدا ہوئے؟",
      },
      options: [
        { en: "Madinah al-Munawwarah", ur: "مدینہ منورہ" },
        { en: "Makkah al-Mukarramah", ur: "مکہ مکرمہ" },
        { en: "Jerusalem (Al-Quds)", ur: "القدس" },
        { en: "Ta'if", ur: "طائف" },
      ],
      answer: 1,
      explanation: {
        en: "He was born in Makkah and later migrated to Madinah.",
        ur: "آپ ﷺ مکہ مکرمہ میں پیدا ہوئے۔",
      },
    },
    {
      q: {
        en: "What title did the people of Makkah give him before Prophethood?",
        ur: "اعلانِ نبوت سے پہلے اہل مکہ آپ ﷺ کو کس لقب سے پکارتے تھے؟",
      },
      options: [
        { en: "As-Sadiq & Al-Amin", ur: "الصادق اور الامین" },
        { en: "Al-Malik", ur: "الملک" },
        { en: "Al-Qari", ur: "القاری" },
        { en: "Al-Katib", ur: "الکاتب" },
      ],
      answer: 0,
      explanation: {
        en: "As-Sadiq means The Truthful, and Al-Amin means The Trustworthy.",
        ur: "الصادق یعنی سچا اور الامین یعنی امانت دار۔",
      },
    },
    {
      q: {
        en: "How many years did Sayyiduna Anas (RA) serve the Prophet ﷺ?",
        ur: "حضرت انس بن مالک رضی اللہ عنہ نے کتنے سال رسول اللہ ﷺ کی خدمت کی؟",
      },
      options: [
        { en: "3 years", ur: "۳ سال" },
        { en: "5 years", ur: "۵ سال" },
        { en: "10 years", ur: "۱۰ سال" },
        { en: "20 years", ur: "۲۰ سال" },
      ],
      answer: 2,
      explanation: {
        en: "Sayyiduna Anas served him for 10 years in Madinah without ever hearing a harsh word.",
        ur: "حضرت انسؓ نے ۱۰ سال خدمت کی اور آپ ﷺ نے کبھی ڈانٹا تک نہیں۔",
      },
    },
    {
      q: {
        en: "What happens when you send Durood upon the Prophet ﷺ once?",
        ur: "ایک بار درود شریف پڑھنے پر اللہ تعالیٰ کتنی رحمتیں نازل فرماتا ہے؟",
      },
      options: [
        { en: "1 blessing", ur: "۱ رحمت" },
        { en: "5 blessings", ur: "۵ رحمتیں" },
        { en: "10 blessings & 10 sins erased", ur: "۱۰ رحمتیں، ۱۰ گناہ معاف، ۱۰ درجات بلند" },
        { en: "20 blessings", ur: "۲۰ رحمتیں" },
      ],
      answer: 2,
      explanation: {
        en: "Allah grants 10 blessings, removes 10 sins, and elevates 10 spiritual ranks.",
        ur: "ایک بار درود پر ۱۰ رحمتیں اور ۱۰ درجات کی بلندی ملتی ہے۔",
      },
    },
    {
      q: {
        en: "Which first Masjid in Islam did the Prophet ﷺ build upon reaching Quba?",
        ur: "مدینہ منورہ کی بستی قباء پہنچ کر آپ ﷺ نے کون سی پہلی مسجد تعمیر فرمائی؟",
      },
      options: [
        { en: "Masjid an-Nabawi", ur: "مسجد نبوی" },
        { en: "Masjid Quba", ur: "مسجد قباء" },
        { en: "Masjid al-Aqsa", ur: "مسجد اقصی" },
        { en: "Masjid al-Haram", ur: "مسجد حرام" },
      ],
      answer: 1,
      explanation: {
        en: "Masjid Quba is the first Masjid built in Islam during the Hijrah.",
        ur: "مسجد قباء اسلام کی سب سے پہلی مسجد ہے۔",
      },
    },
    {
      q: {
        en: "What did the people of Madinah sing when the Prophet ﷺ arrived?",
        ur: "مدینہ منورہ کے انصار نے آپ ﷺ کی آمد پر کون سا مبارک ترانہ پڑھا؟",
      },
      options: [
        { en: "Tala'a al-Badru 'Alayna", ur: "طلع البدر علینا" },
        { en: "Qasidah Burdah", ur: "قصیدہ بردہ" },
        { en: "Labbaik Allahumma", ur: "لبیک اللہم لبیک" },
        { en: "Subhanallah", ur: "سبحان اللہ" },
      ],
      answer: 0,
      explanation: {
        en: "They welcomed him singing 'Tala'a al-Badru 'Alayna min Thaniyyat al-Wada''.",
        ur: "انصار نے ’طلع البدر علینا‘ کا ترانہ پڑھ کر استقبال کیا۔",
      },
    },
    {
      q: {
        en: "According to Hadith, smiling in the face of your brother is:",
        ur: "حدیثِ نبوی کے مطابق اپنے بھائی کے سامنے مسکرانا کیا ہے؟",
      },
      options: [
        { en: "Fard (Obligatory)", ur: "فرض" },
        { en: "Sadaqah (Charity)", ur: "صدقہ" },
        { en: "Makruh", ur: "مکروہ" },
        { en: "Ordinary", ur: "معمولی بات" },
      ],
      answer: 1,
      explanation: {
        en: "The Prophet ﷺ said: 'Smiling at your brother is charity (Sadaqah)'.",
        ur: "مسکرانا صدقہ کا ثواب رکھتا ہے۔",
      },
    },
  ],
  questions: [
    {
      q: {
        en: "Why is Rabi' al-Awwal called the month of light and spring for the Muslim world?",
        ur: "ماہِ ربیع الاول کو عالمِ اسلام کے لیے نور اور بہار کا مہینہ کیوں کہا جاتا ہے؟",
      },
      answer: {
        en: "Because the Beloved Prophet Muhammad ﷺ was born on the 12th of this month in Makkah, bringing divine guidance, mercy, and truth to all humanity.",
        ur: "کیونکہ اسی مبارک مہینے کی ۱۲ تاریخ کو سرکارِ دو عالم ﷺ کی ولادت ہوئی جنہوں نے پوری کائنات کو نورِ ہدایت، رحمت اور اعلیٰ اخلاق سے روشناس کرایا۔",
      },
      hint: { en: "Think of his blessed birth in Makkah.", ur: "ولادتِ باسعادت کا تذکرہ کریں۔" },
    },
    {
      q: {
        en: "What does the year 'Am al-Fil' refer to, and how did Allah protect the Ka'bah?",
        ur: "’عام الفیل‘ سے کیا مراد ہے اور اللہ تعالیٰ نے کعبہ شریف کی حفاظت کیسے فرمائی؟",
      },
      answer: {
        en: "It was the Year of the Elephant when Abraha brought an army to destroy the Ka'bah. Allah sent flocks of tiny Ababil birds carrying clay stones that destroyed the army.",
        ur: "یہ ہاتھیوں والا سال تھا جب ابرہہ کعبہ گرانے آیا تو اللہ نے ابابیل پرندوں سے کنکریاں برسا کر لشکر کو تباہ کر دیا۔",
      },
      hint: {
        en: "Mention King Abraha and the tiny Ababil birds.",
        ur: "ابرہہ اور ابابیل پرندوں کا ذکر کریں۔",
      },
    },
    {
      q: {
        en: "Why were the titles 'As-Sadiq' and 'Al-Amin' given to the Prophet ﷺ before Prophethood?",
        ur: "اعلانِ نبوت سے پہلے ہی اہل مکہ نے آپ ﷺ کو ’الصادق‘ اور ’الامین‘ کے القاب کیوں دیے؟",
      },
      answer: {
        en: "Because he never told a single lie in his life, and he always protected everyone's trusts and promises with complete honesty.",
        ur: "کیونکہ آپ نے بچپن سے جوانی تک کبھی جھوٹ نہیں بولا اور ہمیشہ ہر ایک کی امانت اور وعدے کی مکمل حفاظت فرمائی۔",
      },
    },
    {
      q: {
        en: "Explain the meaning of the Quranic title 'Rahmat lil-'Alameen' (21:107).",
        ur: "قرآن پاک میں دی گئی صفت ’رحمۃ للعالمین‘ کا کیا مطلب ہے؟",
      },
      answer: {
        en: "It means the Prophet ﷺ is a universal mercy sent for all human beings, animals, plants, and the entire universe without exception.",
        ur: "اس کا مطلب ہے کہ آپ ﷺ صرف مسلمانوں کے لیے نہیں بلکہ تمام انسانوں، جنوں، پرندوں، جانوروں اور کائنات کے ہر ذرے کے لیے سراپا رحمت ہیں۔",
      },
    },
    {
      q: {
        en: "How did the Holy Prophet ﷺ treat young children in Madinah?",
        ur: "رسول اللہ ﷺ مدینہ منورہ کے بچوں کے ساتھ کیسا سلوک فرماتے تھے؟",
      },
      answer: {
        en: "He greeted them first with Salam, stroked their heads with affection, gave them Duas, carried his grandsons on his shoulders, and treated them with gentle kindness.",
        ur: "آپ بچوں کو پہلے سلام کرتے، سر پر دستِ شفقت پھیرتے، دعائیں دیتے اور اپنے نواسوں کو کندھوں پر بٹھاتے۔",
      },
    },
    {
      q: {
        en: "Give one example from Hadith demonstrating Islamic kindness to animals.",
        ur: "حدیثِ مبارکہ سے جانوروں پر رحم کی کوئی ایک مثال دیں۔",
      },
      answer: {
        en: "The Prophet ﷺ praised a person who quenched the thirst of a dog using his shoe, and forbade overloading, starving, or tormenting any animal.",
        ur: "ایک پیاسے کتے کو پانی پلانے پر بخشش کی بشارت دی اور جانوروں پر زیادہ بوجھ ڈالنے یا بھوکا رکھنے سے منع فرمایا۔",
      },
    },
    {
      q: {
        en: "List three daily Sunnahs that children can easily practise every single day.",
        ur: "ایسی تین آسان سنتیں بتائیں جن پر بچے روزانہ باآسانی عمل کر سکتے ہیں۔",
      },
      answer: {
        en: "1. Smiling at others, 2. Saying Salam with a smile, 3. Saying Bismillah and eating with the right hand while seated.",
        ur: "۱. مسکرا کر ملنا، ۲. سلام میں پہل کرنا، ۳. بیٹھ کر اور دائیں ہاتھ سے کھانا پینا۔",
      },
    },
    {
      q: {
        en: "What great historical event happened in Rabi' al-Awwal during the 13th year of Prophethood?",
        ur: "نبوت کے ۱۳ ویں سال ماہِ ربیع الاول میں کون سا تاریخی واقعہ پیش آیا؟",
      },
      answer: {
        en: "The historic Hijrah (migration) to Madinah al-Munawwarah and the arrival of the Prophet ﷺ in Quba.",
        ur: "ہجرتِ مدینہ کا مبارک واقعہ اور رسول اللہ ﷺ کا مدینہ منورہ تشریف لانا۔",
      },
    },
    {
      q: {
        en: "What are the spiritual rewards for reciting Durood-o-Salam upon the Prophet ﷺ?",
        ur: "نبی کریم ﷺ پر درود و سلام بھیجنے کے کیا ثمرات اور فضائل ہیں؟",
      },
      answer: {
        en: "For every single Durood, Allah sends 10 blessings, erases 10 minor sins, and elevates the believer by 10 ranks in Jannah.",
        ur: "ایک بار درود پر ۱۰ رحمتیں اترتی ہیں، ۱۰ گناہ مٹتے ہیں اور جنت میں ۱۰ درجات بلند ہوتے ہیں۔",
      },
    },
    {
      q: {
        en: "How should a young Muslim celebrate the month of Rabi' al-Awwal in daily life?",
        ur: "ایک سچے مسلمان بچے کو ماہِ ربیع الاول کی خوشی اپنے روزمرہ اعمال میں کیسے منانی چاہیے؟",
      },
      answer: {
        en: "By learning the Seerah, reciting excessive Durood Sharif, following Sunnahs, helping the needy, respecting parents and teachers, and speaking the truth.",
        ur: "سیرتِ طیبہ کا مطالعہ کر کے، کثرت سے درود شریف پڑھ کر، سنتوں کو اپنا کر اور غریبوں و یتیموں کی مدد کر کے۔",
      },
    },
  ],
};
