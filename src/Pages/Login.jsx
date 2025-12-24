import { Alert, Box, Button, OutlinedInput, Typography } from "@mui/material";

export default function Login() {
  return (
    <Box>
      <Typography variant="h3">Login</Typography>
      <Alert severity="warning" sx={{mt:2}}>
        <Typography>Something went Wrong!</Typography>
      </Alert>
      <form>
        <OutlinedInput fullWidth placeholder="usernmae" sx={{ mt: 2 }} />
        <OutlinedInput fullWidth type="password" placeholder="password" sx={{ mt: 2 }} />
        <Button fullWidth type="submit" sx={{mt:2}} variant="contained">
            Login
            </Button>
      </form>
    </Box>
  );
}
