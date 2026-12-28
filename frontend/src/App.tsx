import './App.css';
import { MapBox } from './components/MapBox';
import { NoteList } from './components/notes-components/NoteList';
import { RouteBox } from './components/RouteBox';

export default function App() {

  return (
    <div className="w-screen h-screen">
      <RouteBox />
      <MapBox />
      <NoteList />
    </div>
  )
}