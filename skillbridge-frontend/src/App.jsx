import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Code, Palette, Music, Calculator, 
  Search, Star, Clock, ChevronRight, X, CheckCircle2,
  Calendar as CalendarIcon, Play, Sparkles, Compass, Layout, Users,
  Award, MessageSquare, Activity, ShieldCheck, Zap,
  Menu, ChevronLeft, Home
} from 'lucide-react';

// --- CUSTOM SVG LOGO ---
const SkillzLogo = () => (
  <div className="relative flex items-center justify-center w-8 h-8 mr-2">
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
      <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="url(#grad1)" opacity="0.9" />
      <polygon points="50,15 85,32 85,68 50,85 15,68 15,32" fill="url(#grad2)" />
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#4f46e5', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#9333ea', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#c084fc', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
    <div className="absolute w-2 h-2 bg-white rounded-full shadow-sm"></div>
  </div>
);

const CATEGORIES = [
  { id: 'All', icon: null },
  { id: 'Programming', icon: <Code size={16} /> },
  { id: 'Digital Art', icon: <Palette size={16} /> },
  { id: 'Advanced Math', icon: <Calculator size={16} /> },
  { id: 'Music Theory', icon: <Music size={16} /> },
  { id: 'University Assignments', icon: <BookOpen size={16} /> },
];

const MOCK_MENTORS = [
  {
    id: 1,
    name: "Aisha Rahman",
    category: "Programming",
    title: "Senior CSE & Frontend Lead",
    rating: 4.9,
    reviews: 24,
    sessionCount: 156,
    tokens: 15,
    badges: ['Top 1% Mentor', 'Verified'],
    skills: ['React', 'Next.js', 'Tailwind'],
    bio: "I've helped over 20 juniors ace their React projects. Let's debug together!",
    detailedBio: "I am a 7th-semester CSE student with a passion for frontend architecture. I've interned at top tech companies and specialize in helping peers break down complex React state management and Tailwind styling issues.",
    slots: ["Today, 4:00 PM", "Tomorrow, 2:00 PM"],
    gradient: "from-blue-500 to-indigo-500",
    reviewsData: [
      { user: "Rifat H.", text: "Aisha fixed my bug in 5 minutes! Super clear explanation.", rating: 5 },
      { user: "Sara A.", text: "Incredibly patient. Highly recommend for frontend help.", rating: 5 }
    ]
  },
  {
    id: 2,
    name: "Kabir Hasan",
    category: "Digital Art",
    title: "Digital Illustrator & UI Designer",
    rating: 4.8,
    reviews: 18,
    sessionCount: 94,
    tokens: 12,
    badges: ['Design Lead', 'Fast Responder'],
    skills: ['Figma', 'Illustrator', 'UI/UX'],
    bio: "Struggling with Figma? I can guide you through the principles of design.",
    detailedBio: "As the lead designer for the university's creative club, I have a deep understanding of visual hierarchy and user experience. Whether you need help with a class project or a personal portfolio, I can show you industry-standard workflows.",
    slots: ["Tomorrow, 10:00 AM", "Tomorrow, 3:00 PM"],
    gradient: "from-purple-500 to-pink-500",
    reviewsData: [
      { user: "Tanim M.", text: "Kabir completely transformed my hackathon design.", rating: 5 },
      { user: "Faria Z.", text: "Great tips on auto-layout in Figma.", rating: 4 }
    ]
  },
  {
    id: 3,
    name: "Tahsan Khan",
    category: "Music Theory",
    title: "Acoustic Guitar & Theory",
    rating: 5.0,
    reviews: 32,
    sessionCount: 210,
    tokens: 10,
    badges: ['Verified', 'Campus Ambassador'],
    skills: ['Acoustic', 'Music Theory', 'Composition'],
    bio: "I'm here to make learning complex music theory fun and intuitive.",
    detailedBio: "I've been playing guitar for 8 years and teaching for 3. I specialize in breaking down complex music theory into simple, actionable concepts. Perfect for beginners or intermediate players looking to compose.",
    slots: ["Today, 8:00 PM", "Wednesday, 5:00 PM"],
    gradient: "from-fuchsia-500 to-rose-500",
    reviewsData: [
      { user: "Emon R.", text: "Finally understand the circle of fifths because of him!", rating: 5 },
      { user: "Lamia N.", text: "Such a fun and engaging session.", rating: 5 }
    ]
  },
  {
    id: 4,
    name: "Nadia Islam",
    category: "Advanced Math",
    title: "Calculus & Linear Algebra",
    rating: 4.7,
    reviews: 45,
    sessionCount: 320,
    tokens: 8,
    badges: ['Math Genius', 'Top Rated'],
    skills: ['Calculus III', 'Linear Algebra', 'Stats'],
    bio: "I break down complex university math courses into digestible concepts.",
    detailedBio: "Mathematics doesn't have to be intimidating. I have tutored over 50 students in Advanced Calculus and Linear Algebra, helping them boost their GPAs and fundamentally understand the material.",
    slots: ["Thursday, 9:00 AM", "Friday, 2:00 PM"],
    gradient: "from-indigo-400 to-cyan-400",
    reviewsData: [
      { user: "Zahid K.", text: "Passed my midterm literally because of Nadia.", rating: 5 },
      { user: "Nusrat H.", text: "Very good at explaining proofs.", rating: 4 }
    ]
  }
];

