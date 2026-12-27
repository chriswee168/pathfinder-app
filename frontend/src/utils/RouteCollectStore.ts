import { create } from "zustand";
import type { RouteDetails } from "../components/RouteEntry";

interface RouteCollectState
{
    /** Contains all data for each route. */
    routeDataEntries: Record<string, RouteDetails>;
    /** Add new route to container. */
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => void;
    /** Delete route from container by name. */
    deleteRouteDataEntry: (name: string) => void;
}

// Store to contain route data entries state and setter.
export const useRouteCollectStore = create<RouteCollectState>()((set) => ({
    routeDataEntries: {},
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => 
        set(
            state => ({routeDataEntries: {...state.routeDataEntries, [name]: routeDataEntry}})
        ),
    deleteRouteDataEntry: (name: string) => 
        set(
            state => {
                const {[name]: _, ...otherEntries} = state.routeDataEntries;
                return {routeDataEntries: otherEntries}
            }
        )
    }))