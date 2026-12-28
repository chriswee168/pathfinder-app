import './App.css';
import { MapBox } from './components/MapBox';
import { NotificationBox } from './components/notification-components/NotificationList';
import { RouteBox } from './components/RouteBox';

export default function App() {

  return (
    <div className="w-screen h-screen">
      <RouteBox />
      <MapBox />
      <NotificationBox />
    </div>
  )
}