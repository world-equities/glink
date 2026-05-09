"use server";

export async function applyToRole(roleTitle, formData) {
  // Stub: in production, persist + email + virus-scan resume.
  const payload = {
    role: roleTitle,
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    linkedin: formData.get("linkedin"),
    noticePeriod: formData.get("noticePeriod"),
    coverNote: formData.get("coverNote"),
    resumeName: formData.get("resume")?.name ?? null,
    resumeSize: formData.get("resume")?.size ?? null,
  };
  // TODO: replace with real submission (persist + email + virus-scan resume).
  console.log("[careers/apply]", payload);
  return { ok: true };
}
