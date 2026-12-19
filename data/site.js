/* Site-wide settings for Pulimoodu Residents Association (pulimood.in).
   Edit here; header, footer, call strip and contact blocks update on every page.
   Items marked TO CONFIRM must be verified with the association before launch. */
window.PRA_SITE = {
  name: "Pulimoodu Residents Association",
  nameMl: "പുളിമൂട് റസിഡന്‍സ് അസോസിയേഷന്‍",
  shortName: "PRA",
  regNo: "Reg. No. T-1706/98",
  url: "https://pulimood.in",
  tagline: "Pulimoodu · Statue, Thiruvananthapuram",
  taglineMl: "പുളിമൂട് · സ്റ്റാച്യു, തിരുവനന്തപുരം",
  logo: "assets/img/pra-logo.png",
  logoAlt: "Pulimoodu Residents Association (PRA) emblem featuring a green tree above a blue band with PRA lettering.",
  /* Main navigation. href is relative to the site root. Labels are Malayalam-first with English title attr/fallback. */
  nav: [
    { label: "ഹോം", title: "Home", href: "index.html" },
    { label: "സ്ഥലവും വാടകയും", title: "Buy & Rent", href: "rent-buy.html" },
    { label: "പ്രദേശം", title: "Our Area", href: "neighbourhood.html" },
    { label: "ലേഖനങ്ങൾ", title: "Articles", href: "articles.html" },
    { label: "അസോസിയേഷൻ", title: "Association", href: "association.html" },
    { label: "അറിയിപ്പുകൾ", title: "Notices", href: "notices.html" },
    { label: "ബന്ധപ്പെടാം", title: "Contact", href: "contact.html" }
  ],
  contact: {
    addressLines: [
      "Pulimoodu Residents Association",
      "Reg. No. T-1706/98",
      "TC. 82/5058, N4, Pulimoodu",
      "Thiruvananthapuram 695001",
      "Kerala, India"
    ],
    addressMl: "പുളിമൂട് റസിഡന്‍സ് അസോസിയേഷന്‍ (Reg. No. T-1706/98), TC. 82/5058, N4, പുളിമൂട്, തിരുവനന്തപുരം 695001",
    phoneDisplay: "+91 94000 40101",
    phoneTel: "+919400040101",
    whatsapp: "919400040101",
    email: "pulimoodra@gmail.com",
    officeHours: "9:00 AM – 6:00 PM (IST)",
    officeHoursMl: "രാവിലെ 9:00 മുതൽ വൈകുന്നേരം 6:00 വരെ (IST)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Pulimoodu+Statue+MG+Road+Thiruvananthapuram+695001"
  },
  /* Pre-filled WhatsApp message */
  whatsappText: "നമസ്കാരം, പുളിമൂട് റസിഡന്‍സ് അസോസിയേഷനെക്കുറിച്ച് (pulimood.in) അന്വേഷിക്കാനാണ് ബന്ധപ്പെടുന്നത്."
};
