export type ContactLang = "ar" | "en";
export type ContactContext = "product" | "service" | "general";

export const KHER_CONTACT = {
  whatsapp: "966505558040",
  phone: "+966505558040",
  email: "kher@kher.com.sa",
};

const messages = {
  ar: {
    product: (name: string) => `السلام عليكم، أرغب في الاستفسار عن منتج ${name} من KHER، وأود معرفة التفاصيل والتوفر والسعر. شكرًا.`,
    service: (name: string) => `السلام عليكم، أرغب في الاستفسار عن خدمة ${name} التي تقدمها KHER، وأود معرفة التفاصيل وآلية التعاون. شكرًا.`,
    general: "السلام عليكم، أرغب في التواصل مع KHER والاستفسار عن خدماتكم ومنتجاتكم.",
  },
  en: {
    product: (name: string) => `Hello KHER team, I would like to inquire about ${name} and learn more about its details, availability, and price. Thank you.`,
    service: (name: string) => `Hello KHER team, I would like to inquire about ${name} and learn more about the details and collaboration process. Thank you.`,
    general: "Hello KHER team, I would like to get in touch and inquire about your products and services.",
  },
} as const;

export function getContactMessage(context: ContactContext, name: string | undefined, lang: ContactLang) {
  if (context === "general") return messages[lang].general;
  return messages[lang][context](name || (lang === "ar" ? "هذا المنتج" : "this item"));
}

export function getWhatsAppUrl(context: ContactContext = "general", name = "", lang: ContactLang = "ar") {
  const text = getContactMessage(context, name, lang);
  return `https://wa.me/${KHER_CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function getMailtoUrl(context: ContactContext = "general", name = "", lang: ContactLang = "ar") {
  const subject = context === "product" ? (lang === "ar" ? `استفسار عن منتج ${name}` : `Product inquiry - ${name}`) : context === "service" ? (lang === "ar" ? `استفسار عن خدمة ${name}` : `Service inquiry - ${name}`) : (lang === "ar" ? "استفسار عام - KHER" : "General inquiry - KHER");
  const body = getContactMessage(context, name, lang);
  return `mailto:${KHER_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getPhoneUrl() { return `tel:${KHER_CONTACT.phone}`; }

export function getFormMailtoUrl({ name, email, message, lang }: { name: string; email: string; message: string; lang: ContactLang }) {
  const subject = lang === "ar" ? "رسالة تواصل من موقع KHER" : "Contact message from the KHER website";
  const body = lang === "ar" ? `الاسم: ${name}\nالبريد الإلكتروني: ${email}\nالرسالة:\n${message}` : `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`;
  return `mailto:${KHER_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
