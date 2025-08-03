import React, { useState } from 'react'
import Totalscore from './Totalscore'
import Numberselector from './Numberselector'
import styled from 'styled-components'
import RoleDice from './RoleDice'
import Contextapi from './Contextapi'
import { Button } from '../styledcomponents/Button'
import Usecontextapi from './Usecontextapi'
import Rule from './Rule'
//import { useState } from 'react'

export default function Gameplay() {
  const{setscore}=Usecontextapi()
  const[showRules,setShowRules]=useState(false)
  
  
  return (
   <Maincontainer>
    

      <div className="top-section">
      <Totalscore/>

    <Numberselector />

    </div>

    <RoleDice/>
    <div className="btn">
      <Button onClick={()=>setscore(0)}>Reset Score</Button>
    <Button onClick={()=>setShowRules((prev)=>!prev)}>{showRules ? 'Hide Rules' :"Show Rules"}</Button>
    
    </div>
    
    {showRules && <Rule/>} 
    
    
    

  
    
   </Maincontainer>
  )
}

 const Maincontainer=styled.div`
display:flex;
flex-direction:column;
justify-content:space-between;
min-height:calc(100vh-48px);
padding: 16px 12px;
position:relative;
gap:16px;
max-width:1200px;
margin:0 auto;



 .top-section{
 display:flex;
 justify-content:space-between;
 align-items:center;
 flex-wrap:wrap;
 gap:20px;

 @media(max-width:768px){
 flex-direction:column;
 align-items:center;
 }
  }

 .btn{
 display:flex;
 flex-direction:column;
 align-items:center;
 gap:5px;
 margin-top:10px;
 }
 
 `;
 
