export default function CertificateDisplay({ studentName, event, onClose }) {
  if (!event) return null;

  return (
    <section id="certificateSection" className="py-12 relative z-20 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl shadow-glow-violet overflow-hidden transform transition-all relative">
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-400 hover:text-white transition-all cursor-pointer"
            aria-label="Close certificate"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>

          {/* Subtle background decoration inside the card */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-violet-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none"></div>
          
          <div className="p-8 sm:p-14 relative z-10 border border-white/10 m-4 sm:m-8 rounded-xl bg-[#021024]/60">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden border-[3px] shadow-sm relative z-10 bg-white" style={{ borderColor: '#005E63' }}>
                  <img src="/logo.png" alt="AWS Student Builder Group Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display text-white leading-tight">AWS Student Builder Group REC</h2>
                  <p className="text-blue-400 font-medium text-sm tracking-widest uppercase">Official Certificate</p>
                </div>
              </div>
            </div>

            <div className="text-center mb-16">
              <h3 className="text-4xl sm:text-5xl font-display font-bold text-white mb-8 tracking-tight uppercase">Certificate of Attendance</h3>
              <p className="text-gray-400 uppercase tracking-widest text-sm font-semibold mb-4">This certifies that</p>
              <h4 className="text-3xl sm:text-4xl font-bold text-blue-300 mb-6 font-serif italic">{studentName}</h4>
              <p className="text-gray-400 text-base max-w-lg mx-auto leading-relaxed">
                has actively participated and successfully completed the verified requirements for
              </p>
              <h5 className="text-2xl font-bold font-display text-white mt-4">{event.name}</h5>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10 items-end">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Date</p>
                <p className="text-sm font-medium text-gray-300">{event.date}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Authorized By</p>
                <div className="mt-2 font-display text-xl text-white opacity-80" style={{fontFamily: 'cursive'}}>AWS Club Pres.</div>
              </div>
              <div className="col-span-2 sm:col-span-1 flex justify-start sm:justify-end">
                {/* Simulated QR Code */}
                <div className="w-16 h-16 bg-white rounded border border-white/20 p-1 flex items-center justify-center">
                  <svg className="w-full h-full text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><path d="M6 6h1v1H6zM17 6h1v1h-1zM17 17h1v1h-1zM6 17h1v1H6zM10 3h1v7h-1zM10 14h1v7h-1zM3 10h18v1H3z"></path></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={() => alert('Downloading PDF mock...')} className="inline-flex justify-center items-center gap-2 px-6 py-3 glass-panel hover:bg-white/10 text-sm font-medium rounded-lg text-white transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download PDF
          </button>
          <button onClick={() => alert('Opening LinkedIn share intent...')} className="inline-flex justify-center items-center gap-2 px-6 py-3 bg-[#0A66C2]/80 hover:bg-[#0A66C2] border border-[#0A66C2] shadow-sm text-sm font-medium rounded-lg text-white transition-all">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            Share to LinkedIn
          </button>
        </div>
      </div>
    </section>
  );
}
