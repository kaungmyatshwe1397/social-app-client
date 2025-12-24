import {
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  IconButton,
  Typography,
} from "@mui/material";
import { green } from "@mui/material/colors";
import {
  FavoriteBorderOutlined as LikeIcon,
  ChatBubbleOutlineOutlined as CommentIcon,
} from "@mui/icons-material";
import { useNavigate} from "react-router";


export default function Post() {
    const navigate = useNavigate();
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar sx={{ width: 64, height: 64, bgcolor: green[500] }} />
          <Box onClick={()=>navigate("/Show")} > 
            <Typography>Alice</Typography>
            <Typography color="success">a few seonnds ago</Typography>
            <Typography sx={{ mt: 2 }} >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              sunt, sit, reiciendis architecto blanditiis culpa odit tempore est
              atque fuga nulla quaerat? Dolor deleniti accusantium eos ipsa
              soluta id labore.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 1 }}>

          <ButtonGroup>
            <IconButton>
              <LikeIcon color="success" />
            </IconButton>
            <Button size="sm" variant="text">
              10
            </Button>
          </ButtonGroup>

          <ButtonGroup>
            <IconButton>
              <CommentIcon color="success" />
            </IconButton>
            <Button size="sm" variant="text">
              3
            </Button>

          </ButtonGroup>
        </Box>
      </CardContent>
    </Card>
  );
}
