const email = "kher@kher.com.sa";
const phone = "966505558040";
function formMailto({ name, sender, message, lang }) {
  const subject = lang === "ar" ? "رسالة تواصل من موقع KHER" : "Contact message from the KHER website";
  const body = lang === "ar" ? `الاسم: ${name}\nالبريد الإلكتروني: ${sender}\nالرسالة:\n${message}` : `Name: ${name}\nEmail: ${sender}\nMessage:\n${message}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function whatsapp(lang) {
  const text = lang === "ar" ? "السلام عليكم، أرغب في التواصل مع KHER والاستفسار عن منتجاتكم، وشكرًا." : "Hello, I would like to contact KHER and inquire about your products. Thank you.";
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
for (const lang of ["ar", "en"]) {
  const mail = formMailto({ name: lang === "ar" ? "أحمد" : "Alex", sender: "visitor@example.com", message: lang === "ar" ? "أرغب في معرفة المزيد" : "I would like to know more", lang });
  const wa = whatsapp(lang);
  if (!mail.startsWith(`mailto:${email}?subject=`) || !decodeURIComponent(mail).includes(lang === "ar" ? "الاسم: أحمد" : "Name: Alex")) throw new Error(`${lang} mailto failed`);
  if (!wa.startsWith(`https://wa.me/${phone}?text=`) || !decodeURIComponent(wa).includes("KHER")) throw new Error(`${lang} WhatsApp failed`);
}
console.log("Arabic/English mailto and WhatsApp message tests passed");
