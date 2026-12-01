export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-start font-display text-5xl leading-none text-brand-900 md:text-6xl">
          {title}
        </h2>
        <dl className="mt-10 space-y-8">
          {items.map((item) => (
            <div key={item.question} className="border-t border-brand-900/10 pt-8">
              <dt className="text-start font-display text-3xl text-brand-900">{item.question}</dt>
              <dd className="mt-3 text-start leading-relaxed text-stone-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}
