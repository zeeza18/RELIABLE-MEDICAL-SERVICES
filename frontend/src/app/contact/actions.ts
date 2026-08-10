"use server";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
}

// TODO: this does not send anything yet. Before launch, wire this to a real
// email/notification provider (e.g. Resend via the Vercel Marketplace) so
// submissions actually reach Rmshomehealth@gmail.com or a CRM inbox. Intentionally
// not faking a "sent" response in the meantime — see root CLAUDE.md working
// conventions on not shipping mocked integrations as if they were real.
export async function submitContactInquiry(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !phone) {
    return { status: "error", message: "Please provide at least your name and phone number." };
  }

  console.log("[contact-form] New inquiry (not yet delivered anywhere):", {
    name,
    phone,
    email: formData.get("email"),
    message,
  });

  return {
    status: "error",
    message:
      "Form submission isn't wired to email/CRM delivery yet. Please call us directly for now — see the number above.",
  };
}
