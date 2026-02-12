import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // Mock data to simulate fetching from a DB
  const subjects = [
    { name: "Mathematics", color: "bg-blue-100 text-blue-700", icon: "📐" },
    { name: "Physics", color: "bg-purple-100 text-purple-700", icon: "⚛️" },
    { name: "Chemistry", color: "bg-yellow-100 text-yellow-700", icon: "🧪" },
    { name: "Biology", color: "bg-green-100 text-green-700", icon: "🧬" },
    { name: "English", color: "bg-red-100 text-red-700", icon: "📖" },
    { name: "Computer Sc.", color: "bg-indigo-100 text-indigo-700", icon: "💻" },
  ];

  const recentUpdates = [
    { title: "CBSE Class 12 Date Sheet Released", date: "2 days ago", tag: "News" },
    { title: "New NCERT Solutions for Calculus", date: "5 hours ago", tag: "Study Material" },
    { title: "JEE Main 2026 Registration Open", date: "1 day ago", tag: "Exam Alert" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* --- TOP NAVBAR --- */}
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-3 shadow-sm border-b border-slate-200">
        <div className="flex items-center gap-6">
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-2xl font-bold text-white">
              🎓
            </div>
            <span className="text-xl font-bold tracking-tight text-indigo-900 hidden sm:block">
              Online<span className="text-indigo-600">Tutor</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 ml-4 text-sm font-medium text-slate-600">
            <Link href="#" className="px-3 py-2 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition">Live Classes</Link>
            <Link href="#" className="px-3 py-2 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition">Doubts</Link>
            <Link href="#" className="px-3 py-2 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition">Test Series</Link>
          </div>
        </div>

        {/* User / Search Area */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:block relative group">
            <input 
              type="text" 
              placeholder="Search topics (e.g. Thermodynamics)..." 
              className="w-80 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 pl-10 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none transition-all"
            />
            <span className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-indigo-500">🔍</span>
          </div>
          
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900">Student</p>
              <p className="text-xs text-slate-500 truncate max-w-[100px]">{session.user?.email?.split('@')[0]}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm shadow-md">
              {session.user?.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </nav>

      {/* --- MAIN LAYOUT --- */}
      <div className="flex max-w-[1600px] mx-auto">
        
        {/* --- SIDEBAR (Classes & Navigation) --- */}
        <aside className="hidden md:block w-64 h-[calc(100vh-65px)] sticky top-[65px] overflow-y-auto bg-white border-r border-slate-200 p-4 scrollbar-thin">
          <div className="mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Class</h3>
            <div className="space-y-1">
              {['Class 12', 'Class 11', 'Class 10', 'Class 9'].map((cls, idx) => (
                <button key={cls} className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition flex items-center justify-between ${idx === 0 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  {cls}
                  {idx === 0 && <span className="h-2 w-2 rounded-full bg-indigo-500"></span>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Study Material</h3>
            <ul className="space-y-1">
              {['NCERT Solutions', 'RD Sharma Solutions', 'Previous Year Papers', 'Sample Papers', 'Revision Notes'].map((item) => (
                <li key={item}>
                  <Link href="#" className="block px-3 py-2 text-sm text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-md transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-4 text-white">
              <h4 className="font-bold text-sm mb-1">Go Premium 🚀</h4>
              <p className="text-xs text-indigo-100 mb-3">Access live classes & personal mentorship.</p>
              <button className="w-full bg-white text-indigo-600 text-xs font-bold py-2 rounded shadow-sm hover:bg-indigo-50 transition">
                Upgrade Now
              </button>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 p-6 lg:p-10">
          
          {/* Welcome Header */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Hello, {session.user?.email?.split('@')[0]}! 👋</h1>
              <p className="text-slate-500 mt-1">Let's prepare for your <span className="font-semibold text-indigo-600">Class 12 Board Exams</span>.</p>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-500">Daily Goal</p>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[65%]"></div>
                </div>
                <span className="text-sm font-bold text-slate-700">65%</span>
              </div>
            </div>
          </div>

          {/* Hero / Banner Section */}
          <div className="relative overflow-hidden rounded-2xl bg-[#1e293b] text-white p-8 mb-10 shadow-lg">
            <div className="relative z-10 max-w-xl">
              <span className="bg-yellow-400 text-slate-900 text-xs font-bold px-2 py-1 rounded uppercase mb-3 inline-block">Free Mock Test</span>
              <h2 className="text-3xl font-bold mb-4">All India Pre-Board Series 2026</h2>
              <p className="text-slate-300 mb-6">Test your preparation with our AI-generated mock tests based on the latest CBSE pattern.</p>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold transition">
                Attempt Now
              </button>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 right-20 w-40 h-40 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>
          </div>

          {/* Subjects Grid */}
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
            Your Subjects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {subjects.map((sub) => (
              <div key={sub.name} className="group bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition cursor-pointer hover:border-indigo-300">
                <div className="flex items-start justify-between mb-4">
                  <div className={`h-12 w-12 rounded-lg ${sub.color} flex items-center justify-center text-2xl`}>
                    {sub.icon}
                  </div>
                  <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded">
                    12 Chapters
                  </span>
                </div>
                <h4 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition">{sub.name}</h4>
                <p className="text-sm text-slate-500 mb-4">Resume: Chapter 3 - Thermodynamics</p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[40%]"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Two Column Layout: Recommended & Updates */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Recommended Videos (Span 2) */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Recommended for you</h3>
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <div className="flex gap-4 border-b border-slate-100 pb-4 mb-4">
                  <div className="h-24 w-40 bg-slate-800 rounded-lg flex-shrink-0 flex items-center justify-center text-white relative">
                    <span className="text-2xl">▶</span>
                    <span className="absolute bottom-1 right-1 text-[10px] bg-black bg-opacity-70 px-1 rounded">12:40</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Integration by Parts - One Shot</h4>
                    <p className="text-sm text-slate-500 mt-1">Mathematics • Mr. Sharma</p>
                    <div className="mt-3 flex gap-2">
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-medium">Important</span>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">High Weightage</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                   <div className="h-24 w-40 bg-slate-800 rounded-lg flex-shrink-0 flex items-center justify-center text-white relative">
                    <span className="text-2xl">▶</span>
                    <span className="absolute bottom-1 right-1 text-[10px] bg-black bg-opacity-70 px-1 rounded">45:00</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Electrostatics Complete Revision</h4>
                    <p className="text-sm text-slate-500 mt-1">Physics • Ms. Verma</p>
                    <div className="mt-3 flex gap-2">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Revision</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Notification / Updates */}
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Latest Updates</h3>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {recentUpdates.map((update, i) => (
                  <div key={i} className="p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition cursor-pointer">
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded border ${
                      update.tag === 'Exam Alert' ? 'bg-red-50 text-red-600 border-red-100' : 
                      update.tag === 'News' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                      'bg-green-50 text-green-600 border-green-100'
                    }`}>
                      {update.tag}
                    </span>
                    <h5 className="font-semibold text-slate-800 text-sm mt-2 leading-snug">{update.title}</h5>
                    <p className="text-xs text-slate-400 mt-2">{update.date}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}