import { useState } from "react"
import Gameplay from "./components/Gameplay"
import Startgame from "./components/Startgame"
import Contextapi from "./components/Contextapi"
import { GlobalStyle } from "./components/GlobalStyle"


// const reverse=()=>{
//   settoggle((prev)=>!prev)
// }


export default function App() {
  const[toggle,settoggle]=useState(false)
 // console.log(toggle)
  return (<>
   <GlobalStyle />
  <Contextapi>
   
       {
    toggle ? <Gameplay/> : <Startgame settoggle={settoggle}/>
  }
   
   
  </Contextapi>
   
  
  </>
   
  )
}
