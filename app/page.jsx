import {
  projects,
  experience,
  skills,
  contact,
  personalIdentity,
  creatorChannel,
  cvPath,
} from '@/data/content';
import ExternalLink from '@/components/ExternalLink';
import ProjectBand from '@/components/ProjectBand';

// A band is one big link, so a project without anywhere to go is left out.
const liveProjects = projects.filter((project) => project.url);

export default function Home() {
  return (
    <>
      <header className="hero yellow gutter">
        <div className="top-bar">
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <ExternalLink href={cvPath}>View CV</ExternalLink>
        </div>

        <h1 className="hero-name">
          <span>Manraj</span> <span>Chauhan</span>
        </h1>

        <div className="hero-foot">
          <p className="lead">
            Full Stack Developer building web applications end to end, from interface to
            infrastructure.
          </p>
          <a className="button" href="#contact">
            {personalIdentity.availableForWork ? 'Available for new projects' : 'Get in touch'}
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading" className="sr-only">Selected work</h2>
          <ul>
            {liveProjects.map((project) => (
              <ProjectBand key={project.title} project={project} />
            ))}
          </ul>
        </section>

        <section id="about" aria-labelledby="about-heading" className="about section gutter">
          <div className="about-column">
            <h2 id="about-heading" className="title">About me</h2>
            <p className="about-bio">
              Founder of <ExternalLink href="https://solsn.com/">Solsn Technologies</ExternalLink>. I
              build web applications end to end, from interface to infrastructure. Based in{' '}
              {personalIdentity.location}.
            </p>
            <h3 className="tools-heading">Tools I use</h3>
            <p className="tools">{skills.join(', ')}</p>
          </div>

          <div className="about-column">
            <h2 className="subtitle">Experience</h2>
            <ul className="jobs">
              {experience.map((job) => (
                <li key={job.org}>
                  <h3>{job.role}</h3>
                  <p>{job.org}, {job.period}</p>
                  <p>{job.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="creator-heading" className="creator section black gutter">
          <div>
            <h2 id="creator-heading" className="title">I also run {creatorChannel.name}.</h2>
            <p>{creatorChannel.description}</p>
          </div>
          <ExternalLink className="button button--large button--yellow" href={creatorChannel.url}>
            Watch on YouTube
          </ExternalLink>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="contact section yellow gutter">
          <h2 id="contact-heading" className="display">Have a project in mind?</h2>
          <p>Open to freelance work and full-time roles.</p>
          <a className="button button--large" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </section>
      </main>

      <footer className="site-footer black gutter">
        <p>{personalIdentity.name}</p>
        <nav aria-label="Social links">
          {/* rel="me" tells search engines these profiles belong to the site owner. */}
          <ExternalLink href={creatorChannel.url} rel="me noopener noreferrer">YouTube</ExternalLink>
          <ExternalLink href={contact.github} rel="me noopener noreferrer">GitHub</ExternalLink>
          <ExternalLink href={contact.linkedin} rel="me noopener noreferrer">LinkedIn</ExternalLink>
          <ExternalLink href={cvPath}>CV</ExternalLink>
        </nav>
      </footer>
    </>
  );
}
