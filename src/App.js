import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Signup from './Components/signup';
import VerifyEmailPage from './Components/emailverification.jsx';

import './App.css';

function App() {
  return (
    <>
     <Router>
      <Routes>
        <Route path="" element={<Signup/>} />
        <Route path="/verify" element={<VerifyEmailPage />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
