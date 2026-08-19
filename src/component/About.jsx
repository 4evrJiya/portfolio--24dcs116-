import useReveal from "./useReveal";

const NOW = [
  "Data science intern — built a demand forecasting model in production",
  "Working with a content & digital marketing agency on the side",
  "Creating content to document my journey and put myself out there",
  "Preparing for a Master's in Quant Finance / Financial Engineering abroad",
];

function About({ bio }) {
  const ref = useReveal();

  return (
    <section className="about reveal" id="about" ref={ref}>
      <div className="section-inner">
        <p className="eyebrow">About</p>

        <h2 className="about__heading">The short version</h2>

        <div className="about__grid">
          <div className="about__identity">
            <span className="about__identity-label">Jiya</span>

            <span className="about__identity-role">
              CS / DATA /<br />
              QUANT FINANCE
            </span>

            <span className="about__identity-year">2026</span>
          </div>

          <div>
            <p className="about__bio">{bio}</p>

            <div className="about__now">
              <p className="about__now-title">Currently</p>

              <ul className="about__now-list">
                {NOW.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;