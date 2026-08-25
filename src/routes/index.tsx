import { createFileRoute } from "@tanstack/react-router";
import { Reader } from "@/components/book/Reader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ikhlaqiat-o-Ibadat — 3D Islamic eBook for Children" },
      {
        name: "description",
        content:
          "A bilingual (English & Urdu) 3D flip-book teaching children faith, manners and worship, with hadith, Sahaba stories, Quranic ayahs and quizzes.",
      },
      { property: "og:title", content: "Ikhlaqiat-o-Ibadat — 3D Islamic eBook for Children" },
      {
        property: "og:description",
        content:
          "Ethics and Worship for ages 6-14: Rabi' al-Awwal, the Seerah, daily manners, salah, sawm, zakat and the Quran — with quizzes and star rewards.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Reader />;
}
