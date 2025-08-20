import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [count,setcount]=useState(0);

   function Plusvalue(){
       setcount(count+1);
   }
   function Minusvalue(){
       setcount(count-1);
   }
  
  return (
    <>
     <div>
        <p>You Clicked {count} Times</p>
        <button onClick={Plusvalue}> Pluse</button>
          <button onClick={Minusvalue}> Minus</button>
     </div>
    </>
  )
}

export default App
