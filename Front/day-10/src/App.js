
import { useState } from 'react';
import './App.css';

function App() {
  let [sp, setsp] = useState(false);
  let [menu, setmenu] = useState(false);



  return (
    <div className="App">
      <h1>Welcome to CyberNinjas</h1>

      <input type={sp ? "text" : "password"} placeholder="Enter Your Password" /><button onClick={() => setsp(!sp)}>
        {
          sp ? "Hide"
            :
            "Show"
        }

      </button>
      <br />
      <button className='mic' onClick={() => setmenu(!menu)}>
        {
          menu ? <span>&times;</span>
            : <span>&#9776;</span>
        }
      </button>
      <div className={`nav ${menu ? 'activenav' : ''}`}>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Gallery</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
