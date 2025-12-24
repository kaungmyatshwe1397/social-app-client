
import { Avatar, Box,Typography } from "@mui/material";
import { blue } from "@mui/material/colors";

export default function Comment(){
    return <Box sx={{p:2 , border:"1px solid "}}>
        <Box sx={{display:"flex", gap: 2}}>  
            <Avatar sx={{width:50, height:50, bgcolor:blue[500]}}/>
        <Box>
            <Typography>Bob</Typography>
            <Typography color="success">a few seconds ago</Typography>
            <Typography sx={{mt:1}}>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. In sed debitis, ratione temporibus saepe autem incidunt sapiente velit explicabo quod numquam. Maiores enim qui nostrum?
            </Typography>
        </Box>
        </Box>
    </Box>
}