export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-eyebrow">
        ML Engineer · Software Developer · Open to Opportunities
      </div>

      <h1 className="hero-name">
        Shreeshailya<br />
        <span className="line2">Patil</span>
      </h1>

      <div className="hero-tags">
        <span className="tag ml">ML Engineer</span>
        <span className="tag data">AI Engineer</span>
        <span className="tag sd">SDE</span>
      </div>

      <p className="hero-bio">
        I build systems at the intersection of <span>software engineering</span>,{' '}
        <span>machine learning</span>, and <span>data</span>. Production REST APIs,
        LLM assistants, federated learning pipelines, serverless ETL — currently
        pursuing <span>MCS @ University of Technology Sydney</span>. Passionate
        about systems that perform reliably at scale — from model inference to
        database indexing to CI/CD pipelines.
      </p>

      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a href="mailto:shreeshailya.patil.student@uts.edu.au" className="btn btn-secondary">
          Get in Touch
        </a>
      </div>
    </section>
  );
}
