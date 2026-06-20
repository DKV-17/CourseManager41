import CourseProvider from "./CourseContext";
import CourseManager from "./Coursemanager";
import "./App.css";

function App() {
  return (
    <CourseProvider>
      <CourseManager />
    </CourseProvider>
  );
}

export default App;