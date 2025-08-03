import styled from "styled-components"
import { Button } from "../styledcomponents/Button";

export default function Startgame({settoggle}) {
  return (
    <Container>
        <div>
<img src="./images/dices.png" alt="" />
        </div>
        <div className="content">
        <h1>Dice Game</h1>
        <Button  onClick={()=>settoggle(true)}>Play Now</Button>
        </div>
       
    </Container>
  )
};

const Container=styled.div`
max-width:1180px;
display:flex;
margin:0 auto;
align-items:center;
justify-content:space-between;
height:100vh;

.content{
h1{
font-size:96px;
white-space:nowrap;


}}
`;

