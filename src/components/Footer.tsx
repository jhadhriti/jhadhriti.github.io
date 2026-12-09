import { siteContent } from '../content/siteContent';
import { presentText } from '../utils/content';

export function Footer() {
  const note = presentText(siteContent.ui.footer.note);

  if (!note) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__note">{note}</p>
      </div>
    </footer>
  );
}

