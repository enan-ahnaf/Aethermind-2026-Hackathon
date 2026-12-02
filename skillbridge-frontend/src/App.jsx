import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Code, Palette, Music, Calculator, 
  Search, Star, Clock, ChevronRight, X, CheckCircle2,
  Calendar as CalendarIcon, Play, Sparkles, Compass, Layout, Users
} from 'lucide-react';

// --- CUSTOM SVG LOGO ---
const SkillzLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2L2 9.5V22.5L16 30L30 22.5V9.5L16 2Z" fill="url(#paint0_linear)"/>
    <path d="M16 7L5 13V20L16 26L27 20V13L16 7Z" fill="white" fillOpacity="0.25"/>
    <path d="M16 11.5L9.5 15V18.5L16 22L22.5 18.5V15L16 11.5Z" fill="white"/>
    <defs>
      <linearGradient id="paint0_linear" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4F46E5"/>
        <stop offset="1" stopColor="#9333EA"/>
      </linearGradient>
    </defs>
  </svg>
);

// --- MOCK DATA ---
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
    tokens: 15,
    bio: "I've helped over 20 juniors ace their React projects. Let's debug together!",
    slots: ["Today, 4:00 PM", "Tomorrow, 2:00 PM"],
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    id: 2,
    name: "Kabir Hasan",
    category: "Digital Art",
    title: "Digital Illustrator & UI Designer",
    rating: 4.8,
    reviews: 18,
    tokens: 12,
    bio: "Struggling with Figma? I can guide you through the principles of design.",
    slots: ["Tomorrow, 10:00 AM", "Tomorrow, 3:00 PM"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    name: "Tahsan Khan",
    category: "Music Theory",
    title: "Acoustic Guitar & Theory",
    rating: 5.0,
    reviews: 32,
    tokens: 10,
    bio: "I'm here to make learning complex music theory fun and intuitive.",
    slots: ["Today, 8:00 PM", "Wednesday, 5:00 PM"],
    gradient: "from-fuchsia-500 to-rose-500"
  },
  {
    id: 4,
    name: "Nadia Islam",
    category: "Advanced Math",
    title: "Calculus & Linear Algebra",
    rating: 4.7,
    reviews: 45,
    tokens: 8,
    bio: "I break down complex university math courses into digestible concepts.",
    slots: ["Thursday, 9:00 AM", "Friday, 2:00 PM"],
    gradient: "from-indigo-400 to-cyan-400"
  }
];

// --- COMPONENTS ---

const FloatingNav = ({ onViewChange, onOpenDemo }) => (
  <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-40 w-[90%] max-w-4xl bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] px-4 py-3 shadow-[0_8px_30px_rgba(79,70,229,0.08)] flex items-center justify-between">
    <div 
      className="flex items-center gap-3 cursor-pointer pl-2"
      onClick={() => onViewChange('landing')}
    >
      <SkillzLogo />
      <span className="text-xl font-extrabold text-gray-900 tracking-tight">Skillz</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8 bg-gray-50/50 px-6 py-2.5 rounded-full border border-gray-100">
      <button onClick={() => onViewChange('dashboard')} className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5"><Compass size={16}/> Discover</button>
      <button className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5"><Layout size={16}/> Paths</button>
      <button onClick={() => onViewChange('dashboard')} className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5"><Star size={16}/> Mentors</button>
      <button className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5"><Users size={16}/> Community</button>
    </div>

    <div className="flex items-center gap-3 pr-1">
      <button 
        onClick={onOpenDemo}
        className="hidden sm:flex text-sm font-bold text-gray-700 bg-white border border-gray-200 px-5 py-2.5 rounded-full hover:bg-gray-50 transition-all shadow-sm"
      >
        Book Demo
      </button>
      <button 
        onClick={() => onViewChange('dashboard')}
        className="text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 rounded-full hover:shadow-[0_4px_15px_rgba(79,70,229,0.3)] transition-all"
      >
        Start Learning
      </button>
    </div>
  </nav>
);

