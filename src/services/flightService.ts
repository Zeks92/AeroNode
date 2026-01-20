import axiosInstance from '../api/axiosInstance';
import type { FlightLocation, Flight } from '../models/flight';

export const flightService = {
    searchLocations: async (keyword: string): Promise<FlightLocation[]> => {
  const response = await axiosInstance.get('/v1/reference-data/locations', {
    params: {
      subType: 'CITY,AIRPORT',
      keyword: keyword,
    },
  });

  const searchTerm = keyword.toLowerCase();
  return response.data.data.filter((loc: FlightLocation) => {
    const cityName = loc.address.cityName.toLowerCase();
    return cityName.includes(searchTerm);
  });
},

  searchFlights: async (params: {
    originCode: string;
    destinationCode: string;
    departureDate: string;
    adults: number;
  }): Promise<{ flights: Flight[]; airlines: any }> => {
    const response = await axiosInstance.get('/v2/shopping/flight-offers', {
      params: {
        originLocationCode: params.originCode,
        destinationLocationCode: params.destinationCode,
        departureDate: params.departureDate,
        adults: params.adults,
        max: 50,
      },
    });

    return {
      flights: response.data.data ?? [],
      airlines: response.data.dictionaries?.carriers ?? [],
    };
  },
};