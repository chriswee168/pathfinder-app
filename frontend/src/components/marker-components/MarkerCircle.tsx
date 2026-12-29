import { Circle } from "lucide-react";

/** Custom styled markers for route lines. */
export function MarkerCircle(
  {markerColour, ringColour, focused}: {markerColour: string, ringColour: string, focused: boolean}
)
{
  return (
    <Circle className={`w-5 h-5 ${markerColour} fill-current
    ring-4 ${ringColour} rounded-full ${!focused && "opacity-25" }`} />
  )
}