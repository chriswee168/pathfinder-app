import './App.css';
import { MapBox } from './components/MapBox';
import { RouteBox } from './components/RouteBox';

export default function App() {

  return (
    <div className="relative flex w-screen h-screen">
      <RouteBox />
      <MapBox />
    </div>
  )
}