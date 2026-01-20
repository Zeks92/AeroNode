import { Box, Typography } from "@mui/material";

const NoResults = () => {
  return (
    <Box
      sx={{
        mt: 8,
        textAlign: "center",
        p: 6,
        bgcolor: "background.paper",
        borderRadius: 4,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
        No flights found ✈️
      </Typography>
      <Typography color="text.secondary">
        We couldn't find any flights for this route on the selected date. Try
        picking a different day or nearby airports.
      </Typography>
    </Box>
  );
};

export default NoResults;
