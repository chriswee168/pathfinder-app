// Define base URL from env variable. 
// Fall back to localhost if env variable isn't defined.
const localhostURL: string = "http://127.0.0.1";
const localhostPort: number = 8000;
export const BASE_URL = import.meta.env.VITE_BASE_URL ?? `${localhostURL}:${localhostPort}`;

// All API endpoints.
export const API_ENDPOINTS = {
    // Calculate the shortest path between two lat/long coordinates 
    // using A* search algorithm.
    calc_route_v1: "/api/v1/route"
} as const;