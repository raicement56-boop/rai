import { site, whatsappLink } from '@/lib/site';
import { WhatsAppIcon, PhoneIcon } from '@/components/Icons';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Contact Rai Cement by WhatsApp or phone, or visit the plant on the Kericho-Kisumu road at Awasi.',
  path: '/contact',
});

export default function ContactPage() {
  const [firstPhone] = site.phones;

  return (
    <section className="page-start contact">
      <div className="box">
        <h1 className="page-title">Contact Us</h1>
        <p className="contact__lead">Talk to the Rai Cement team on WhatsApp or by phone, or visit us at the plant.</p>

        <div className="contact__actions">
          <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
          <a className="btn btn--call" href={`tel:${firstPhone.tel}`}>
            <PhoneIcon />
            Call {firstPhone.display}
          </a>
        </div>

        <div className="contact__grid">
          <div className="contact__card">
            <h2>Visit us</h2>
            <p>{site.address}</p>
            <p>{site.poBox}</p>
          </div>

          <div className="contact__card">
            <h2>Call us</h2>
            <ul>
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`}>{phone.display}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Placeholder map: replace the address in the link with the exact plant location. */}
        <div className="contact__map">
          <iframe
            title="Map of Awasi, Kenya"
            src="https://www.google.com/maps?q=Awasi%2C%20Kenya&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
