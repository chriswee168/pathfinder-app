import { create } from "zustand";
import type { RouteDetails } from "../components/RouteEntry";

interface RouteCollectState
{
    /** Contains all data for each route. */
    routeDataEntries: Record<string, RouteDetails>;
    /** Includes names of all route entries that are selected by user.
     * Route entries are selected when expanded. */
    selectedRouteNames: Record<string, boolean>
    
    /** Add new route to routeDataEntries. */
    addRouteDataEntry: (name: string, routeDataEntry: RouteDetails) => void;
    /** Delete route from routeDataEntries by name. */
    deleteRouteDataEntry: (name: string) => void;

    /** Add route name to selectedRouteNames. */
    addSelectedRouteName: (name: string) => void;
    /** Remove selected route name from selectedRouteNames. */
    deleteSelectedRouteName: (name: string) => void;
}

// Store to contain route data entries state and setter.
export const useRouteCollectStore = create<RouteCollectState>()((set) => ({
    routeDataEntries: {},
    selectedRouteNames: {},
    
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
        ),
    addSelectedRouteName: (name: string) => 
        set(
            state => ({selectedRouteNames: {...state.selectedRouteNames, [name]: true}})
        ),
    deleteSelectedRouteName: (name: string) =>
        set(
            state => {
                const {[name]: _, ...otherEntries} = state.selectedRouteNames;
                return {selectedRouteNames: otherEntries}
            }
        )
    }))