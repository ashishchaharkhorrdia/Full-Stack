import hero from './img/me.jpeg';
import logo from './img/logo.png';
import './App.css';
import { useState } from 'react';
import para from './para.module.css'

function App() {
  let [status, setstatus] = useState(false)

  let template = ''

  let [pshow, setshow] = useState(false)
  if (pshow) {
    template = <>
      <button className="text-blue-400 px-4 py-3 border border-blue-500 m-4 " onClick={() => setshow(!pshow)}>Hide</button>
      <h2 className='center' >Welcome to CN</h2>


    </>
  }
  else {
    template = <>
      <button className="text-red-400 px-4 py-3 border border-red-500 m-4" onClick={() => setshow(!pshow)}>Show</button>


    </>
  }

  return (
    <div className="App">
      {/* Conditional statement */}
      {template}
      <button className='rounded px-3 py-3 border border-black-400' onClick={() => setstatus(!status)}>{(status) ? <h3>Hide</h3> : "show"}</button>


      {(status) ? <p>Cyber~Ninjas</p> : ""}





    </div>
  );
}

export default App;