const DemoModal = ({ onClose }) => {
  const [selectedDate, setSelectedDate] = useState(15);
  const [selectedTime, setSelectedTime] = useState(null);
  
  const times = ["10:00 AM", "11:30 AM", "1:00 PM", "3:30 PM", "5:00 PM"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/20 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(79,70,229,0.15)] w-full max-w-4xl overflow-hidden flex flex-col md:flex-row border border-white">
        
        {/* Left: Info */}
        <div className="w-full md:w-2/5 bg-gradient-to-br from-indigo-600 to-purple-700 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div>
            <h3 className="text-3xl font-extrabold mb-4">See Skillz in Action.</h3>
            <p className="text-indigo-100 font-medium leading-relaxed mb-8">
              Book a 15-minute live demo with our campus ambassadors. Learn how the token economy works and how you can start earning.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-semibold bg-white/10 px-4 py-3 rounded-2xl backdrop-blur-sm border border-white/10">
                <CheckCircle2 size={18} className="text-indigo-200"/> Platform Walkthrough
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold bg-white/10 px-4 py-3 rounded-2xl backdrop-blur-sm border border-white/10">
                <CheckCircle2 size={18} className="text-indigo-200"/> Q&A Session
              </li>
            </ul>
          </div>
          <SkillzLogo />
        </div>

        {/* Right: Calendar UI */}
        <div className="w-full md:w-3/5 p-10 bg-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-all">
            <X size={20} />
          </button>
          
          <h4 className="text-xl font-bold text-gray-900 mb-6">Select Date & Time</h4>
          
          <div className="flex gap-8">
            {/* Fake Calendar */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-gray-900">December 2026</span>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs cursor-pointer hover:bg-gray-200">{'<'}</div>
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs cursor-pointer hover:bg-gray-200">{'>'}</div>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-gray-400 mb-2">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {[...Array(31)].map((_, i) => (
                  <div 
                    key={i} 
                    onClick={() => setSelectedDate(i+1)}
                    className={`aspect-square flex items-center justify-center rounded-xl text-sm font-bold cursor-pointer transition-all ${
                      selectedDate === i+1 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div className="w-40 border-l border-gray-100 pl-8 flex flex-col gap-3">
              <span className="font-bold text-gray-900 mb-1">Available</span>
              {times.map((time, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl text-sm font-bold transition-all border ${
                    selectedTime === time
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 text-gray-600 hover:border-indigo-300'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              disabled={!selectedTime}
              className={`px-8 py-3.5 rounded-full font-bold transition-all ${
                selectedTime 
                ? 'bg-gray-900 text-white hover:bg-indigo-600 hover:shadow-lg' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Confirm Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingPage = ({ onViewChange }) => (
  <div className="min-h-screen bg-[#F5F5F1] pt-32 pb-20">
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[220px]">
        
        {/* Main Hero Card */}
        <div className="md:col-span-2 md:row-span-2 bg-white rounded-[2.5rem] p-12 flex flex-col justify-center relative overflow-hidden shadow-[0_10px_40px_rgba(79,70,229,0.05)] border border-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-bold mb-8">
              <Sparkles size={16} /> Campus Micro-Mentoring
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Unlock the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Skillverse.
              </span>
            </h1>
            <p className="text-lg text-gray-500 font-medium mb-10 max-w-md leading-relaxed">
              Connect instantly with top senior peers. Overcome technical roadblocks in 20-minute hyper-focused sessions.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => onViewChange('dashboard')}
                className="bg-gray-900 text-white px-8 py-4 rounded-full text-base font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-200"
              >
                Find an Expert <ArrowRight size={18}/>
              </button>
            </div>
          </div>
        </div>

        {/* Abstract Gradient Card */}
        <div className="md:col-span-1 md:row-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2.5rem] p-8 relative overflow-hidden shadow-lg flex flex-col justify-end text-white">
          <div className="absolute top-10 right-10 opacity-20">
            <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="20" strokeDasharray="10 10"/>
            </svg>
          </div>
          <div className="absolute top-8 left-8 bg-white/20 backdrop-blur-md p-3 rounded-2xl">
            <Play fill="white" className="text-white" size={24}/>
          </div>
          <h3 className="text-2xl font-bold mb-2">20-Min Sprints</h3>
          <p className="text-indigo-100 text-sm font-medium">Don't waste time. Drop in, solve the bug, and get back to building.</p>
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

        {/* Community Card */}
        <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2.5rem] p-8 border border-gray-100 flex flex-col justify-between shadow-[0_10px_40px_rgba(79,70,229,0.05)]">
          <div className="flex -space-x-4">
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-blue-400 to-indigo-400"></div>
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-purple-400 to-pink-400"></div>
            <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-tr from-orange-400 to-rose-400"></div>
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-1">100+ Mentors</h4>
            <p className="text-sm text-gray-500 font-medium">Vetted seniors from every major department.</p>
          </div>
        </div>

      </div>
    </div>
  </div>
);

const ArrowRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
);

const Dashboard = ({ onSelectMentor }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = MOCK_MENTORS.filter(mentor => {
    const matchesCategory = activeFilter === 'All' || mentor.category === activeFilter;
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F5F1] pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_10px_40px_rgba(79,70,229,0.05)] border border-gray-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              type="text"
              placeholder="Search mentors..."
              className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-full focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all text-gray-900 font-medium placeholder-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex overflow-x-auto hide-scrollbar gap-3 w-full md:w-auto pb-2 md:pb-0">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`flex items-center whitespace-nowrap px-6 py-3.5 rounded-full text-sm font-bold transition-all
                  ${activeFilter === cat.id 
                    ? 'bg-gray-900 text-white shadow-lg' 
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {cat.icon && <span className={`mr-2 ${activeFilter === cat.id ? 'text-indigo-300' : 'text-gray-400'}`}>{cat.icon}</span>}
                {cat.id}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMentors.map(mentor => (
            <div 
              key={mentor.id} 
              onClick={() => onSelectMentor(mentor)}
              className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(79,70,229,0.1)] hover:-translate-y-1 transition-all cursor-pointer group flex flex-col"
            >
              <div className="flex flex-col items-center text-center mb-6">
                <div className={`h-24 w-24 rounded-[1.5rem] bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-3xl font-extrabold text-white shadow-inner mb-4 transform group-hover:scale-105 transition-transform duration-300`}>
                  {mentor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors">{mentor.name}</h3>
                <p className="text-sm font-semibold text-gray-500 mt-1">{mentor.title}</p>
              </div>
              
              <div className="bg-gray-50 rounded-2xl p-4 mb-4 flex-grow">
                <p className="text-sm text-gray-600 leading-relaxed font-medium line-clamp-3">"{mentor.bio}"</p>
              </div>

              <div className="flex items-center justify-between mt-auto px-2">
                <div className="flex items-center gap-1.5 bg-indigo-50 px-3 py-1.5 rounded-lg text-indigo-700 font-bold text-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 10h8M8 14h8"/></svg>
                  {mentor.tokens}
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-gray-700">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  {mentor.rating}
                </div>
              </div>
            </div>
          ))}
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
    <div className="min-h-screen bg-[#F5F5F1] font-sans selection:bg-indigo-200 selection:text-indigo-900 relative">
      <FloatingNav 
        onViewChange={setCurrentView} 
        onOpenDemo={() => setIsDemoOpen(true)}
      />
      
      <main>
        {currentView === 'landing' && <LandingPage onViewChange={setCurrentView} />}
        {currentView === 'dashboard' && <Dashboard onSelectMentor={setSelectedMentor} />}
      </main>

      {isDemoOpen && <DemoModal onClose={() => setIsDemoOpen(false)} />}
      
      {/* Booking Modal placeholder (can be expanded similarly to DemoModal) */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/20 backdrop-blur-md">
          <div className="bg-white p-8 rounded-[2.5rem] max-w-md w-full relative border border-gray-100 shadow-[0_20px_60px_rgba(79,70,229,0.15)] text-center">
            <button onClick={() => setSelectedMentor(null)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 bg-gray-50 p-2 rounded-full"><X size={20}/></button>
            <div className={`h-24 w-24 mx-auto rounded-[1.5rem] bg-gradient-to-br ${selectedMentor.gradient} flex items-center justify-center text-3xl font-extrabold text-white mb-4`}>
              {selectedMentor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Book {selectedMentor.name.split(' ')[0]}</h3>
            <p className="text-gray-500 font-medium mb-6">Select a slot to start your micro-session.</p>
            <div className="flex flex-col gap-3">
              {selectedMentor.slots.map((slot, i) => (
                <button key={i} className="py-4 rounded-2xl border-2 border-gray-100 text-gray-700 font-bold hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition-all">
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}