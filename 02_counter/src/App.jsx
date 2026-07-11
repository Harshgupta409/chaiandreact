import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter,setCounter] = useState(20)


  // let counter = 15;
  const removeValue=()=>{
    if(counter>0){        
      setCounter(counter - 1);
    }
  }
  
  const addValue = () => {
    
    console.log("clicked",counter);
    // counter=counter+1;
    if(counter<20){
      setCounter(counter + 1);
    }

  }

  return (
    <>
    
      
      <h1>Chai aur React</h1>
      <h2>Counter App: {counter}</h2>

      <button
      onClick={addValue}>Add value{counter}</button>
      <br/>
      <button
      onDoubleClick={removeValue}>Decrease Value{counter}</button>
      <p>footer:{counter}</p>
    </> 

  )    
}

export default App
