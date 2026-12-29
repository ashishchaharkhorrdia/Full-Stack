import hero from './img/me.jpeg';
import logo from './img/logo.png';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1 className="text-[40px] text-red-500 font-bold">Welcome to React</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        <img src={hero} alt="Hero" className="w-50 h-auto" />
        <img src={logo} alt="Logo" className="w-32 h-22" />

      </div>
    </div>
  );
}

export default App;
