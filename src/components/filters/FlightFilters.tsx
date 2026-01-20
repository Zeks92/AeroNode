import type { FC } from 'react';
import { 
  Box, 
  Typography, 
  Slider, 
  FormControl, 
  FormLabel, 
  RadioGroup, 
  FormControlLabel, 
  Radio, 
  Divider,
  Paper
} from '@mui/material';
import { useFlightStore } from '../../store/useFlightStore';
import { useState, useEffect } from 'react';

const FlightFilters: FC = () => {
  const { flights, applyFilters, filteredFlights } = useFlightStore();
  const maxPrice = flights.length > 0 
    ? Math.ceil(Math.max(...flights.map(f => parseFloat(f.price.total)))) 
    : 2000;
  const [price, setPrice] = useState<number>(maxPrice);
  const [stops, setStops] = useState<string>('all');
  useEffect(() => {
    setPrice(maxPrice);
  }, [maxPrice]);

  useEffect(() => {
    applyFilters({
      maxPrice: price,
      stops: stops === 'all' ? 'all' : Number(stops),
      airline: 'all'
    });
  }, [price, stops, applyFilters]);

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', bgcolor: '#f8fafc' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Filters</Typography>
        <Typography variant="caption" sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', px: 1, borderRadius: 1 }}>
          {filteredFlights.length} of {flights.length}
        </Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
          Max Price: {price} €
        </Typography>
        <Slider
          value={price}
          min={0}
          max={maxPrice}
          onChange={(_, newValue) => setPrice(newValue as number)}
          valueLabelDisplay="auto"
          sx={{ color: 'primary.main' }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
           <Typography variant="caption" color="text.secondary">0 €</Typography>
           <Typography variant="caption" color="text.secondary">{maxPrice} €</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      <FormControl component="fieldset">
        <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1, fontSize: '0.875rem', color: 'text.primary' }}>
          Stops
        </FormLabel>
        <RadioGroup value={stops} onChange={(e) => setStops(e.target.value)}>
          <FormControlLabel value="all" control={<Radio size="small" />} label="All flights" />
          <FormControlLabel value="0" control={<Radio size="small" />} label="Non-stop only" />
          <FormControlLabel value="1" control={<Radio size="small" />} label="1 stop max" />
        </RadioGroup>
      </FormControl>
    </Paper>
  );
};

export default FlightFilters;