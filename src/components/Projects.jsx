import { projects } from '../data/projects';

function CodePreview({ lines }) {
  const highlights = ['SELECT', 'FROM', 'JOIN', 'ON', 'OR', 'WHERE'];
  return (
    <div className="bg-goth-bg border border-goth-line2 p-6 font-mono text-[0.72rem]
                    leading-[1.7] h-[200px] overflow-hidden relative">
      {lines.map((line, i) => {
        const isHighlight = highlights.some((kw) => line.trimStart().startsWith(kw));
        return (
          <div key={i}>
            {isHighlight ? (
              <span>
                <span className="text-goth-red-glow">{line.match(/^\s*/)[0]}{line.trimStart().split(' ')[0]}</span>
                <span className="text-goth-text-faint"> {line.trimStart().slice(line.trimStart().split(' ')[0].length)}</span>
              </span>
            ) : (
              <span className="text-goth-text-faint">{line}</span>
            )}
          </div>
        );
      })}
      {/* fade out bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-goth-bg3 to-transparent" />
    </div>
  );
}

function FeaturedCard({ project }) {
  return (
    <div
      className="relative bg-goth-bg2 p-10 group overflow-hidden col-span-2
                 before:content-[''] before:absolute before:top-0 before:left-0
                 before:h-0.5 before:w-0 before:bg-goth-red-glow
                 before:transition-[width] before:duration-500 before:ease-out-quart
                 hover:before:w-full hover:bg-goth-bg3 transition-colors duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <p className="font-mono text-2xs tracking-widest text-goth-text-faint mb-6">
            {project.id} — Featured
          </p>
          <h3 className="font-serif font-light text-[1.8rem] text-goth-cream-soft leading-[1.2] mb-2">
            {project.name}
          </h3>
          <p className="font-mono text-xs text-goth-red-glow tracking-[0.08em] mb-5">
            {project.sub}
          </p>
          <p className="text-[0.9rem] leading-[1.75] text-goth-text-dim mb-8">
            {project.desc}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((t) => (
              <span key={t} className="tag group-hover:border-goth-red-dim group-hover:text-goth-text">
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-2xs tracking-widest2 uppercase text-goth-red-glow no-underline
                       inline-flex items-center gap-2 transition-[gap] duration-200 hover:gap-4"
          >
            {project.linkLabel} <span>→</span>
          </a>
        </div>

        {/* Right — code preview */}
        <div className="hidden md:flex flex-col justify-end">
          {project.code && <CodePreview lines={project.code} />}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div
      className="relative bg-goth-bg2 p-10 group overflow-hidden
                 before:content-[''] before:absolute before:top-0 before:left-0
                 before:h-0.5 before:w-0 before:bg-goth-red-glow
                 before:transition-[width] before:duration-500 before:ease-out-quart
                 hover:before:w-full hover:bg-goth-bg3 transition-colors duration-300"
    >
      <p className="font-mono text-2xs tracking-widest text-goth-text-faint mb-6">
        {project.id}
      </p>
      <h3 className="font-serif font-light text-[1.7rem] text-goth-cream-soft leading-[1.2] mb-2">
        {project.name}
      </h3>
      <p className="font-mono text-xs text-goth-red-glow tracking-[0.08em] mb-5">
        {project.sub}
      </p>
      <p className="text-[0.9rem] leading-[1.75] text-goth-text-dim mb-8">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((t) => (
          <span key={t} className="tag group-hover:border-goth-red-dim group-hover:text-goth-text">
            {t}
          </span>
        ))}
      </div>
      <a
        href={project.link}
        rel="noreferrer"
        className="font-mono text-2xs tracking-widest2 uppercase text-goth-red-glow no-underline
                   inline-flex items-center gap-2 transition-[gap] duration-200 hover:gap-4"
      >
        {project.linkLabel} <span>→</span>
      </a>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest      = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="bg-goth-bg2 px-8 md:px-16 py-30">
      <div className="section-label">Work</div>
      <h2 className="section-title">
        Selected <em>Projects</em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-goth-line border border-goth-line reveal">
        {featured.map((p) => (
          <FeaturedCard key={p.id} project={p} />
        ))}
        {rest.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
