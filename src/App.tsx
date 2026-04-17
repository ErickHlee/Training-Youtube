import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Topic from "./components/Topic";

function App() {
  return (
    <>
      <Header />
      <div className="h-screen w-full p-2">
        <Sidebar />
        <Topic />
      </div>
    </>
  );
}

export default App;
