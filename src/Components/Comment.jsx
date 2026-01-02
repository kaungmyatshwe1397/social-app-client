
import { Avatar, Box,Typography } from "@mui/material";
import { blue } from "@mui/material/colors";

export default function Comment({comment}){
    return <Box sx={{p:2 , border:"1px solid "}}>
        <Box sx={{display:"flex", gap: 2}}>  
            <Avatar sx={{width:50, height:50, bgcolor:blue[500]}}/>
        <Box>
            <Typography>{comment.user.name}</Typography>
            <Typography color="success">{comment.createdAt}</Typography>
            <Typography sx={{mt:1}}>
                {comment.content}
            </Typography>
        </Box>
        </Box>
    </Box>
}