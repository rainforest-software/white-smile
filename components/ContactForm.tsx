"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  BUSINESS,
  getFullAddress,
  getWhatsAppUrl,
  getTelUrl,
  type Locale,
} from "@/lib/business";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = useTranslations("contactPage");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `${t("form.name")}: ${name}\n${t("form.phone")}: ${phone}\n\n${message}`;
    window.open(getWhatsAppUrl(text), "_blank");
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm text-brand-900">
            {t("form.name")}
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full border border-brand-900/20 bg-white px-4 py-3 text-brand-900"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm text-brand-900">
            {t("form.phone")}
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full border border-brand-900/20 bg-white px-4 py-3 text-brand-900"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-brand-900">
            {t("form.message")}
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t("form.placeholderMessage")}
            className="mt-2 w-full border border-brand-900/20 bg-white px-4 py-3 text-brand-900"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gold-500 py-3.5 font-display text-sm tracking-[0.14em] text-brand-950 transition hover:bg-gold-400"
        >
          {t("form.submit")}
        </button>
      </form>

      <div className="border border-brand-900/15 bg-white p-8 text-start">
        <h2 className="font-display text-3xl text-brand-900">{t("info.title")}</h2>
        <dl className="mt-6 space-y-5 text-sm">
          <div>
            <dt className="text-stone-500">{t("info.address")}</dt>
            <dd className="mt-1 text-brand-900">{getFullAddress(locale)}</dd>
          </div>
          <div>
            <dt className="text-stone-500">{t("info.phone")}</dt>
            <dd className="mt-1">
              <a href={getTelUrl()} className="text-brand-900 underline decoration-gold-500 underline-offset-4">
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">{t("info.instagram")}</dt>
            <dd className="mt-1">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-900 underline decoration-gold-500 underline-offset-4"
              >
                @{BUSINESS.instagramHandle}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">{t("info.hours")}</dt>
            <dd className="mt-1 text-brand-900">{BUSINESS.appointmentNote[locale]}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
