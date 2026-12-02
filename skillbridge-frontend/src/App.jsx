import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Code, Palette, Music, Calculator, Briefcase, 
  Search, Star, Clock, ChevronRight, X, CheckCircle2,
  GraduationCap, Users, Zap
} from 'lucide-react';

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
    title: "Senior CSE Student & Frontend Lead",
    rating: 4.9,
    reviews: 24,
    tokens: 15,
    bio: "I've helped over 20 juniors ace their React and Next.js projects. Let's debug your code together and get you ready for technical interviews!",
    slots: ["Today, 4:00 PM", "Today, 6:30 PM", "Tomorrow, 2:00 PM"],
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-700"
  },
  {
    id: 2,
    name: "Kabir Hasan",
    category: "Digital Art",
    title: "Digital Illustrator & UI Designer",
    rating: 4.8,
    reviews: 18,
    tokens: 12,
    bio: "Struggling with Figma or character design? I can guide you through the principles of design and help you build a stunning portfolio.",
    slots: ["Tomorrow, 10:00 AM", "Tomorrow, 3:00 PM"],
    bgColor: "bg-purple-100",
    textColor: "text-purple-700"
  },
  {
    id: 3,
    name: "Tahsan Khan",
    category: "Music Theory",
    title: "Acoustic Guitar & Music Theory",
    rating: 5.0,
    reviews: 32,
    tokens: 10,
    bio: "Whether you're just learning chords or want to understand advanced music theory, I'm here to make learning music fun and intuitive.",
    slots: ["Today, 8:00 PM", "Wednesday, 5:00 PM"],
    bgColor: "bg-fuchsia-100",
    textColor: "text-fuchsia-700"
  },
  {
    id: 4,
    name: "Nadia Islam",
    category: "Advanced Math",
    title: "Calculus & Linear Algebra Tutor",
    rating: 4.7,
    reviews: 45,
    tokens: 8,
    bio: "Math doesn't have to be scary. I break down complex university math courses into simple, digestible concepts.",
    slots: ["Thursday, 9:00 AM", "Friday, 2:00 PM"],
    bgColor: "bg-violet-100",
    textColor: "text-violet-700"
  },
  {
    id: 5,
    name: "Farhan Ahmed",
    category: "University Assignments",
    title: "Academic Writing & Research Methods",
    rating: 4.9,
    reviews: 56,
    tokens: 20,
    bio: "Stuck on a massive research paper? I will guide you through structure, citations, and critical analysis to secure that A grade.",
    slots: ["Today, 5:00 PM", "Tomorrow, 7:00 PM"],
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-700"
  },
  {
    id: 6,
    name: "Sarah Kamal",
    category: "Programming",
    title: "Backend Dev (Node.js/Python)",
    rating: 4.8,
    reviews: 19,
    tokens: 15,
    bio: "Need help setting up your database or building REST APIs? Let's pair-program and build robust backends.",
    slots: ["Wednesday, 1:00 PM", "Thursday, 4:00 PM"],
    bgColor: "bg-purple-100",
    textColor: "text-purple-700"
  }
];

// --- COMPONENTS ---

