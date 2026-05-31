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
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            {t("form.name")}
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
            {t("form.phone")}
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700">
            {t("form.message")}
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t("form.placeholderMessage")}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-green-500 py-3 font-semibold text-white transition hover:bg-green-600"
        >
          {t("form.submit")}
        </button>
      </form>

      <div className="rounded-2xl bg-slate-50 p-8">
        <h2 className="text-xl font-bold text-slate-900">{t("info.title")}</h2>
        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="font-medium text-slate-500">{t("info.address")}</dt>
            <dd className="mt-1 text-slate-800">{getFullAddress(locale)}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">{t("info.phone")}</dt>
            <dd className="mt-1">
              <a href={getTelUrl()} className="text-brand-600 hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">{t("info.instagram")}</dt>
            <dd className="mt-1">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-600 hover:underline"
              >
                @{BUSINESS.instagramHandle}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">{t("info.hours")}</dt>
            <dd className="mt-1 text-slate-800">{BUSINESS.appointmentNote[locale]}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
