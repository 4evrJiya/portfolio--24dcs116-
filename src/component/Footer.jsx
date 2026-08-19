import useReveal from "./useReveal";

function Footer({ name, socials, email = "jiya.work22@gmail.com" }) {
  const ref = useReveal();
  const year = new Date().getFullYear();

  return (
    <footer className="footer reveal" id="contact" ref={ref}>
      <div className="section-inner">
        <p className="eyebrow">Contact</p>
        <h2 className="footer__heading">
          Let's talk numbers, <em>or content.</em>
        </h2>

        <div className="footer__contact">
          <a className="footer__email" href={`mailto:${email}`}>
            {email}
          </a>

          <ul className="footer__socials">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.link} target="_blank" rel="noreferrer">
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <span>© {year} {name}. All rights reserved.</span>
          <span>Built with React &amp; Vite</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;