import React from 'react';
import { Search, Home, BookOpen, User, PenTool, BarChart2, Bell, Sparkles, MoreHorizontal, MessageCircle, Heart, BookmarkPlus, Edit } from 'lucide-react';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 font-sans">
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-6 py-2 border-b border-gray-100 sticky top-0 bg-white z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-serif text-3xl font-bold tracking-tighter">
            <div className="w-8 h-8 bg-black rounded-full text-white flex items-center justify-center font-serif text-xl">M</div>
            Medium
          </div>
          <div className="relative ml-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-gray-50 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-200 w-[240px]"
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="hidden md:flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            <Edit className="w-5 h-5" />
            Write
          </button>
          <button className="bg-black hover:bg-gray-800 transition-colors text-white px-4 py-2 rounded-full text-sm font-medium">Get app</button>
          <Bell className="w-6 h-6 text-gray-500 hover:text-gray-900 cursor-pointer transition-colors" />
          <div className="w-8 h-8 bg-gray-200 rounded-full cursor-pointer hover:ring-2 hover:ring-gray-300 transition-all"></div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 max-w-[1336px] mx-auto w-full">
        {/* Left Sidebar */}
        <aside className="w-[260px] flex-shrink-0 border-r border-gray-100 py-8 px-4 hidden lg:flex flex-col gap-10">
          <nav className="flex flex-col gap-1">
            <NavItem icon={<Home />} label="Home" active />
            <NavItem icon={<BookOpen />} label="Library" />
            <NavItem icon={<User />} label="Profile" />
            <NavItem icon={<PenTool />} label="Stories" />
            <NavItem icon={<BarChart2 />} label="Stats" />
          </nav>
          
          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-gray-500 text-sm font-medium mb-4 px-3 flex items-center gap-2 hover:text-gray-900 cursor-pointer transition-colors">
              <User className="w-4 h-4" />
              Following
            </h3>
            <p className="text-[13px] text-gray-500 px-3 mb-3 leading-relaxed">Find writers and publications to follow.</p>
            <button className="text-[13px] text-gray-900 px-3 hover:underline underline-offset-2">See suggestions</button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 max-w-[728px] py-10 px-6 border-r border-gray-100">
          <div className="flex gap-8 border-b border-gray-100 mb-10">
            <button className="pb-4 text-[14px] text-gray-900 font-medium border-b border-gray-900 transition-colors">For you</button>
            <button className="pb-4 text-[14px] text-gray-500 hover:text-gray-900 transition-colors">Featured</button>
          </div>

          <div className="flex flex-col gap-12">
            <ArticleCard 
              publication="Data Science Collective"
              author="Marina Wyss"
              date="Feb 23"
              title="Should You Still Learn to Code in 2026?"
              description="The answer isn't as obvious as I used to believe."
              image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60"
              stars="3.8K"
              comments="201"
              pubColor="bg-orange-400"
            />
            <ArticleCard 
              publication="Books Are Our Superpower"
              author="Desiree Peralta"
              date="Mar 9"
              title="“Women Are Basically Reading Porn”"
              description="And other misogynistic comments I receive when I say I'm a fiction reader"
              image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&auto=format&fit=crop&q=60"
              stars="6.6K"
              comments="248"
              pubColor="bg-teal-600"
            />
            <ArticleCard 
              publication="UX Collective"
              author="John Doe"
              date="Apr 12"
              title="Why the best designers code"
              description="Bridging the gap between design and engineering to build better products faster."
              image="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&auto=format&fit=crop&q=60"
              stars="2.1K"
              comments="115"
              pubColor="bg-blue-500"
            />
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-[368px] hidden lg:block py-10 px-8">
          <div className="mb-12">
            <h3 className="font-semibold text-gray-900 text-[15px] mb-6">Staff Picks</h3>
            <div className="flex flex-col gap-6">
              <StaffPick 
                publication="Prism & Pen"
                author="Joe Guay - Dispatches From th..."
                title="Our LGBT Literary Heroes Had a Pride That Took Boldness and Guts"
                date="May 31"
                iconNode={<div className="w-5 h-5 bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600 rounded-sm"></div>}
              />
              <StaffPick 
                publication="UX Collective"
                author="Wira Indra Kusuma"
                title="We used to log off"
                date="5d ago"
                iconNode={<div className="w-5 h-5 bg-sky-200 flex items-center justify-center rounded-sm text-sky-700 text-[10px] font-bold">UX</div>}
              />
              <StaffPick 
                author="KYO - Japanese writer, Tokyo"
                title="The Carp Flies for Boys. The Doll Sits for Girls."
                date="Jun 4"
                iconNode={<img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" alt="KYO" className="w-5 h-5 rounded-full object-cover" />}
                hideStar={true}
              />
            </div>
            <button className="text-[13px] text-green-600 mt-6 hover:text-green-700 transition-colors">See the full list</button>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[15px] mb-4">Recommended topics</h3>
            <div className="flex flex-wrap gap-2">
              {['Technology', 'Writing', 'Data Science', 'Self Improvement', 'Productivity', 'Machine Learning', 'Politics'].map(topic => (
                <span key={topic} className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-full text-[13px] text-gray-700 cursor-pointer transition-colors">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div className={`flex items-center gap-4 px-3 py-2.5 rounded-md cursor-pointer transition-colors ${active ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
      <div className={`[&>svg]:w-[22px] [&>svg]:h-[22px] [&>svg]:stroke-[1.5px] ${active ? 'text-gray-900' : 'text-gray-500'}`}>
        {icon}
      </div>
      <span className={`text-[15px] ${active ? 'font-medium' : ''}`}>{label}</span>
    </div>
  );
}

function ArticleCard({ publication, author, date, title, description, image, stars, comments, pubColor }) {
  return (
    <article className="flex gap-6 group cursor-pointer border-b border-gray-100 pb-10 last:border-b-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-[13px] text-gray-600 mb-2.5">
          {publication && (
            <>
              <div className={`w-5 h-5 ${pubColor || 'bg-gray-200'} rounded-sm text-[10px] text-white flex items-center justify-center font-bold`}>
                {publication.charAt(0)}
              </div>
              <span className="font-medium hover:underline decoration-1 underline-offset-2">In {publication}</span>
              <span className="text-gray-400">by</span>
            </>
          )}
          {!publication && <div className="w-5 h-5 bg-gray-200 rounded-full"></div>}
          <span className="font-medium hover:underline decoration-1 underline-offset-2">{author}</span>
          <span className="text-gray-400">·</span>
          <span className="text-gray-500 hover:underline decoration-1 underline-offset-2">{date}</span>
        </div>
        
        <h2 className="text-[22px] font-bold text-gray-900 leading-tight mb-2 group-hover:text-gray-700 transition-colors line-clamp-2">
          {title}
        </h2>
        <p className="text-[15px] text-gray-500 leading-snug mb-6 hidden sm:block line-clamp-2 font-serif">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5 text-[13px] text-gray-500">
            <div className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
              <Sparkles className="w-4 h-4 text-yellow-500" fill="currentColor" />
              <span>{stars}</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
              <MessageCircle className="w-[18px] h-[18px]" />
              <span>{comments}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <BookmarkPlus className="w-[22px] h-[22px] hover:text-gray-900 transition-colors" />
            <MoreHorizontal className="w-[22px] h-[22px] hover:text-gray-900 transition-colors" />
          </div>
        </div>
      </div>
      
      <div className="w-[112px] h-[112px] sm:w-[160px] sm:h-[107px] flex-shrink-0 bg-gray-100 mt-2 rounded overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
    </article>
  );
}

function StaffPick({ publication, author, title, date, iconNode, hideStar }) {
  return (
    <article className="group cursor-pointer">
      <div className="flex items-center gap-2 text-[13px] text-gray-600 mb-1.5">
        {iconNode || <div className="w-5 h-5 bg-gray-200 rounded-full"></div>}
        {publication ? (
          <>
            <span className="font-medium hover:underline decoration-1 underline-offset-2 text-gray-900">In {publication}</span>
            <span className="text-gray-400">by</span>
            <span className="font-medium hover:underline decoration-1 underline-offset-2 truncate">{author}</span>
          </>
        ) : (
          <span className="font-medium hover:underline decoration-1 underline-offset-2 truncate text-gray-900">{author}</span>
        )}
      </div>
      <h4 className="font-bold text-[16px] text-gray-900 leading-tight mb-2 group-hover:text-gray-700 transition-colors">
        {title}
      </h4>
      <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
        {!hideStar && <Sparkles className="w-3.5 h-3.5 text-yellow-500" fill="currentColor" />}
        <span className="hover:underline decoration-1 underline-offset-2">{date}</span>
      </div>
    </article>
  );
}

export default App;
