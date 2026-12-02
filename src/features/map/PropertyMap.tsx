import { useEffect, useRef, useState } from "react";
import maplibregl, { type GeoJSONSource } from "maplibre-gl";
import {
  TerraDraw,
  TerraDrawFreehandMode,
  TerraDrawSelectMode,
} from "terra-draw";
import { TerraDrawMapLibreGLAdapter } from "terra-draw-maplibre-gl-adapter";
import type { Polygon } from "geojson";
import {
  Pencil,
  Trash2,
  LocateFixed,
  Maximize,
  Focus,
  MousePointer2,
} from "lucide-react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { RentalUnit } from "../../models";
import { money } from "../search/filter";
interface Props {
  autoFitKey: string;
  units: RentalUnit[];
  selected: string;
  onSelect: (id: string) => void;
  onPolygon: (p: Polygon | null) => void;
  onBounds: (b: number[]) => void;
}
export default function PropertyMap({
  autoFitKey,
  units,
  selected,
  onSelect,
  onPolygon,
  onBounds,
}: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const draw = useRef<TerraDraw | null>(null);
  const markers = useRef<maplibregl.Marker[]>([]);
  const lastFit = useRef(autoFitKey);
  const callbacks = useRef({ onSelect, onPolygon, onBounds });
  callbacks.current = { onSelect, onPolygon, onBounds };
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("static");
  const [error, setError] = useState("");
  const [hasPolygon, setHasPolygon] = useState(false);
  useEffect(() => {
    if (!container.current) return;
    let m: maplibregl.Map;
    try {
      m = new maplibregl.Map({
        container: container.current,
        center: [36.433, -0.739],
        zoom: 12.3,
        style: {
          version: 8,
          glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
          sources: {
            osm: {
              type: "raster",
              tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              attribution:
                '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
              maxzoom: 19,
            },
          },
          layers: [
            {
              id: "base",
              type: "raster",
              source: "osm",
              paint: {
                "raster-saturation": -0.8,
                "raster-contrast": -0.08,
                "raster-opacity": 0.78,
              },
            },
          ],
        },
        maxZoom: 18,
      });
    } catch {
      setError(
        "This device cannot start the interactive map. Use the property list to explore.",
      );
      return;
    }
    map.current = m;
    m.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "bottom-left",
    );
    m.on("error", () =>
      setError(
        "Some map tiles could not load. Property search remains available.",
      ),
    );
    m.on("load", () => {
      setError("");
      m.addSource("units", {
        type: "geojson",
        cluster: true,
        clusterRadius: 45,
        clusterMaxZoom: 11,
        data: { type: "FeatureCollection", features: [] },
      });
      m.addLayer({
        id: "clusters",
        type: "circle",
        source: "units",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": "#244d3d",
          "circle-radius": 21,
          "circle-stroke-color": "#fff",
          "circle-stroke-width": 3,
        },
      });
      m.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "units",
        filter: ["has", "point_count"],
        layout: {
          "text-field": ["get", "point_count_abbreviated"],
          "text-size": 13,
        },
        paint: { "text-color": "#fff" },
      });
      m.on("click", "clusters", async (e) => {
        const f = e.features?.[0];
        if (!f || f.geometry.type !== "Point") return;
        const z = await (
          m.getSource("units") as GeoJSONSource
        ).getClusterExpansionZoom(Number(f.properties?.cluster_id));
        m.easeTo({
          center: f.geometry.coordinates as [number, number],
          zoom: z,
        });
      });
      const d = new TerraDraw({
        adapter: new TerraDrawMapLibreGLAdapter({ map: m }),
        modes: [
          new TerraDrawFreehandMode({
            drawInteraction: "click-drag",
            styles: {
              fillColor: "#426746",
              fillOpacity: 0.16,
              outlineColor: "#244d3d",
              outlineWidth: 2,
            },
          }),
          new TerraDrawSelectMode({
            flags: {
              freehand: {
                feature: {
                  draggable: true,
                  coordinates: {
                    midpoints: true,
                    draggable: true,
                    deletable: true,
                  },
                },
              },
            },
          }),
        ],
      });
      d.start();
      d.on("finish", () => {
        const shapes = d
          .getSnapshot()
          .filter((f) => f.geometry.type === "Polygon");
        callbacks.current.onPolygon(
          (shapes.at(-1)?.geometry as Polygon) || null,
        );
        setHasPolygon(shapes.length > 0);
        d.setMode("select");
        setMode("select");
      });
      d.on("change", () => {
        if (d.getMode() === "freehand") return;
        const p = d.getSnapshot().find((f) => f.geometry.type === "Polygon");
        callbacks.current.onPolygon((p?.geometry as Polygon) || null);
        setHasPolygon(Boolean(p));
      });
      draw.current = d;
      setReady(true);
    });
    const zoom = () =>
      markers.current.forEach((el) => {
        el.getElement().style.display = m.getZoom() < 11.5 ? "none" : "";
      });
    m.on("zoom", zoom);
    return () => {
      draw.current?.stop();
      m.remove();
      map.current = null;
      draw.current = null;
      setReady(false);
    };
  }, []);
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    markers.current.forEach((marker) => marker.remove());
    markers.current = units.map((u) => {
      const el = document.createElement("button");
      el.className = `price-marker ${u.id === selected ? "active" : ""}`;
      el.textContent = `KSh ${money(u.rent)}`;
      el.setAttribute(
        "aria-label",
        `Map property ${u.neighbourhood} ${u.rent}`,
      );
      el.style.display = m.getZoom() < 11.5 ? "none" : "";
      el.onclick = () => callbacks.current.onSelect(u.id);
      return new maplibregl.Marker({ element: el })
        .setLngLat(u.coordinates)
        .addTo(m);
    });
    (m.getSource("units") as GeoJSONSource).setData({
      type: "FeatureCollection",
      features: units.map((u) => ({
        type: "Feature",
        properties: { id: u.id },
        geometry: { type: "Point", coordinates: u.coordinates },
      })),
    });
    return () => {
      markers.current.forEach((marker) => marker.remove());
    };
  }, [units, selected, ready]);
  useEffect(() => {
    if (!ready || !map.current || lastFit.current === autoFitKey) return;
    lastFit.current = autoFitKey;
    if (!units.length) return;
    const bounds = new maplibregl.LngLatBounds();
    units.forEach((u) => bounds.extend(u.coordinates));
    map.current.fitBounds(bounds, { padding: 80, maxZoom: 14, duration: 600 });
  }, [autoFitKey, ready, units]);
  const fit = () => {
    if (!units.length || !map.current) return;
    const b = new maplibregl.LngLatBounds();
    units.forEach((u) => b.extend(u.coordinates));
    map.current.fitBounds(b, { padding: 70, maxZoom: 14, duration: 700 });
  };
  return (
    <div className="map-shell">
      <div ref={container} className="map-canvas" data-testid="property-map" />
      {error && (
        <div className="map-error" role="status">
          {error}
        </div>
      )}
      <button
        className="search-area"
        onClick={() => {
          const b = map.current?.getBounds();
          if (b)
            onBounds([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]);
        }}
      >
        Search this area
      </button>
      <div className="map-tools">
        <button
          className={mode === "freehand" ? "active" : ""}
          aria-label="Draw search boundary"
          title="Draw an area: click and drag a loop"
          onClick={() => {
            draw.current?.clear();
            draw.current?.setMode("freehand");
            setMode("freehand");
          }}
        >
          <Pencil size={18} />
        </button>
        {hasPolygon && (
          <>
            <button
              aria-label="Edit search boundary"
              onClick={() => {
                draw.current?.setMode("select");
                setMode("select");
              }}
            >
              <MousePointer2 size={18} />
            </button>
            <button
              aria-label="Clear search boundary"
              onClick={() => {
                draw.current?.clear();
                onPolygon(null);
                setHasPolygon(false);
                setMode("static");
                draw.current?.setMode("static");
              }}
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
        <button aria-label="Fit all results" onClick={fit}>
          <Focus size={18} />
        </button>
        <button
          aria-label="Use my location"
          onClick={() =>
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                map.current?.flyTo({
                  center: [pos.coords.longitude, pos.coords.latitude],
                  zoom: 14,
                });
              },
              () =>
                setError(
                  "Location access was unavailable. Explore the map manually.",
                ),
            )
          }
        >
          <LocateFixed size={18} />
        </button>
        <button
          aria-label="Fullscreen map"
          onClick={() => {
            const el = container.current?.parentElement;
            if (document.fullscreenElement) void document.exitFullscreen();
            else void el?.requestFullscreen();
          }}
        >
          <Maximize size={18} />
        </button>
      </div>
      {mode === "freehand" && (
        <div className="draw-hint">
          Draw a loop around your favourite area. Release to search.
        </div>
      )}
      <span className="map-demo">
        Sample properties · Approximate locations
      </span>
    </div>
  );
}
