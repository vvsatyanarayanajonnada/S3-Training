
import { Link, Routes, Route } from 'react-router-dom'


import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import Login from "./Login"
import Register from "./Register"

const App = () => {
  return (
    <>
      <div>
        <h1>S3 Data Com</h1>
      </div>

      <hr />

      <div>
        <Link to="/" style={{ margin: 10 }}>Home</Link>
        <Link to="/about" style={{ margin: 10 }}>About</Link>
        <Link to="/contact" style={{ margin: 10 }}>Contact</Link>
        <Link to="/login" style={{ margin: 10 }}>Login</Link>
        <Link to="/register" style={{ margin: 10 }}>Register</Link>
      </div>

      <hr />

      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>

      <hr />

      <div>
        <h2>@copyright 2026 - S3 Data Com</h2>
      </div>
    </>
  )
}

export default App;
