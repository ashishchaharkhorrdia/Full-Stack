import logo from './logo.svg';
import './App.css';
import Header from './Header';

function App() {
  let hinfo = {
    email: "achahae@gmail.com",
    no: "1234567896"
  }
  return (
    <div className="App">
      <Header hinfo={hinfo} cname="CN" />

    </div>
  );
}

export default App;
