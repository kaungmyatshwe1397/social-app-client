import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Divider
} from "@mui/material";
import {
  Home as HomeIcon,
  Person as PersonIcon,
  PersonAdd as RegisterIcon,
  Login as LoginIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { grey } from "@mui/material/colors";
import { useApp } from "../AppProvider";
import { useNavigate } from "react-router";

export default function AppDrawer() {
  const { openDrawer, setOpenDrawer,auth,setAuth} = useApp();
  const navigate = useNavigate();

  return (
    <Drawer
      open={openDrawer}
      onClick={() => setOpenDrawer(false)}
      onClose={() => setOpenDrawer(false)}
    >
      <Box sx={{ width: 250, height: 200, background: grey[500] }}>
        
      </Box>
      <List>
            <ListItem>
             <ListItemButton onClick={()=>navigate("/")}>
                   <ListItemIcon>
                    <HomeIcon/>
                </ListItemIcon>
                <ListItemText primary="Home"/>         
             </ListItemButton>
            </ListItem>
        </List>
        <Divider/>
        
            {auth && (<>
            <ListItem>
             <ListItemButton onClick={()=>navigate("/Profile")}>
                   <ListItemIcon>
                    <PersonIcon/>
                </ListItemIcon>
                <ListItemText primary="Profile"/>         
             </ListItemButton>
            </ListItem>
        
        
            <ListItem>
             <ListItemButton onClick={()=>setAuth(false)} >
                   <ListItemIcon> 
                    <LogoutIcon/>
                </ListItemIcon>
                <ListItemText primary="Logout"/>         
             </ListItemButton>
            </ListItem>
        
            </>)}
        
           {!auth && (
            <> 
            <ListItem>
             <ListItemButton onClick={()=>navigate("/login")}>
                   <ListItemIcon >
                    <LoginIcon/>
                </ListItemIcon>
                <ListItemText primary="Login"/>         
             </ListItemButton>
            </ListItem>
        
        
            <ListItem>
             <ListItemButton onClick={()=>navigate("/Register")}>
                   <ListItemIcon>
                    <RegisterIcon/>
                </ListItemIcon>
                <ListItemText primary="Register"/>         
             </ListItemButton>
            </ListItem>
            </>
           )}
        
    </Drawer>
  );
}
