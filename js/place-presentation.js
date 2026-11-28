import { t } from "./i18n.js";

const PRESENTATIONS = new Map([
  ["city", Object.freeze({ id: "city", iconPath: "assets/icons/places/city.svg", markerColor: "#c9d1d9" })],
  ["village", Object.freeze({ id: "village", iconPath: "assets/icons/places/village.svg", markerColor: "#c9d1d9" })],
  ["area", Object.freeze({ id: "area", iconPath: "assets/icons/places/area.svg", markerColor: "#8fb3c9" })],
  ["river", Object.freeze({ id: "river", iconPath: "assets/icons/places/river.svg", markerColor: "#8fb3c9" })],
  ["route", Object.freeze({ id: "route", iconPath: "assets/icons/places/route.svg", markerColor: "#b99ad6" })],
  ["temple", Object.freeze({ id: "temple", iconPath: "assets/icons/places/temple.svg", markerColor: "#b8c7a4" })],
  ["castle", Object.freeze({ id: "castle", iconPath: "assets/icons/places/castle.svg", markerColor: "#b8c7a4" })],
  ["literary_landmark", Object.freeze({ id: "literary_landmark", iconPath: "assets/icons/places/landmark.svg", markerColor: "#d9a0b7" })]
]);

const TYPE_PRESENTATIONS = new Map([
  ["settlement", "city"],
  ["urban_area", "city"],
  ["city", "city"],
  ["town", "city"],
  ["town_area", "city"],
  ["port_town", "city"],
  ["port", "city"],
  ["port_district", "city"],
  ["historic_port", "city"],
  ["settlement_area", "village"],
  ["village", "village"],
  ["post_town", "village"],
  ["post_town_area", "village"],
  ["locality", "village"],
  ["historic_locality", "village"],
  ["settlement_route", "village"],
  ["area", "area"],
  ["region", "area"],
  ["regional_destination", "area"],
  ["valley", "area"],
  ["mountain", "area"],
  ["island", "area"],
  ["island_coast", "area"],
  ["historic_battlefield_route", "area"],
  ["narrative_area", "area"],
  ["river", "river"],
  ["pond", "river"],
  ["waterfalls", "river"],
  ["route", "route"],
  ["route_waypoint", "route"],
  ["pass", "route"],
  ["mountain_route", "route"],
  ["bridge", "route"],
  ["bridge_corridor", "route"],
  ["district_bridge", "route"],
  ["river_crossing", "route"],
  ["checkpoint", "route"],
  ["ferry", "route"],
  ["temple", "temple"],
  ["temple_area", "temple"],
  ["temple_complex", "temple"],
  ["mountain_temple_area", "temple"],
  ["shrine", "temple"],
  ["shrine_area", "temple"],
  ["shrine_complex", "temple"],
  ["sacred_area", "temple"],
  ["castle", "castle"],
  ["castle_complex", "castle"],
  ["castle_site", "castle"],
  ["fortified_site", "castle"],
  ["castle_context", "castle"],
  ["site", "castle"],
  ["narrative_site", "literary_landmark"],
  ["traditional_duel_site", "literary_landmark"]
]);

export function getPlacePresentation(type) {
  const presentationId = TYPE_PRESENTATIONS.get(type);
  return presentationId ? PRESENTATIONS.get(presentationId) : null;
}

export function isApproximateLocation(location) {
  return location?.coordinate_precision === "approximate_area";
}

export function getPlaceLegendEntries(types) {
  const used = new Set();
  for (const type of types ?? []) {
    const presentation = getPlacePresentation(type);
    if (presentation) used.add(presentation.id);
  }
  return [...PRESENTATIONS.values()]
    .filter(presentation => used.has(presentation.id))
    .map(presentation => ({ ...presentation, legendLabel: t(`legend.${presentation.id}`) }));
}
