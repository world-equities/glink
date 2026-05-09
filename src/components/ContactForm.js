"use client";

import React, { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { cn } from "../lib/cn";

const inputCls =
  "w-full bg-surface-raised border border-ink-300 rounded-md px-4 py-3 text-ink-900 placeholder:text-ink-500 text-sm transition-colors outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

function FormField({ id, label, children, error }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-ink-700 uppercase tracking-[0.15em]">
        {label}
      </label>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}

export default function ContactForm() {
  // Suspense boundary required for useSearchParams during static rendering.
  return (
    <Suspense fallback={null}>
      <ContactFormInner />
    </Suspense>
  );
}

function ContactFormInner() {
  const [submitting, setSubmitting] = useState(false);
  const t = useTranslations("contactForm");
  const params = useSearchParams();
  const presetSubject = params?.get("subject") ?? "";

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("errors.name")),
        phone: z.string().min(7, t("errors.phone")),
        email: z.string().email(t("errors.email")),
        subject: z.string().min(2, t("errors.subject")),
        message: z.string().min(10, t("errors.message")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { subject: presetSubject },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      // TODO: replace with real submission (email provider / API route).
      console.log("[contact-form] submission:", data);
      await new Promise((r) => setTimeout(r, 600));
      toast.success(t("successToast"));
      reset();
    } catch {
      toast.error(t("errorToast"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-4 sm:gap-5 w-full"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <FormField id="name" label={t("fullName")} error={errors.name?.message}>
          <input id="name" autoComplete="name" {...register("name")} className={cn(inputCls, errors.name && "border-red-500")} />
        </FormField>
        <FormField id="phone" label={t("phone")} error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" {...register("phone")} className={cn(inputCls, errors.phone && "border-red-500")} />
        </FormField>
      </div>

      <FormField id="email" label={t("email")} error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" {...register("email")} className={cn(inputCls, errors.email && "border-red-500")} />
      </FormField>

      <FormField id="subject" label={t("subject")} error={errors.subject?.message}>
        <input id="subject" {...register("subject")} className={cn(inputCls, errors.subject && "border-red-500")} />
      </FormField>

      <FormField id="message" label={t("message")} error={errors.message?.message}>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className={cn(inputCls, "resize-y min-h-[120px]", errors.message && "border-red-500")}
        />
      </FormField>

      <div data-sitekey="REPLACE_ME" className="cf-turnstile" />

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-brand-700 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-brand-600 disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 w-full sm:w-auto self-start"
      >
        {submitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
