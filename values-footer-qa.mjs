const schoolUrl = `https://wa.me/966569990593?text=${encodeURIComponent("السلام عليكم، أرغب في الاستفسار عن خدمات شركة سكول سكرين.")}`;
if (!schoolUrl.startsWith("https://wa.me/966569990593?text=")) throw new Error("School Screen WhatsApp number is incorrect");
if (!decodeURIComponent(schoolUrl).includes("شركة سكول سكرين")) throw new Error("School Screen WhatsApp message is missing");
console.log("School Screen WhatsApp URL and Arabic message passed");
