"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { applyToRole } from "../app/actions/apply";
import { cn } from "../lib/cn";

const MAX_RESUME = 5 * 1024 * 1024;

const inputCls =
  "w-full bg-surface-raised border border-ink-300 rounded-md px-4 py-2.5 text-ink-900 placeholder:text-ink-500 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus:border-brand-500";

function Field({ id, label, children, error }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-ink-700 uppercase tracking-[0.15em]">{label}</label>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}

export default function ApplicationModal({ open, onClose, role }) {
  const [submitting, setSubmitting] = useState(false);
  const t = useTranslations("careers.modal");

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().min(2, t("errors.fullName")),
        email: z.string().email(t("errors.email")),
        phone: z.string().min(7, t("errors.phone")),
        linkedin: z.string().url(t("errors.linkedin")),
        noticePeriod: z.string().min(1, t("errors.noticePeriod")),
        coverNote: z.string().min(20, t("errors.coverNote")),
        resume: z
          .any()
          .refine((f) => f && f.length > 0, t("errors.resumeRequired"))
          .refine((f) => !f?.[0] || f[0].type === "application/pdf", t("errors.resumePdf"))
          .refine((f) => !f?.[0] || f[0].size <= MAX_RESUME, t("errors.resumeSize")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !role) return null;

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("fullName", data.fullName);
      fd.append("email", data.email);
      fd.append("phone", data.phone);
      fd.append("linkedin", data.linkedin);
      fd.append("noticePeriod", data.noticePeriod);
      fd.append("coverNote", data.coverNote);
      if (data.resume?.[0]) fd.append("resume", data.resume[0]);
      await applyToRole(role.title, fd);
      toast.success(t("successToast"));
      reset();
      onClose();
    } catch {
      toast.error(t("errorToast"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-brand-900/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-raised w-full max-w-2xl max-h-[95vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl border border-ink-300/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-surface-raised border-b border-ink-300/40 px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-brand-500 mb-1">{t("applyFor")}</div>
            <h2 id="apply-title" className="font-serif text-xl text-brand-700">{role.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeAria")}
            className="text-ink-500 hover:text-ink-900 p-2 -m-2 rounded-md focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 flex flex-col gap-4">
          <Field id="fullName" label={t("fullName")} error={errors.fullName?.message}>
            <input id="fullName" autoComplete="name" {...register("fullName")} className={cn(inputCls, errors.fullName && "border-red-500")} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field id="email" label={t("email")} error={errors.email?.message}>
              <input id="email" type="email" autoComplete="email" {...register("email")} className={cn(inputCls, errors.email && "border-red-500")} />
            </Field>
            <Field id="phone" label={t("phone")} error={errors.phone?.message}>
              <input id="phone" type="tel" autoComplete="tel" {...register("phone")} className={cn(inputCls, errors.phone && "border-red-500")} />
            </Field>
          </div>

          <Field id="linkedin" label={t("linkedin")} error={errors.linkedin?.message}>
            <input id="linkedin" type="url" placeholder="https://linkedin.com/in/…" {...register("linkedin")} className={cn(inputCls, errors.linkedin && "border-red-500")} />
          </Field>

          <Field id="noticePeriod" label={t("noticePeriod")} error={errors.noticePeriod?.message}>
            <select id="noticePeriod" {...register("noticePeriod")} className={cn(inputCls, errors.noticePeriod && "border-red-500")} defaultValue="">
              <option value="" disabled>{t("selectPlaceholder")}</option>
              <option value="immediate">{t("noticeImmediate")}</option>
              <option value="15">{t("notice15")}</option>
              <option value="30">{t("notice30")}</option>
              <option value="60">{t("notice60")}</option>
              <option value="90">{t("notice90")}</option>
            </select>
          </Field>

          <Field id="resume" label={t("resume")} error={errors.resume?.message}>
            <input id="resume" type="file" accept="application/pdf" {...register("resume")} className={cn(inputCls, "py-2 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-brand-700 file:text-white file:text-xs file:font-medium hover:file:bg-brand-600", errors.resume && "border-red-500")} />
          </Field>

          <Field id="coverNote" label={t("coverNote")} error={errors.coverNote?.message}>
            <textarea id="coverNote" rows={4} {...register("coverNote")} className={cn(inputCls, "min-h-[120px] resize-y", errors.coverNote && "border-red-500")} />
          </Field>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-ink-700 hover:text-brand-700 transition-colors"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-brand-700 hover:bg-brand-600 text-white px-6 py-2.5 text-sm font-medium transition-colors rounded-md disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              {submitting ? t("submitting") : t("submit")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
