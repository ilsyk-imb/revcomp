import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        © {year} IMBdx Inc. | Revcomp Web Tool | contact@imbdx.com |{' '}
        <a href="#terms" className="footer__link">
          Terms of Use
        </a>{' '}
        |{' '}
        <a href="#privacy" className="footer__link">
          Privacy Policy
        </a>
      </p>
    </footer>
  );
}

export default Footer;
