export type ArchitecturalHotspot = {
  id: string;
  position: [number, number, number];
  title: string;
  tag: string;
  text: string;
  focusPos: [number, number, number];
  focusTarget: [number, number, number];
};

export const ARCHITECTURAL_HOTSPOTS: ArchitecturalHotspot[] = [
  {
    id: "lobby",
    position: [1.2, 0.6, 2.1],
    title: "Lobby & arrival",
    tag: "Entrance · Conversion",
    text: "Double-height glazed lobby where the walkthrough hands over to a site-visit booking or brochure request.",
    focusPos: [7.5, 2.6, 11],
    focusTarget: [0, 0.8, 1.5],
  },
  {
    id: "residences",
    position: [2.3, 6.5, 1.9],
    title: "Residences",
    tag: "Architecture · Interiors",
    text: "Every home is furnished in one of five styles. Use Interiors to step inside one, connected to unit inventory or CRM in production.",
    focusPos: [10.5, 8, 11],
    focusTarget: [0, 6.5, 0],
  },
  {
    id: "crown",
    position: [0, 14.6, 0],
    title: "Rooftop & crown",
    tag: "Rooftop · Horizon",
    text: "Rooftop terrace and crown lighting that marks the tower on the skyline (concept demonstration).",
    focusPos: [10, 16.5, 10],
    focusTarget: [0, 13.8, 0],
  },
  {
    id: "plaza",
    position: [4.5, 0.15, 5],
    title: "Plaza & streetscape",
    tag: "Landscape · Neighbourhood",
    text: "Landscaped plaza, planting and street lighting that set the arrival experience (concept).",
    focusPos: [11, 4, 14],
    focusTarget: [3.5, 0.3, 4],
  },
];
