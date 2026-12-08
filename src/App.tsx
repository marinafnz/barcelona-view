import { useState } from 'react';
import LeafletMap from './components/Leaflet';
import MapLibre3DMap from './components/MapLibre3DMap';
import "./styles.css"

// import './App.css'

type Mode = "2D" | "3D";
export type Basemap = "osm" | "satellite"

function App() {
  const [mode, setMode] = useState<Mode>("3D");
  const [basemap, setBaseMap] = useState<Basemap>("osm");
  return (
    <div className='app'>
      <header className='topbar'>
        <div>
          <div className='brand'>
            BarcelonaView
          </div>
          <div className='subtitle'>
            Leaflet + WebGL 3D mapping demo
          </div>
        </div>
        <div className='mode-switch'>
          <button type='button'
            className={mode === "2D" ? "active" : ""} 
            onClick={() => setMode("2D")}>
            2D Leaflet
          </button>
          <button type='button'
            className={mode === "3D" ? "active" : ""} 
            onClick={() => setMode("3D")}>
            3D Map Libre
          </button>
        </div>
      </header>
      <main className='map-shell'>
        {mode === "2D" ? 
         ( <LeafletMap basemap={basemap}  />) : (<MapLibre3DMap basemap={basemap} />)}
         {/* {base map selector} */}
         <div className='basemap-switcher'>
          <button className={basemap === "osm" ? "active" : ""}
          onClick={() => setBaseMap("osm")}>
            OSM
          </button>
          <button className={basemap === "satellite" ? "active" : ""}
          onClick={() => setBaseMap("satellite")}>
            SATELLITE
          </button>
         </div>
         <div className='map-card'>
          <strong>
            {mode === "3D" ? "3D Web Map" : "Leaflet Map" }
          </strong>
          <span>
            {mode === "3D" 
              ? "Drag to rotate . right-drag to tilt . scroll to zoom" :
              "Leaflet markers, popup and GeoJSON-ready overlays"
            }
          </span>
         </div>
      </main> 
    </div>
  )
}

export default App
