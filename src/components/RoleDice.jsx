
import styled from 'styled-components'
import Usecontextapi from './Usecontextapi'

export default function RoleDice() {
    const{roledice,setroledice}=Usecontextapi()
    const{selectnumber,}=Usecontextapi()
    //console.log(roledice)
    const{seterror}=Usecontextapi()

    const randomnumber=(max,min)=>{
      if(!selectnumber){
        seterror("You have not selected any number")
        return
      }
        

        setroledice(Math.floor(Math.random()*(max-min)+min))
    }
  return (<>
<Dicecontainer>
    <div className='dice'onClick={()=>randomnumber(1,7)}>
        <img src={`/images/dice_${roledice}.png`} alt="role-dice" />
        </div>
        <p>Click on Dice to roll</p>
    </Dicecontainer>
  
    
  </>
    
  )
}
const Dicecontainer=styled.div`
display:flex;
flex-direction:column;
margin-top:48px;
align-items:center;

p{
font-size:20px;
}

.dice{
cursor:pointer;
 }

.dice img{
max-height:150px;
width:auto;
}
`

