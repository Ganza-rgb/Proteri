import { Logo } from "@/components/ui";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__row">
          <Logo href="#top" />
          <span>{site.tagline}</span>
        </div>
        <div className="footer__row">
          <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span className="footer__copy">© {new Date().getFullYear()} Proteri. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
