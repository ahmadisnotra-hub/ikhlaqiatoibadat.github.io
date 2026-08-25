# Ikhlaqiat-o-Ibadat Reader

Act as an expert UI/UX designer and full-stack WebGL/Frontend developer. Build a highly interactive, dual-language (English & Urdu), 3D digital eBook application titled "Ikhlaqiat-o-Ibadat" (Ethics and Worship) tailored specifically for children.

Key Technical & Functional Specifications

1. Dual-Language Architecture & Toggle

Bilingual Support: Provide a clean, top-bar toggle allowing children to switch between English and Urdu versions seamlessly.

Layout Adaptation: Switching to Urdu adjusts the interface and reader to native Right-to-Left (RTL) page-turning directions, typography (e.g., Nastalik / Nastaliq web fonts), and dynamic alignment.

2. Visual Theme & Layout Rules

Monochrome UI & Page Styling: Strictly black-and-white UI theme for all text content, interior background pages, tables, borders, and controls to give a crisp, classic print feel.

Colorful Media Exception: Images and illustrations MUST be vivid, high-definition, realistic, and colorful to keep children engaged without breaking the monochrome text layout.

Page Border Constraints:

Interior Pages: Feature an intricate, decorative Islamic geometric page border on every internal content page.

Covers: Front and Back cover pages MUST NOT have interior page borders.

Dynamic Text-Wrapping Images: Avoid full-width header banners. Embed colorful, realistic images aligned to the LEFT or RIGHT of paragraphs, with text wrapping around them like a high-end physical book.

3. 3D Reader Engine & Interactive UX

3D Page Flip Mechanics: Smooth page-turn animations (using WebGL, Three.js, or StPageFlip) with realistic shadows and audio feedback.

Toolbar Controls: Top toolbar featuring a "Download PDF" button, zoom controls, full-screen toggle, language switch (EN/UR), and an interactive navigation drawer (Sidebar).

Sidebar Navigation: A collapsible Table of Contents for jumping directly to any chapter, sub-topic, or quiz.

Book Content Architecture & Structure

Cover Pages

Front Cover: Prominent title "Ikhlaqiat-o-Ibadat", subtitle "Written by International Learn Quran Academy", and a colorful, realistic Islamic background canvas.

Back Cover: Executive summary, learning objectives, age suitability tags (Children 6-14), publisher credentials, and monochrome closing branding.

Interactive Table of Contents (TOC)

Hyperlinked list of all chapters and mini-topics complete with dynamic page number indicators.

Detailed Chapter Breakdown & Content Flow

Every topic follows a dynamic narrative sequence: Lesson Concept $\rightarrow$ Authentic Hadith Reference $\rightarrow$ Sahabi Story $\rightarrow$ Quranic Ayah (Arabic, English, Urdu) $\rightarrow$ Daily Practical Application.

Chapter 1: Fundamentals of Faith & Divine Gratitude

Topic 1.1: Who is Allah? (The Creator & His Blessings)

Content: Children learn about Allah as the sole Creator. Explains concepts of Tawheed and recognizing daily blessings (water, food, family, health).

Interwoven Elements: Ayah on gratitude (Surah Ibrahim 14:7); Hadith on thanking Allah after eating/drinking; story of a Sahabi reflecting on the creation of the heavens.

Visuals: Embedded realistic image of nature and starry skies wrapped with text.

Topic 1.2: Knowing Prophet Muhammad ($\text{ﷺ}$)

Content: Detailed biography tailored for kids. Family tree details:

Father: Abdullah ibn Abd al-Muttalib

Mother: Aminah bint Wahb

Grandfather: Abd al-Muttalib

Uncle: Abu Talib

Children: Qasim, Abdullah, Ibrahim, Zainab, Ruqayyah, Umm Kulthum, Fatimah ($\text{R.A}$).

Interaction with Children & Good Habits: Stories showing how the Prophet ($\text{ﷺ}$) played with kids, stroked their heads, smiled, and expressed deep gratitude for small daily blessings.

Visuals: High-quality illustrations depicting warmth, kindness, and historical context.

