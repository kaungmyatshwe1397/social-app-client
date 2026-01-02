import { Alert, Box, Button, OutlinedInput, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router";

const api ="http://localhost:8800";



export default function Register() {
    const [errorRegister, setErrorRegister] = useState(false);
    const navigate=useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const create = async(data) =>{
     const res = await fetch(`${api}/user`,{
      method: "POST",
      body:JSON.stringify(data),
      headers:{
        "Content-Type" :"application/json"
      }
     });

     if(!res.ok){
      setErrorRegister(true);
      return false;
     }

     navigate("/login")
  }

  

  return (
    <Box>
      <Typography variant="h2">Register</Typography>

      {errorRegister && <Alert>Something went wrong</Alert>}

      <form    onSubmit={handleSubmit(create)}>
        <OutlinedInput
          error={errors.name}
          fullWidth
          // required
          placeholder="name"
          sx={{ mt: 2 }}
          {...register("name", { required: true })}
        />
        {errors.name && <Typography color="error">name is required</Typography>}
        <OutlinedInput
          fullWidth
          // required
          placeholder="username"
          sx={{ mt: 2 }}
          {...register("username", { required: true })}
        />
        {errors.username && (
          <Typography color="error">username is required</Typography>
        )}
        <OutlinedInput
          fullWidth
          // required
          placeholder="password"
          type="password"
          sx={{ mt: 2 }}
          {...register("password", { required: true })}
        />
        {errors.password && (
          <Typography color="error">password is required</Typography>
        )}
        <OutlinedInput
          fullWidth
          placeholder="Bio"
          sx={{ mt: 2 }}
          {...register("bio")}
        />
        <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>
          Register
        </Button>
      </form>
    </Box>
  );
}
