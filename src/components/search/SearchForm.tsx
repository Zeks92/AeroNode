import { useMemo, useState } from "react";
import {
  Button,
  Paper,
  Stack,
  TextField,
  Autocomplete,
  CircularProgress,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import SearchIcon from "@mui/icons-material/Search";
import { flightService } from "../../services/flightService";
import { useFlightStore } from "../../store/useFlightStore";
import type { FlightLocation } from "../../models/flight";
import { debounce } from "../../hooks/useDebounce";

const SearchForm = () => {
  const [originOptions, setOriginOptions] = useState<FlightLocation[]>([]);
  const [destOptions, setDestOptions] = useState<FlightLocation[]>([]);
  const [loadingOrigin, setLoadingOrigin] = useState(false);
  const [loadingDest, setLoadingDest] = useState(false);
  const [departureDate, setDepartureDate] = useState<Date | null>(new Date());
  const [origin, setOrigin] = useState<FlightLocation | null>(null);
  const [destination, setDestination] = useState<FlightLocation | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const { setFlights, setLoading, setError } = useFlightStore();

  const handleSearch = async () => {
    if (!origin || !destination || !departureDate) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setError(null);
    setFlights([], {});
    setLoading(true);
    try {
      const data = await flightService.searchFlights({
        originCode: origin.iataCode,
        destinationCode: destination.iataCode,
        departureDate: departureDate.toISOString().split("T")[0],
        adults: 1,
      });
      if (!data.flights || data.flights.length === 0) {
        setError(null);
        setFlights([], {});
      } else {
        setFlights(data.flights, data.airlines);
      }
    } catch (err) {
      setError("Flight search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const debouncedOriginSearch = useMemo(
    () =>
      debounce(async (val: string) => {
        if (val.length < 2) {
          setOriginOptions([]);
          return;
        }
        setOriginOptions([]);
        setLoadingOrigin(true);
        try {
          const res = await flightService.searchLocations(val);
          setOriginOptions(res || []);
        } catch (err) {
          console.error("Origin search error:", err);
        } finally {
          setLoadingOrigin(false);
        }
      }, 500),
    [],
  );

  const debouncedDestSearch = useMemo(
    () =>
      debounce(async (val: string) => {
        if (val.length < 2) {
          setDestOptions([]);
          return;
        }
        setDestOptions([]);
        setLoadingDest(true);
        try {
          const res = await flightService.searchLocations(val);
          setDestOptions(res);
        } catch (err) {
          console.error("Dest search error:", err);
        } finally {
          setLoadingDest(false);
        }
      }, 500),
    [],
  );

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems="center"
        >
          <Autocomplete
            sx={{ width: "100%" }}
            options={originOptions}
            filterOptions={(x) => x}
            getOptionLabel={(opt) => {
              if (typeof opt === "string") return opt;
              return `${opt.address?.cityName || ""} (${opt.iataCode})`;
            }}
            autoComplete={false}
            includeInputInList={false}
            isOptionEqualToValue={(option, value) =>
              option.iataCode === value.iataCode
            }
            loading={loadingOrigin}
            noOptionsText="Type at least 2 chars to find cities..."
            openOnFocus={false}
            onChange={(_, val) => setOrigin(val as any)}
            onInputChange={(_, val) => debouncedOriginSearch(val)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Origin"
                error={showErrors && !origin}
                helperText={
                  showErrors && !origin ? "Please select origin city" : ""
                }
                placeholder="e.g. London"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loadingOrigin ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
          />

          <Autocomplete
            sx={{ width: "100%" }}
            options={destOptions}
            filterOptions={(x) => x}
            getOptionLabel={(opt) => {
              if (typeof opt === "string") return opt;
              return `${opt.address?.cityName || ""} (${opt.iataCode})`;
            }}
            autoComplete={false}
            includeInputInList={false}
            isOptionEqualToValue={(option, value) =>
              option.iataCode === value.iataCode
            }
            loading={loadingDest}
            noOptionsText="Type at least 2 chars to find cities..."
            onChange={(_, val) => setDestination(val as any)}
            onInputChange={(_, val) => debouncedDestSearch(val)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Destination"
                error={showErrors && !destination}
                helperText={
                  showErrors && !destination
                    ? "Please select destination city"
                    : ""
                }
                placeholder="e.g. Paris"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loadingDest ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
          />

          <DatePicker
            disablePast={true}
            label="Date"
            value={departureDate}
            onChange={(newValue) => setDepartureDate(newValue)}
            sx={{ width: "100%" }}
          />

          <Button
            variant="contained"
            size="large"
            sx={{
              height: 56,
              minWidth: 150,
              width: { xs: "100%", md: "auto" },
            }}
            startIcon={<SearchIcon />}
            onClick={handleSearch}
          >
            Search
          </Button>
        </Stack>
      </Paper>
    </LocalizationProvider>
  );
};

export default SearchForm;
