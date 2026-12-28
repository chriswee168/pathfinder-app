import type { NoteStatus } from "../../utils/NotificationsStore";

/** Notification component to display an icon and status. */
export function Note({noteStatus}: {noteStatus: NoteStatus})
{
  return (
    <div className="flex gap-1 justify-center items-center w-fit h-9 bg-white p-2 
    rounded-3xl ring-2 ring-black/10">
      {noteStatus.icon}
      <p>{noteStatus.message}</p>
    </div>
  )
}