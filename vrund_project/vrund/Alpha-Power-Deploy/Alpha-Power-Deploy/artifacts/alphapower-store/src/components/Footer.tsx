import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const footerLinks: Record<string, { label: string; page?: string }[]> = {
  Shop: [
    { label: 'All Products', page: 'shop' },
    { label: 'Best Sellers', page: 'shop' },
    { label: 'New Arrivals', page: 'shop' },
    { label: 'Bundles', page: 'shop' },
    { label: 'Sale', page: 'shop' },
  ],
  Support: [
    { label: 'FAQ', page: 'faq' },
    { label: 'Shipping & Returns', page: 'faq' },
    { label: 'Track My Order', page: 'contact' },
    { label: 'Contact Us', page: 'contact' },
    { label: 'Store Locator', page: 'contact' },
  ],
  Company: [
    { label: 'About Us', page: 'story' },
    { label: 'Our Science', page: 'story' },
    { label: 'Our Journal', page: 'journal' },
    { label: 'Sustainability', page: 'story' },
    { label: 'Careers', page: 'contact' },
  ],
  Legal: [
    { label: 'Privacy Policy' },
    { label: 'Terms of Service' },
    { label: 'Cookie Policy' },
    { label: 'Accessibility' },
  ],
};

const socials = [
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { content } = useContent();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="py-14 grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <button onClick={() => onNavigate?.('home')} className="block mb-4">
              <img
                src="/AlphaPower.png"
                alt="AlphaPower"
                className="h-8 w-auto object-contain brightness-0"
              />
            </button>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs mb-6">
              <EditableText section="footer" field="tagline" multiline>{content.footer.tagline}</EditableText>
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold tracking-widest text-gray-900 uppercase mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.page ? (
                      <button
                        onClick={() => onNavigate?.(link.page!)}
                        className="text-sm text-gray-500 hover:text-gray-900 transition-colors text-left"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} AlphaPower. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {['Visa', 'Mastercard', 'PayPal', 'Apple Pay'].map((method) => (
              <span
                key={method}
                className="text-xs text-gray-400 bg-gray-50 px-2.5 py-1 rounded border border-gray-200"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
