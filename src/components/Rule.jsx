import React from 'react'
import styled from 'styled-components'

export default function Rule() {
  return (
    <Rules>
        <h2>How to play Dice game</h2>
        <div className="content">
            <p>Select any Number</p>
            <p>Click on Dice image</p>
            <p>
            After click on dice if selected number is equal to dice number you will get same point as dice
        </p>
        <p>if you get wrong guess than 2 point will deducted</p></div>
    </Rules>
  )
}

const Rules=styled.div`
background-color:#fbf1f1;
padding:20px;
max-width:700px;
margin:auto;
margin-top:10px;
border-radius:10px;
h2{
font-size:24px;
};
.content{
margin-top:24px;
};


`;
