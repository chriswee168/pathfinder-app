import { ErrorIcon, PathfindCompleteIcon, PathfindPendingIcon } from "../components/notes-components/NotesIcons";
import { useNoteStore } from "./NotificationsStore";

/** Helper function for adding notes. */
export function addNoteHelper(
    name: string, 
    message: string, 
    icon: React.ReactNode
)
{
    const addNote = useNoteStore.getState().addNote;
    const startCountdown = useNoteStore.getState().startCountdown;

    // Add note and immediately trigger countdown to deletion.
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
                icon: <ErrorIcon/>,
                message: failedHeading + ": Route does not exist"
            },
            {
                icon: <ErrorIcon/>,
                message: failedHeading + ": Backend API connection failed"
            },
        ], 0
    )
}