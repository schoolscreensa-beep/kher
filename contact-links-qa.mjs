const phone = "966505558040";
const email = "kher@kher.com.sa";
function message(context, name, lang) {
  if (context === "general") return lang === "ar" ? "السلام عليكم، أرغب في التواصل مع KHER والاستفسار عن خدماتكم ومنتجاتكم." : "Hello KHER team, I would like to get in touch and inquire about your products and services.";
  if (context === "product") return lang === "ar" ? `السلام عليكم، أرغب في الاستفسار عن منتج ${name} من KHER، وأود معرفة التفاصيل والتوفر والسعر. شكرًا.` : `Hello KHER team, I would like to inquire about ${name} and learn more about its details, availability, and price. Thank you.`;
  return lang === "ar" ? `السلام عليكم، أرغب في الاستفسار عن خدمة ${name} التي تقدمها KHER، وأود معرفة التفاصيل وآلية التعاون. شكرًا.` : `Hello KHER team, I would like to inquire about ${name} and learn more about the details and collaboration process. Thank you.`;
}
const wa = `https://wa.me/${phone}?text=${encodeURIComponent(message("product", "دجاج طازج", "ar"))}`;
const mail = `mailto:${email}?subject=${encodeURIComponent("استفسار عن منتج دجاج طازج")}&body=${encodeURIComponent(message("product", "دجاج طازج", "ar"))}`;
const tel = `tel:+${phone}`;
if (!wa.startsWith("https://wa.me/966505558040?text=") || wa.includes(" ") || !decodeURIComponent(wa).includes("دجاج طازج")) throw new Error("WhatsApp URL failed");
if (!mail.startsWith(`mailto:${email}?subject=`) || !decodeURIComponent(mail).includes("دجاج طازج")) throw new Error("mailto URL failed");
if (tel !== "tel:+966505558040") throw new Error("tel URL failed");
console.log(JSON.stringify({ whatsapp: wa, mailto: mail, tel, status: "passed" }, null, 2));
