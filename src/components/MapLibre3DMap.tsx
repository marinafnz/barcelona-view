import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl"
import type {Basemap} from "../App";
import "maplibre-gl/dist/maplibre-gl.css";

const center: [number, number] = [2.1637961992678094, 41.38606262905753];
interface MapLibre3DMapProps {
    basemap: Basemap
}

const MapLibre3DMap = ({basemap} : MapLibre3DMapProps) => {
    const containerRef = useRef<HTMLDivElement | null> (null);
    const mapRef = useRef<maplibregl.Map | null>(null)

    useEffect(() => {
        if (!containerRef.current) return;

        const map = new maplibregl.Map({
            container: containerRef.current ,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center,
            zoom: 15,
            pitch: 55,
            bearing: -20,
            maxPitch: 85,
        })

        mapRef.current = map;
        map.addControl(new maplibregl.NavigationControl(), "top-right");
        map.addControl(new maplibregl.FullscreenControl(), "top-right");
        

        map.on("load", () => {
            map.addSource("satellite" , {
                type: "raster",
                tiles: [
                    "https://mt1.google.com(vt/lyes=s&x={x}&y={y}&z={z}",
                    "https://mt2.google.com(vt/lyes=s&x={x}&y={y}&z={z}",
                    "https://mt3.google.com(vt/lyes=s&x={x}&y={y}&z={z}",
                ],
                tileSize: 256,
        })

        const layers = map.getStyle().layers || [];

        const firstVectorLayer = layers.find(
            (layer) =>
                    layer.type === "fill-extrusion" || 
                    layer.type === "symbol" || 
                    layer.type === "line",
        )

        map.addLayer({
                id: "satellite-layer", 
                type: "raster",
                source: "satellite",
                layout: {
                    visibility: basemap === "satellite" ? "visible" : "none",
                },
                paint: {
                    "raster-opacity" : 1,
                }
            }, firstVectorLayer?.id
        );

        //3D DEMO
        map.addSource("demo-area" , {
            type: "geojson",
            data: {
                type: "Feature",
                properties: {
                    name: "Demo Area",
                },
                geometry: {
                    type: "Polygon", 
                    coordinates: [
                        [
                          [41.3897, 2.1638],
                          [41.3886, 2.1675],
                          [41.3861, 2.1689],
                          [41.3835, 2.1675],
                          [41.3824, 2.1638],
                          [41.3835, 2.1601],
                        ]
                    ]
                }
            }
        })

        map.addLayer({
            id: "demo-area-fill",
            type: "fill-extrusion",
            source: "demo-area",
            paint: {
                "fill-extrusion-color" : "#22c55e",
                "fill-extrusion-height" : 18,
                "fill-extrusion-base" : 0,
                "fill-extrusion-opacity" : 0.75,
            }
        })

        //MARKER

        new maplibregl.Marker({
            color: "#f56e0b",
        }).setLngLat(center)
        .setPopup(
            new maplibregl.Popup().setHTML(
                "<strong> Marina demo point</strong> <br  MapLibre 3D marker/>"
            ) 
        ).addTo(map)
        })

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, [basemap]);

    useEffect(() => {
            const map = mapRef.current;

            if(!map) return

            const updateBasemap = () => {
                if(!map.getLayer("satellite-layer")) return;

                map.setLayoutProperty(
                    "satellite", "visibility", basemap === "satellite" ? "visible" : "none"
                );
            };
            if(map.isStyleLoaded()){
                updateBasemap();
            } else {
                map.once("load", updateBasemap);
            } 
            
    },[basemap])

    return <div ref={containerRef} className="map" 
    style={{ width: "100%", height: "100vh" }}   
    /> ;
};

export default MapLibre3DMap