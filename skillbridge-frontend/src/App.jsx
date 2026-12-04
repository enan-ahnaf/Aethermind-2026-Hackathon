import React, { useState } from 'react';
import { 
  Search, Star, Clock, Video, Code, Palette, Calculator, BookOpen, 
  ChevronRight, Menu, X, Users, Compass, Map, MessageSquare, Calendar, CheckCircle 
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_MENTORS = [
  {
    id: 1,
    name: "Sarah Rahman",
    category: "Programming",
    role: "Senior CSE, BRACU",
    rating: 4.9,
    reviews: 124,
    sessions: 340,
    price: "20 Tokens / 20 mins",
    gradient: "from-blue-400 to-indigo-500",
    skills: ["React", "Node.js", "Data Structures"],
    about: "Specialized in helping freshmen understand complex data structures and modern web development. I focus on practical, project-based learning.",
    availability: "Next available: Today, 8:00 PM",
    recentReviews: [
      { user: "Tariq M.", text: "literally saved my life before the midterm. explained react hooks way better than the lecture slides did.", rating: 5 },
      { user: "Anika T.", text: "was stuck on a bug for like 3 hrs and she spotted the issue in 2 mins 😭 highly recommend!", rating: 5 }
    ]
  },
  {
    id: 2,
    name: "Fahim Ahmed",
    category: "Advanced Math",
    role: "Junior Math Dept",
    rating: 4.8,
    reviews: 89,
    sessions: 210,
    price: "15 Tokens / 20 mins",
    gradient: "from-emerald-400 to-teal-500",
    skills: ["Calculus", "Linear Algebra", "Statistics"],
    about: "Math doesn't have to be hard. I break down complex proofs into simple, digestible steps. Happy to help with midterm prep!",
    availability: "Next available: Tomorrow, 10:00 AM",
    recentReviews: [
      { user: "Nusrat H.", text: "Fahim bhai is the goat for calc 2. actually makes the proofs make sense instead of just asking you to memorize them.", rating: 5 }
    ]
  },
  {
    id: 3,
    name: "Tahmid Khan",
    category: "Digital Art",
    role: "Senior Architecture",
    rating: 4.9,
    reviews: 56,
    sessions: 120,
    price: "18 Tokens / 20 mins",
    gradient: "from-orange-400 to-rose-500",
    skills: ["UI/UX", "Illustrator", "Figma"],
    about: "I help students transition from basic design concepts to professional UI/UX workflows. Let's build your portfolio together.",
    availability: "Next available: Thursday, 4:00 PM",
    recentReviews: [
      { user: "Rafi S.", text: "helped me clutch my portfolio review! his figma component tricks are insane.", rating: 5 }
    ]
  }
];

const CATEGORIES = ['All', 'Programming', 'Advanced Math', 'Digital Art', 'Music Theory', 'University Assignments'];

// --- COMPONENTS ---

const FloatingNav = ({ currentView, onViewChange, onOpenDemo }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'mentors', label: 'Mentors' },
    { id: 'paths', label: 'Paths' }
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-3xl">
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full px-6 py-3 flex items-center justify-between">
          
          {/* Custom Geometric Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange('landing')}>
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500 rounded-lg rotate-12 opacity-80 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-purple-500 rounded-lg -rotate-12 opacity-80 mix-blend-multiply"></div>
              <div className="relative text-white font-black text-sm z-10">S</div>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-gray-900">Skillz.</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => onViewChange(link.id)}
                className={`text-sm font-semibold transition-colors ${
                  currentView === link.id ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={onOpenDemo}
              className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm"
            >
              Book Demo
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => {
                onViewChange(link.id);
                setIsOpen(false);
              }}
              className={`text-2xl font-bold ${
                currentView === link.id ? 'text-indigo-600' : 'text-gray-800'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => {
              onOpenDemo();
              setIsOpen(false);
            }}
            className="mt-4 bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold"
          >
            Book Demo
          </button>
        </div>
      )}
    </>
  );
};

const DemoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-[2rem] p-8 max-w-md w-full relative z-10 shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
          <Calendar className="text-indigo-600" size={24} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Book a Demo</h2>
        <p className="text-gray-500 mb-8">Select a time to see how Skillz works for your campus.</p>
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className="border-2 border-indigo-600 bg-indigo-50 text-indigo-700 py-3 rounded-xl font-semibold">Today, 2 PM</button>
          <button className="border-2 border-gray-100 text-gray-500 hover:border-gray-200 py-3 rounded-xl font-semibold transition-colors">Today, 4 PM</button>
          <button className="border-2 border-gray-100 text-gray-500 hover:border-gray-200 py-3 rounded-xl font-semibold transition-colors">Tmrw, 10 AM</button>
          <button className="border-2 border-gray-100 text-gray-500 hover:border-gray-200 py-3 rounded-xl font-semibold transition-colors">Tmrw, 1 PM</button>
        </div>

        <button className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl shadow-lg hover:bg-gray-800 transition-colors">
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

const TutorProfileModal = ({ mentor, onClose }) => {
  if (!mentor) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full p-2">
          <X size={20} />
        </button>
        
        <div className="p-8 border-b border-gray-100">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-1">{mentor.name}</h2>
              <p className="text-indigo-600 font-semibold">{mentor.role}</p>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full font-bold">
              <Star size={16} className="fill-yellow-500 text-yellow-500" />
              <span>{mentor.rating}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {mentor.skills.map(skill => (
              <span key={skill} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-gray-900">{mentor.sessions}</div>
              <div className="text-xs text-gray-500 uppercase font-semibold">Sessions</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-gray-900">{mentor.reviews}</div>
              <div className="text-xs text-gray-500 uppercase font-semibold">Reviews</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-gray-900">{mentor.price}</div>
              <div className="text-xs text-gray-500 uppercase font-semibold">Rate</div>
            </div>
          </div>
          
          <p className="text-gray-600 leading-relaxed mb-6">{mentor.about}</p>
          
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 p-3 rounded-xl mb-6">
            <Clock size={16} />
            {mentor.availability}
          </div>
          
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2">
            <Video size={20} />
            Request 20-Min Session
          </button>
        </div>
        
        <div className="p-8 bg-gray-50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Feedback</h3>
          <div className="space-y-4">
            {mentor.recentReviews.map((review, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{review.user}</span>
                  <div className="flex text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingPage = ({ onViewChange }) => (
  <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 xl:px-32 max-w-[90rem] mx-auto min-h-screen flex flex-col justify-center relative z-20">
    <div className="text-center max-w-4xl mx-auto mb-16 relative">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        <span className="text-sm font-semibold text-gray-600">BRACU Beta is Live</span>
      </div>
      <h1 className="text-6xl sm:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-[1.1]">
        Master your skills.<br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          Together.
        </span>
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
        The premium peer-to-peer micro-mentoring platform. Connect with top seniors for instant 20-minute problem-solving sessions.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button 
          onClick={() => onViewChange('mentors')}
          className="w-full sm:w-auto px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-bold text-lg transition-all shadow-xl shadow-gray-900/20"
        >
          Find a Mentor
        </button>
      </div>
    </div>

    {/* Bento Box Layout */}
    <div className="max-w-6xl mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
        
        {/* Core Feature Card */}
        <div className="md:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
              <Video size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Micro-Mentoring</h3>
            <p className="text-gray-600 max-w-sm">Stuck on a bug? Connect instantly for a focused 20-minute video sprint to get unblocked.</p>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-10 shadow-lg shadow-indigo-200 text-white flex flex-col justify-center items-center text-center">
          <div className="text-5xl font-black mb-2">500+</div>
          <div className="text-indigo-100 font-medium">Sessions Completed</div>
        </div>

        {/* Categories Card */}
        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
            <Compass size={24} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">5+ Disciplines</h3>
          <p className="text-gray-600">From code to canvas.</p>
        </div>

        {/* Active Live Sessions Card */}
        <div className="md:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <h3 className="text-2xl font-bold text-gray-900">Live Right Now</h3>
            </div>
            <p className="text-gray-600">42 active mentoring sessions happening across campus.</p>
          </div>
          <div className="flex -space-x-4 relative z-10">
            <div className="w-16 h-16 rounded-full border-4 border-white bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold z-30 shadow-md">AR</div>
            <div className="w-16 h-16 rounded-full border-4 border-white bg-purple-100 flex items-center justify-center text-purple-600 font-bold z-20 shadow-md">KH</div>
            <div className="w-16 h-16 rounded-full border-4 border-white bg-rose-100 flex items-center justify-center text-rose-600 font-bold z-10 shadow-md">TK</div>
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
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 xl:px-32 max-w-[90rem] mx-auto relative z-20">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-6">
        <button onClick={() => onViewChange('landing')} className="hover:text-gray-900">Home</button>
        <ChevronRight size={14} />
        <span className="text-indigo-600">Discover Mentors</span>
      </div>

      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Discover Mentors</h1>
        <p className="text-lg text-gray-600 max-w-2xl">Connect with verified seniors who have mastered the skills you want to learn.</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-grow max-w-xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm transition-shadow"
            placeholder="Search by name, skill, or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === category
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Mentor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map(mentor => (
          <div key={mentor.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-14 h-14 bg-gradient-to-tr ${mentor.gradient} rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-md group-hover:scale-110 transition-transform`}>
                {mentor.name.charAt(0)}
              </div>
              <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold text-gray-700">{mentor.rating}</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-1">{mentor.name}</h3>
            <p className="text-indigo-600 text-sm font-medium mb-4">{mentor.role}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {mentor.skills.slice(0, 3).map(skill => (
                <span key={skill} className="bg-gray-50 text-gray-600 px-3 py-1 rounded-lg text-xs font-semibold border border-gray-100">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-sm font-bold text-gray-900">{mentor.price}</span>
              <button 
                onClick={() => onSelectMentor(mentor)}
                className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1"
              >
                View Profile <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-200 selection:text-indigo-900 relative bg-[#F5F5F1] bg-[radial-gradient(#d1d5db_1.5px,transparent_1.5px)] [background-size:24px_24px] flex flex-col overflow-hidden">
      
      {/* --- AMBIENT SIDE LIGHTING --- */}
      <div className="fixed top-1/4 left-0 w-[30rem] h-[30rem] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none -translate-x-1/2 z-0"></div>
      <div className="fixed bottom-1/4 right-0 w-[30rem] h-[30rem] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none translate-x-1/2 z-0"></div>

      {/* --- LEFT SIDE WIDGET (PC ONLY) --- */}
      <div className="hidden xl:flex fixed left-6 2xl:left-10 top-1/2 -translate-y-1/2 flex-col items-center z-10 pointer-events-none">
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-3 rounded-full flex flex-col gap-6 shadow-sm items-center py-8">
          <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-extrabold tracking-[0.25em] text-gray-500 uppercase mb-2">Skillz.</span>
          <div className="w-px h-8 bg-gray-300/50"></div>
          <div className="flex flex-col gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm"><Code size={14}/></div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-purple-600 shadow-sm"><Palette size={14}/></div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-rose-600 shadow-sm"><Calculator size={14}/></div>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE WIDGET (PC ONLY) --- */}
      <div className="hidden xl:flex fixed right-6 2xl:right-10 top-1/2 -translate-y-1/2 flex-col items-center z-10 pointer-events-none">
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-4 rounded-[2rem] flex flex-col shadow-sm items-center py-8 w-20">
          <div className="relative flex h-3 w-3 mb-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-white box-content"></span>
          </div>
          <div className="text-center mb-4">
            <div className="text-xl font-extrabold text-gray-900 leading-none">42</div>
            <div className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mt-1">Live</div>
          </div>
          <div className="w-full h-px bg-gray-300/50 my-2"></div>
          <div className="flex flex-col -space-y-2 mt-2">
            <div className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-tr from-blue-400 to-indigo-400 flex items-center justify-center text-white text-[10px] font-bold shadow-sm z-30">AR</div>
            <div className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-tr from-purple-400 to-pink-400 flex items-center justify-center text-white text-[10px] font-bold shadow-sm z-20">KH</div>
            <div className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-tr from-orange-400 to-rose-400 flex items-center justify-center text-white text-[10px] font-bold shadow-sm z-10">TK</div>
          </div>
        </div>
      </div>

      <FloatingNav 
        currentView={currentView}
        onViewChange={setCurrentView} 
        onOpenDemo={() => setIsDemoOpen(true)}
      />
      
      <main className="flex-grow relative z-20">
        {currentView === 'landing' && <LandingPage onViewChange={setCurrentView} />}
        {(currentView === 'dashboard' || currentView === 'mentors') && <Dashboard onSelectMentor={setSelectedMentor} onViewChange={setCurrentView} />}
        {currentView === 'paths' && (
          <div className="pt-32 pb-20 px-4 xl:px-32 flex flex-col items-center justify-center min-h-[70vh] text-center">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-indigo-100">
              <Map size={32} />
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Learning Paths</h2>
            <p className="text-lg text-gray-600 max-w-md mx-auto mb-8">Curated curriculum tracks designed by top seniors are launching soon. Check back during Phase 2.</p>
            <button onClick={() => setCurrentView('mentors')} className="bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors">
              Browse Mentors Meanwhile
            </button>
          </div>
        )}
      </main>

      {/* Footer Navigation */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-auto relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-6 h-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-indigo-500 rounded-md rotate-12 opacity-80 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-purple-500 rounded-md -rotate-12 opacity-80 mix-blend-multiply"></div>
                <div className="relative text-white font-black text-[10px] z-10">S</div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-gray-900">Skillz.</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs">Empowering the next generation of students through decentralized peer-to-peer mentorship.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><button onClick={() => setCurrentView('mentors')} className="hover:text-indigo-600">Find a Mentor</button></li>
              <li><button onClick={() => setCurrentView('paths')} className="hover:text-indigo-600">Learning Paths</button></li>
              <li><button onClick={() => setIsDemoOpen(true)} className="hover:text-indigo-600">Book Demo</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600">Community Guidelines</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-400">© 2026 Skillz Platform. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mt-4 md:mt-0">
            Built for Aethermind 2026 Hackathon
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TutorProfileModal mentor={selectedMentor} onClose={() => setSelectedMentor(null)} />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      
    </div>
  );
}