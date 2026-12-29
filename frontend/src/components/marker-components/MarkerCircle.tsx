import { Circle } from "lucide-react";

/** Custom styled markers for route lines. */
export function MarkerCircle(
  {markerColour, focused}: {markerColour: string, focused: boolean}
)
{
  return (
    <Circle className={`w-5 h-5 ${markerColour} fill-current
    ring-4 ring-black/10 rounded-full ${!focused && "opacity-25" }`} />
  )
}