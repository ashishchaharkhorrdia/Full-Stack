import logo from './logo.svg';
import './App.css';

function App() {
  let name = "Ashish Chahar";
  let l = [10, 20, 30, 40, 50];
  let obj = {
    name: "Ashish",
    age: 20,
    city: "Jaipur"
  }
  let status = false;
  return (
    <div className="App">
      <header className="App-header">
        <div>{1000 + 200}</div>
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{name}</h1>
        <p>{obj.name}</p>
        <p>{obj.age}</p>
        <p>{obj.city}</p>
        <ul>{
          l.map((v) => {
            return (
              <div>{v}</div>
            )
          })


        }</ul>
        <h1>{(status) ? <p className="p" style={{ color: "red", backgroundColor: "lightgray" }}>Welcome to Cyberninjas</p> : <p style={{ color: "white", backgroundColor: "red" }}>Please log in</p>}</h1>


      </header>
    </div>
  );
}

export default App;
