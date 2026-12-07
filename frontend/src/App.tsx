import './App.css';
import { MapBox } from './components/MapBox';
import { RouteList } from './components/RouteList';

export default function App() {

  return (
    <div className="flex">
      <RouteList />
      <MapBox />
    </div>
  )
}