Topic 1.3: Rabi' al-Awwal & The Seerah Journey

Content: Historical significance of the month of Rabi' al-Awwal, his birth, noble character, and how to practice his Sunnah daily.

Visuals: Decorative timeline graphic wrapped alongside text.

Chapter 2: The Character of a Young Muslim (Daily Life & Manners)

Topic 2.1: A Day in the Life of a Young Muslim

Content: Step-by-step daily routine starting with Bismillah. Story-driven format highlighting respect for elders, affection toward younger ones, and showing gratitude to people.

Key Virtues Covered:

Salam: Virtue of spreading Salam, who greets first, and rewards.

Truthfulness vs. Lying: Importance of honesty (Siddiq) and dangers of lying.

Trustworthiness (Amanah) & Anti-Theft: Fulfilling promises, respecting others' property, and strict prohibition of stealing.

Citations: References sourced directly from Sahih al-Bukhari, Sahih Muslim, and Riyad as-Salihin cited clearly alongside translation.

Visuals: Detailed images showing children greeting grandparents and sharing meals.

Topic 2.2: Basic Islamic Etiquettes

Content: Eating with the right hand, drinking water in three breaths while sitting, sleeping/waking supplications, entering and leaving the home.

Visuals: Illustrations demonstrating correct etiquette steps.

Topic 2.3: Character in Action — Stories of the Sahaba

Content: Inspiring real-life events of Abu Bakr ($\text{R.A}$)'s honesty, Umar ($\text{R.A}$)'s justice, Uthman ($\text{R.A}$)'s generosity, and Ali ($\text{R.A}$)'s bravery.

Visuals: Realistic dynamic depictions of historical Islamic architecture and settings.

Chapter 3: Pillars of Worship (Ibadat)

Topic 3.1: Salah (Namaz) — The Pillar of Faith

Content: Understanding the 5 daily prayers, step-by-step Wudu breakdown, and spiritual importance.

Visuals: Clear diagrams showing Wudu steps and prayer postures.

Topic 3.2: Sawm (Roza) & Zakat — Fasting & Charity

Content: Meaning of Ramadan, self-discipline, empathetic giving, and how Zakat helps society.

Visuals: Illustration of Ramadan moon sighting and community charity drive.

Topic 3.3: All About the Holy Quran & Arabic Counting

Core Concepts Explained First:

What is a Surah? Chapter divisions in the Quran.

What is an Ayah? Individual verses/lines.

What is a Ruku? Paragraph/section markers for recitation structure.

What is a Manzil? 7 equal portions designed to complete the Quran in a week.

Quantitative Quranic Facts & Arabic Numerals Exercise:

Learn total Surahs (114 / ١١٤), Total Rukus (558 / ٥٥٨), Total Manzils (7 / ٧), Total Verses/Ayahs (6236 / ٦٢٣٦).

Includes interactive exercise teaching children to write and recognize Arabic digits ($٠, ١, ٢, ٣, ٤, ٥, ٦, ٧, ٨, ٩$).

Interactive Assessment Engine (End of Each Mini-Topic)

Every mini-topic concludes with a light, engaging gamified quiz module:

Question Volume: 5 to 10 questions per mini-topic.

Question Formats: Mixed Multiple Choice Questions (MCQs), True/False, and Fill-in-the-Blanks.

Instant Interactive Feedback:

Visual highlights (Green outline for correct, red shake animation for incorrect).

Audio cues (soft chime for correct, gentle buzzer for retry).

Gamified star ratings (1–3 stars) earned upon topic completion.

Tech Stack & Development Requirements

Frontend Framework: React / Next.js or HTML5/JS with Tailwind CSS (configured for custom monochrome themes).

3D Page Turn Engine: react-pageflip, StPageFlip, or custom Three.js mesh animation.

Export Engine: html2pdf.js or jspdf to render the book view directly into a downloadable, printable PDF format.

State Management: Persistent state for tracking quiz scores, active language (EN/UR), and current page progress.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c6a7600e-b05a-4f17-8d92-42440683ddf9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