// --- COMPONENTS ---

const FloatingNav = ({ currentView, onViewChange, onOpenDemo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'dashboard', label: 'Discover', icon: <Compass size={16}/> },
    { id: 'paths', label: 'Paths', icon: <Layout size={16}/> },
    { id: 'mentors', label: 'Mentors', icon: <Users size={16}/> }
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-5xl bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full px-6 py-3 flex items-center justify-between">
        <div 
          className="flex items-center cursor-pointer group"
          onClick={() => onViewChange('landing')}
        >
          <SkillzLogo />
          <span className="text-xl font-extrabold text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">Skillz</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <button 
              key={link.id}
              onClick={() => onViewChange(link.id)} 
              className={`text-sm font-bold transition-colors flex items-center gap-1.5 ${currentView === link.id || (currentView === 'landing' && link.id === 'dashboard') ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
            >
              {link.icon} {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <button className="hidden sm:block text-sm font-bold text-gray-600 hover:text-gray-900 px-4 py-2">Sign In</button>
          <button 
            onClick={onOpenDemo}
            className="bg-gray-900 text-white text-sm font-bold px-6 py-2.5 rounded-full hover:bg-indigo-600 hover:shadow-[0_8px_20px_rgba(79,70,229,0.3)] transition-all flex items-center gap-2"
          >
            <Play size={14} className="fill-current" /> Book Demo
          </button>
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 rounded-full"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-gray-900/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative w-64 bg-white h-full shadow-2xl p-6 flex flex-col">
            <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>
              <X size={20} />
            </button>
            <div className="flex items-center mb-10 cursor-pointer" onClick={() => { onViewChange('landing'); setMobileMenuOpen(false); }}>
              <SkillzLogo />
              <span className="text-xl font-extrabold text-gray-900 tracking-tight">Skillz</span>
            </div>
            <div className="flex flex-col space-y-6">
              {navLinks.map(link => (
                <button 
                  key={link.id}
                  onClick={() => { onViewChange(link.id); setMobileMenuOpen(false); }} 
                  className={`text-lg font-bold flex items-center gap-3 ${currentView === link.id ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
                >
                  {link.icon} {link.label}
                </button>
              ))}
              <div className="w-full h-px bg-gray-100 my-2"></div>
              <button className="text-lg font-bold text-gray-600 text-left hover:text-indigo-600">Sign In</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const DemoModal = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-8 relative overflow-hidden">
      <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full">
        <X size={20} />
      </button>
      
      <div className="mb-8">
        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
          <CalendarIcon size={24} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">Schedule a Demo</h2>
        <p className="text-gray-500 font-medium mt-2">See how Skillz can transform peer learning on your campus.</p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-indigo-600 bg-indigo-50 rounded-2xl p-4 cursor-pointer text-center">
            <p className="font-bold text-indigo-900">Today</p>
            <p className="text-sm text-indigo-600 font-medium mt-1">4:00 PM</p>
          </div>
          <div className="border-2 border-gray-100 hover:border-gray-200 rounded-2xl p-4 cursor-pointer text-center transition-colors">
            <p className="font-bold text-gray-700">Tomorrow</p>
            <p className="text-sm text-gray-400 font-medium mt-1">11:00 AM</p>
          </div>
        </div>
        
        <input type="email" placeholder="University Email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
        
        <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-indigo-600 transition-colors mt-4">
          Confirm Booking
        </button>
      </div>
    </div>
  </div>
);

