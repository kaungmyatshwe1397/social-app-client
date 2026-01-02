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


export default function Post({post}) {
    const navigate = useNavigate();
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar sx={{ width: 64, height: 64, bgcolor: green[500] }} />
          <Box onClick={()=>navigate(`/show/${post.id}`)} > 
            <Typography>{post.user.name}</Typography>
            <Typography color="success">{post.createdAT}</Typography>
            <Typography sx={{ mt: 2 }} >
            {post.content}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 1 }}>

          <ButtonGroup>
            <IconButton>
              <LikeIcon color="success" />
            </IconButton>
            <Button size="sm" variant="text">
              0
            </Button>
          </ButtonGroup>

          <ButtonGroup>
            <IconButton>
              <CommentIcon color="success" />
            </IconButton>
            <Button size="sm" variant="text">
              {post.comments? post.comments.length : 0}
            </Button>

          </ButtonGroup>
        </Box>
      </CardContent>
    </Card>
  );
}
