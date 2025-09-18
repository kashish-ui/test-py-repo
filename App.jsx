import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QuizProvider } from "./context/QuizContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import ProfilePage from "./pages/ProfilePage";
import './App.css';

function App() {
  return (
    <QuizProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </Router>
    </QuizProvider>
  );
}

export default App;
