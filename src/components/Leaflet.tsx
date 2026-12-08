import { MapContainer, TileLayer, Marker, Popup , Polygon, Circle} from "react-leaflet";
import "leaflet/dist/leaflet.css"
import type { Basemap } from "../App";

const sampleArea: [number, number][] = [
  [41.3897, 2.1638],
  [41.3886, 2.1675],
  [41.3861, 2.1689],
  [41.3835, 2.1675],
  [41.3824, 2.1638],
  [41.3835, 2.1601],
  [41.3861, 2.1587],
  [41.3886, 2.1601],
];
interface LeafletMapProps {
    basemap: Basemap;
}

export default function LeafletMap({ basemap }: LeafletMapProps) {

    const position : [number, number] = [41.38606262905753, 2.1637961992678094]

    return (
     <MapContainer 
        center={position} 
        style={{width: "100%", height: "55vh"}}
        zoom={13} 
        scrollWheelZoom={true}>
{/* {    } */}
    {basemap === "osm" ? 
    (<TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />) : (
        <TileLayer 
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
    )
    }
    <Polygon 
        positions={sampleArea} 
        pathOptions={{
            color: "#1aaa43",
            weight: 3,
            fillOpacity: 0.18,
        }}
    />

    <Circle 
    center={position} radius={350} pathOptions={{
        color: "#9c19ba",
        weight: 2,
        fillOpacity: 0.20,
    }}
    />

    <Marker position={position}>
      <Popup>
        <strong>Univerdad de Barcelona</strong>. <br /> Marcador emergente.
      </Popup>
    </Marker>
  </MapContainer>
    )
}