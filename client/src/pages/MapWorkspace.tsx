import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  BookOpenCheck,
  CalendarClock,
  Globe2,
  Grid3x3,
  LayoutDashboard,
  ListChecks,
  Map as MapIcon,
  Network,
  Radar,
  Compass,
  Layers as LayersIcon,
  ChevronDown,
  Search,
  ShieldAlert,
  ShieldCheck,
  Target,
  X,
  Moon,
  Sun,
} from 'lucide-react';
import { COUNTRY_AI_LAWS, FRAMEWORKS, FRAMEWORK_TAG_LABEL, STATE_AI_LAWS, isBinding } from '@/data/governance';
import { lawsMatching } from '@/data/topicSearch';
import { stateHasBindingLaw } from '@/data/stateLaw';
import { GOVERNANCE_PLACES } from '@/data/places';
import { GLOBE_SKY, buildGlobeStyle } from '@/lib/globeStyle';
import { useGlobeData } from '@/hooks/useGlobeData';
import { BINDING_STATES, useStatesLayer } from '@/hooks/useStatesLayer';
import { useGovernanceState } from '@/hooks/useGovernanceState';
import PlaceCard from '@/components/dashboard/PlaceCard';
import CountryPanel from '@/components/workspace/CountryPanel';
import StatePanel from '@/components/workspace/StatePanel';
import Starfield from '@/components/workspace/Starfield';
import GlassOcean from '@/components/workspace/GlassOcean';
import GlobeShade, { GLOBE_PX_AT_Z0, measureGlobeDiameter } from '@/components/workspace/GlobeShade';
import GlobeLegend from '@/components/workspace/GlobeLegend';
import Enter from '@/components/workspace/Enter';
import { useTheme } from '@/contexts/ThemeContext';
import { MetricLegend, MetricSwitcher } from '@/components/workspace/MetricControls';
import CountryTooltip, { type HoverState } from '@/components/workspace/CountryTooltip';
import { type MetricId, metricById, metricFillExpression } from '@/lib/countryMetrics';
import { ACCENT, HAIRLINE, MAP_CARD, MAP_CARD_HEADING } from '@/lib/mapInk';
import { LAND_PAPER } from '@/lib/lawPalette';
import DeepOcean, { deepOceanReady } from '@/components/workspace/DeepOcean';
import { coastalProximityAt } from '@/lib/coastField';
import SiteFooter, { type FooterColumn, type FooterLink } from '@/components/workspace/SiteFooter';
import RiskMatrix from '@/components/dashboard/RiskMatrix';
import StatusStrip from '@/components/dashboard/StatusStrip';
import EvidenceCoverage from '@/components/dashboard/EvidenceCoverage';
import ControlsSection from '@/components/dashboard/ControlsSection';
import MaturityRadarSection from '@/components/dashboard/MaturityRadarSection';
import TimelineSection from '@/components/dashboard/TimelineSection';
import CrosswalkSection from '@/components/dashboard/CrosswalkSection';
import NistPlaybookSection from '@/components/dashboard/NistPlaybookSection';
import FrameworksSection from '@/components/dashboard/FrameworksSection';
import IncidentPracticesSection from '@/components/dashboard/IncidentPracticesSection';
import StartHereSection from '@/components/dashboard/StartHereSection';
import NhidTrustStack from '@/components/dashboard/NhidTrustStack';
import USAComplianceMapSection from '@/components/dashboard/USAComplianceMapSection';

// ---------------------------------------------------------------------------
// The map workspace — the whole application.
//
// There is no second page with a second look. Every governance view the register
// used to scroll through opens here as a panel over the map, so toggling one
// never drops the reader into a differently-styled app.
// ---------------------------------------------------------------------------

type PanelId =
  | 'start'
  | 'overview'
  | 'matrix'
  | 'controls'
  | 'maturity'
  | 'timeline'
  | 'crosswalk'
  | 'playbook'
  | 'frameworks'
  | 'incidents'
  | 'nhid'
  | 'usa';

interface PanelDef {
  id: PanelId;
  label: string;
  icon: typeof Globe2;
  /** Wide panels get the full width; registers and lists read better narrow. */
  wide?: boolean;
}

const PANELS: PanelDef[] = [
  { id: 'start', label: 'Start here', icon: Compass, wide: true },
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, wide: true },
  { id: 'matrix', label: 'Risk matrix', icon: Grid3x3, wide: true },
  { id: 'controls', label: 'Controls', icon: ListChecks, wide: true },
  { id: 'maturity', label: 'Maturity', icon: Radar },
  { id: 'timeline', label: 'Timeline', icon: CalendarClock, wide: true },
  { id: 'crosswalk', label: 'Crosswalk', icon: Network, wide: true },
  { id: 'playbook', label: 'NIST playbook', icon: Target, wide: true },
  { id: 'frameworks', label: 'Frameworks', icon: BookOpenCheck, wide: true },
  { id: 'incidents', label: 'Agent incidents', icon: ShieldAlert, wide: true },
  { id: 'nhid', label: 'Voice agent & NHID', icon: ShieldCheck, wide: true },
  { id: 'usa', label: 'USA map', icon: MapIcon, wide: true },
];

type Selection =
  | { kind: 'country'; id: string }
  | { kind: 'state'; id: string }
  | { kind: 'place'; id: string }
  | null;
type Projection = 'globe' | 'flat';

