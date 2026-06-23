import { NavLink, Navigate, Route, Routes } from "react-router-dom"
import ChatGpt from "./pages/ChatGpt"
import Cloude from "./pages/Cloude"
import Codex from "./pages/Codex"
import Gemini from "./pages/Gemini"

const App = () => {
  return (
    <>
      <div className="wrap">
        <div className="sidebar-menu">
          <NavLink to="/ai/chatgpt" className="sidebar-btn chatgpt">
            ChatGPT <span className="ai">AI</span>
          </NavLink>

          <NavLink to="/ai/cloude" className="sidebar-btn cloude">
            Cloude <span className="ai">AI</span>
          </NavLink>

          <NavLink to="/ai/codex" className="sidebar-btn codex">
            Codex <span className="ai">AI</span>
          </NavLink>

          <NavLink to="/ai/gemini" className="sidebar-btn gemini">
            Gemini <span className="ai">AI</span>
          </NavLink>
        </div>

        <div className="main">
          <Routes>
            <Route path="/" element={<Navigate to="/ai/chatgpt" replace />} />

            <Route path="/ai/chatgpt" element={<ChatGpt />} />
            <Route path="/ai/cloude" element={<Cloude />} />
            <Route path="/ai/codex" element={<Codex />} />
            <Route path="/ai/gemini" element={<Gemini />} />

            <Route path="*" element={<Navigate to="/ai/chatgpt" replace />} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App