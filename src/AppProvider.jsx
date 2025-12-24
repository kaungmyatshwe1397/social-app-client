import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { createContext, useContext, useState ,useMemo} from 'react';

 const Appcontext = createContext();

 export function useApp(){
    return useContext(Appcontext);
 }


export default function AppProvider ({children}){

    const [mode,setMode] = useState("dark");
    const [openDrawer, setOpenDrawer] = useState(false);
    const [auth,setAuth] = useState(false);
 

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