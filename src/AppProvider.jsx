import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { createContext, useContext, useState ,useMemo, useEffect} from 'react';

 const Appcontext = createContext();

 export function useApp(){
    return useContext(Appcontext);
 }


export default function AppProvider ({children}){

    const [mode,setMode] = useState("dark");
    const [openDrawer, setOpenDrawer] = useState(false);
    const [auth,setAuth] = useState(false);

    useEffect(()=>{
        const api ="http://localhost:8800"
        const token = localStorage.getItem('token');
        if (token) {
            fetch(`${api}/user/verify` , {
            headers: {
                Authorization: `Bearer${token}`
            }
            }).then( async res => {
                if (res.ok) {
                const user = await res.json();
                setAuth(user);
            } else {
                localStorage.removeItem("token");
            }
            })
        }

    },[]);
 

    const theme = useMemo(()=>{
        return createTheme({
  palette: {mode},
})
    } , [mode]);

    return (
        <Appcontext value={{mode,setMode,openDrawer,setOpenDrawer,auth,setAuth}}> 
            <ThemeProvider theme={theme}>
            {children}
            <CssBaseline/>
        </ThemeProvider>
    
        </Appcontext>
        )
}