const LandingPage = ({ onViewChange }) => (
  <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
    <div className="text-center max-w-4xl mx-auto mb-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-indigo-400/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-bold text-gray-700 mb-8">
        <Sparkles size={16} className="text-indigo-500" />
        Redefining Campus Micro-Mentorship
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-8 relative z-10">
        Master any skill with <br className="hidden md:block"/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">verified campus peers.</span>
      </h1>
      
      <p className="text-lg md:text-xl text-gray-600 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
        Connect with top university seniors for 1-on-1 micro-sessions. Learn programming, math, music, and more in a sustainable campus economy.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => onViewChange('dashboard')}
          className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 hover:shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-2"
        >
          Explore Mentors <ChevronRight size={20} />
        </button>
      </div>
    </div>

    {/* Bento Box Layout */}
    <div className="max-w-5xl mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
        
        {/* Core Feature Card (Spans 2 columns) */}
        <div className="md:col-span-2 md:row-span-1 bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md mb-4">
              <Zap className="text-indigo-200" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold mb-2">Instant Matching</h3>
              <p className="text-indigo-100 font-medium text-sm md:text-base max-w-md">Our AI parses your roadblock and connects you with the perfect senior mentor within seconds.</p>
            </div>
          </div>
        </div>

        {/* Token Economy Card */}
        <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2.5rem] p-8 border border-gray-100 flex flex-col justify-between shadow-[0_10px_40px_rgba(79,70,229,0.05)]">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 10h8M8 14h8"/></svg>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Tokens</span>
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-1">Earn & Learn</h4>
            <p className="text-sm text-gray-500 font-medium">Trade skills via a sustainable campus economy.</p>
          </div>
        </div>

        {/* Live Activity Card */}
        <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2.5rem] p-8 border border-gray-100 flex flex-col justify-between shadow-[0_10px_40px_rgba(79,70,229,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 flex gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          </div>
          <div className="flex -space-x-4 mb-4">
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-blue-400 to-indigo-400 flex items-center justify-center text-white text-xs font-bold shadow-sm">AR</div>
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-bold shadow-sm">KH</div>
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-orange-400 to-rose-400 flex items-center justify-center text-white text-xs font-bold shadow-sm">TK</div>
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center text-gray-500 text-xs font-bold shadow-sm">+12</div>
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-1">34 Active Sessions</h4>
            <p className="text-sm text-gray-500 font-medium">Peers are collaborating right now across campus.</p>
          </div>
        </div>
        
        {/* Verification Card */}
        <div className="md:col-span-2 md:row-span-1 bg-white rounded-[2.5rem] p-8 border border-gray-100 flex items-center gap-8 shadow-[0_10px_40px_rgba(79,70,229,0.05)]">
          <div className="hidden sm:flex w-24 h-24 rounded-full bg-green-50 flex-shrink-0 items-center justify-center">
            <ShieldCheck size={40} className="text-green-500" />
          </div>
          <div>
            <h4 className="text-2xl font-extrabold text-gray-900 mb-2">100% Verified Peers</h4>
            <p className="text-gray-500 font-medium">Every mentor on Skillz is verified through university email and peer reviews. Quality guidance is guaranteed.</p>
          </div>
        </div>

      </div>
    </div>
  </div>
);

const Dashboard = ({ onSelectMentor, onViewChange }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = MOCK_MENTORS.filter(mentor => 
    (activeCategory === 'All' || mentor.category === activeCategory) &&
    (mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     mentor.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-6">
        <button onClick={() => onViewChange('landing')} className="flex items-center gap-1 hover:text-indigo-600 transition-colors"><Home size={14}/> Home</button>
        <ChevronRight size={14} className="text-gray-400" />
        <span className="text-gray-900 font-bold">Discover Mentors</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Find a Mentor</h1>
          <p className="text-gray-500 font-medium">Connect with top seniors for 1-on-1 micro-sessions.</p>
        </div>
        
        <div className="w-full md:w-80 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search skills, names..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-10 pb-2">
        {CATEGORIES.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              activeCategory === category.id
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            {category.icon}
            {category.id}
          </button>
        ))}
      </div>

      {/* Mentor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMentors.map(mentor => (
          <div 
            key={mentor.id} 
            onClick={() => onSelectMentor(mentor)}
            className="group bg-white rounded-[2rem] p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(79,70,229,0.1)] transition-all duration-300 cursor-pointer flex flex-col h-full"
          >
            <div className="flex flex-col items-center text-center mb-5">
              <div className={`h-24 w-24 rounded-[1.5rem] bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-3xl font-extrabold text-white shadow-inner mb-4 transform group-hover:scale-105 transition-transform duration-300`}>
                {mentor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors">{mentor.name}</h3>
              <p className="text-sm font-semibold text-gray-500 mt-1">{mentor.title}</p>
            </div>
            
            <div className="flex flex-wrap gap-1.5 justify-center mb-4">
              {mentor.skills.slice(0, 3).map((skill, idx) => (
                <span key={idx} className="bg-indigo-50/80 border border-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                  {skill}
                </span>
              ))}
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 mb-4 flex-grow border border-gray-100/50">
              <p className="text-sm text-gray-600 leading-relaxed font-medium line-clamp-3">&quot;{mentor.bio}&quot;</p>
            </div>

            <div className="flex items-center justify-between mt-auto px-2">
              <div className="flex items-center gap-1.5 bg-indigo-50 px-3 py-1.5 rounded-lg text-indigo-700 font-bold text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 10h8M8 14h8"/></svg>
                {mentor.tokens}
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 text-sm font-bold text-gray-700">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  {mentor.rating} <span className="text-gray-400 text-xs font-medium">({mentor.reviews})</span>
                </div>
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">{mentor.sessionCount} Sessions</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TutorProfileModal = ({ mentor, onClose }) => {
  if (!mentor) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/40 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(79,70,229,0.2)] w-full max-w-5xl max-h-[90vh] overflow-y-auto hide-scrollbar flex flex-col md:flex-row relative">
        <button onClick={onClose} className="absolute top-6 right-6 z-20 text-gray-400 hover:text-gray-900 bg-white shadow-sm hover:shadow-md p-2 rounded-full transition-all border border-gray-100">
          <X size={20} />
        </button>
        
        {/* Left Side: Avatar & Quick Stats */}
        <div className="w-full md:w-1/3 bg-gray-50 p-8 sm:p-10 flex flex-col items-center text-center border-r border-gray-100 relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-48 bg-gradient-to-br ${mentor.gradient} opacity-10 rounded-t-[2.5rem] md:rounded-tr-none md:rounded-l-[2.5rem] pointer-events-none`}></div>
          <div className={`h-32 w-32 rounded-[2rem] bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-5xl font-extrabold text-white shadow-xl mb-6 relative z-10 border-4 border-white`}>
            {mentor.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-1 z-10">{mentor.name}</h2>
          <p className="text-sm font-semibold text-indigo-600 mb-4 z-10">{mentor.title}</p>
          
          <div className="flex flex-wrap gap-2 justify-center mb-6 z-10">
            {mentor.badges.map((badge, idx) => (
              <span key={idx} className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full shadow-sm">
                <ShieldCheck size={14} className="text-green-500"/> {badge}
              </span>
            ))}
          </div>

          <div className="w-full grid grid-cols-2 gap-3 mb-8 z-10">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-center text-yellow-400 mb-1"><Star size={20} className="fill-current"/></div>
              <div className="text-xl font-bold text-gray-900">{mentor.rating}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{mentor.reviews} Reviews</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-center text-indigo-400 mb-1"><Activity size={20} /></div>
              <div className="text-xl font-bold text-gray-900">{mentor.sessionCount}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sessions</div>
            </div>
          </div>

          <div className="mt-auto w-full z-10">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-gray-500 mb-3">
              Session Price: <span className="flex items-center gap-1 text-indigo-700 bg-indigo-50 px-2 py-1 rounded-md"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 10h8M8 14h8"/></svg>{mentor.tokens} Tokens</span>
            </div>
            <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-indigo-600 hover:shadow-[0_8px_20px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-2">
              <Zap size={18}/> Book Session Now
            </button>
          </div>
        </div>

        {/* Right Side: Details & Reviews */}
        <div className="w-full md:w-2/3 p-8 sm:p-10 bg-white">
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2"><MessageSquare size={20} className="text-indigo-500"/> About Me</h3>
            <p className="text-gray-600 font-medium leading-relaxed">{mentor.detailedBio}</p>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2"><Award size={20} className="text-indigo-500"/> Expertise & Skills</h3>
            <div className="flex flex-wrap gap-2">
              {mentor.skills.map((skill, idx) => (
                <span key={idx} className="bg-gray-50 border border-gray-100 text-gray-700 font-bold px-4 py-2 rounded-xl text-sm hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Star size={20} className="text-indigo-500"/> Recent Reviews</h3>
            <div className="space-y-4">
              {mentor.reviewsData.map((review, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">{review.user}</span>
                    <div className="flex gap-0.5 text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} className="fill-current"/>)}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 italic">&quot;{review.text}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-200 selection:text-indigo-900 relative bg-[#F5F5F1] bg-[radial-gradient(#d1d5db_1.5px,transparent_1.5px)] [background-size:24px_24px] flex flex-col">
      <FloatingNav 
        currentView={currentView}
        onViewChange={setCurrentView} 
        onOpenDemo={() => setIsDemoOpen(true)}
      />
      
      <main className="flex-grow">
        {currentView === 'landing' && <LandingPage onViewChange={setCurrentView} />}
        {(currentView === 'dashboard' || currentView === 'mentors') && <Dashboard onSelectMentor={setSelectedMentor} onViewChange={setCurrentView} />}
        {currentView === 'paths' && (
          <div className="pt-32 pb-20 px-4 flex flex-col items-center justify-center min-h-[70vh] text-center">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-indigo-100">
              <Layout size={40} />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Learning Paths</h2>
            <p className="text-gray-500 font-medium max-w-md mb-8">Curated curriculum tracks led by top campus mentors are coming soon. Stay tuned!</p>
            <button onClick={() => setCurrentView('dashboard')} className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:bg-indigo-700 hover:shadow-lg transition-all">
              Explore Mentors Instead
            </button>
          </div>
        )}
      </main>

      {/* Footer Navigation */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <SkillzLogo />
              <span className="text-xl font-extrabold text-gray-900 tracking-tight">Skillz</span>
            </div>
            <p className="text-gray-500 font-medium text-sm max-w-sm">The decentralized micro-mentoring platform connecting students with verified campus peers.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm font-medium text-gray-500">
              <li><button onClick={() => setCurrentView('dashboard')} className="hover:text-indigo-600 transition-colors">Discover</button></li>
              <li><button onClick={() => setCurrentView('paths')} className="hover:text-indigo-600 transition-colors">Learning Paths</button></li>
              <li><button onClick={() => setCurrentView('mentors')} className="hover:text-indigo-600 transition-colors">Find a Mentor</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Legal & Support</h4>
            <ul className="space-y-2 text-sm font-medium text-gray-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {isDemoOpen && <DemoModal onClose={() => setIsDemoOpen(false)} />}
      
      {/* Detailed Tutor Profile Modal */}
      {selectedMentor && (
        <TutorProfileModal mentor={selectedMentor} onClose={() => setSelectedMentor(null)} />
      )}
    </div>
  );
}