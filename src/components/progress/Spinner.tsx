import { Box, CircularProgress, Typography } from "@mui/material";

const Spinner = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "300px",
        width: "100%",
      }}
    >
      <CircularProgress size={50} thickness={4} />
      <Typography sx={{ mt: 2, color: "text.secondary", fontWeight: 500 }}>
        Searching for best deals...
      </Typography>
    </Box>
  );
};

export default Spinner;
