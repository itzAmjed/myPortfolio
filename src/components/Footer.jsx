export default function Footer() {
  return (
    <footer className="px-8 md:px-16 py-8 border-t border-goth-line
                       flex justify-between items-center flex-wrap gap-4">
      <p className="font-mono text-2xs tracking-widest text-goth-text-faint">
        © 2026 Amjed Harkati —{' '}
        <span className="text-goth-red-dim">Handcrafted with intent.</span>
      </p>
      <p className="font-mono text-2xs tracking-widest text-goth-text-faint">
        Algeria{' '}
        <span className="text-goth-red-dim">✦</span>{' '}
        Available for remote work
      </p>
    </footer>
  );
}
