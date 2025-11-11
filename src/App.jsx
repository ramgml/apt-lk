import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import NotFound from './pages/NotFound'
import Dashboard from './pages/Dashboard'

function App() {

  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
