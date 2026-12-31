"use client";

import { useLocale } from "../lib/i18n/locale-context";

const AMAZON_URL = "https://www.amazon.com/stores/author/B0H7S3VBX4/allbooks";

const BOOKS = [
  { src: "/images/peep-storybook-cover-en.jpg", alt: "Peep the Dinosaur: A Leap of Joy" },
  { src: "/images/amazon-abc-activity-book.jpg", alt: "Preschool ABC Activity Book" },
  { src: "/images/amazon-ask-professor-peep.jpg", alt: "Ask Professor Peep! 400 Curious Questions About Our World" },
  { src: "/images/amazon-lulu-little-seed.jpg", alt: "Lulu and the Little Seed" },
];

export function AmazonBooks() {
  const { locale } = useLocale();
  const ar = locale === "ar";

  return (
    <section className="bg-cream px-6 py-12 text-center text-brown">
      <h2 className="text-2xl font-bold">{ar ? "كتبنا على أمازون" : "Our books on Amazon"}</h2>
      <p className="mt-2 text-sm">
        {ar ? "كتب بالإنجليزية للأطفال، تُطلب من أمازون" : "Children's books, available to order on Amazon"}
      </p>
      <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 items-center gap-4 sm:grid-cols-4">
        {BOOKS.map((book) => (
          <a key={book.src} href={AMAZON_URL} target="_blank" rel="noreferrer" className="block">
            <img src={book.src} alt={book.alt} loading="lazy" className="w-full rounded-xl shadow-md" />
          </a>
        ))}
      </div>
      <a
        href={AMAZON_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block rounded-full bg-leaf px-6 py-3 text-white"
      >
        {ar ? "شوفي كل الكتب" : "See all books"}
      </a>
    </section>
  );
}
