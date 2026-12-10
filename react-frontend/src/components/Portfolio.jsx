
import { useEffect, useState } from "react";

const API_URL = "http://localhost:1337";

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/portfolios?populate[folio]=true`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Portfolio API failed");
        }
        return response.json();
      })
      .then((result) => {
        setProjects(result.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load portfolio projects.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const getImageUrl = (item) => {
    const media = item.home || item.portfolio || item.image;

    const image = media?.data?.attributes || media;

    if (!image?.url) return "";

    return image.url.startsWith("http")
      ? image.url
      : `${API_URL}${image.url}`;
  };

  if (loading) {
    return <p>Loading Portfolio...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="section" id="portfolio">
      <div className="container">

        <header className="section-heading">
          <h2>Portfolio</h2>
          <p>
            Quis autem vel eum iure reprehenderit qui in ea voluptate
            velit esse quam nihil molestiae consequatur vel illum qui dolorem
          </p>
        </header>

        <div className="filters">
          <a className="filter active" href="#portfolio">All Work</a>
          <a className="filter" href="#portfolio">Web Design</a>
          <a className="filter" href="#portfolio">Graphics</a>
          <a className="filter" href="#portfolio">Motion</a>
          <a className="filter" href="#portfolio">Branding</a>
        </div>

        <div className="portfolio-grid">

          {projects.map((item) => {
            const imageUrl = getImageUrl(item);

            return (
              <article
                className="portfolio-card"
                key={item.documentId || item.id}
              >

                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={item.title || "Portfolio image"}
                  />
                )}

                <div className="portfolio-copy">

                  <small>
                    {item.category || "PORTFOLIO"}
                  </small>

                  <h3>
                    {item.title || "Portfolio Project"}
                  </h3>

                  <p>
                    {item.description || ""}
                  </p>

                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
