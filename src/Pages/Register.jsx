import { Box, Button, OutlinedInput, Typography } from "@mui/material";

export default function Register() {
  return (
    <Box>
      <Typography variant="h2">Register</Typography>
      <form>
        <OutlinedInput 
        fullWidth 
        required 
        placeholder="name" 
        sx={{ mt: 2 }} 
        />
        <OutlinedInput
          fullWidth
          required
          placeholder="username"
          sx={{ mt: 2 }}
        />
        <OutlinedInput
          fullWidth
          required
          placeholder="password"
          type="password"
          sx={{ mt: 2 }}
        />
        <OutlinedInput
          fullWidth
          required
          placeholder="Bio"
          sx={{ mt: 2 }}
        />
        <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>
          Register
        </Button>
      </form>
    </Box>
  );
}
