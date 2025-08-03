import { useContext } from "react"
import Contextapi from "./Contextapi"
import { Themecontext } from "./Contextapi"

export default function Usecontextapi() {
  return  useContext(Themecontext);
  }
