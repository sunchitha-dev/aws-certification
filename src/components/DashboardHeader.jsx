export default function DashboardHeader({ studentName }) {
  const stats = [
    { label: 'Certifications Available', value: '12' },
    { label: 'Career Pathways', value: '7' },
    { label: 'Learning Hours', value: '200+' },
    { label: 'Community Members', value: '500+' },
  ];

  return (
    <section
      className="relative overflow-hidden pt-16 pb-20 px-4 sm:px-6 lg:px-8 font-sans"
      style={{ background: 'linear-gradient(135deg, #005E63 0%, #004F54 50%, #2F3437 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20"
          style={{ background: '#6FB6B3', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full opacity-15"
          style={{ background: '#E4BC63', filter: 'blur(80px)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: '#BFE3DE', filter: 'blur(100px)' }} />
      </div>

      {/* Dot grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #BFE3DE 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-[10px] font-semibold tracking-wider uppercase"
          style={{ background: 'rgba(228,188,99,0.18)', border: '1px solid rgba(228,188,99,0.4)', color: '#E4BC63' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ background: '#E4BC63' }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#E4BC63' }} />
          </span>
          Official Certification Portal
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-extrabold tracking-tight mb-4 leading-tight"
          style={{ color: '#F7F7F5' }}>
          Welcome Back,{' '}
          <span style={{
            background: 'linear-gradient(90deg, #6FB6B3, #E4BC63)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {studentName}
          </span>
          <span style={{ color: '#F7F7F5' }}>!</span>
        </h1>
        <p className="text-sm mb-12 max-w-2xl font-light leading-relaxed"
          style={{ color: 'rgba(191,227,222,0.85)' }}>
          Empowering students to master the cloud, validate their skills, and showcase their official AWS certification milestones.
        </p>

        {/* Stats Row — no icons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(111,182,179,0.25)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span className="text-2xl font-extrabold" style={{ color: '#F7F7F5' }}>{s.value}</span>
              <span className="text-xs font-medium" style={{ color: 'rgba(191,227,222,0.7)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
