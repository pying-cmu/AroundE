import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { Box, Card, CardContent, CardMedia, IconButton, Typography } from "@mui/material";

export default function Product({ product, onDelete }) {
  return (
    <Card
      sx={{
        width: 300,
        borderRadius: 2,
        position: "relative",
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        transition: "transform 120ms ease, box-shadow 120ms ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 3,
          cursor: "pointer",
        },
        // hover 才显示删除按钮
        "&:hover .deleteBtn": {
          opacity: 1,
          pointerEvents: "auto",
        },
      }}
    >
      <IconButton
        className="deleteBtn"
        size="small"
        onClick={(e) => {
          e.stopPropagation(); // 避免触发卡片点击（如果你后面加 onClick）
          onDelete?.();
        }}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          bgcolor: "rgba(255,255,255,0.9)",
          border: "1px solid",
          borderColor: "divider",
          opacity: 0,
          pointerEvents: "none",
          transition: "opacity 120ms ease",
          "&:hover": { bgcolor: "rgba(255,255,255,1)" },
        }}
        aria-label="delete"
      >
        <DeleteOutlineIcon sx={{ color: "error.main" }} />
      </IconButton>

      <CardMedia
        component="img"
        height="150"
        image={product.imageUrl}
        alt={product.name}
      />

      <CardContent sx={{ textAlign: "left" }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {product.name}
        </Typography>

        <Box sx={{ mt: 1 }}>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            ${product.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.description}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
