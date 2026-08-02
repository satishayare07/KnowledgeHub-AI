function App() {
  return (
    <div className="min-h-screen bg-[#090B14] text-white overflow-hidden">
    {/* Aurora Background */}

{/* Background Grid */}

<div
  className="absolute inset-0 opacity-10"
  style={{
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
    backgroundSize: "50px 50px",
  }}
></div>

<div className="absolute inset-0 overflow-hidden">

  <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-purple-500/20 blur-[180px] animate-pulse"></div>

  <div className="absolute bottom-0 right-0 w-[650px] h-[650px] rounded-full bg-blue-500/20 blur-[180px] animate-pulse"></div>

  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-pink-500/10 blur-[160px]"></div>

</div>
      {/* Background Glow */}
      <div className="absolute -top-40 -left-32 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px]"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-600/20 rounded-full blur-[140px]"></div>

      {/* Navbar */}

      <nav className="relative z-20 flex justify-between items-center px-10 py-6">

        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          KnowledgeHub AI
        </h1>

        <div className="hidden md:flex gap-10 text-gray-300">

          <a href="#">Home</a>

          <a href="#">Features</a>

          <a href="#">Integrations</a>

          <a href="#">Pricing</a>

        </div>

        <button className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl">
          Launch AI
        </button>

      </nav>

      {/* Hero */}

      <section className="relative z-20 flex flex-col items-center justify-center text-center mt-24 px-6">

        <p className="uppercase tracking-[0.35em] text-purple-400 font-semibold">
          AI Universal Search Engine
        </p>

<div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl">

  <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>

  <span className="text-sm text-gray-300">
    AI Powered • Gmail • Drive • GitHub • Notion
  </span>

</div>

        <h1 className="mt-8 text-7xl md:text-8xl font-black leading-tight tracking-tight">

  Search{" "}

  <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
    Everything
  </span>

  <br />

  Ask Anything.

</h1>

        <p className="mt-8 text-gray-400 max-w-2xl text-xl">

          Search Gmail, Google Drive, GitHub, OneDrive,
          Notion, Calendar and Local Files from one place.

        </p>

       <div className="mt-12 w-full max-w-5xl">

  <div className="bg-white/10 backdrop-blur-3xl border border-white/10 rounded-3xl px-8 py-5 flex items-center gap-5 shadow-2xl">

    <span className="text-3xl">🔍</span>

    <input
      type="text"
      placeholder="Search Gmail, Drive, GitHub, Notion, Files..."
      className="flex-1 bg-transparent outline-none text-xl placeholder:text-gray-400"
    />

    <div className="mt-10 flex flex-wrap justify-center gap-6">

  <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 font-bold hover:scale-105 transition-all duration-300 shadow-lg">
    🚀 Launch AI
  </button>

  <button className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20 transition-all duration-300">
    ▶ Watch Demo
  </button>

</div>

  </div>
{/* Search Suggestions */}

<div className="mt-6 flex flex-wrap justify-center gap-4">

  {[
    "📧 Find emails from Google",
    "📁 Show project files",
    "🐙 Open GitHub repositories",
    "📅 Today's meetings",
    "📝 Search Notion notes"
  ].map((item) => (

    <button
      key={item}
      className="px-5 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20 transition-all duration-300"
    >
      {item}
    </button>

  ))}

</div>
</div>
      </section>

{/* Quick Access */}

<section className="relative z-20 py-16">

  <div className="flex flex-wrap justify-center gap-6">

    {[
      "📧 Gmail",
      "📁 Drive",
      "🐙 GitHub",
      "📝 Notion",
      "📅 Calendar",
      "💻 Files",
      "☁️ OneDrive",
      "🤖 AI",
    ].map((item) => (

      <div
        key={item}
        className="px-8 py-5 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/10 hover:scale-110 hover:border-purple-500 transition duration-300 cursor-pointer"
      >
        {item}
      </div>

    ))}

  </div>

</section>

{/* AI Dashboard Preview */}

<section className="relative z-20 max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-bold text-center mb-16">
    Your AI Workspace
  </h2>

  <div className="grid lg:grid-cols-2 gap-10">

    {/* Left Card */}

    <div className="bg-white/10 backdrop-blur-3xl border border-white/10 rounded-3xl p-8">

      <h3 className="text-2xl font-bold mb-6">
        🤖 AI Assistant
      </h3>

      <div className="space-y-5">

        <div className="bg-white/5 rounded-2xl p-5">
          📧 24 unread emails summarized
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
          📁 182 documents indexed
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
          🐙 8 GitHub repositories connected
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
          📅 3 meetings scheduled today
        </div>

      </div>

    </div>

    {/* Right Card */}

    <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-3xl border border-white/10 rounded-3xl p-8">

      <h3 className="text-2xl font-bold mb-6">
        ⚡ AI Insights
      </h3>

      <div className="space-y-6">

        <div className="flex justify-between">
          <span>Search Speed</span>
          <span className="font-bold text-green-400">0.3 sec</span>
        </div>

        <div className="flex justify-between">
          <span>Connected Apps</span>
          <span className="font-bold">8</span>
        </div>

        <div className="flex justify-between">
          <span>Files Indexed</span>
          <span className="font-bold">1.2M</span>
        </div>

        <div className="flex justify-between">
          <span>AI Accuracy</span>
          <span className="font-bold text-purple-400">99.9%</span>
        </div>

      </div>

    </div>

  </div>

</section>

{/* AI Features */}

<section className="relative z-20 max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-bold text-center mb-16">
    Everything in One Place
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:scale-105 transition">

      <div className="text-5xl">📧</div>

      <h3 className="text-2xl font-bold mt-6">
        Gmail AI Search
      </h3>

      <p className="text-gray-400 mt-4">
        Find emails instantly using natural language.
      </p>

    </div>

    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:scale-105 transition">

      <div className="text-5xl">📁</div>

      <h3 className="text-2xl font-bold mt-6">
        File Intelligence
      </h3>

      <p className="text-gray-400 mt-4">
        Search PDFs, Word, Excel and PowerPoint in seconds.
      </p>

    </div>

    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:scale-105 transition">

      <div className="text-5xl">🤖</div>

      <h3 className="text-2xl font-bold mt-6">
        AI Answers
      </h3>

      <p className="text-gray-400 mt-4">
        Receive summarized answers instead of long search results.
      </p>

    </div>

  </div>

</section>

{/* AI Assistant Panel */}

<section className="relative z-20 max-w-7xl mx-auto px-8 py-24">

  <div className="rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/10 p-10 shadow-2xl">

    <div className="flex flex-col lg:flex-row justify-between gap-10">

      {/* Left */}

      <div className="lg:w-2/3">

        <span className="text-purple-400 font-semibold uppercase tracking-[0.3em]">
          Live AI Assistant
        </span>

        <h2 className="text-5xl font-bold mt-4">
          Ask anything across all your connected apps
        </h2>

        <div className="mt-8 space-y-4">

          <div className="bg-white/5 rounded-2xl p-5">
            👤 <strong>You:</strong> Show me all invoices from June.
          </div>

          <div className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-2xl p-5">
            🤖 <strong>KnowledgeHub AI:</strong> I found 18 invoices from Gmail, Google Drive and Local Files. Total value: ₹8.4 Lakhs.
          </div>

        </div>

      </div>

      {/* Right */}

      <div className="lg:w-1/3 bg-white/5 rounded-3xl p-8 border border-white/10">

        <h3 className="text-2xl font-bold mb-6">
          AI Status
        </h3>

        <div className="space-y-5">

          <div className="flex justify-between">
            <span>Response Time</span>
            <span className="text-green-400">0.31 sec</span>
          </div>

          <div className="flex justify-between">
            <span>Apps Connected</span>
            <span>8</span>
          </div>

          <div className="flex justify-between">
            <span>Files Indexed</span>
            <span>1.2M</span>
          </div>

          <div className="flex justify-between">
            <span>AI Health</span>
            <span className="text-purple-400">Excellent</span>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* Connected Apps */}

<section className="relative z-20 max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-4xl font-bold text-center mb-12">
    Connected Applications
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

    {[
      "📧 Gmail",
      "📁 Google Drive",
      "🐙 GitHub",
      "☁️ OneDrive",
      "📝 Notion",
      "📅 Calendar",
      "💻 Local Files",
      "🤖 AI Assistant",
    ].map((app) => (

      <div
        key={app}
        className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 hover:scale-105 hover:border-purple-500 transition-all duration-300 cursor-pointer"
      >

        <div className="text-5xl mb-6">
          🚀
        </div>

        <h3 className="text-xl font-semibold">
          {app}
        </h3>

        <p className="text-gray-400 mt-3">
          Connected Successfully
        </p>

         </div>

    ))}
     </div>

</section>
{/* AI Summary */}

<section className="relative z-20 max-w-7xl mx-auto px-8 pb-24">

  <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8">

    <h2 className="text-3xl font-bold mb-8">
      🤖 AI Workspace Summary
    </h2>

    <div className="grid md:grid-cols-4 gap-6">

      <div className="bg-white/5 rounded-2xl p-6">
        <h3 className="text-lg font-semibold">📧 Emails</h3>
        <p className="text-4xl font-bold mt-4">24</p>
      </div>

      <div className="bg-white/5 rounded-2xl p-6">
        <h3 className="text-lg font-semibold">📁 Files</h3>
        <p className="text-4xl font-bold mt-4">182</p>
      </div>

      <div className="bg-white/5 rounded-2xl p-6">
        <h3 className="text-lg font-semibold">🐙 GitHub</h3>
        <p className="text-4xl font-bold mt-4">8</p>
      </div>

      <div className="bg-white/5 rounded-2xl p-6">
        <h3 className="text-lg font-semibold">📅 Meetings</h3>
        <p className="text-4xl font-bold mt-4">3</p>
      </div>

    </div>

  </div>

</section>
{/* Why KnowledgeHub AI */}

<section className="relative z-20 max-w-7xl mx-auto px-8 pb-28">

  <h2 className="text-5xl font-bold text-center mb-16">
    Why KnowledgeHub AI?
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8">
      <div className="text-5xl">⚡</div>

      <h3 className="text-2xl font-bold mt-6">
        Lightning Fast Search
      </h3>

      <p className="text-gray-400 mt-4">
        Search emails, documents, code and notes instantly using AI.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8">
      <div className="text-5xl">🔒</div>

      <h3 className="text-2xl font-bold mt-6">
        Secure & Private
      </h3>

      <p className="text-gray-400 mt-4">
        Your files remain encrypted and protected while AI searches them.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8">
      <div className="text-5xl">🤖</div>

      <h3 className="text-2xl font-bold mt-6">
        AI Powered
      </h3>

      <p className="text-gray-400 mt-4">
        Understand natural language and find answers from every connected platform.
      </p>
    </div>

  </div>

</section>

{/* Recent AI Searches */}

<section className="relative z-20 max-w-7xl mx-auto px-8 pb-28">

  <h2 className="text-5xl font-bold text-center mb-14">
    Recent AI Searches
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-8">

      <p className="text-purple-400 text-sm">
        2 minutes ago
      </p>

      <h3 className="text-2xl font-bold mt-3">
        Find quarterly sales report
      </h3>

      <p className="text-gray-400 mt-3">
        Results found in Google Drive, Gmail and Local Files.
      </p>

    </div>

    <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-8">

      <p className="text-blue-400 text-sm">
        8 minutes ago
      </p>

      <h3 className="text-2xl font-bold mt-3">
        Show today's meetings
      </h3>

      <p className="text-gray-400 mt-3">
        Calendar events and meeting notes retrieved successfully.
      </p>

    </div>

  </div>

</section>
{/* AI Statistics */}

<section className="relative z-20 max-w-7xl mx-auto px-8 pb-28">

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 text-center">

      <h2 className="text-5xl font-bold">25M+</h2>

      <p className="mt-3">Searches Processed</p>

    </div>

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 text-center">

      <h2 className="text-5xl font-bold">99.9%</h2>

      <p className="mt-3">Accuracy</p>

    </div>

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 text-center">

      <h2 className="text-5xl font-bold">500K+</h2>

      <p className="mt-3">Connected Users</p>

    </div>

    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 text-center">

      <h2 className="text-5xl font-bold">0.3s</h2>

      <p className="mt-3">Average Search Time</p>

    </div>

  </div>

</section>
{/* AI Chat Preview */}

<section className="relative z-20 max-w-6xl mx-auto px-8 pb-28">

  <h2 className="text-5xl font-bold text-center mb-14">
    AI Chat Preview
  </h2>

  <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-8">

    <div className="space-y-6">

      <div className="flex justify-start">
        <div className="bg-white/10 rounded-2xl p-5 max-w-md">
          <p className="text-purple-400 font-semibold">You</p>
          <p className="mt-2">
            Find all project files related to KnowledgeHub AI.
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-5 max-w-lg">
          <p className="font-semibold">KnowledgeHub AI</p>

          <p className="mt-2">
            I found 24 files from Google Drive, GitHub repositories,
            Local Files and Notion in 0.4 seconds.
          </p>
        </div>
      </div>

    </div>

  </div>

</section>
{/* Trusted By */}

<section className="relative z-20 max-w-7xl mx-auto px-8 pb-24">

  <h2 className="text-center text-4xl font-bold mb-12">
    Trusted Integrations
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-6 gap-6">

    {[
      "Google",
      "GitHub",
      "Microsoft",
      "Notion",
      "Slack",
      "Dropbox",
    ].map((company) => (

      <div
        key={company}
        className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 p-6 text-center hover:scale-105 transition-all duration-300"
      >
        <h3 className="font-bold">{company}</h3>
      </div>

    ))}

  </div>

</section>

{/* Call To Action */}

<section className="relative z-20 max-w-6xl mx-auto px-8 py-24">

  <div className="rounded-[36px] bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 p-12 text-center shadow-2xl">

    <h2 className="text-5xl font-bold">
      Ready to Search Everything?
    </h2>

    <p className="mt-6 text-lg text-white/80">
      Connect all your apps and experience AI-powered universal search.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-6">

      <button className="px-10 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition">
        Get Started
      </button>

      <button className="px-10 py-4 rounded-2xl border border-white bg-white/10 backdrop-blur-xl hover:bg-white/20 transition">
        Watch Demo
      </button>

    </div>

  </div>

</section>

<footer className="border-t border-white/10 py-16 mt-20">

  <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">

    <div>

      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        KnowledgeHub AI
      </h2>

      <p className="text-gray-400 mt-3">
        Search Everything. Ask Anything.
      </p>

    </div>

    <div className="flex gap-8 mt-8 md:mt-0 text-gray-400">

      <a href="#">Home</a>

      <a href="#">Features</a>

      <a href="#">Pricing</a>

      <a href="#">Documentation</a>

      <a href="#">Contact</a>

    </div>

  </div>

</footer>

{/* Floating AI Button */}

<button
  className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full
             bg-gradient-to-r from-purple-600 to-blue-600
             shadow-[0_0_40px_rgba(139,92,246,0.7)]
             hover:scale-110 transition-all duration-300
             text-3xl">
  🤖
</button>

     

 

    </div>
  );
}

export default App;