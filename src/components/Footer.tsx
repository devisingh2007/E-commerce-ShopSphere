




export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-400 py-8 text-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>
          &copy;{' '}
     
      
          2026 NextStore Inc. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="/terms" className="hover:text-white transition">Terms of Service</a>
          <a href="/privacy" className="hover:text-white transition">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