export default function MapWorkspace() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const globeData = useGlobeData();
  const statesData = useStatesLayer();
  const { controlState, overallScore, assessedCount } = useGovernanceState();

  const [selection, setSelection] = useState<Selection>(null);
  // What the countries are coloured by. 'law' is the original instrument map.
  const [metric, setMetric] = useState<MetricId>('law');
  const { theme, toggleTheme } = useTheme();
  const [hover, setHover] = useState<(HoverState & { w: number; h: number }) | null>(null);
  // The map is the landing surface. "Start here" stays one click away in the
  // top bar; it no longer opens over the map on a first visit.
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [projection, setProjection] = useState<Projection>('globe');
  const [placesOn, setPlacesOn] = useState(true);
  const [reliefOn, setReliefOn] = useState(true);
  // Opt-in, and off on arrival. Satellite tiles are the only map host this app
  // can contact, so leaving this off means a normal visit requests none and the
  // tile provider is never told who is looking or where.
  const [satelliteOn, setSatelliteOn] = useState(false);
  // The map instance as state, not just the ref: the ocean canvas is a child
  // component and needs a render to learn the map exists.
  const [mapObj, setMapObj] = useState<maplibregl.Map | null>(null);
  // Off by default: the sea is a still, deep tone so the countries are the
  // subject. The animated ocean stays one click away in Layers.
  const [oceanOn, setOceanOn] = useState(false);
  // Off by default: a light sweeping the borders read as countries smearing
  // behind the globe as it turned. It stays one click away in Layers.
  const [trailOn, setTrailOn] = useState(false);
  const [statesOn, setStatesOn] = useState(true);
  const [terrainOn, setTerrainOn] = useState(false);
  // Open on desktop; on a phone the card would cover most of the map, so it
  // starts folded and the map comes first.
  const [layersOpen, setLayersOpen] = useState(
    () => typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(min-width: 640px)').matches,
  );
  // The NHID-Clinical reference module is opt-in. Its author built this map,
  // so it is not part of the default tour; a reader who wants it switches it
  // on from the Frameworks view and the choice is remembered in this browser.
  const [nhidOn, setNhidOn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('agm:nhid-module') === '1';
    } catch {
      return false;
    }
  });
  const setNhidModule = (on: boolean) => {
    setNhidOn(on);
    try {
      localStorage.setItem('agm:nhid-module', on ? '1' : '0');
    } catch {
      /* private mode: the choice lasts this visit */
    }
    if (!on && panel === 'nhid') setPanel(null);
  };
  const visiblePanels = PANELS.filter((p) => p.id !== 'nhid' || nhidOn);
  const bindingCount = FRAMEWORKS.filter(isBinding).length;
  // Opens the Frameworks view at its source list. The panel mounts on the
  // next render, so the scroll waits a frame for it.
  const openSources = () => {
    setPanel('frameworks');
    let tries = 0;
    const scroll = () => {
      const el = document.getElementById('framework-sources');
      if (el) el.scrollIntoView({ block: 'start' });
      else if (tries++ < 20) requestAnimationFrame(scroll);
    };
    requestAnimationFrame(scroll);
  };

  // MapLibre needs WebGL and throws without it. On a locked-down corporate or
  // hospital laptop — GPU blocked by policy, no software fallback — that throw
  // took the whole application down: an error boundary, no navigation, and
  // none of the governance surfaces, even though the matrix, the controls, the
  // timeline and the register need no GPU at all. The map is one view of this
  // data, not the price of admission to it.
  const webglOk = useMemo(() => {
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  }, []);
  const [deepOcean, setDeepOcean] = useState(false);
  const deepOceanSeen = useRef(false);
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);
  const [frameworkFilter, setFrameworkFilter] = useState('all');
  const [footerOpen, setFooterOpen] = useState(false);

  const flyTo = useCallback((lon: number, lat: number, zoom = 4.5) => {
    map.current?.flyTo({ center: [lon, lat], zoom, duration: 1400, essential: true });
  }, []);

  useEffect(() => {
    if (!mapContainer.current || map.current || !webglOk) return;

    let m: maplibregl.Map;
    try {
      m = new maplibregl.Map({
      container: mapContainer.current,
      style: buildGlobeStyle(globeData, statesData),
      // Europe, India and China in one view: most of the binding law on file.
      center: [52, 26],
      zoom: globeZoom(mapContainer.current),
      minZoom: 0.8,
      maxZoom: 7,
      pitch: 0,
      maxPitch: 75,
      renderWorldCopies: false,
        attributionControl: { compact: true },
      });
    } catch (err) {
      // Belt and braces: a driver that advertises WebGL and then fails still
      // must not cost the reader the rest of the tool.
      console.warn('[MapWorkspace] map unavailable:', err);
      return;
    }
    map.current = m;
    setMapObj(m);

    m.on('style.load', () => {
      m.setProjection({ type: 'globe' });
      m.setSky({ ...GLOBE_SKY } as never);
      // The first zoom is an estimate; correct it against the globe as drawn.
      m.once('idle', () => m.jumpTo({ zoom: fittedGlobeZoom(m) }));
      setReady(true);
    });
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');

    // The container is a flex/grid child whose height settles after construction,
    // and panels change the box afterwards, so observe rather than resize once.
    const ro = new ResizeObserver(() => m.resize());
    ro.observe(mapContainer.current);

    let hovered: string | number | undefined;
    const clearHover = () => {
      if (hovered !== undefined) {
        m.setFeatureState({ source: 'countries', id: hovered }, { hover: false });
        hovered = undefined;
      }
    };
    // The tooltip follows the pointer, one state update per animation frame
    // at most, so a fast sweep across the map costs at most one render a frame.
    let hoverFrame = 0;
    m.on('mousemove', 'country-fill', (e) => {
      const name = e.features?.[0]?.properties?.name as string | undefined;
      const { x, y } = e.point;
      cancelAnimationFrame(hoverFrame);
      hoverFrame = requestAnimationFrame(() => {
        const c = m.getContainer();
        setHover(name ? { country: name, x, y, w: c.clientWidth, h: c.clientHeight } : null);
      });
    });
    // Hidden while the map moves: a tooltip trailing a spinning globe reads as lag.
    m.on('movestart', () => {
      cancelAnimationFrame(hoverFrame);
      setHover(null);
    });
    m.on('mousemove', 'country-fill', (e) => {
      const f = e.features?.[0];
      if (!f || f.id === hovered) return;
      clearHover();
      hovered = f.id;
      m.setFeatureState({ source: 'countries', id: hovered }, { hover: true });
      m.getCanvas().style.cursor = 'pointer';
    });
    m.on('mouseleave', 'country-fill', () => {
      cancelAnimationFrame(hoverFrame);
      setHover(null);
      clearHover();
      m.getCanvas().style.cursor = '';
    });
    // States sit above the country fill. Hover lights the state, not all of
    // the United States, so the click target is visible before the click.
    let hoveredState: string | number | undefined;
    const clearStateHover = () => {
      if (hoveredState !== undefined) {
        m.setFeatureState({ source: 'states', id: hoveredState }, { hover: false });
        hoveredState = undefined;
      }
    };
    m.on('mousemove', 'state-fill', (e) => {
      const f = e.features?.[0];
      if (!f || f.id === hoveredState) return;
      clearStateHover();
      clearHover();
      hoveredState = f.id;
      m.setFeatureState({ source: 'states', id: hoveredState }, { hover: true });
      m.getCanvas().style.cursor = 'pointer';
    });
    m.on('mouseleave', 'state-fill', clearStateHover);
    m.on('mouseenter', 'place-dot', () => { m.getCanvas().style.cursor = 'pointer'; });
    m.on('mouseleave', 'place-dot', () => { m.getCanvas().style.cursor = ''; });

    // Pins sit above countries, so this runs first and suppresses the country click.
    m.on('click', 'place-dot', (e) => {
      const id = e.features?.[0]?.properties?.id as string | undefined;
      if (!id) return;
      e.preventDefault();
      setSelection({ kind: 'place', id });
    });
    // A click inside the US answers for the state under the pointer, not for
    // the country: each state has its own law, and "no national AI law" is
    // the least useful thing to tell someone standing in Colorado. Layer
    // handlers fire in registration order, not draw order, so the country
    // handler asks the map what is on top rather than trusting the order.
    const onTop = (point: maplibregl.PointLike) =>
      m.queryRenderedFeatures(point, {
        layers: ['place-dot', 'state-fill'].filter((id) => m.getLayer(id) && m.getLayoutProperty(id, 'visibility') !== 'none'),
      })[0];
    m.on('click', 'state-fill', (e) => {
      if (onTop(e.point)?.layer.id === 'place-dot') return;
      const name = e.features?.[0]?.properties?.name as string | undefined;
      if (!name) return;
      setSelection((prev) => (prev?.kind === 'state' && prev.id === name ? null : { kind: 'state', id: name }));
    });
    m.on('click', 'country-fill', (e) => {
      // The panel says everything the tooltip did, and more; one is enough.
      cancelAnimationFrame(hoverFrame);
      setHover(null);
      if (e.defaultPrevented || onTop(e.point)) return;
      const name = e.features?.[0]?.properties?.name as string | undefined;
      if (!name) return;
      setSelection((prev) => (prev?.kind === 'country' && prev.id === name ? null : { kind: 'country', id: name }));
    });

    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
      setReady(false);
    };
  }, [globeData]);

  // The choropleth. 'law' restores the style's own instrument colouring; any
  // other metric repaints the same layers from the numbers each feature
  // carries (see lib/countryMetrics.ts), so switching is a paint change, not a
  // new source or a new layer, and pan, zoom, hover and selection carry over.
  const lawPaint = useRef<{ color: unknown; opacity: unknown; extrusion: unknown; edge: unknown } | null>(null);
  const statePaint = useRef<{ opacity: unknown; line: unknown } | null>(null);
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !m.getLayer('country-fill')) return;
    if (!lawPaint.current) {
      lawPaint.current = {
        color: m.getPaintProperty('country-fill', 'fill-color'),
        opacity: m.getPaintProperty('country-fill', 'fill-opacity'),
        extrusion: m.getLayer('country-extrusion')
          ? m.getPaintProperty('country-extrusion', 'fill-extrusion-color')
          : null,
        edge: m.getLayer('country-glow') ? m.getPaintProperty('country-glow', 'line-color') : null,
      };
    }
    const saved = lawPaint.current;
    const set = (layer: string, prop: string, value: unknown) => {
      if (m.getLayer(layer)) m.setPaintProperty(layer, prop as never, value as never);
    };
    // US state law is a law-layer fact with no metric values, so under a
    // metric the state ink steps back to outlines (still clickable) instead of
    // reading as a sixth bin the legend does not list.
    if (!statePaint.current && m.getLayer('state-fill')) {
      statePaint.current = {
        opacity: m.getPaintProperty('state-fill', 'fill-opacity'),
        line: m.getPaintProperty('state-outline', 'line-color'),
      };
    }
    if (statePaint.current) {
      set('state-fill', 'fill-opacity', metric === 'law'
        ? statePaint.current.opacity
        : ['case', ['boolean', ['feature-state', 'hover'], false], 0.12, 0]);
      set('state-outline', 'line-color', metric === 'law' ? statePaint.current.line : HAIRLINE);
    }
    if (metric === 'law') {
      set('country-fill', 'fill-color', saved.color);
      set('country-fill', 'fill-opacity', saved.opacity);
      if (saved.extrusion) set('country-extrusion', 'fill-extrusion-color', saved.extrusion);
      if (saved.edge) set('country-glow', 'line-color', saved.edge);
      set('country-halo', 'line-opacity', 0.4);
      return;
    }
    const def = metricById(metric);
    const color = metricFillExpression(def, LAND_PAPER);
    set('country-fill', 'fill-color', color);
    set('country-fill', 'fill-opacity', [
      'case',
      ['boolean', ['feature-state', 'hover'], false],
      1,
      ['==', ['get', def.property], null],
      0,
      0.94,
    ]);
    set('country-extrusion', 'fill-extrusion-color', color);
    // The law inks' edges would otherwise outline a metric map in six hues.
    set('country-glow', 'line-color', 'rgba(226,232,240,0.5)');
    set('country-halo', 'line-opacity', 0);
  }, [metric, ready]);

  // Globe and flat share one style, so flattening changes the projection only —
  // the compliance colours, relief and pins stay exactly as they are.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    m.setProjection({ type: projection === 'globe' ? 'globe' : 'mercator' });
    // A globe at zoom 1.95 shows the hemisphere; flat at the same zoom shows a
    // third of the world. Refit only while zoomed out, so switching projection
    // while inspecting a country does not throw the reader back to space.
    if (m.getZoom() < 3) {
      if (projection === 'flat') {
        m.fitBounds(
          [
            [-179, -58],
            [179, 78],
          ],
          { padding: 24, duration: 700 },
        );
      } else {
        m.easeTo({ zoom: fittedGlobeZoom(m), duration: 700 });
      }
    }
  }, [projection, ready]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    for (const id of ['place-halo', 'place-dot', 'place-label']) {
      if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', placesOn ? 'visible' : 'none');
    }
    if (!placesOn) setSelection((prev) => (prev?.kind === 'place' ? null : prev));
  }, [placesOn, ready]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !m.getLayer('country-extrusion')) return;
    m.setLayoutProperty('country-extrusion', 'visibility', reliefOn ? 'visible' : 'none');
  }, [reliefOn, ready]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !m.getLayer('satellite')) return;
    m.setLayoutProperty('satellite', 'visibility', satelliteOn ? 'visible' : 'none');
    // The paper land would cover the photograph; with imagery on, the laws
    // stay as ink over the satellite view and the paper steps aside.
    if (m.getLayer('land-base')) m.setLayoutProperty('land-base', 'visibility', satelliteOn ? 'none' : 'visible');
  }, [satelliteOn, ready]);

  // Where each bound country sits, east to west, so the sweep has an order to
  // follow. A bounding-box midpoint is enough to sequence a light: this is not
  // a centroid and nothing in the register depends on it being one.
  const trailStops = useMemo(() => {
    const out: { id: string; phase: number }[] = [];
    for (const f of globeData.features) {
      if (f.properties?.status !== 'binding' || !f.properties.name) continue;
      let min = 180;
      let max = -180;
      const scan = (co: unknown): void => {
        if (Array.isArray(co) && typeof co[0] === 'number') {
          const lng = co[0] as number;
          if (lng < min) min = lng;
          if (lng > max) max = lng;
          return;
        }
        if (Array.isArray(co)) for (const c of co) scan(c);
      };
      scan((f.geometry as { coordinates?: unknown }).coordinates);
      if (min > max) continue;
      out.push({ id: f.properties.name, phase: ((min + max) / 2 + 180) / 360 });
    }
    return out;
  }, [globeData]);

  // Terrain. Opt-in and off on arrival, because it is the second outside host
  // this site can contact: with terrain unset MapLibre requests no DEM tile at
  // all, so a normal visit still reaches nothing.
  //
  // It is mutually exclusive with compliance relief, and that is not a
  // nicety. Extrusion height on this map means legal status — binding law
  // rises highest. Real elevation underneath it would make a tall shape
  // ambiguous between "this country has a binding statute" and "this country
  // has mountains", which is the one thing the encoding must never be.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    try {
      if (m.getLayer('terrain-hillshade')) {
        m.setLayoutProperty('terrain-hillshade', 'visibility', terrainOn ? 'visible' : 'none');
      }
      m.setTerrain(terrainOn ? { source: 'terrain-dem', exaggeration: 1.0 } : null);
    } catch {
      // A browser or GPU that cannot do terrain keeps the flat globe; nothing
      // else on the map depends on it.
    }
  }, [terrainOn, ready]);

  useEffect(() => {
    if (terrainOn && reliefOn) setReliefOn(false);
  }, [terrainOn, reliefOn]);

  // Deep water. Zoom past 4.5 with the view centred well away from any coast
  // and there is something down there. Deliberately hard to hit by accident:
  // the coastal-proximity field has to read near zero, which only happens in
  // the middle of an ocean basin. Shows once per session.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    // Nothing to find until the card is written; see deepOceanReady.
    if (!deepOceanReady()) return;
    const check = () => {
      if (deepOceanSeen.current) return;
      if (m.getZoom() < 4.5) return;
      const c = m.getCenter();
      if (coastalProximityAt(c.lng, c.lat) > 0.02) return;
      deepOceanSeen.current = true;
      setDeepOcean(true);
    };
    m.on('moveend', check);
    return () => {
      m.off('moveend', check);
    };
  }, [ready]);

  // The animated ocean is drawn on a canvas behind the map, so the solid sea
  // has to step aside for it to show through.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    for (const id of ['ocean-base', 'graticule']) {
      if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', oceanOn ? 'none' : 'visible');
    }
  }, [oceanOn, ready]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    for (const id of ['state-fill', 'state-outline']) {
      if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', statesOn ? 'visible' : 'none');
    }
  }, [statesOn, ready]);

  // The border trail. A band of light sweeps west to east; each bound country
  // brightens as it passes and fades behind it.
  //
  // Both obvious implementations were measured and rejected: a `line-gradient`
  // window sliding along `line-progress` ran at 4fps against a 61fps baseline,
  // and an animated `line-dasharray` was just as bad. Both change the *style*,
  // which makes MapLibre rebuild per-feature textures or re-upload line
  // buckets. `setFeatureState` updates one attribute in place instead — the
  // same path this map's hover highlight already uses every mousemove.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !m.getLayer('country-trail') || trailStops.length === 0) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const clear = () => {
      m.setLayoutProperty('country-trail', 'visibility', 'none');
      for (const s of trailStops) m.setFeatureState({ source: 'countries', id: s.id }, { trail: 0 });
    };
    if (!trailOn || reduced?.matches) {
      clear();
      return;
    }
    m.setLayoutProperty('country-trail', 'visibility', 'visible');

    const PERIOD = 9000; // ms for one lap of the globe
    const WIDTH = 0.1; // fraction of the globe lit at once
    let raf = 0;
    let last = 0;

    // Every feature-state write makes MapLibre recompute that layer's paint
    // attributes, and that cost is CPU-side — a faster GPU does not pay it
    // down. Writing all 31 bound countries each tick measured 6fps against a
    // 60fps baseline. Only a handful are inside the lit band at any moment, so
    // remember what was last written and touch only what actually changed.
    const written = new Map<string, number>();
    // Feature-state writes repaint every layer on the countries source, so
    // the sweep holds still while the globe is being turned rather than
    // competing with the drag for the frame.
    let moving = false;
    const onMoveStart = () => { moving = true; };
    const onMoveEnd = () => { moving = false; };
    m.on('movestart', onMoveStart);
    m.on('moveend', onMoveEnd);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || moving || now - last < 100) return;
      last = now;
      const head = (now % PERIOD) / PERIOD;
      for (const s of trailStops) {
        const raw = Math.abs(s.phase - head);
        const dist = Math.min(raw, 1 - raw); // the sweep wraps at the date line
        const lit = dist > WIDTH ? 0 : +(Math.max(0, 1 - dist / WIDTH) ** 2).toFixed(2);
        const prev = written.get(s.id) ?? 0;
        if (lit === prev) continue;
        written.set(s.id, lit);
        m.setFeatureState({ source: 'countries', id: s.id }, { trail: lit });
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      m.off('movestart', onMoveStart);
      m.off('moveend', onMoveEnd);
      if (m.getLayer('country-trail')) clear();
    };
  }, [trailOn, ready, trailStops]);


  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const places = GOVERNANCE_PLACES.filter(
      (p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q),
    )
      .slice(0, 4)
      .map((p) => ({ kind: 'place' as const, id: p.id, label: p.name, sub: `${p.city}, ${p.country}` }));
    const countries = COUNTRY_AI_LAWS.filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 5)
      .map((c) => ({
        kind: 'country' as const,
        id: c.name,
        label: c.name,
        sub:
          c.status === 'binding'
            ? FRAMEWORKS.find((f) => f.slug === c.frameworkSlug)?.name ?? 'Binding AI law'
            : 'Checked · no binding national AI law',
      }));
    const states = STATE_AI_LAWS.filter((st) => st.name.toLowerCase().includes(q) || st.postalCode.toLowerCase() === q)
      .slice(0, 5)
      .map((st) => ({
        kind: 'state' as const,
        id: st.name,
        label: st.name,
        sub: stateHasBindingLaw(st.name) ? 'US state · binding AI law' : 'US state',
      }));
    // Laws by title or topic ("voice", "robocall", "AB 3030"), each opening the
    // state or country that holds it.
    const laws = lawsMatching(q).map((h) => ({
      kind: h.target.kind,
      id: h.target.id,
      label: h.framework.name,
      sub: [h.target.id, ...h.tags.map((t) => FRAMEWORK_TAG_LABEL[t])].join(' · '),
      badge: 'Law',
    }));
    return [...places, ...states, ...countries, ...laws];
  }, [query]);
  // Keyboard position in the result list: arrows move it, Enter opens it.
  const [activeResult, setActiveResult] = useState(0);
  useEffect(() => setActiveResult(0), [query]);

  const openResult = (r: { kind: 'country' | 'state' | 'place'; id: string }) => {
    setSelection({ kind: r.kind, id: r.id } as Selection);
    setQuery('');
    if (r.kind === 'place') {
      const p = GOVERNANCE_PLACES.find((x) => x.id === r.id);
      if (p && typeof p.lat === 'number' && typeof p.lon === 'number') flyTo(p.lon, p.lat);
    }
    if (r.kind === 'state') {
      // Fly to the middle of the state's bounding box. Alaska crosses the date
      // line, so its western islands are ignored rather than averaged with Maine.
      const f = statesData.features.find((x) => x.properties.name === r.id);
      if (!f) return;
      let w = 180, e = -180, so = 90, n = -90;
      const scan = (co: unknown): void => {
        if (Array.isArray(co) && typeof co[0] === 'number') {
          const [lng, lat] = co as number[];
          if (lng > 0) return;
          w = Math.min(w, lng); e = Math.max(e, lng); so = Math.min(so, lat); n = Math.max(n, lat);
          return;
        }
        if (Array.isArray(co)) for (const c of co) scan(c);
      };
      scan((f.geometry as { coordinates?: unknown }).coordinates);
      if (w <= e) flyTo((w + e) / 2, (so + n) / 2, 4.6);
    }
  };

  const selectedPlace = selection?.kind === 'place' ? GOVERNANCE_PLACES.find((p) => p.id === selection.id) : undefined;
  const unpinned = GOVERNANCE_PLACES.filter((p) => typeof p.lat !== 'number');
  const activePanel = PANELS.find((p) => p.id === panel);

  const go = (id: PanelId): FooterLink => ({
    label: PANELS.find((p) => p.id === id)!.label,
    onSelect: () => {
      setPanel(id);
      setFooterOpen(false);
    },
  });

  const footerColumns: FooterColumn[] = [
    { heading: 'Assess', links: [go('overview'), go('matrix'), go('controls'), go('maturity')] },
    {
      heading: 'Obligations',
      links: [go('timeline'), go('frameworks'), go('crosswalk'), go('playbook'), go('incidents'), ...(nhidOn ? [go('nhid')] : [])],
    },
    {
      heading: 'Map',
      links: [
        { label: 'Globe view', onSelect: () => { setProjection('globe'); setFooterOpen(false); } },
        { label: 'Flat world map', onSelect: () => { setProjection('flat'); setFooterOpen(false); } },
        go('usa'),
        { label: 'Institutions layer', onSelect: () => { setPlacesOn(true); setFooterOpen(false); } },
      ],
    },
  ];

  // The views a first-time reader is most likely to go looking for.
  const quickLinks: FooterLink[] = [go('start'), go('matrix'), go('controls'), go('timeline'), go('frameworks')];

  const panelBody = () => {
    switch (panel) {
      case 'start':
        return <StartHereSection onOpenAll={() => setPanel('timeline')} />;
      case 'overview':
        return (
          <div className="flex flex-col gap-5">
            <StatusStrip
              controlState={controlState}
              overallScore={overallScore}
              assessedCount={assessedCount}
              onJump={(id) => setPanel(id === 'controls' ? 'controls' : id === 'timeline' ? 'timeline' : 'frameworks')}
            />
            <EvidenceCoverage />
          </div>
        );
      case 'matrix':
        return <RiskMatrix controlState={controlState} />;
      case 'controls':
        return <ControlsSection />;
      case 'maturity':
        return <MaturityRadarSection />;
      case 'timeline':
        return <TimelineSection frameworkFilter={frameworkFilter} onFrameworkFilterChange={setFrameworkFilter} />;
      case 'crosswalk':
        return <CrosswalkSection />;
      case 'playbook':
        return <NistPlaybookSection />;
      case 'frameworks':
        return (
          <FrameworksSection
            frameworkFilter={frameworkFilter}
            onFrameworkFilterChange={setFrameworkFilter}
            nhidModuleOn={nhidOn}
            onNhidModuleChange={setNhidModule}
          />
        );
      case 'incidents':
        return <IncidentPracticesSection />;
      case 'nhid':
        return <NhidTrustStack />;
      case 'usa':
        return <USAComplianceMapSection />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#04070e]">
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="flex items-center gap-3 px-4 h-12 border-b border-white/10 flex-shrink-0">
          {/* The page's only h1. Below md it stays in the accessibility tree
              (sr-only) instead of vanishing with display:none. */}
          <h1 className="flex items-center gap-2 whitespace-nowrap max-md:sr-only">
            <img
              src={`${import.meta.env.BASE_URL}logo-mark-dark.svg`}
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px]"
            />
            <span className="font-display text-[1.06rem] font-[560] leading-none tracking-[-0.01em] text-white">
              Governance Map
            </span>
            <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-white/50 leading-none mt-px">
              AI governance register
            </span>
          </h1>
          <div className="relative flex-1 max-w-sm">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/70" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('');
                if (!results.length) return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  const step = e.key === 'ArrowDown' ? 1 : -1;
                  setActiveResult((i) => (i + step + results.length) % results.length);
                }
                if (e.key === 'Enter') {
                  e.preventDefault();
                  openResult(results[Math.min(activeResult, results.length - 1)]);
                }
              }}
              placeholder="Search a place, law or topic (try “voice”)"
              aria-label="Search a place, law or topic"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="jurisdiction-results"
              aria-autocomplete="list"
              aria-activedescendant={results.length ? `jurisdiction-result-${activeResult}` : undefined}
              className="w-full bg-white/5 border border-white/15 rounded-md pl-7 pr-2 py-1 text-xs text-white placeholder:text-white/70 focus:outline-none focus:border-white/40 focus-visible:ring-2 focus-visible:ring-white/70"
            />
            {results.length > 0 && (
              <ul
                id="jurisdiction-results"
                role="listbox"
                aria-label="Matching jurisdictions and institutions"
                className="absolute top-full left-0 right-0 mt-1 max-h-[70vh] overflow-y-auto bg-[#0b1220] border border-white/15 rounded-lg z-40 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
              >
                {results.map((r, i) => (
                  <li
                    key={`${r.kind}-${r.id}-${r.label}`}
                    id={`jurisdiction-result-${i}`}
                    role="option"
                    aria-selected={i === activeResult}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseEnter={() => setActiveResult(i)}
                    onClick={() => openResult(r)}
                    className={`flex cursor-pointer items-baseline gap-2 px-2.5 py-1.5 ${
                      i === activeResult ? 'bg-white/10' : ''
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-white">{r.label}</span>
                      <span className="block truncate text-[0.72rem] text-white/70">{r.sub}</span>
                    </span>
                    <span className="flex-shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/45">
                      {'badge' in r && r.badge ? r.badge : r.kind === 'place' ? 'Institution' : r.kind === 'state' ? 'US state' : 'Country'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {query.trim().length >= 2 && results.length === 0 && (
              <p
                role="status"
                className="absolute top-full left-0 right-0 mt-1 bg-[#0b1220] border border-white/15 rounded-lg px-2.5 py-2 text-[0.72rem] leading-snug text-white/70 z-40"
              >
                Nothing in the register matches “{query.trim()}”. Unlisted means not yet researched,
                not that no law exists.
              </p>
            )}
          </div>

          {/* Projection toggle. Same style, same data — only the geometry changes. */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch panels to light' : 'Switch panels to dark'}
            title={theme === 'dark' ? 'Light panels' : 'Dark panels'}
            className="ml-auto relative after:absolute after:-inset-2 inline-flex items-center justify-center h-7 w-7 rounded-md border border-white/20 text-white/70 hover:text-white hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {theme === 'dark' ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
          </button>
          <div className={`flex items-center gap-1 ${webglOk ? '' : 'hidden'}`} role="group" aria-label="Projection">
            {(['globe', 'flat'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setProjection(p)}
                aria-pressed={projection === p}
                className={`relative after:absolute after:inset-x-0 after:-inset-y-[9px] inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border ${
                  projection === p ? 'bg-white text-[#0b1220] border-white' : 'border-white/20 text-white/70 hover:text-white'
                }`}
              >
                {p === 'globe' ? <Globe2 size={12} aria-hidden="true" /> : <MapIcon size={12} aria-hidden="true" />}
                {p === 'globe' ? 'Globe' : 'Flat map'}
              </button>
            ))}
          </div>
        </header>

        {/* Every governance view, along the top. Horizontal so the map keeps
            the full width of the window, and scrollable rather than wrapping
            so the row stays one predictable line on a narrow screen. */}
        <nav
          aria-label="Governance views"
          className="flex items-stretch gap-0 px-2 border-b border-white/10 flex-shrink-0 overflow-x-auto"
        >
          {visiblePanels.map((item) => {
            const active = panel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPanel(active ? null : item.id)}
                aria-pressed={active}
                title={item.label}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 max-sm:min-h-11 max-sm:min-w-11 text-xs whitespace-nowrap border-b-2 ${
                  active
                    ? 'text-white border-teal-300 bg-white/10'
                    : 'text-white/80 hover:text-white border-transparent'
                }`}
              >
                <item.icon size={14} className="flex-shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Who this is for, in one sentence, and the count it rests on. The
            count links to the list of what each framework cites. */}
        <p className="px-4 py-1.5 border-b border-white/10 flex-shrink-0 text-xs text-white/80 leading-snug">
          For compliance, risk and policy teams who need to see where{' '}
          <button
            type="button"
            onClick={openSources}
            className="text-white underline underline-offset-2 decoration-white/40 hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm"
          >
            {bindingCount} binding laws and {FRAMEWORKS.length - bindingCount} non-binding frameworks
          </button>{' '}
          apply, and what each one requires.
        </p>

        <div className="relative w-full flex-1 min-h-0">
          <Starfield />
          {/* Behind the (transparent) map canvas, in front of the stars. */}
          <GlassOcean map={mapObj} enabled={oceanOn} />
          <div ref={mapContainer} className="w-full h-full" />
          {/* Over the map, under every card: lighting for the sphere. */}
          <GlobeShade map={mapObj} enabled={webglOk && projection === 'globe'} />

          {!webglOk && (
            <div className="absolute inset-0 z-20 flex items-center justify-center p-6">
              <div className="max-w-md bg-[#0b1220]/95 border border-white/15 rounded-lg p-5">
                <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-white/75 mb-2">
                  Map unavailable on this device
                </p>
                <p className="text-sm text-white/90 leading-relaxed">
                  This browser has WebGL switched off, which is common on managed work
                  laptops. The globe needs it; nothing else here does.
                </p>
                <p className="text-sm text-white/75 leading-relaxed mt-2">
                  Every register is still available from the views along the top — the risk
                  matrix, controls, obligations timeline, frameworks, crosswalk and the NIST
                  playbook all work without a GPU.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {(['overview', 'matrix', 'frameworks', 'timeline'] as PanelId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPanel(id)}
                      className="text-xs px-2.5 py-1 rounded-md border border-white/25 text-white hover:bg-white/10"
                    >
                      {PANELS.find((p) => p.id === id)!.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Layers and legend. Collapsible, because together they cover a
              sixth of the window and most of the time you want the map. */}
          <div className={`${MAP_CARD} absolute top-3 left-3 w-56 z-10 flex-col max-h-[calc(100%-1.5rem)] overflow-y-auto ${webglOk ? 'flex' : 'hidden'}`}>
          <button
            type="button"
            onClick={() => setLayersOpen((v) => !v)}
            aria-expanded={layersOpen}
            className={`${MAP_CARD_HEADING} sticky top-0 z-[1] flex items-center gap-2 w-full bg-[#0b1220] rounded-t-lg px-3 py-2.5 hover:text-white ${layersOpen ? 'border-b border-white/10' : 'rounded-b-lg'}`}
          >
            <LayersIcon size={12} aria-hidden="true" />
            <span>Layers &amp; legend</span>
            <ChevronDown
              size={13}
              aria-hidden="true"
              className={`ml-auto transition-transform ${layersOpen ? '' : '-rotate-90'}`}
            />
          </button>
          {layersOpen && (
          <div className="px-3 pt-2.5 pb-3">
            <p className={`${MAP_CARD_HEADING} mb-1.5`}>Layers</p>
            <LayerToggle
              label="Compliance relief"
              hint="Countries bound by a national AI law rise; nothing else does. Mutually exclusive with Terrain relief."
              on={reliefOn}
              onChange={(v) => {
                setReliefOn(v);
                if (v) setTerrainOn(false);
              }}
            />
            <LayerToggle
              label="Satellite imagery"
              hint="Off by default. Streams photo tiles from Esri, the only outside map host this site can contact."
              on={satelliteOn}
              onChange={setSatelliteOn}
            />
            <LayerToggle
              label="Terrain relief"
              hint="Off by default. Streams elevation tiles from AWS Terrain Tiles. Turning it on switches Compliance relief off, because height can only mean one thing at a time."
              on={terrainOn}
              onChange={setTerrainOn}
            />
            <LayerToggle
              label="Animated ocean"
              hint="Shades the sea so the globe reads as a body. Waves answer zoom and drag; click the water to drop a ripple."
              on={oceanOn}
              onChange={setOceanOn}
            />
            <LayerToggle
              label="Border trail"
              hint="A highlight runs round the borders of countries with a binding national law. Off under reduced-motion."
              on={trailOn}
              onChange={setTrailOn}
            />
            <LayerToggle
              label="US state law"
              hint={`${BINDING_STATES.length} states have a binding AI statute in this register. The country stays grey because there is no national one — both facts are true at once.`}
              on={statesOn}
              onChange={setStatesOn}
            />
            <LayerToggle
              label="Institutions"
              hint="Standards bodies and regulators behind the register. From zoom 2.6."
              on={placesOn}
              onChange={setPlacesOn}
            />
            {placesOn && unpinned.length > 0 && (
              <div className="mt-2 pt-2 border-t border-white/10">
                <p className="text-[0.72rem] text-white/70 leading-snug mb-1.5">
                  No verified coordinate — listed, not pinned:
                </p>
                {unpinned.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelection({ kind: 'place', id: u.id })}
                    className="block w-full text-left text-[0.75rem] text-white/80 hover:text-white py-0.5"
                  >
                    {u.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          )}
          {layersOpen && (
            // The key's rows arrive in reading order when the metric changes, so
            // the eye is led down the new scale instead of finding it swapped.
            <Enter from="left" stagger="li" motionKey={metric} className="px-3 pt-3 pb-3 border-t border-white/10">
              {metric === 'law' ? <GlobeLegend /> : <MetricLegend def={metricById(metric)} />}
            </Enter>
          )}
          </div>

          {/* The metric switcher, centred over the map so it reads as the map's
              own control, not one of the panel's. */}
          {webglOk && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 max-w-[calc(100%-15rem)] max-sm:left-3 max-sm:right-14 max-sm:translate-x-0 max-sm:max-w-none max-sm:top-auto max-sm:bottom-3">
              <MetricSwitcher value={metric} onChange={setMetric} />
            </div>
          )}

          {hover && webglOk && (
            <CountryTooltip hover={hover} metric={metric} width={hover.w} height={hover.h} />
          )}

          <p className={`absolute bottom-3 left-3 text-[0.72rem] text-white/70 max-w-sm pointer-events-none z-10 max-sm:hidden ${webglOk && !layersOpen ? '' : 'hidden'}`}>
            Click a country, a US state or an institution. Standards have no borders — open them from the views along the top. Local-only: your assessment data never leaves this browser.
          </p>

          {deepOcean && <DeepOcean onClose={() => setDeepOcean(false)} />}

          {selection?.kind === 'state' && (
            <Enter as="aside" motionKey={`state-${selection.id}`} className="absolute top-0 right-0 h-full w-[23rem] max-w-full bg-background border-l border-border overflow-y-auto z-20">
              <StatePanel state={selection.id} onClose={() => setSelection(null)} />
            </Enter>
          )}
          {selection?.kind === 'country' && (
            <Enter as="aside" motionKey={`country-${selection.id}`} className="absolute top-0 right-0 h-full w-[23rem] max-w-full bg-background border-l border-border overflow-y-auto z-20">
              <CountryPanel country={selection.id} metric={metric} onClose={() => setSelection(null)} />
            </Enter>
          )}
          {selectedPlace && (
            <Enter as="aside" from="top" motionKey={`place-${selectedPlace.id}`} className="absolute top-3 right-3 w-[21rem] max-w-[calc(100%-1.5rem)] z-20">
              <PlaceCard place={selectedPlace} onClose={() => setSelection(null)} />
            </Enter>
          )}

          {/* Every register view, as a panel over the map. */}
          {activePanel && (
            <Enter
              as="section"
              motionKey={activePanel.id}
              aria-label={activePanel.label}
              className={`absolute inset-y-0 right-0 bg-background border-l border-border overflow-y-auto z-30 ${
                activePanel.wide ? 'w-full max-w-[64rem]' : 'w-full max-w-[36rem]'
              }`}
            >
              <div className="sticky top-0 bg-background border-b border-border px-4 flex items-center justify-between z-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {activePanel.label}
                </p>
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  aria-label={`Close ${activePanel.label}`}
                  className="inline-flex items-center gap-1 min-h-11 pl-3 pr-2 -mr-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  <X size={13} aria-hidden="true" /> Close
                </button>
              </div>
              <div className="p-4">{panelBody()}</div>
            </Enter>
          )}
        </div>

        <SiteFooter
          open={footerOpen}
          onToggle={() => setFooterOpen((v) => !v)}
          columns={footerColumns}
          quickLinks={quickLinks}
        />
      </div>
    </div>
  );
}

/**
 * The zoom at which the whole globe fills the map area. A fixed zoom left the
 * globe small in a large window and cropped in a short one; this sizes it to
 * about nine-tenths of the shorter side, whatever the window is. The constant
 * is the globe's on-screen diameter in pixels at zoom 0, measured.
 */
function globeZoom(el: HTMLElement | null): number {
  const w = el?.clientWidth || 1200;
  const h = el?.clientHeight || 700;
  const target = Math.min(w, h) * 0.9;
  return Math.min(3.2, Math.max(0.9, Math.log2(target / GLOBE_PX_AT_Z0)));
}

/**
 * The zoom at which the globe, as actually drawn, fills about nine-tenths of
 * the shorter side. `globeZoom` guesses from a constant; the camera makes the
 * true size vary with the window's shape (on a phone the guess overshot the
 * screen), so this measures and corrects. The size is close to exponential in
 * zoom, so two corrections land within a pixel or two.
 */
function fittedGlobeZoom(m: maplibregl.Map): number {
  const el = m.getContainer();
  const target = Math.min(el.clientWidth || 1200, el.clientHeight || 700) * 0.9;
  const start = m.getZoom();
  let z = start;
  for (let i = 0; i < 2; i++) {
    m.jumpTo({ zoom: z });
    const d = measureGlobeDiameter(m);
    if (!(d > 0)) break;
    z = Math.min(3.2, Math.max(0.8, z + Math.log2(target / d)));
  }
  m.jumpTo({ zoom: start });
  return z;
}

function LayerToggle({
  label,
  hint,
  on,
  onChange,
}: {
  label: string;
  hint: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    // One line per layer; the explanation appears on hover or keyboard focus.
    // Seven always-open paragraphs covered a third of the map.
    <label className="group flex items-start gap-2 py-1 cursor-pointer">
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} className="mt-0.5" style={{ accentColor: ACCENT }} />
      <span className="min-w-0">
        <span className="block text-xs text-white/90 leading-tight">{label}</span>
        <span className="sr-only group-hover:not-sr-only group-focus-within:not-sr-only group-hover:block group-focus-within:block text-[0.72rem] text-white/70 leading-snug mt-0.5">{hint}</span>
      </span>
    </label>
  );
}
