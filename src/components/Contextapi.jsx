import {createContext,useState,useContext} from 'react'

 export  const Themecontext=createContext();

export default function Contextapi({children}) {
    
    const[selectnumber,setselectnumber]=useState(null)
    const[roledice,setroledice]=useState(1)
    const[error,seterror]=useState()
    const[score,setscore]=useState(0)
  return (
    <Themecontext.Provider
    value={{selectnumber,setselectnumber,roledice,setroledice,error,seterror,score,setscore}}>
       {children}
    </Themecontext.Provider>
  )
}
