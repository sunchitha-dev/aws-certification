export default function Footer() {
  return (
    <footer className="py-12 mt-auto relative z-10"
      style={{ background: '#2F3437', borderTop: '1px solid rgba(111,182,179,0.15)', color: '#F7F7F5' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 flex items-center justify-center mb-4" style={{ borderColor: '#005E63', background: '#BFE3DE' }}>
              <img src="/logo.png" alt="AWS Student Builder Group Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-base tracking-tight" style={{ color: '#BFE3DE' }}>
              AWS Student Builder Group <span style={{ color: '#E4BC63' }}>REC</span>
            </span>
          </div>
          <p className="text-sm max-w-xs leading-relaxed" style={{ color: 'rgba(191,227,222,0.55)' }}>
            Fostering cloud computing excellence among students through hands-on learning, certifications, and community.
          </p>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#6FB6B3' }}>
            Resources
          </h4>
          <ul className="space-y-2.5">
            {[
              'AWS Training & Certification',
              'AWS Skill Builder',
              'AWS Educate',
              'Club Constitution',
            ].map((item) => (
              <li key={item}>
                <a href="#"
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'rgba(244,240,234,0.5)' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#BFE3DE'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(244,240,234,0.5)'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#6FB6B3' }}>
            Connect With Us
          </h4>
          <div className="flex space-x-3">
            {/* Discord */}
            <a href="#"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{ background: 'rgba(111,182,179,0.1)', border: '1px solid rgba(111,182,179,0.2)', color: 'rgba(191,227,222,0.6)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#005E63'; e.currentTarget.style.color = '#F7F7F5'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(111,182,179,0.1)'; e.currentTarget.style.color = 'rgba(191,227,222,0.6)'; }}
              aria-label="Discord">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{ background: 'rgba(111,182,179,0.1)', border: '1px solid rgba(111,182,179,0.2)', color: 'rgba(191,227,222,0.6)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#005E63'; e.currentTarget.style.color = '#F7F7F5'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(111,182,179,0.1)'; e.currentTarget.style.color = 'rgba(191,227,222,0.6)'; }}
              aria-label="LinkedIn">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            {/* GitHub */}
            <a href="#"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{ background: 'rgba(111,182,179,0.1)', border: '1px solid rgba(111,182,179,0.2)', color: 'rgba(191,227,222,0.6)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#005E63'; e.currentTarget.style.color = '#F7F7F5'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(111,182,179,0.1)'; e.currentTarget.style.color = 'rgba(191,227,222,0.6)'; }}
              aria-label="GitHub">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 pt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center"
        style={{ borderTop: '1px solid rgba(111,182,179,0.1)' }}>
        <p className="text-xs" style={{ color: 'rgba(191,227,222,0.35)' }}>
          © 2025 AWS Student Builder Group REC. All rights reserved.
        </p>
        <p className="text-xs mt-2 md:mt-0" style={{ color: 'rgba(191,227,222,0.25)' }}>
          Not officially affiliated with Amazon Web Services, Inc.
        </p>
      </div>
    </footer>
  );
}
