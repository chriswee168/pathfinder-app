import { create } from "zustand";

interface RouteListState
{
    routeList: React.JSX.Element[];
    addToRouteList: (routeEntry: React.JSX.Element) => void;
}

// Store to contain route list state and setter.
export const useRouteListStore = create<RouteListState>()((set) => ({
    routeList: [],
    addToRouteList: (routeEntry) => 
        set(
            (state) => ({
                routeList: [...state.routeList, routeEntry]
            })
        )
    }));