import { Box, Typography } from "@mui/material";
import Post from "../Components/Post";
import {useQuery} from "@tanstack/react-query";

const api = "http://localhost:8800";


export default function Home() {
   const {data: posts, isLoading , error} = useQuery({
    queryKey: ["posts"],
    queryFn: async()=>{
     const token = localStorage.getItem("token");

      const res = await fetch(`${api}/posts`,{
        headers: {
            "Authorization": `Bearer ${token}` 
        }
    });
    // if (!res.ok) {
    //     const errorData = await res.json();
    //     throw new Error(errorData.message || "Unauthorized");
    // }
      return res.json()
    }
    
   })
   if (isLoading){
    return <Typography>is loading.........</Typography>
   }

   if (error){
    return <Typography>{error.message}</Typography>
   }

  return (
    <Box>
   {posts.map(post=>{
    return <Post key={post.id} post={post}/>
   })}
    </Box>
  );
}