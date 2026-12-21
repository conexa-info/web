// Central contact data (recovered from conexa-agency.com.ar).
export const CONTACT = {
  email: "conexa.contactos@gmail.com",
  whatsappNumber: "5491154714007",
  whatsappDisplay: "+54 9 11 5471-4007",
  siteUrl: "https://www.conexa-agency.com.ar",
  // Google Calendar appointment schedule (Contact page booking section).
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1j1uj7K2pmUtXWR9oleFn28P-r9vjV1VDRxD1IHFfGCrKtyME8uzyIO3nNeybIL-6JKbIzMw5z",
};

// Official Conexa profiles. WhatsApp and email stay in CONTACT.
export const SOCIALS = {
  instagram: "https://www.instagram.com/agencyconexa",
  linkedin: "https://www.linkedin.com/company/conexa-agency/",
  founderLinkedIn: "https://www.linkedin.com/in/santino-gioveni/",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body = "") {
  const q = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
  return `mailto:${CONTACT.email}?${q}`;
}
