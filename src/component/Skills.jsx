import useReveal from "./useReveal";

// Groups the flat skills list into categories. Falls back gracefully
// if a skill doesn't match a known group.
const GROUPS = [
  {
    label: "Quant & Data",
    match: ["Python", "SQL", "Machine Learning", "Prophet & XGBoost", "Data Analysis"],
  },
  {
    label: "Engineering",
    match: ["React", "Streamlit"],
  },
  {
    label: "Creative & Growth",
    match: ["Digital Marketing"],
  },
];

function Skills({ skills }) {
  const ref = useReveal();

  const grouped = GROUPS.map((group) => ({
    label: group.label,
    items: skills.filter((skill) => group.match.includes(skill)),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="skills reveal" id="skills" ref={ref}>
      <div className="section-inner">
        <p className="eyebrow">Skills</p>
        <h2 className="skills__heading">What I work with</h2>

        <div className="skills__table">
          {grouped.map((group) => (
            <div className="skills__row" key={group.label}>
              <div className="skills__category">{group.label}</div>
              <div className="skills__tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;