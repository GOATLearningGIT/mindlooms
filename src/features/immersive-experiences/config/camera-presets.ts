// Scene units: the GLB tower (TOWER_SCALE 0.13) stands at the origin, ~14.7 tall, lobby facing +x/+z.
export const CAM_WAYPOINTS: ReadonlyArray<[number, number, number]> = [
  [33, 18, 37],   // Act 01: Blueprint — aerial establishing shot
  [15, 5.5, 25],  // Act 02: Arrival — street-level approach, whole tower in frame
  [7.5, 3, 12.5], // Act 03: Amenity — lobby, podium and plaza
  [13, 9.5, 11],  // Act 04: Architecture & levels — facade and balconies
  [-15, 9, 30],   // Act 05: Signature composition from the opposite corner
];

export const CAM_TARGETS: ReadonlyArray<[number, number, number]> = [
  [0, 5.5, 0],
  [0, 7, 0],
  [0, 1.6, 1.5],
  [0, 8, 0],
  [0, 7.5, 0],
];

export type FloorBand = {
  id: string;
  label: string;
  levelRange: string;
  yStart: number;
  yEnd: number;
  summary: string;
  focusPos: [number, number, number];
  focusTarget: [number, number, number];
};

// Level n sits at (6 + (n - 2) * 3.4) m in the model; × 0.13 for scene units.
export const FLOOR_BANDS: FloorBand[] = [
  {
    id: "crown",
    label: "Sky Terrace & Crown",
    levelRange: "Levels 25–31",
    yStart: 10.95,
    yEnd: 14.7,
    summary: "Top-floor residences, rooftop terrace and crown lighting with panoramic views (concept).",
    focusPos: [10, 15.5, 10],
    focusTarget: [0, 12.8, 0],
  },
  {
    id: "upper",
    label: "Upper Residences",
    levelRange: "Levels 13–24",
    yStart: 5.64,
    yEnd: 10.95,
    summary: "Glass-fronted residences with deep balconies and bronze detailing (concept).",
    focusPos: [10.5, 10, 11],
    focusTarget: [0, 8.3, 0],
  },
  {
    id: "mid",
    label: "Mid-Rise Living",
    levelRange: "Levels 02–12",
    yStart: 0.78,
    yEnd: 5.64,
    summary: "Furnished homes in five interior styles, from Warm to Japandi (concept).",
    focusPos: [10.5, 5, 12],
    focusTarget: [0, 3.2, 0],
  },
  {
    id: "podium",
    label: "Lobby & Arrival",
    levelRange: "Level 01",
    yStart: 0,
    yEnd: 0.78,
    summary: "Double-height glazed lobby, landscaped plaza and street-level arrival (concept).",
    focusPos: [7.5, 2.6, 11],
    focusTarget: [0, 0.8, 1.5],
  },
];
