import { useNoteStore } from "../../utils/NotificationsStore";
import { Note } from "./Notes";

/** Component to contain list of all notifications (notes). */
export function NoteList()
{
  const noteList = useNoteStore(state => state.notes);
  const statusIdxs = useNoteStore(state => state.noteStatusIdxs);

  return (
    <div className="absolute border flex flex-col gap-2 justify-center items-center 
    h-35 w-100 z-20 left-1/2 -translate-x-1/2 pointer-events-none">
      {
        Object.entries(noteList).map(([name, noteStatuses]) =>
          <Note key={name} noteStatus={noteStatuses[statusIdxs[name]]} />
        )
      }
    </div>
  )
}