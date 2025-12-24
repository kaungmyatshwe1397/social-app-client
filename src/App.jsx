
import { Container } from "@mui/material"
import AppDrawer from "./Components/AppDrawer"
import Header from "./Components/Header"
import Home from "./Pages/Home"
import { Outlet } from "react-router"


export default function App(){
  return <>
  <Header/>
  <AppDrawer/>
  <Container maxWidth="sm" sx={{mt:4,pb:4}}>
   <Outlet/>
  </Container>
  
  </>
}
