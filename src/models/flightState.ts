import type { Flight } from "./flight";

export interface FlightState {
  flights: Flight[];
  airlines: Record<string, string>;
  isLoading: boolean;
  error: string | null;
  isInitial: boolean;
  filteredFlights: Flight[];
  setFlights: (flights: Flight[], airlines: Record<string, string>) => void;
  setLoading: (status: boolean) => void;
  setError: (message: string | null) => void;
  applyFilters: (criteria: { maxPrice: number; stops: number | string; airline: string }) => void;
}