export const tracks = [
  {
    slug: "robotics", label: "Robotics", title: "Robotics",
    intro: "I explore how robots estimate depth, plan routes around obstacles and communicate with controllers.",
  },
  {
    slug: "vision", label: "Vision", title: "Computer Vision",
    intro: "I use stereo geometry and spatial classification to explore how image coordinates become distances and labels.",
  },
  {
    slug: "ai", label: "AI", title: "AI & Machine Learning",
    intro: "I compare two ways to classify points: learning from nearby examples and applying a fixed decision rule to noisy signals.",
  },
  {
    slug: "software", label: "Software", title: "Software Engineering",
    intro: "I use TypeScript to build interactive engineering tools and Next.js to publish them as a static site with role-specific project collections.",
  },
  {
    slug: "embedded", label: "Embedded", title: "Embedded Systems",
    intro: "I explore serial communication and sensor data, from timing individual bits to estimating range from a stereo camera.",
  },
  {
    slug: "communications", label: "Communications", title: "Communications",
    intro: "I study how signals carry information and how modulation, timing and noise affect the receiver.",
  },
] as const;

export type Track = typeof tracks[number];
export type Simulation = "am" | "uart" | "qpsk" | "route" | "stereo" | "knn";

const repository = "https://github.com/wwwkki/wwwkki.github.io";
// Pin line links to the revision that introduced the six browser labs.
const snapshot = repository + "/blob/1ab45fc85cdde1f784f829cd02695c8f4901fcc3/";

type Project = {
  // Lower numbers appear first within the corresponding portfolio.
  ranks: Partial<Record<Track["slug"], number>>;
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  notes: string;
  source?: string;
} & (
  | { simulation: Simulation }
  | { demo: string; cover: string }
  | {
      cover: string;
      source: string;
      deployment?: string;
      caseStudy: { title: string; body: string; link: string; label: string }[];
    }
);

export const projects: Project[] = [
  {
    slug: "portfolio",
    title: "Engineering Portfolio",
    category: "Software Engineering",
    ranks: { software: 0 },
    description: "One project catalog powers six tailored portfolios, each with its own shareable URL and project order.",
    tags: ["Next.js", "TypeScript", "GitHub Actions"],
    cover: "/projects/portfolio.svg",
    source: repository,
    deployment: repository + "/actions/runs/49861507496",
    notes: "A recruiter looking for robotics work should see path planning first. An embedded systems recruiter should see serial communication first. Maintaining separate copies of the same projects would make those pages easy to update inconsistently.",
    caseStudy: [
      {
        title: "Rank projects by role",
        body: "Each entry stores a rank for the roles it fits. The gallery selects entries with a rank for the requested role, then sorts them. The same UART simulator appears first for embedded systems and third for robotics.",
        link: snapshot + "src/data/projects.ts#L109-L115",
        label: "Project selection code",
      },
      {
        title: "Make every résumé link work directly",
        body: "Next.js generates a static page for each populated role at build time. Each role has its own title and description. The project URL carries the referring role so visitors can return to the same collection.",
        link: snapshot + "src/app/for/%5Brole%5D/page.tsx#L8-L24",
        label: "Static route generation",
      },
      {
        title: "Publish through GitHub Pages",
        body: "A push to main triggers GitHub Actions. The workflow installs locked dependencies, builds the site and deploys the exported files to GitHub Pages. The browser runs each simulation locally.",
        link: snapshot + ".github/workflows/deploy.yml",
        label: "Deployment workflow",
      },
    ],
  },
  {
    slug: "route",
    title: "Grid Path Planner",
    category: "Robotics",
    ranks: { robotics: 1, software: 1 },
    description: "Edit obstacles on a grid and watch a shortest path recompute from start to goal.",
    tags: ["Breadth-first search", "TypeScript"],
    notes: "Each free cell connects to its four immediate neighbors. Breadth-first search visits cells in order of distance and records each predecessor. Following those links back from the goal gives a shortest route when every move costs one step. The robot is a point in this model.",
    simulation: "route",
    source: snapshot + "src/lib/labs.ts#L7-L27",
  },
  {
    slug: "stereo",
    title: "Stereo Depth Lab",
    category: "Computer Vision",
    ranks: { vision: 1, robotics: 2, embedded: 2 },
    description: "Change the camera spacing and pixel disparity to triangulate a point in 3D.",
    tags: ["Stereo vision", "Triangulation"],
    notes: "Two parallel pinhole cameras observe the same point. With a focal length of 600 pixels, depth in meters equals 600 times the camera separation in meters divided by disparity in pixels. Doubling the disparity halves the depth. This ideal model assumes rectified images and a correct match.",
    simulation: "stereo",
    source: snapshot + "src/lib/labs.ts#L29-L31",
  },
  {
    slug: "knn",
    title: "Nearest Neighbor Lab",
    category: "Machine Learning",
    ranks: { ai: 1, software: 2, vision: 2 },
    description: "Move a sample through a labeled point cloud and see which neighbors decide its class.",
    tags: ["k-NN", "Classification"],
    notes: "The classifier ranks synthetic 2D samples by Euclidean distance and takes a majority vote among the closest k. Circles and squares encode the two classes. An odd k prevents tied votes. Change k near the boundary to see how the prediction responds to outliers.",
    simulation: "knn",
    source: snapshot + "src/lib/labs.ts#L33-L49",
  },
  {
    slug: "am",
    ranks: { communications: 2 },
    title: "AM Waveform Lab",
    category: "Communications",
    description: "Adjust the carrier frequency and modulation depth to see how a message shapes a radio signal.",
    tags: ["Modulation", "DSP"],
    notes: "A 1 kHz cosine varies the amplitude of a higher-frequency carrier. The dashed lines trace the envelope. Increase the depth beyond 100% and the carrier reverses phase near each trough, distorting the output of a simple envelope detector.",
    simulation: "am",
    source: snapshot + "src/lib/signals.ts#L5-L9",
  },
  {
    slug: "uart",
    ranks: { embedded: 1, robotics: 3, software: 3, communications: 3 },
    title: "UART Frame Explorer",
    category: "Embedded",
    description: "Encode a byte as a serial frame and inspect how the baud rate affects transmission time.",
    tags: ["Serial I/O", "8N1"],
    notes: "The line idles high. A low start bit precedes eight data bits, least significant bit first, and one high stop bit. With no parity, each byte takes ten bit periods to transmit. Try 0 or 255 to see where the start and stop transitions occur.",
    simulation: "uart",
    source: snapshot + "src/lib/signals.ts#L1-L3",
  },
  {
    slug: "qpsk",
    ranks: { communications: 1, ai: 2 },
    title: "QPSK Constellation",
    category: "Communications",
    description: "Explore how noise scatters received symbols and causes decision errors in a digital receiver.",
    tags: ["I/Q", "AWGN"],
    notes: "Each point carries two bits. The receiver assigns each noisy sample to a quadrant using the signs of I and Q. A fixed noise sequence makes settings comparable. The error rate is measured on this simulated sample, not a theoretical bound.",
    simulation: "qpsk",
    source: snapshot + "src/lib/signals.ts#L11-L28",
  },
];

export function projectsFor(track?: Track) {
  if (!track) return projects;
  const rank = (project: Project) => project.ranks[track.slug] ?? Infinity;
  return projects.filter(p => Number.isFinite(rank(p))).sort((a,b) => rank(a) - rank(b));
}

export const portfolios = tracks.filter(track => projectsFor(track).length > 0);
