import Link from 'next/link';
import { site, nav } from '@/lib/site';

// The live footer lists these under "Company". "Careeres" and "Legal" pointed
// nowhere, so they are left out; "About Us" and "Contact Us" now go to real pages.
const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Commercial', href: '/commercial' },
  { label: 'Contact', href: '/contact' },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__col">
          <p className="site-footer__tagline">Masters in manufacturing quality cement capable on every project!</p>
          <p className="site-footer__tagline">We are dedicated towards giving you nothing but the best</p>

          <h2 className="site-footer__heading">Company</h2>
          <ul className="site-footer__list">
            {company.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Quick Links</h2>
          <ul className="site-footer__list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Features</h2>
          <ul className="site-footer__list">
            <li>{site.address}</li>
            <li>
              Tel:{' '}
              {site.phones.map((phone, index) => (
                <span key={phone.tel}>
                  {index > 0 ? ' | ' : ''}
                  <a href={`tel:${phone.tel}`}>{phone.display}</a>
                </span>
              ))}
            </li>
            <li>{site.poBox}</li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bar">
        <p>
          Copyright &copy; {year} {site.name}
        </p>
        <p>{site.credit}</p>
      </div>
    </footer>
  );
}
