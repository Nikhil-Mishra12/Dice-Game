import React, { useState } from 'react'
import styled from 'styled-components'
import Usecontextapi from './Usecontextapi'

export default function Numberselector() {
   const{selectnumber,setselectnumber}=Usecontextapi()
    const a=[1,2,3,4,5,6]
    const{error,seterror}=Usecontextapi()
   
  return (
    <>
    <Numberselectorcontainer>
      <p className='error'>{error}</p>
    <div className='cont'>
      
        {a.map((value,index) =>(
          <Box 
        isselected={value===selectnumber}
        onClick={()=>{
          setselectnumber(value)
          seterror('')
        }
        }
        key={index}>
          {value}
          </Box>
        ))}
    </div>
    <p>Select Number</p>
    </Numberselectorcontainer>
    </>
    
  )
}

const Numberselectorcontainer=styled.div`
display:flex;
flex-direction:column;
align-item:end;

.cont{
display:flex;
gap:24px;
}

.error{
color:red;
}
p{

font-weight:bold;
font-size:20px;
}
`

const Box=styled.div`
height:40px;
width:40px;
border:1px solid black;
display:grid;
place-items:center;
font-size:24px;
font-weight:700;
background-color:${(props)=>(props.isselected ?"black" : "white")};
color:${(props)=>(!props.isselected ?"black" : "white")};

`
