import { useEffect, useState } from "react";
import Spinner from "../component/Spinner";
import ErrorMessage from "../component/ErrorMessage";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/jiyaaa22/repos")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load repositories.");
        }
        return res.json();
      })
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="section-inner">
          <p className="eyebrow">Portfolio / Projects</p>

          <h1 className="projects-title">
            Things I've <em>built.</em>
          </h1>

          <p className="projects-intro">
            A collection of projects, experiments, and things I'm learning
            along the way.
          </p>
        </div>
      </section>

      <section className="projects-list-section">
        <div className="section-inner">
          {loading && <Spinner />}

          {error && <ErrorMessage message={error} />}

          {!loading && !error && (
            <div className="projects-list">
              {repos.map((repo, index) => (
                <article className="project-card" key={repo.id}>
                  <div className="project-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="project-card__content">
                    <p className="project-card__type">
                      GitHub Repository
                    </p>

                    <h2>{repo.name}</h2>

                    <p className="project-card__description">
                      {repo.description ||
                        "A project I'm building and learning from."}
                    </p>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                    >
                      View Repository
                      <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Projects;