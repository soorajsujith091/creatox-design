type EmailKind = "contact" | "career";

type EmailFields = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  role?: string;
  portfolio?: string;
  message: string;
};

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email";

function emailConfig(kind: EmailKind) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const templateId = kind === "career"
    ? process.env.NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE_ID
    : process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID;

  if (!serviceId || !publicKey || !templateId) {
    throw new Error("Email delivery is not configured yet. Please try again later or contact us directly.");
  }

  return { serviceId, publicKey, templateId };
}

export async function sendEmailJs(kind: EmailKind, fields: EmailFields, cv?: File | null) {
  const { serviceId, publicKey, templateId } = emailConfig(kind);
  const toEmail = kind === "career" ? "hr@creatoxdesigns.com" : "mithun@creatoxdesigns.com";
  const templateParams = {
    to_email: toEmail,
    from_name: fields.name,
    from_email: fields.email,
    reply_to: fields.email,
    phone: fields.phone || "Not provided",
    service: fields.service || fields.role || "General enquiry",
    role: fields.role || "",
    portfolio: fields.portfolio || "",
    message: fields.message,
  };

  const hasCv = cv && cv.size > 0;
  const endpoint = hasCv ? `${EMAILJS_ENDPOINT}/send-form` : `${EMAILJS_ENDPOINT}/send`;
  let body: BodyInit;
  let headers: HeadersInit | undefined;

  if (hasCv) {
    const form = new FormData();
    form.set("service_id", serviceId);
    form.set("template_id", templateId);
    form.set("user_id", publicKey);
    Object.entries(templateParams).forEach(([key, value]) => form.set(key, value));
    form.set("cv", cv);
    body = form;
  } else {
    headers = { "Content-Type": "application/json" };
    body = JSON.stringify({ service_id: serviceId, template_id: templateId, user_id: publicKey, template_params: templateParams });
  }

  const response = await fetch(endpoint, { method: "POST", headers, body });
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 240);
    throw new Error(detail || "Email delivery failed. Please try again.");
  }
}
