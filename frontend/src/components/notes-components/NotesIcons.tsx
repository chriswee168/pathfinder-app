import { Check, LoaderCircle, X } from "lucide-react";

/** Loading circle for pending. */
export function PathfindPending()
{
  return (
    <LoaderCircle className="animate-spin" />
  )
}

/** Green check for route calculated. */
export function PathfindComplete()
{
  return (
    <Check className="text-green-500" strokeLinecap="butt" strokeLinejoin="miter" />
  )
}

/** Red cross if pathfinding failed. */
export function PathfindFailed()
{
  return (
    <X className="text-red-600" strokeLinecap="butt" strokeLinejoin="miter" />
  )
}