import Image from "next/image";

export function PageBanner({
  title,
  subtitle,
  alt,
  caption,
}: {
  title: string;
  subtitle?: string;
  alt: string;
  caption: string;
}) {
  return (
    <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-brand-950">
      <Image
        src="/photos/hero.jpg"
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="hero-photo object-cover"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-24 text-start">
        <h1 className="font-display text-5xl leading-none text-cream md:text-7xl">{title}</h1>
        {subtitle ? <p className="mt-4 max-w-3xl text-cream/80">{subtitle}</p> : null}
        <p className="mt-4 text-xs tracking-wide text-cream/60">{caption}</p>
      </div>
    </section>
  );
}
