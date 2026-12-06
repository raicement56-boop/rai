// Site-wide settings.

// The one number used for both the WhatsApp chat and the Call button.
const PHONE = '+254100987187';

export const site = {
  name: 'Rai Cement',
  url: 'https://raicement.online',

  address: 'Kericho-Kisumu Rd, Awasi',
  poBox: 'P.O Box 110-40110 Muhoroni',

  // "display" is what visitors read, "tel" is what the Call button dials.
  // Extra entries are also listed in the footer and on the Contact page;
  // the floating Call button always dials the first one.
  phones: [{ display: '+254 100 987 187', tel: PHONE }],

  // WhatsApp wants the same number as digits only: country code first, no "+" or spaces.
  whatsappNumber: PHONE.replace(/\D/g, ''),
  whatsappMessage: "Hello Rai Cement, I'd like to enquire about your cement.",

  // The email address is left out for now, while the new one is being set up.
  // To bring it back: add an `email` field here, then restore the Email line in
  // components/Footer.jsx and the Email card in app/contact/page.jsx.

  credit: 'Website Designed by Wilkie TechSolutions Company Ltd',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Commercial', href: '/commercial' },
  { label: 'Articles', href: '/articles' },
  { label: 'Projects', href: '/projects' },
  { label: 'Environment', href: '/environment' },
];

export function whatsappLink(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
