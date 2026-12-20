import { create } from "zustand";
import type { RouteDetails } from "../components/RouteEntry";

interface RouteCollectState
{
    routeDataEntries: Map<string, RouteDetails>;
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => void;
}

// Store to contain route data entries state and setter.
export const useRouteCollectStore = create<RouteCollectState>()((set) => ({
    routeDataEntries: new Map<string, RouteDetails>(),
    addRouteDataEntry: (name, routeDataEntry) => 
        set(
            (state) => ({
                routeDataEntries: new Map(state.routeDataEntries).set(name, routeDataEntry)
            })
        )
    }));