import { Box, Typography } from "@mui/material";

const Welcome = () => {
  return (
    <Box
      sx={{
        mt: 8,
        textAlign: "center",
        p: 4,
        borderRadius: 4,
        bgcolor: "background.paper",
        border: "2px dashed #e2e8f0",
      }}
    >
      <Typography
        variant="h5"
        sx={{ fontWeight: 700, mb: 1, color: "primary.main" }}
      >
        Ready for your next trip?
      </Typography>
      <Typography color="text.secondary">
        Enter your origin and destination cities above to find the best flight
        deals.
      </Typography>
    </Box>
  );
};

export default Welcome;
