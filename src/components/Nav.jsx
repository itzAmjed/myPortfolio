import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center
                  px-4 md:px-16 transition-all duration-400
                  ${scrolled ? 'bg-goth-bg/90 border-b border-goth-line backdrop-blur-md' : 'border-b border-transparent'}`}
    >
      <a href="#home" className="font-serif font-light tracking-[0.15em] text-goth-text no-underline text-lg">
        Amjed<span className="text-goth-red-glow">.</span>
      </a>

      <ul className="hidden md:flex gap-10 list-none m-0 p-0">
        {['About', 'Projects', 'Contact'].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="font-mono text-2xs tracking-widest2 uppercase text-goth-text-dim
                         no-underline transition-colors duration-200 hover:text-goth-red-glow"
            >
              {item}
            </a>
          </li>
        ))}
        <li>
          <a
            href="https://github.com/itzAmjed"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-2xs tracking-widest2 uppercase text-goth-text-dim
                       no-underline transition-colors duration-200 hover:text-goth-red-glow"
          >
            GitHub
          </a>
        </li>
      </ul>
    </nav>
  );
}
