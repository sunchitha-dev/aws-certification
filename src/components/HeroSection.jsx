import { useState } from 'react';

export default function HeroSection({ onVerify }) {
  const [studentId, setStudentId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (studentId.trim()) {
      onVerify(studentId.trim());
    }
  };

  return (
    <section id="verify" className="bg-darkindigo relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-blue-200 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Official Certification Portal
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
          Certification & Achievements Hub
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Empowering students to master the cloud, validate their skills, and showcase their official club milestones.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input 
            type="text" 
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="block w-full pl-11 pr-32 py-4 border border-white/20 rounded-xl leading-5 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white/10 sm:text-lg transition-all backdrop-blur-md shadow-2xl" 
            placeholder="Enter Student ID (e.g., AWS-CLUB-2026)"
            required
          />
          <button 
            type="submit" 
            className="absolute inset-y-2 right-2 flex items-center px-6 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkindigo focus:ring-blue-500 transition-all"
          >
            Verify
          </button>
        </form>
        <p className="mt-3 text-sm text-gray-400">Try <span className="text-white bg-white/10 px-2 py-0.5 rounded text-xs font-mono">AWS-CLUB-2026</span></p>
      </div>
    </section>
  );
}
