import Header from "./Header";
import SessionCounter from "./SessionCounter";
import StudyLog from "./StudyLog";

function App() {
  return (
    <div>
      <Header
        title="Ini adalah Header dari komponen Header"
        subtitle="Ini Subtitle"
      />
      <SessionCounter />
      <StudyLog />
    </div>
  );
}

export default App;
