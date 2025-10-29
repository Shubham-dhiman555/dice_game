
import  Startgame  from "./components/startgame.jsx";
import Gameplay from "./components/gameplay.jsx";

import React, { useState } from "react";



function App() {
  const [isGameStarted,setIsGameStarted]=useState(false);

  const toggleGamePlay=()=>{
    setIsGameStarted((prev)=>!prev);
  }

  return (
   <>
   {
    isGameStarted ? <Gameplay/> : <Startgame  toggle={toggleGamePlay}/>
   }
   </>
  )
}

export default App;
