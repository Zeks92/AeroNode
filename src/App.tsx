import { ThemeProvider, CssBaseline, Box, Container } from "@mui/material";
import { theme } from "./theme";
import { useFlightStore } from "./store/useFlightStore";
import Header from "./components/layout/Header";
import SearchForm from "./components/search/SearchForm";
import FlightFilters from "./components/filters/FlightFilters";
import ResultsSection from "./components/results/ResultsSection";
import Footer from "./components/layout/Footer";


function App() {
  const { isInitial, flights, isLoading } = useFlightStore();
  const showFilterMenu = !isInitial && !isLoading && flights.length > 0;
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          bgcolor: "#f1f5f9",
        }}
      >
        <Header />
        <Box component="main" sx={{ flexGrow: 1, py: { xs: 2, md: 4 } }}>
          <Container maxWidth="lg">
            <SearchForm />
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: showFilterMenu ? 4 : 0,
                mt: 4,
              }}
            >
              {showFilterMenu && (
                <Box sx={{ width: { xs: "100%", md: "280px" }, flexShrink: 0 }}>
                  <FlightFilters />
                </Box>
              )}
              <Box sx={{ flexGrow: 1 }}>
                <ResultsSection />
              </Box>
            </Box>
          </Container>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
