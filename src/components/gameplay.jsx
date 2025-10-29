import styled from "styled-components";
import Totalscore from "./totalscore.jsx";
import Roledice from "./roledice.jsx";
import NumberSelector from "./numberselector.jsx";
import { useState } from "react";
import {Button,OutlineButton} from "../styled/Button"
import Rules from "./rules.jsx"

const Gameplay = () => {
  const [score, setScore] = useState(0);
  const [selectNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error,setError]=useState("");
  const [showRules, setShowRules] = useState(false);


  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
        if(!selectNumber){ 
          setError("you have not selected any number");
          return;
        }
        setError("");
    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice(randomNumber);

    if (selectNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }

    // Optional: remove if you don't want to reset selection
    setSelectedNumber(undefined);
  };

  const resetScore=()=>{
    setScore(0);
  }

  return (
    <MainContainer>
      <div className="top_section">
        <Totalscore score={score} />
        <NumberSelector
        error={error}
        setError={setError}
          selectNumber={selectNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <Roledice currentDice={currentDice} rollDice={rollDice} />
      <div className="btns">
        <OutlineButton onClick={resetScore}>Reset</OutlineButton>
        <Button onClick={()=>setShowRules((prev)=>!prev)}>{showRules ? "Hide" : "Show"}
        Show rules</Button>
      </div>
      {showRules &&<Rules/>}
    </MainContainer>
  );
};

export default Gameplay;

const MainContainer = styled.div`
  padding-top: 70px;

  .top_section {
    display: flex;
    align-items: end;
    justify-content: space-around;
  }
  .btns {
  margin-top:40px;  
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  /* max-width: 22px; */
}

`;
