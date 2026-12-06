import { site, whatsappLink } from '@/lib/site';
import { WhatsAppIcon, PhoneIcon } from './Icons';

// Two round buttons floating in the bottom-right corner of every page:
// a Call button and the WhatsApp chat button. Both use the number set in lib/site.js.
export default function ContactWidget() {
  const [phone] = site.phones;

  return (
    <div className="contact-widget">
      <a
        className="contact-widget__btn contact-widget__btn--call"
        href={`tel:${phone.tel}`}
        aria-label={`Call ${site.name} on ${phone.display}`}
        title="Call us"
      >
        <PhoneIcon />
      </a>

      <a
        className="contact-widget__btn contact-widget__btn--whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${site.name} on WhatsApp`}
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