const Navbar = ({ onViewChange }) => (
  <nav className="bg-[#F5F5F1] border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div 
          className="flex items-center cursor-pointer group" 
          onClick={() => onViewChange('landing')}
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg group-hover:shadow-md transition-all">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <span className="ml-3 text-xl font-extrabold text-gray-900 tracking-tight">SkillBridge</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-gray-600 hover:text-indigo-600 font-medium hidden sm:block transition-colors">
            Log in
          </button>
          <button 
            onClick={() => onViewChange('dashboard')}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm hover:shadow"
          >
            Find a Mentor
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const LandingPage = ({ onViewChange }) => (
  <div className="min-h-[calc(100vh-64px)] bg-[#F5F5F1]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
        Master Any Skill with <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          Peer Mentors
        </span>
      </h1>
      <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10">
        Connect with top students in your university. Get 1-on-1 micro-mentoring for Programming, Digital Art, Advanced Math, Music Theory, University Assignments and more. Learn faster, together.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
        <button 
          onClick={() => onViewChange('dashboard')}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-700 hover:shadow-lg transition-all flex items-center justify-center shadow-md"
        >
          Explore Mentors <ChevronRight className="ml-2 h-5 w-5" />
        </button>
        <button className="bg-white text-indigo-600 border border-indigo-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-50 transition-all shadow-sm">
          Become a Mentor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1 hover:shadow-md">
          <div className="bg-indigo-50 p-4 rounded-2xl mb-5">
            <Search className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Find the Right Expert</h3>
          <p className="text-gray-600">Filter by subject and find seniors who have excelled in the exact topics you're struggling with.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1 hover:shadow-md">
          <div className="bg-purple-50 p-4 rounded-2xl mb-5">
            <Clock className="h-8 w-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Micro-Sessions</h3>
          <p className="text-gray-600">Book focused 20-minute to 1-hour sessions. Don't waste time—get straight to solving your specific problem.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1 hover:shadow-md">
          <div className="bg-indigo-50 p-4 rounded-2xl mb-5">
            <Zap className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Token Economy</h3>
          <p className="text-gray-600">Use platform tokens to book sessions. Earn tokens by mentoring others or purchase them to learn.</p>
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = ({ onSelectMentor }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = MOCK_MENTORS.filter(mentor => {
    const matchesCategory = activeFilter === 'All' || mentor.category === activeFilter;
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          mentor.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F5F1] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Discover Mentors</h2>
          
          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input 
                type="text"
                placeholder="Search by name or skill..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white shadow-sm text-gray-900 placeholder-gray-400 transition-shadow"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`flex items-center whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm
                    ${activeFilter === cat.id 
                      ? 'bg-indigo-600 text-white border-transparent shadow-md' 
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:text-indigo-600'
                    }`}
                >
                  {cat.icon && <span className={`mr-2 ${activeFilter === cat.id ? 'text-indigo-200' : 'text-gray-400'}`}>{cat.icon}</span>}
                  {cat.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map(mentor => (
            <div 
              key={mentor.id} 
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer flex flex-col h-full group"
              onClick={() => onSelectMentor(mentor)}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center">
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm ${mentor.bgColor} ${mentor.textColor}`}>
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{mentor.name}</h3>
                    <div className="flex items-center text-sm mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1.5" />
                      <span className="font-bold text-gray-700">{mentor.rating}</span>
                      <span className="text-gray-400 mx-2">•</span>
                      <span className="text-gray-500">{mentor.reviews} reviews</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-6 flex-grow">
                <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold mb-3 ${mentor.bgColor} ${mentor.textColor}`}>
                  {mentor.category}
                </span>
                <p className="text-sm font-bold text-gray-900 mb-2">{mentor.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{mentor.bio}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                <div className="flex items-center text-indigo-600 font-bold">
                  <Zap className="h-4 w-4 mr-1.5 fill-current" />
                  {mentor.tokens} <span className="text-sm font-medium text-gray-500 ml-1.5">tokens/hr</span>
                </div>
                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-4 py-2 rounded-lg transition-colors">
                  Book Session
                </button>
              </div>
            </div>
          ))}
          
          {filteredMentors.length === 0 && (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-500 bg-white rounded-2xl border border-gray-100 border-dashed">
              <Search className="h-12 w-12 text-gray-300 mb-4" />
              <p className="text-lg font-medium">No mentors found matching your criteria.</p>
              <button 
                onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
                className="mt-4 text-indigo-600 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BookingModal = ({ mentor, onClose }) => {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingStatus, setBookingStatus] = useState('idle');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => document.body.style.overflow = 'unset';
  }, []);

  const handleBooking = () => {
    if (!selectedSlot) return;
    setBookingStatus('processing');
    
    setTimeout(() => {
      setBookingStatus('success');
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  if (!mentor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] border border-gray-100">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
          <h3 className="text-lg font-bold text-gray-900">Book a Session</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto bg-white">
          {bookingStatus === 'success' ? (
            <div className="py-16 flex flex-col items-center text-center">
              <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">Booking Confirmed!</h4>
              <p className="text-gray-600 text-lg">Your session with {mentor.name} is scheduled for <span className="font-bold text-gray-900">{selectedSlot}</span>.</p>
            </div>
          ) : (
            <>
              {/* Mentor Summary */}
              <div className="flex items-start mb-8 p-4 bg-[#F5F5F1] rounded-2xl">
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm ${mentor.bgColor} ${mentor.textColor}`}>
                  {mentor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-xl font-bold text-gray-900">{mentor.name}</h4>
                  <p className="text-sm font-medium text-gray-600 mt-1">{mentor.title}</p>
                  <div className="flex items-center text-sm font-bold mt-2">
                    <Zap className="h-4 w-4 text-indigo-600 mr-1 fill-current" />
                    <span className="text-indigo-600">{mentor.tokens} tokens</span>
                    <span className="text-gray-500 font-medium mx-1">/ hour</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h5 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">About</h5>
                <p className="text-gray-600 text-sm leading-relaxed">{mentor.bio}</p>
              </div>

              {/* Time Slots */}
              <div>
                <h5 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Select a Time</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mentor.slots.map((slot, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-4 rounded-xl border-2 text-sm font-bold text-left transition-all ${
                        selectedSlot === slot 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-100 bg-white text-gray-700 hover:border-indigo-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <Clock className={`h-5 w-5 mr-3 ${selectedSlot === slot ? 'text-indigo-600' : 'text-gray-400'}`} />
                        {slot}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {bookingStatus !== 'success' && (
          <div className="px-6 py-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm"
            >
              Cancel
            </button>
            <button 
              onClick={handleBooking}
              disabled={!selectedSlot || bookingStatus === 'processing'}
              className={`px-6 py-2.5 rounded-xl font-bold text-white transition-all flex items-center shadow-sm ${
                !selectedSlot || bookingStatus === 'processing'
                  ? 'bg-indigo-300 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md'
              }`}
            >
              {bookingStatus === 'processing' ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                `Confirm Booking (${mentor.tokens} tokens)`
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedMentor, setSelectedMentor] = useState(null);

  return (
    <div className="min-h-screen bg-[#F5F5F1] font-sans selection:bg-indigo-200 selection:text-indigo-900">
      <Navbar onViewChange={setCurrentView} />
      
      <main>
        {currentView === 'landing' && (
          <LandingPage onViewChange={setCurrentView} />
        )}
        
        {currentView === 'dashboard' && (
          <Dashboard onSelectMentor={setSelectedMentor} />
        )}
      </main>

      {selectedMentor && (
        <BookingModal 
          mentor={selectedMentor} 
          onClose={() => setSelectedMentor(null)} 
        />
      )}
    </div>
  );
}