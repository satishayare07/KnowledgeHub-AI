function RightPanel() {
  return (
    <div className="fixed right-8 top-28 w-80 hidden xl:block">

      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 mb-5">

        <h2 className="text-2xl font-bold mb-4">
          🤖 AI Summary
        </h2>

        <div className="space-y-3 text-gray-300">

          <p>📧 3 Important Emails</p>

          <p>📅 Meeting at 2:00 PM</p>

          <p>📁 8 New Files</p>

          <p>🐙 GitHub Pull Request Pending</p>

        </div>

      </div>

      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 p-6">

        <h2 className="text-xl font-bold">
          ⚡ Recent Activity
        </h2>

        <p className="text-gray-400 mt-3">
          AI searched 12 files in 0.7 sec.
        </p>

      </div>

    </div>
  );
}

export default RightPanel;