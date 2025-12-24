import { Box, IconButton, OutlinedInput, Typography } from "@mui/material";
import Post from "../Components/Post";
import Comment from "../Components/Comment";
import { Send as AddCommentIcon } from "@mui/icons-material";

export default function Show() {
  return (
    <Box>
      <Post />

      <Box sx={{ my: 2 }}>
        <form>
          <OutlinedInput
            fullWidth
            placeholder="Comment..."
            endAdornment={
              <IconButton>
                <AddCommentIcon />
              </IconButton>
            }
          />
        </form>
      </Box>

      <Comment />
      <Comment />
    </Box>
  );
}
