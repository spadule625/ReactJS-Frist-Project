import Home from "./Component/home";
import About from "./Component/about";
import Contact from "./Component/contact";
import Counter from "./Component/counter";
import {BrowserRouter as Router, Route, Routes, Link} from "react-router-dom";

const App = () => {
  return <div>
   <Router>
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/counter">Counter</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route exact path = "/" element={<Home/>}/>
        <Route exact path = "/about" element={<About/>}/>
        <Route exact path = "/contact" element={<Contact/>}/>
        <Route exact path = "/counter" element={<Counter/>}/>
      </Routes>
    </div>
   </Router>
  </div>;
};

export default App;
