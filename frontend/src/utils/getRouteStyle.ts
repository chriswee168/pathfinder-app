import type { LayerProps } from "react-map-gl/maplibre";

/** Get Layer styling for route line and border. */
export function getRouteStyle(
    idStr: string, 
    /** Line colour. */
    colour: string,
    /** Controls opacity of line. */
    focused: boolean,
    /** Used to control opacity of the route line border. */
    showLabel: boolean
)
{     
    // Define style of route line.
    const routeStyle: LayerProps = {
        id: idStr,
        type: "line",
        paint: {
            'line-color': colour,
            'line-opacity': focused ? 1.0 : 0.25,
            'line-width': 5
        },
        layout: {
          "line-join": 'round',
          'line-cap': 'round',
        }
    };

    // Define style of route line border.
    const routeBorderStyle: LayerProps = {
        id: `${idStr}_border`,
        type: "line",
        paint: {
            'line-color': showLabel ? "#00000080" : "#0000001A",
            'line-opacity': focused ? 1.0 : 0.25,
            'line-width': 10
        },
        layout: {
          "line-join": 'round',
          'line-cap': 'round',
        }
    };

    return [routeStyle, routeBorderStyle]
}