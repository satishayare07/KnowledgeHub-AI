import Background from "./Background";
import Navbar from "./Navbar";

function App() {
  return (
    <div className="min-h-screen bg-[#090B14] text-white">
      <Background />
      <Navbar />
      <h1 className="text-5xl font-bold text-center pt-40">
        KnowledgeHub AI
      </h1>
    </div>
  );
}

export default App;