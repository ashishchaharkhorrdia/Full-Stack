import hero from './img/me.jpeg';
import logo from './img/logo.png';
import './App.css';
import { useState } from 'react';

function App() {
  let click = () => {
    alert("Button Clicked");
  }
  //usesate code
  let [count, setcount] = useState(1);

  let display = () => {
    setcount(count + 1);
  }
  let add = (a, b) => {
    console.log(a + b);
  }

  return (
    <div className="App">
      {count}
      <button className="bg-blue-400 text-red-600 py-2 px-4 m-4 rounded" onClick={click}>
        Click Me
      </button>
      <button className="bg-green-500 text-white-500 py-2 px-4 m-5" onClick={display}>Use State</button>

      <button className="bg-yellow-300" onClick={() => add(300, 600)}>Sum</button>
      <h1 className="text-[40px] text-red-500 font-bold">Welcome to React</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        <img src={hero} alt="Hero" className="w-50 h-auto" />
        <img src={logo} alt="Logo" className="w-32 h-22" />

      </div>
    </div>
  );
}

export default App;
