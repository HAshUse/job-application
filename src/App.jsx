import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer';
import Career from './components/career';
import ApplyForm from './components/ApplyForm';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



export default function App() {


  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/career" element={<Career />} />
            <Route path="/apply/:JobId" element={<ApplyForm />}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
