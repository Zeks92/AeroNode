export interface FlightLocation {
  id: string;
  name: string;
  iataCode: string;
  address: {
    cityName: string;
    countryName: string;
  };
}

export interface AirlineMap {
  [key: string]: string;
}

export interface Flight {
  id: string;
  itineraries: any[];
  price: {
    total: string;
    currency: string;
  };
  validatingAirlineCodes: string[];
  numberOfBookableSeats: number;
}

export interface FlightProps {
  flight: Flight;
  airlineName: string;
}