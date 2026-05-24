export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-8 md:px-16 py-[10rem] text-center overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[600px] h-[600px] pointer-events-none bg-red-radial rounded-full"
      />

      <div className="section-label justify-center mb-8">Contact</div>

      <p
        className="reveal font-serif font-light italic leading-[1.2] text-goth-cream-soft
                   max-w-[800px] mx-auto mb-12"
        style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
      >
        Let's build something<br />
        <em className="not-italic text-goth-red-glow">worth remembering.</em>
      </p>

      <p className="reveal text-[0.9rem] leading-relaxed text-goth-text-dim
                   max-w-[50ch] mx-auto mb-12">
        Open to frontend roles, freelance projects, and conversations about
        building things properly.
      </p>

      <div className="reveal flex justify-center gap-6 flex-wrap">
        <a href="mailto:amdjedharkati123@gmail.com" className="btn-primary">
          Send Email
        </a>
        <a
          href="https://github.com/itzAmjed"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/amjed-h-9aa722404/"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
