import type { FC } from 'react';
import { Card, CardContent, Typography, Box, Stack } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import type { FlightProps } from '../../models/flight';
import { formatTime, formatDuration } from '../../utils/formatters';

const FlightCard: FC<FlightProps> = ({ flight, airlineName }) => {
  const itinerary = flight.itineraries[0];
  const segment = itinerary.segments[0];
  const lastSegment = itinerary.segments[itinerary.segments.length - 1];

  return (
    <Card 
      variant="outlined" 
      sx={{ 
        borderRadius: 3, 
        mb: 2, 
        transition: '0.2s', 
        '&:hover': { 
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)', 
          borderColor: 'primary.main' 
        } 
      }}
    >
      <CardContent>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' }, 
          alignItems: 'center', 
          gap: 3 
        }}>
          
          <Box sx={{ width: { xs: '100%', md: '20%' }, textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
              {airlineName}
            </Typography>
            <Typography variant="h5" color="primary.main" sx={{ fontWeight: 800 }}>
              {flight.price.total} <Box component="span" sx={{ fontSize: '0.6em' }}>{flight.price.currency}</Box>
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, width: { xs: '100%', md: '60%' } }}>
            <Stack direction="row" alignItems="center" spacing={2} justifyContent="center">
              <Box sx={{ textAlign: 'right', minWidth: 70 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {formatTime(segment.departure.at)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {segment.departure.iataCode}
                </Typography>
              </Box>

              <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', px: 2, maxWidth: 250 }}>
                <Typography variant="caption" color="text.secondary">
                  {formatDuration(itinerary.duration)}
                </Typography>
                <Box sx={{ width: '100%', height: '1px', bgcolor: 'divider', position: 'relative', my: 1.5 }}>
                  <FlightTakeoffIcon 
                    sx={{ 
                      position: 'absolute', 
                      top: '50%', 
                      left: '50%', 
                      transform: 'translate(-50%, -50%)', 
                      fontSize: 16, 
                      color: 'primary.light',
                      bgcolor: 'background.paper',
                      px: 0.5
                    }} 
                  />
                </Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: itinerary.segments.length > 1 ? 'warning.main' : 'success.main' }}>
                  {itinerary.segments.length === 1 ? 'Direct' : `${itinerary.segments.length - 1} stop(s)`}
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'left', minWidth: 70 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {formatTime(lastSegment.arrival.at)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {lastSegment.arrival.iataCode}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Box sx={{ width: { xs: '100%', md: '20%' }, textAlign: { xs: 'center', md: 'right' } }}>
             <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                <Box component="span" sx={{ color: flight.numberOfBookableSeats < 3 ? 'error.main' : 'success.main', fontWeight: 700 }}>
                  {flight.numberOfBookableSeats}
                </Box> seats left
             </Typography>
          </Box>

        </Box>
      </CardContent>
    </Card>
  );
};

export default FlightCard;