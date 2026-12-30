import { useNoteStore } from "../../utils/NotificationsStore";
import { Note } from "./Notes";

/** Component to contain list of all notifications (notes). */
export function NoteList()
{
  const noteList = useNoteStore(state => state.notes);
  const statusIdxs = useNoteStore(state => state.noteStatusIdxs);

  return (
    <div className="absolute flex flex-col gap-2 items-center 
    z-20 top-5 left-1/2 -translate-x-1/2 pointer-events-none">
      {
        Object.entries(noteList).map(([name, noteStatuses]) =>
          <Note 
            key={name} 
            name={name} 
            timeoutSecs={3}
            noteStatus={noteStatuses[statusIdxs[name]]} 
          />
        )
      }
    </div>
  )
}