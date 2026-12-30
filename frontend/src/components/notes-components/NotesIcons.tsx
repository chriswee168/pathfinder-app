import { Check, LoaderCircle, X } from "lucide-react";

/** Loading circle for pending. */
export function PathfindPendingIcon()
{
  return (
    <LoaderCircle className="text-gray-700 animate-spin" strokeWidth={4} strokeLinecap="butt" strokeLinejoin="miter" />
  )
}

/** Green check for route calculated. */
export function PathfindCompleteIcon()
{
  return (
    <Check className="text-green-500" strokeWidth={4} strokeLinecap="butt" strokeLinejoin="miter" />
  )
}

/** Red cross if pathfinding failed. */
export function PathfindFailedIcon()
{
  return (
    <X className="text-red-600" strokeWidth={4} strokeLinecap="butt" strokeLinejoin="miter" />
  )
}