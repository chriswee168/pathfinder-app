import { create } from "zustand";

type RouteDataEntry = 
{
    
}

interface RouteCollectState
{
    routeDataEntries: Map<string, RouteDataEntry>;
    addRouteDataEntry: (name: string, routeDataEntry: RouteDataEntry) => void;
}

// Store to contain route data entries state and setter.
export const useRouteCollectStore = create<RouteCollectState>()((set) => ({
    routeDataEntries: new Map<string, RouteDataEntry>(),
    addRouteDataEntry: (name, routeDataEntry) => 
        set(
            (state) => ({
                routeDataEntries: new Map(state.routeDataEntries).set(name, routeDataEntry)
            })
        )
    }));