import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import {
    Menu as MenuIcon,
    LightMode as LightModeICon,
    DarkMode as DarkModeIcon,
} from "@mui/icons-material";
import {useApp} from "../AppProvider";




export default function Header() {
    const {mode,setMode,setOpenDrawer} = useApp();
    

    return <AppBar position="static">
        <Toolbar>
            <IconButton onClick={()=>setOpenDrawer(true)}>
                <MenuIcon />
            </IconButton>
            <Typography sx={{flexGrow:1 , ml:4}}>
                Social-App
            </Typography>
            {mode === "dark"? <IconButton onClick={()=>setMode("light")}>
                <LightModeICon/>
            </IconButton> : 
            <IconButton onClick={()=>setMode("dark")}>
                <DarkModeIcon/>
                </IconButton>}
        </Toolbar>
    </AppBar>
}