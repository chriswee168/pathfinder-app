import { PathfindCompleteIcon, PathfindFailedIcon, PathfindPendingIcon } from "../components/notes-components/NotesIcons";
import { useNoteStore } from "./NotificationsStore";

/** Helper function for adding notes to indicate user has selected locations on the map. */
export function addMarkerNote(
    name: string, 
    message: string, 
    icon: React.ReactNode
)
{
    const addNote = useNoteStore.getState().addNote;
    const startCountdown = useNoteStore.getState().startCountdown;

    // Add marker note and immediately trigger countdown to deletion.
    addNote(name, [{
        icon: icon,
        message: message}
    ], 0);
    startCountdown(name);
}

/** Function for adding note to indicate pathfinding status. */
export function addPathfindNote(name: string)
{
    const addNote = useNoteStore.getState().addNote;
    const failedHeading: string = "Failed to calculate route";

    addNote(
        name,
        [
            {
                icon: <PathfindPendingIcon/>,
                message: "Calculating shortest route..."
            },
            {
                icon: <PathfindCompleteIcon/>,
                message: "Calculated shortest route"
            },
            {
                icon: <PathfindFailedIcon/>,
                message: failedHeading + ": Route does not exist"
            },
            {
                icon: <PathfindFailedIcon/>,
                message: failedHeading + ": Backend API connection failed"
            },
        ], 0
    )
}