function IntegrationCards() {
  const apps = [
    { name: "📧 Gmail", color: "from-red-500 to-pink-500" },
    { name: "📁 Google Drive", color: "from-green-500 to-emerald-500" },
    { name: "🐙 GitHub", color: "from-gray-700 to-gray-900" },
    { name: "☁️ OneDrive", color: "from-blue-500 to-cyan-500" },
    { name: "📝 Notion", color: "from-white to-gray-400" },
    { name: "📅 Calendar", color: "from-orange-500 to-yellow-500" },
    { name: "💻 Local Files", color: "from-violet-500 to-purple-700" },
    { name: "🤖 AI Assistant", color: "from-fuchsia-500 to-purple-600" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">

      <h2 className="text-4xl font-bold text-center mb-12">
        Connected Applications
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {apps.map((app, index) => (

          <div
            key={index}
            className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 hover:scale-105 hover:border-purple-500 transition-all duration-500 cursor-pointer shadow-xl"
          >

            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${app.color} flex items-center justify-center text-2xl mb-6`}
            >
              🚀
            </div>

            <h3 className="text-xl font-semibold">
              {app.name}
            </h3>

            <p className="text-gray-400 mt-3">
              Connected Successfully
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default IntegrationCards;