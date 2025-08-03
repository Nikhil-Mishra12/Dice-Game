import React, { useEffect, useState } from 'react'
import styled from "styled-components"
import Usecontextapi from './Usecontextapi'

export default function Totalscore() {
  const{selectnumber,setselectnumber}=Usecontextapi()
  const{roledice,setroledice}=Usecontextapi()
  const{score,setscore}=Usecontextapi()
  

  useEffect(()=>{

    if(!selectnumber)return

if(selectnumber===roledice){
    setscore((prev)=>prev+roledice)
    
  }
  else{
    setscore((prev)=>prev-2)  
   
  }
  setselectnumber(undefined)
  
  },[roledice])
  
  return (
   <Scored>
        <h1>{score}</h1>
        <p>Total Score</p>
    </Scored>
  )
}
const Scored=styled.div`
h1{
font-size:80px;
}

p{
font-weight:500px;
font-size:24px;
}
`
