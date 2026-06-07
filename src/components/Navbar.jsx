export default function Navbar() {
  return (
    <nav style={{ background: 'rgba(244, 240, 234, 0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(0,94,99,0.12)' }} className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 flex items-center justify-center shadow-sm" style={{ borderColor: '#005E63', background: '#BFE3DE' }}>
              <img src="/logo.png" alt="AWS Student Builder Group Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-[15px] tracking-tight" style={{ color: '#005E63' }}>
              AWS Student Builder Group <span className="font-extrabold">REC</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#"
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{ background: '#005E63', color: '#F7F7F5' }}>
              Dashboard
            </a>
            <a href="#pathways"
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-80"
              style={{ color: '#005E63' }}>
              Pathways
            </a>
            <a href="#roadmap"
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-80"
              style={{ color: '#005E63' }}>
              Roadmap
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
