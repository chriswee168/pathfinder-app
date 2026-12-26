import { create } from "zustand";
import type { RouteDetails } from "../components/RouteEntry";

interface RouteCollectState
{
    /** Contains all data for each route. */
    routeDataEntries: Map<string, RouteDetails>;
    /** Add new route to container. */
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => void;
    /** Delete route from container by name. */
    deleteRouteDataEntry: (name: string) => void;
}

// Store to contain route data entries state and setter.
export const useRouteCollectStore = create<RouteCollectState>()((set) => ({
    routeDataEntries: new Map<string, RouteDetails>(),
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => 
        set(
            state => ({
                routeDataEntries: new Map(state.routeDataEntries).set(name, routeDataEntry)
            })
        ),
    deleteRouteDataEntry: (name: string) => 
        set(
            state => {
                state.routeDataEntries.delete(name);
                return {routeDataEntries: new Map(state.routeDataEntries)}
            }
        )
    }));