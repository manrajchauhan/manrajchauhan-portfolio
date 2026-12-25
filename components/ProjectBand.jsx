import ExternalLink from '@/components/ExternalLink';

/** One project as a full-width band of colour. If it has a `url`, the whole band opens it. */
export default function ProjectBand({ project }) {
  const { title, shortTitle, color, description, result, stack, year, url, github } = project;
  const details = [...stack, year].filter(Boolean).join(', ');

  return (
    <li className={`project gutter ${color}`}>
      <h3 className="project-name">
        {url ? (
          <ExternalLink href={url} className="project-link">
            {shortTitle ?? title}
          </ExternalLink>
        ) : (
          (shortTitle ?? title)
        )}
      </h3>
      <div className="project-text">
        <div className="project-desc">
          <p>{description}</p>
          {result && <p>{result}</p>}
        </div>
        <div className="project-details">
          <p>{details}</p>
          {github && (
            <ExternalLink href={github} className="project-code">
              Code
            </ExternalLink>
          )}
        </div>
      </div>
    </li>
  );
}
