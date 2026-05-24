export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-dvh grid grid-cols-1 md:grid-cols-2 items-center
                 px-8 md:px-16 pt-32 pb-16 relative overflow-hidden"
    >
      {/* SVG background grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="heroGlow" cx="60%" cy="44%" r="30%">
            <stop offset="0%" stopColor="#8b1a2f" stopOpacity="0.15" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="600" y1="0" x2="600" y2="900" stroke="#2a1820" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="900" stroke="#1a0e12" strokeWidth="1" />
        <line x1="900" y1="0" x2="900" y2="900" stroke="#1a0e12" strokeWidth="1" />
        <line x1="0" y1="450" x2="1200" y2="450" stroke="#2a1820" strokeWidth="1" />
        <circle cx="720" cy="400" r="320" fill="none" stroke="#2a1820" strokeWidth="1" />
        <circle cx="720" cy="400" r="180" fill="none" stroke="#1e0a10" strokeWidth="1" />
        <ellipse cx="720" cy="400" rx="200" ry="200" fill="url(#heroGlow)" />
      </svg>

      {/* Left — text */}
      <div className="relative z-10">
        <div className="reveal font-mono text-2xs tracking-widest2 text-goth-red-glow uppercase mb-8
                        flex items-center gap-4 before:content-[''] before:block before:w-8 before:h-px before:bg-goth-red-glow">
          Frontend Developer
        </div>

        <h1
          className="reveal font-serif font-light leading-[1.05] text-goth-cream mb-2"
          style={{ fontSize: 'clamp(3.5rem, 6vw, 5.5rem)' }}
        >
          Amjed<br />
          <em className="not-italic text-goth-red-glow">Harkati</em>
        </h1>

        <p className="reveal font-serif font-light italic text-goth-text-dim mb-10"
           style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}>
          Building interfaces that breathe.
        </p>

        <p className="reveal text-[0.95rem] leading-[1.8] text-goth-text-dim max-w-[42ch] mb-12">
          Self-taught developer from Algeria, crafting responsive web experiences
          with React, Tailwind CSS, and a deep commitment to understanding systems —
          not just copying them.
        </p>

        <div className="reveal flex flex-wrap gap-5 items-center">
          <a href="#projects" className="btn-primary">View Work</a>
          <a href="#contact"  className="btn-ghost">Get in Touch</a>
        </div>
      </div>

      {/* Right — decorative code panel */}
      <div className="relative z-10 hidden md:flex justify-end items-center">
        <div className="reveal relative bg-goth-bg2 border border-goth-line2 p-10 w-full max-w-[420px]
                        before:content-[''] before:absolute before:top-0 before:left-0
                        before:w-full before:h-0.5 before:bg-red-top-line">
          {/* window dots */}
          <div className="flex gap-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-goth-red-dim" />
            <span className="w-2 h-2 rounded-full bg-goth-line2" />
            <span className="w-2 h-2 rounded-full bg-goth-line2" />
          </div>

          <pre className="font-mono text-xs leading-[1.9] m-0 overflow-hidden">
            <span className="text-goth-text-faint">{'// amjed.config.js'}</span>{'\n'}
            <span className="text-[#8b6a7a]">const </span>
            <span className="text-[#c4a0b0]">developer</span>
            <span className="text-goth-text-dim"> = {'{'}</span>{'\n'}
            {'  '}<span className="text-[#8b6a7a]">name</span>
            <span className="text-goth-text-dim">: </span>
            <span className="text-[#9e8090]">"Amjed Harkati"</span>
            <span className="text-goth-text-dim">,</span>{'\n'}
            {'  '}<span className="text-[#8b6a7a]">stack</span>
            <span className="text-goth-text-dim">: [</span>
            <span className="text-[#9e8090]">"React"</span>
            <span className="text-goth-text-dim">, </span>
            <span className="text-[#9e8090]">"Tailwind"</span>
            <span className="text-goth-text-dim">, </span>
            <span className="text-[#9e8090]">"PHP"</span>
            <span className="text-goth-text-dim">],</span>{'\n'}
            {'  '}<span className="text-[#8b6a7a]">learning</span>
            <span className="text-goth-text-dim">: </span>
            <span className="text-goth-red-glow">true</span>
            <span className="text-goth-text-dim">,</span>{'\n'}
            {'  '}<span className="text-[#8b6a7a]">available</span>
            <span className="text-goth-text-dim">: </span>
            <span className="text-goth-red-glow">true</span>
            <span className="text-goth-text-dim">,</span>{'\n'}
            {'  '}<span className="text-[#8b6a7a]">location</span>
            <span className="text-goth-text-dim">: </span>
            <span className="text-[#9e8090]">"Algeria 🌍"</span>
            <span className="text-goth-text-dim">,</span>{'\n'}
            <span className="text-goth-text-dim">{'}'}</span>{'\n\n'}
            <span className="text-[#8b6a7a]">export default </span>
            <span className="text-[#c4a0b0]">developer</span>
            <span className="text-goth-text-dim">;</span>
          </pre>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-12 left-1/2 animate-breathe
                      flex flex-col items-center gap-2 text-goth-text-faint
                      font-mono text-2xs tracking-widest2 uppercase
                      after:content-[''] after:block after:w-px after:h-12 after:bg-line-bottom">
        Scroll
      </div>
    </section>
  );
}
