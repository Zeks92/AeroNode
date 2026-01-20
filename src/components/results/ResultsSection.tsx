import type { FC } from "react";
import { Box, Typography, Paper, Stack } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useFlightStore } from "../../store/useFlightStore";
import FlightCard from "./FlightCard";
import Welcome from "../layout/Welcome";
import Spinner from "../progress/Spinner";
import NoResults from "../layout/NoResults";


const ResultsSection: FC = () => {
  const { filteredFlights, isLoading, error, airlines, isInitial } =
    useFlightStore();

    if (isLoading) {
  return <Spinner/>
}
  if (isInitial) {
    return <Welcome/>
  }

  if (error) {
    return (
      <Box sx={{ mt: 4, color: "error.main", textAlign: "center" }}>
        <Typography>{error}</Typography>
      </Box>
    );
  }

  if (!isLoading && filteredFlights.length === 0) {
    return <NoResults/>
  }

  const chartData = filteredFlights.slice(0, 50).map((flight, index) => ({
    name: `Flight ${index + 1}`,
    price: parseFloat(flight.price.total),
  }));

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 3 },
          mb: 4,
          borderRadius: 3,
          border: "1px solid #e2e8f0",
        }}
      >
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Price Trend (EUR)
        </Typography>
        <Box sx={{ width: "100%", height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" hide />
              <YAxis hide domain={["auto", "auto"]} />
              <Tooltip
                cursor={{ fill: "#f1f5f9" }}
                formatter={(value: any) => [`${value} €`, "Price"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />
              <Bar dataKey="price" radius={[6, 6, 6, 6]} barSize={30}>
                {chartData.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? "#2563eb" : "#cbd5e1"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      <Typography
        variant="subtitle1"
        sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}
      >
        Flights found: {filteredFlights.length}
      </Typography>

      <Stack spacing={2}>
        {filteredFlights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            airlineName={
              airlines[flight.validatingAirlineCodes[0]] ||
              flight.validatingAirlineCodes[0]
            }
          />
        ))}
      </Stack>
    </Box>
  );
};

export default ResultsSection;
