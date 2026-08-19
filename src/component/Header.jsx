const STATS = [
  { value: "7.32", label: "Current CGPA" },
  { value: "05 / 08", label: "Semester" },
  { value: "6.96%", label: "Forecast MAPE" },
  { value: "8.00", label: "CGPA Target" },
];

function Header({ name, role, bio })  {
  return (
    <header className="hero" id="top">
      <div className="section-inner">
        <div className="hero__grid">
          <div>
            <p className="eyebrow">Portfolio / 2026</p>
            <h1 className="hero__title">
              {name}
              <br />
              <em>builds with numbers.</em>
            </h1>
            <p className="hero__role">{role}</p>
            <p className="hero__bio">{bio}</p>
            <div className="hero__cta">
              <a href="#skills" className="btn btn--primary">
                View Skills
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get In Touch
              </a>
            </div>
          </div>

          
        </div>
      </div>

      <div className="ledger">
        <div className="ledger__row">
          {STATS.map((stat) => (
            <div className="ledger__cell" key={stat.label}>
              <div className="ledger__value">{stat.value}</div>
              <div className="ledger__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;