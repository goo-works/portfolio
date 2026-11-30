export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-transparent py-6 md:py-8">
      <div className="w-full px-4 md:px-8 xl:px-12 flex items-center justify-start">
        <p className="font-outfit text-[10px] font-medium tracking-widest text-neutral-400 uppercase select-none">
          © {currentYear} GOO WORKS. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
