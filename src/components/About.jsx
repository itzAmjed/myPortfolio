import { stack } from '../data/projects';

export default function About() {
  return (
    <section id="about" className="px-8 md:px-16 py-30">
      <div className="section-label">About</div>
      <h2 className="section-title">
        Who I <em>am</em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* Left — bio text */}
        <div className="reveal space-y-6 text-[1rem] leading-[1.85] text-goth-text-dim">
          <p>
            I'm a <strong className="text-goth-text font-normal">self-taught frontend developer</strong> with
            a relentless curiosity for how the web works — not just how to make it work.
            Every project I build is a deliberate exercise in understanding systems deeply.
          </p>
          <p>
            My stack centers on <strong className="text-goth-text font-normal">React + Tailwind CSS</strong> on
            the frontend, with <strong className="text-goth-text font-normal">PHP + MySQL</strong> on
            the backend. I've built a full Facebook clone with real-time features, SaaS landing
            pages deployed to Vercel, and freelance client work in responsive design.
          </p>
          <p>
            I approach every problem concept-first. I want to know{' '}
            <em className="text-goth-text">why</em> something works before I write the
            code to make it work. That's not a preference — it's how I learn.
          </p>
        </div>

        {/* Right — stack list */}
        <div className="reveal">
          <div className="section-label mb-4">Tech Stack</div>
          <div className="border border-goth-line">
            {stack.map((item, i) => (
              <div key={i} className="stack-item group">
                <span className="font-mono text-xs text-goth-text">{item.name}</span>
                <span className="font-mono text-2xs tracking-widest uppercase text-goth-text-faint">
                  {item.cat}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-goth-red-dim
                             transition-colors duration-200 group-hover:bg-goth-red-glow"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
