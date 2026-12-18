import { Logo } from "@/components/ui";
import { site } from "@/lib/site";
import { href, type Dict, type Locale } from "@/lib/i18n";

export default function Footer({ locale, t }: { locale: Locale; t: Dict["footer"] }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__row">
          <Logo href={href(locale)} />
          <span>{t.tagline}</span>
        </div>
        <div className="footer__row">
          <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span className="footer__copy">
            © {new Date().getFullYear()} Proteri. {t.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
