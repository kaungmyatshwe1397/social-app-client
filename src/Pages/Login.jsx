import { Alert, Box, Button, OutlinedInput, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useApp } from "../AppProvider";
import { useNavigate } from "react-router";

const api ="http://localhost:8800";

export default function Login() {
   const {setAuth} = useApp();
   const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const [loginError, setLoginError] = useState(false);

  const userLogin = async data =>{
   const res= await fetch (`${api}/user/login`,{
      method: "POST",
      body: JSON.stringify(data),
      headers:{
       "Content-Type" : "application/json"
      }
    })
    if(!res.ok) {
       setLoginError(true);
       return false
    }
    const {user,token} =await res.json();
    setAuth(user);
    localStorage.setItem("token", token);
    navigate("/");
  } 
  

  return (
    <Box>
      <Typography variant="h3">Login</Typography>

      {loginError && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          <Typography>Something went Wrong!</Typography>
        </Alert>
      )}

      <form onSubmit={handleSubmit(userLogin)}>
        <OutlinedInput
          error={errors.username}
          fullWidth
          placeholder="usernmae"
          sx={{ mt: 2 }}
          {...register("username", { required: true })}
        />
        {errors.username && (
          <Typography color="error"> username is required</Typography>
        )}
        <OutlinedInput
          error={errors.password}
          fullWidth
          type="password"
          placeholder="password"
          sx={{ mt: 2 }}
          {...register("password", { required: true })}
        />
        {errors.password && (
          <Typography color="error">password is required</Typography>
        )}
        <Button fullWidth type="submit" sx={{ mt: 2 }} variant="contained">
          Login
        </Button>
      </form>
    </Box>
  );
}
