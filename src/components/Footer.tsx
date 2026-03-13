export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-white/10 text-center text-sm text-gray-500">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Hari Krishnan. All rights reserved.</p>
        <div className="flex gap-4 opacity-50">
          Built with Next.js, Tailwind & Framer Motion.
        </div>
      </div>
    </footer>
  );
}
