import { create } from "zustand";

/** Details to include in a note status. */
export type NoteStatus = {
    icon?: React.ReactNode;
    message: string;
}

interface NoteStoreState
{
    /** Each note stores an array of possible statuses. */
    notes: Record<string, NoteStatus[]>;
    /** Control which status is displayed for each note. */
    noteStatusIdxs: Record<string, number>;
    /** Triggers to start note deletion countdowns. */
    countdownTriggers: Record<string, boolean>;
    
    /** Add new note to notes record. */
    addNote: (name: string, noteStatuses: NoteStatus[], statusIdx: number) => void;
    /** Update status of existing note. */
    updateNoteStatus: (name: string, newStatusIdx: number) => void;
    /** Start countdown of mark deletion. */
    startCountdown: (name: string) => void;
    /** Delete new note by name. */
    deleteNote: (name: string) => void;
}

// Store to contain note and status index states and setters.
export const useNoteStore = create<NoteStoreState>()(set => ({
    notes: {},
    noteStatusIdxs: {},
    countdownTriggers: {},
    
    addNote: (name: string, nodeStatuses: NoteStatus[], statusIdx: number) => 
        set(
            state => ({
                notes: {...state.notes, [name]: nodeStatuses},
                noteStatusIdxs: {...state.noteStatusIdxs, [name]: statusIdx},
                countdownTriggers: {...state.countdownTriggers, [name]: false}
            })
        ),
    updateNoteStatus: (name: string, newStatusIdx: number) => 
        set(
            state => {
                const {[name]: prevStatusIdx, ...otherStatusIdxs} = state.noteStatusIdxs;
                return {noteStatusIdxs: {[name]: newStatusIdx, ...otherStatusIdxs}}
            }
        ),
    startCountdown: (name: string) => 
        set(
            state => {
                const {[name]: prevFlag, ...otherTriggers} = state.countdownTriggers;
                return {countdownTriggers: {[name]: true, ...otherTriggers}}
            }
        ),
    deleteNote: (name: string) => 
        set(
            state => {
                const {[name]: _a, ...otherNotes} = state.notes;
                const {[name]: _b, ...otherStatusIdxs} = state.noteStatusIdxs;
                const {[name]: _c, ...otherTriggers} = state.countdownTriggers;

                return {
                    notes: otherNotes,
                    noteStatusIdxs: otherStatusIdxs,
                    countdownTriggers: otherTriggers
                }
            }
        )
    }))