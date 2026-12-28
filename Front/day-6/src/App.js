import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee, faPhone, faWheatAlt } from '@fortawesome/free-solid-svg-icons';

function App() {
  return (
    <div className="App">
      <header className="App-header  gap-3 d-flex justify-content-center align-items-center">
        <FontAwesomeIcon icon={faCoffee} className="text-danger" />
        <FontAwesomeIcon icon={faPhone} className="text-primary" />
        <FontAwesomeIcon icon={faWheatAlt} className="text-success" />
        <FontAwesomeIcon icon={faPhone} className="text-warning" />
      </header>
    </div>
  );
}

export default App;
