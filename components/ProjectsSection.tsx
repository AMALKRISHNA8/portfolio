import Link from 'next/link';
import projects from './projectsData';
import TiltCard from './TiltCard';

export default function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">
            <i className="fas fa-rocket"></i> Selected Work
          </span>
          <h2 className="section-title">
            Featured <span className="glow-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Three projects with real back ends and real tests. Open a card for the
            details and the source.
          </p>
        </div>

        <div className="projects-zero-g-grid">
          {featuredProjects.map((project, index) => (
            <TiltCard key={project.id} className="project-tilt">
            <Link
              href={`/projects#${project.id}`}
              prefetch={false}
              className={`glass-card project-zero-g-card float-${
                index === 0 ? 'slow' : index === 1 ? 'medium' : 'fast'
              }${index > 0 ? ` delay-${index}` : ''} project-clickable`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="project-top">
                <div className={`project-icon-box ${project.iconClass}`}>
                  <i className={project.icon} aria-hidden="true"></i>
                </div>
                <div className="project-top-meta">
                  <span className="proj-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`proj-badge ${project.badgeClass}`}>
                    {project.badge}
                  </span>
                </div>
              </div>
              <h3 className="proj-title">{project.title}</h3>
              <p className="proj-desc">{project.description}</p>
              <div className="proj-tags">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="proj-footer">
                <span className="proj-link">
                  <i className="fas fa-arrow-right" aria-hidden="true"></i> View
                  Details
                </span>
                <span className="proj-status">{project.status}</span>
              </div>
            </Link>
            </TiltCard>
          ))}
        </div>

        <div className="projects-cta-wrapper">
          <Link href="/projects" className="btn-view-all-projects">
            <span className="btn-view-all-text">
              <i className="fas fa-th-large" aria-hidden="true"></i> View All Projects
            </span>
            <span className="btn-view-all-count">{projects.length} Projects</span>
            <i
              className="fas fa-arrow-right btn-view-all-arrow"
              aria-hidden="true"
            ></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
