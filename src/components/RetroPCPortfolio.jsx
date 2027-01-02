import { useEffect, useMemo, useRef, useState } from "react";
import CdAutoRunLauncher, { CD_TRACKS } from "./CdAutoRunLauncher";
import CameraFilmViewer from "./CameraFilmViewer";

// Exact 16x16 two-tone pixel icon rect coordinates from retro-pc.framer.website
const PIXEL_ICONS = {
  work: {
    fill0: [
      [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4],
      [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6],
      [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7], [14, 7],
      [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
      [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9],
      [1, 10], [2, 10], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10], [14, 10],
      [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [13, 11], [14, 11],
      [1, 12], [2, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12], [13, 12], [14, 12]
    ],
    fill1: [
      [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [0, 3], [6, 3], [0, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4],
      [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5],
      [0, 6], [15, 6], [0, 7], [15, 7], [0, 8], [15, 8], [0, 9], [15, 9], [0, 10], [15, 10], [0, 11], [15, 11], [0, 12], [15, 12],
      [0, 13], [1, 13], [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [13, 13], [14, 13], [15, 13]
    ]
  },
  about: {
    fill0: [
      [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [12, 2],
      [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [13, 4],
      [4, 5], [11, 5], [12, 5], [13, 5], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [4, 7], [13, 7],
      [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [4, 9], [12, 9], [13, 9],
      [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10], [4, 11], [13, 11],
      [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12], [13, 12], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [13, 13]
    ],
    fill1: [
      [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [3, 1], [11, 1], [12, 1], [3, 2], [11, 2], [13, 2],
      [3, 3], [11, 3], [12, 3], [13, 3], [14, 3], [3, 4], [14, 4], [3, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [14, 5],
      [3, 6], [14, 6], [3, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [14, 7], [3, 8], [14, 8],
      [3, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [14, 9], [3, 10], [14, 10],
      [3, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [14, 11], [3, 12], [14, 12], [3, 13], [14, 13],
      [3, 14], [4, 14], [5, 14], [6, 14], [7, 14], [8, 14], [9, 14], [10, 14], [11, 14], [12, 14], [13, 14], [14, 14]
    ]
  },
  services: {
    fill0: [
      [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6],
      [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7],
      [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9],
      [2, 10], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10],
      [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [13, 11],
      [2, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12], [13, 12]
    ],
    fill1: [
      [6, 2], [7, 2], [8, 2], [9, 2], [5, 3], [10, 3], [5, 4], [10, 4],
      [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [13, 5], [14, 5],
      [1, 6], [14, 6], [1, 7], [14, 7], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
      [1, 9], [7, 9], [8, 9], [14, 9], [1, 10], [14, 10], [1, 11], [14, 11], [1, 12], [14, 12],
      [1, 13], [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [13, 13], [14, 13]
    ]
  },
  journal: {
    fill0: [
      [3, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [3, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2], [12, 2],
      [3, 3], [5, 3], [12, 3], [3, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4],
      [3, 5], [5, 5], [10, 5], [11, 5], [12, 5], [3, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6],
      [3, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [3, 8], [5, 8], [12, 8],
      [3, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [3, 10], [5, 10], [11, 10], [12, 10],
      [3, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [3, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12]
    ],
    fill1: [
      [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [13, 0],
      [2, 1], [4, 1], [13, 1], [2, 2], [4, 2], [13, 2], [2, 3], [4, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [13, 3],
      [2, 4], [4, 4], [13, 4], [2, 5], [4, 5], [6, 5], [7, 5], [8, 5], [9, 5], [13, 5], [2, 6], [4, 6], [13, 6], [2, 7], [4, 7], [13, 7],
      [2, 8], [4, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [13, 8], [2, 9], [4, 9], [13, 9],
      [2, 10], [4, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [13, 10], [2, 11], [4, 11], [13, 11], [2, 12], [4, 12], [13, 12],
      [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [13, 13]
    ]
  },
  contact: {
    fill0: [
      [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [13, 4],
      [1, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [14, 5],
      [1, 6], [2, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [13, 6], [14, 6],
      [1, 7], [2, 7], [3, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [12, 7], [13, 7], [14, 7],
      [1, 8], [2, 8], [3, 8], [4, 8], [6, 8], [7, 8], [8, 8], [9, 8], [11, 8], [12, 8], [13, 8], [14, 8],
      [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9],
      [1, 10], [2, 10], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10], [14, 10],
      [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [13, 11], [14, 11]
    ],
    fill1: [
      [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [13, 3], [14, 3], [15, 3],
      [0, 4], [1, 4], [14, 4], [15, 4], [0, 5], [2, 5], [13, 5], [15, 5], [0, 6], [3, 6], [12, 6], [15, 6], [0, 7], [4, 7], [11, 7], [15, 7],
      [0, 8], [5, 8], [10, 8], [15, 8], [0, 9], [6, 9], [7, 9], [8, 9], [9, 9], [15, 9], [0, 10], [15, 10], [0, 11], [15, 11],
      [0, 12], [1, 12], [2, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12], [13, 12], [14, 12], [15, 12]
    ]
  },
  cv: {
    fill0: [
      [2, 2], [3, 2], [4, 2], [11, 2], [12, 2], [2, 3], [3, 3], [4, 3], [11, 3], [12, 3], [13, 3], [2, 4], [3, 4], [4, 4], [11, 4], [12, 4], [13, 4],
      [2, 5], [3, 5], [4, 5], [11, 5], [12, 5], [13, 5], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6],
      [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7], [2, 8], [13, 8],
      [2, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [13, 9], [2, 10], [4, 10], [11, 10], [13, 10],
      [2, 11], [4, 11], [9, 11], [10, 11], [11, 11], [13, 11], [2, 12], [13, 12], [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [13, 13]
    ],
    fill1: [
      [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [1, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [13, 2],
      [1, 3], [5, 3], [6, 3], [7, 3], [10, 3], [14, 3], [1, 4], [5, 4], [6, 4], [7, 4], [10, 4], [14, 4], [1, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [14, 5],
      [1, 6], [14, 6], [1, 7], [14, 7], [1, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [14, 8],
      [1, 9], [3, 9], [12, 9], [14, 9], [1, 10], [3, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [12, 10], [14, 10],
      [1, 11], [3, 11], [5, 11], [6, 11], [7, 11], [8, 11], [12, 11], [14, 11], [1, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 12], [12, 12], [14, 12],
      [1, 13], [14, 13], [1, 14], [2, 14], [3, 14], [4, 14], [5, 14], [6, 14], [7, 14], [8, 14], [9, 14], [10, 14], [11, 14], [12, 14], [13, 14], [14, 14]
    ]
  }
};

const RESUME_CV_URL = "/Jasmin-Resume.pdf";

const DESKTOP_PAGES = [
  { id: "work", label: "Projects" },
  { id: "about", label: "About me" },
  { id: "contact", label: "Contact" },
  { id: "cv", label: "Resume" }
];

const WORK_PROJECTS = [
  {
    id: "estilova-interior",
    name: "Estilova Interior",
    shortName: "Estilova",
    year: "2026",
    image: "/projects/estilova-interior-ui.jpg",
    alt: "Elevated walnut material studio mockup showing Estilova Interior live website on silver laptop and iPhone",
    category: "Live Website · Interior Architecture",
    summary:
      "Luxury interior design & turnkey architecture website featuring curated Handpicked Materials showcase slides, 360-degree view walkthroughs, process steps, and featured space stories.",
    liveUrl: "https://www.estilovainterior.com"
  },
  {
    id: "nycu-corporate-uniforms",
    name: "New York Corporate Uniforms",
    shortName: "New York",
    year: "2026",
    image: "/projects/nycu-uniforms-ui.jpg",
    alt: "Editorial travertine studio mockup showing New York Corporate Uniforms live website on Apple Studio Display and iPad Pro",
    category: "Live Website · Corporate Apparel",
    summary:
      "Live corporate uniform manufacturing website featuring the interactive Transform uniform comparison toggle, tailored brand storytelling, categorized product catalog, and responsive B2B inquiry flow.",
    liveUrl: "https://newyorkcorporateuniforms.in/"
  },
  {
    id: "boxpool-web-ui",
    name: "Boxpool",
    year: "2026",
    image: "/projects/boxpool-web-ui.jpg",
    alt: "Creative multi-device studio mockup displaying the live Boxpool packaging website on MacBook Pro and iPhone",
    category: "Live Website · Packaging Brand",
    summary:
      "Live custom packaging and corrugated box brand website featuring interactive 3D packaging visuals, a structured All Products catalog, search filtering, and mobile-first UX.",
    liveUrl: "https://boxpool.in/",
    figmaUrl:
      "https://www.figma.com/design/9y2Oaxwrvih9IIrI8j35fc/BOXPOOL-WEBSITE?node-id=0-1&t=kf7KAeNxaLUmSJ9m-1"
  },
  {
    id: "fidiots-web-ui",
    name: "Fidiots Web UI",
    year: "2026",
    image: "/projects/fidiots-web-ui.jpg",
    alt: "Creative multi-device studio mockup displaying Fidiots website UI on MacBook Pro and iPhone",
    category: "Web UI/UX · Agency Website",
    summary:
      "Complete 5-page digital design agency website (Home, About Us, Our Services, Our Works, Contact) designed in Figma with bold yellow highlights, tactile cards, and sharp editorial hierarchy.",
    figmaUrl:
      "https://www.figma.com/design/uLqMgEwWQsaiXkEkX3t2hq/Fidiots-Web-UI?node-id=176-1795&t=hKPiJyNQk4MtaJb6-1"
  },
  {
    id: "bolo",
    name: "Bolo",
    year: "2025",
    image: "https://framerusercontent.com/images/YKKndFOZarSnheVGyBcTvHA16oY.jpg?scale-down-to=1024",
    alt: "Four stacked cake boxes in orange, pink, yellow and brown, each with its flavour across the lid",
    category: "Identity · Packaging",
    summary: "Bakery identity and four-flavour cake box system drawn cleanly to die-line and printed on uncoated board."
  },
  {
    id: "last-light",
    name: "Last Light",
    year: "2025",
    image: "https://framerusercontent.com/images/HadxML3ZgDoWETX2Y6F7hcdgVFg.jpg?scale-down-to=1024",
    alt: "The open press box with a sticker sheet and a USB drive",
    category: "Launch Kit",
    summary: "Physical press kit, sticker sheet, USB drive casing and store-page key art for an indie game by Farol."
  },
  {
    id: "rumo",
    name: "Rumo",
    year: "2025",
    image: "https://framerusercontent.com/images/MbXEyiaiEvT0uIzQJU8A37uVfaY.jpg?scale-down-to=1024",
    alt: "Three meal pouches for breakfast, lunch and dinner, each marked 03",
    category: "Packaging",
    summary: "Minimalist numbered meal pouch system separating breakfast, lunch and dinner with stark technical typography."
  },
  {
    id: "recibo",
    name: "Recibo",
    year: "2025",
    image: "https://framerusercontent.com/images/jgieOtI2AWNGoaja2VZqmFO1jvc.jpg?scale-down-to=1024",
    alt: "A purple Q2 report cover on a bed of paper clips",
    category: "Identity · Print",
    summary: "Quarterly financial report architecture and custom tabular display hierarchy for a Baltic studio."
  },
  {
    id: "kopje",
    name: "Kopje",
    year: "2024",
    image: "https://framerusercontent.com/images/11iRD7y5EXqOpeWL1BXXXZppIvM.jpg?scale-down-to=1024",
    alt: "An orange cup carrier and a pink paper bag with a menu tag",
    category: "Packaging · Identity",
    summary: "Takeaway cup carriers, pink counter bags and menu tags designed for a neighbourhood coffee bar in Kalamaja."
  },
  {
    id: "vidro",
    name: "Vidro",
    year: "2024",
    image: "https://framerusercontent.com/images/0rJZ7AESLiNHfHQB0Op5ot116s.jpg?scale-down-to=1024",
    alt: "The blue specimen book under an empty glass jar and its shadow",
    category: "Identity · Publication",
    summary: "Glassworks monograph and type specimen book built around crisp grids and physical ink swatches."
  },
  {
    id: "cais",
    name: "Cais",
    year: "2024",
    image: "https://framerusercontent.com/images/6MXH8yxtWLqFP9ZxPpvi6oPW0w.jpg?scale-down-to=1024",
    alt: "Three trail cards with orange, green and blue route lines on a granite rock",
    category: "Print · Wayfinding",
    summary: "Waterproof colour-coded trail cards for coastal hiking routes along northern granite headlands."
  },
  {
    id: "corte",
    name: "Corte",
    year: "2023",
    image: "https://framerusercontent.com/images/6dKLtCJhqamNE5nEWpjkYdwN0yM.jpg?scale-down-to=1024",
    alt: "An open black gift box holding a voucher and red cards",
    category: "Packaging",
    summary: "Two-piece rigid gift box, voucher sleeve and blind-debossed loyalty cards for a bespoke atelier."
  },
  {
    id: "viga",
    name: "Viga",
    year: "2023",
    image: "https://framerusercontent.com/images/7uR6vnPTMepIPu4z5b5nokHq8.jpg?scale-down-to=1024",
    alt: "A rust-red business card leaning on a steel I-beam",
    category: "Identity",
    summary: "Industrial structural engineering mark and duplexed rust-red cotton stationery suite."
  },
  {
    id: "dobra",
    name: "Dobra",
    year: "2023",
    image: "https://framerusercontent.com/images/5gvg1ah2dBruEeFIN996v03zRI.jpg?scale-down-to=1024",
    alt: "A tablet showing a photo gallery on a dark velvet sofa",
    category: "Website",
    summary: "Editorial Framer website and fast touch gallery built for an independent interior architecture practice."
  }
];

const PROCESS_STEPS = [
  {
    step: "Step 1 of 4",
    title: "Brief",
    time: "Week 1",
    desc: "A call about what you sell, who buys it and what has to exist by when. I reply with a one-page plan.",
    out: "You get: A one-page plan and a fixed price."
  },
  {
    step: "Step 2 of 4",
    title: "Sketches",
    time: "Weeks 2 to 3",
    desc: "Two directions, drawn far enough to judge on your real product: the box on the shelf, the page on a phone.",
    out: "You get: Two directions to choose from."
  },
  {
    step: "Step 3 of 4",
    title: "Making",
    time: "Weeks 3 to 5",
    desc: "The chosen direction built out for every piece, with two rounds of changes along the way.",
    out: "You get: Every piece, finished and checked."
  },
  {
    step: "Step 4 of 4",
    title: "Handover",
    time: "Week 6",
    desc: "Files for print and screen, the one-page guide, and a call to walk your team through it.",
    out: "You get: Files, the guide and a handover call."
  }
];

const TIMELINE = [
  { year: "2014", text: "First freelance job: menus for a café in Tartu." },
  { year: "2016", text: "Three years at a packaging studio in Tallinn." },
  { year: "2019", text: "Went independent. First website built in Framer two years later." },
  { year: "2025", text: "Shortlisted at the European Design Awards." }
];

const STATIC_HERO_BIO = "I design meaningful journeys leading toward";
const HERO_JOURNEY_POINTS = [
  "Business growth",
  "Better solutions",
  "Digital innovation",
  "User satisfaction"
];

const EXPERIENCE_ROWS = [
  {
    id: "experience",
    title: "KOKO STUDIO",
    subtitle: "UI/UX Designer — Product & Web Interfaces",
    period: "1+ Year"
  },
  {
    id: "expertise",
    title: "Expertise",
    subtitle: "UI Design · UX Design · Wireframing · Prototyping",
    period: "Core Skills"
  },
  {
    id: "focus",
    title: "My Focus",
    subtitle: "Creative Thinking · Problem Solving · User-Centered Design",
    period: "Approach"
  }
];

const MEMORY_IMAGES = [
  "/memories/mem-1.jpg",
  "/memories/mem-2.jpg",
  "/memories/mem-3.jpg",
  "/memories/mem-4.jpg",
  "/memories/mem-5.jpg"
];

const DAILY_TOOLS = [
  { id: "figma", name: "Figma" },
  { id: "xd", name: "Adobe XD" },
  { id: "framer", name: "Framer" },
  { id: "notion", name: "Notion" },
  { id: "photoshop", name: "Photoshop" },
  { id: "illustrator", name: "Illustrator" }
];

const CONTACT_CHANNELS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/jasmin-rathod-9545a232b",
    hint: "Profile & work updates",
    href: "https://www.linkedin.com/in/jasmin-rathod-9545a232b",
    action: "OPEN ↗",
    external: true
  },
  {
    id: "email",
    label: "Email",
    handle: "rathodjasminbhai1207@gmail.com",
    hint: "Direct inbox",
    href: "mailto:rathodjasminbhai1207@gmail.com",
    action: "MAIL ↗",
    copyValue: "rathodjasminbhai1207@gmail.com",
    external: false
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+91 76005 80542",
    hint: "Quick chat & calls",
    href: "https://wa.me/917600580542",
    action: "CHAT ↗",
    copyValue: "+91 76005 80542",
    external: true
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@damnnn_jazzzzzz",
    hint: "Visuals & creative feed",
    href: "https://www.instagram.com/damnnn_jazzzzzz/",
    action: "FOLLOW ↗",
    external: true
  }
];

function AboutPillarIcon({ id }) {
  const paths = {
    experience:
      "M5 2h6v2h3v9H2V4h3V2Zm1.5 1.5V4h3v-.5h-3ZM3.5 5.5v2h9v-2h-9Zm0 3.5v2.5h9V9h-3v1h-3V9h-3Z",
    expertise:
      "M2 2h12v12H2V2Zm1.5 1.5v2.5h9V3.5h-9Zm0 4v5h4v-5h-4Zm5.5 0v2h3.5v-2H9Zm0 3.5v1.5h3.5V11H9Z",
    focus:
      "M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2V2Zm1 2v1H4v2H3v2h1v2h2v1h4v-1h2V9h1V7h-1V5h-2V4H6Zm1 3h2v2H7V7Z",
    figma:
      "M4 2h4v3H4V2Zm4 0h4v3H8V2ZM4 6h4v3H4V6Zm5 0h3v3H9V6ZM4 10h4v4H5v-1H4v-3Z",
    xd:
      "M1 1h14v14H1V1ZM2 2v12h12V2H2ZM3 5h1v1H3ZM4 6h1v1H4ZM5 7h1v2H5ZM6 6h1v1H6ZM7 5h1v1H7ZM3 10h1v1H3ZM4 9h1v1H4ZM6 9h1v1H6ZM7 10h1v1H7ZM11 5h1v6H9V7h2V5ZM10 8v2h1V8h-1Z",
    framer:
      "M3 2h10v1H3ZM5 3h8v1H5ZM7 4h6v1H7ZM9 5h4v1H9ZM3 6h6v1H3ZM3 7h8v1H3ZM3 8h10v2H3ZM3 10h5v1H3ZM4 11h4v1H4ZM5 12h3v1H5ZM6 13h2v1H6Z",
    notion:
      "M4 2h8v1H4ZM3 3h1v1H3ZM12 3h2v1h-2ZM2 4h12v10H2V4ZM3 5v8h10V5H3ZM5 6h1v6H5ZM6 7h1v1H6ZM7 8h1v1H7ZM8 9h1v1H8ZM9 6h2v6H9V6Z",
    photoshop:
      "M1 1h14v14H1V1ZM2 2v12h12V2H2ZM4 5h3v1h1v2H7v1H5v2H4V5ZM5 6v2h2V6H5ZM9 7h3v1h-2v1h2v2H9v-1h2V9H9V7Z",
    illustrator:
      "M1 1h14v14H1V1ZM2 2v12h12V2H2ZM5 5h2v1h1v5H7V9H5v2H4V6h1V5ZM5 6v2h2V6H5ZM10 5h1v1h-1V5ZM10 7h1v4h-1V7Z",
    linkedin:
      "M1 1h14v14H1V1ZM2 2v12h12V2H2ZM4 4h2v2H4V4ZM4 7h2v5H4V7ZM7 7h2v1h1V7h2v1h1v4h-2V9H9v3H7V7Z",
    email:
      "M1 3h14v10H1V3ZM2 4v1h1v1h2v1h2v1h2V7h2V6h2V5h1V4H2ZM2 6v6h12V6h-1v1h-2v1H9v1H7V8H5V7H3V6H2Z",
    whatsapp:
      "M4 2h8v1h2v2h1v6h-1v2h-2v1H5l-3 1 1-3V5h1V3h1V2Zm1 3v1h1v2h1v1h2v1h2v-1h-1V8H9V7H8V6H6V5H5Z",
    instagram:
      "M3 2h10v1h1v10h-1v1H3v-1H2V3h1V2Zm0 2v8h10V4H3Zm7 1h2v1h-2V5ZM6 6h4v1h1v3h-1v1H6v-1H5V7h1V6Zm1 1v3h2V7H7Z"
  };
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className="h-full w-full">
      <path d={paths[id]} fill="currentColor" />
    </svg>
  );
}

function PixelSvg({ id, size = 44, glow = true, highlighted = false, color = "#f4f4f5" }) {
  const data = PIXEL_ICONS[id];
  if (!data) return null;
  const filterVal = glow
    ? highlighted
      ? "drop-shadow(0 0 10px rgba(244, 244, 245, 0.92)) brightness(1.14)"
      : "drop-shadow(0 0 6px rgba(244, 244, 245, 0.58))"
    : "none";
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      shapeRendering="crispEdges"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        display: "block",
        overflow: "visible",
        filter: filterVal
      }}
    >
      <g style={{ fill: color, opacity: 0.32 }}>
        {data.fill0.map(([x, y], i) => (
          <rect key={`f0-${i}`} x={x} y={y} width="1.02" height="1.02" />
        ))}
      </g>
      <g style={{ fill: color }}>
        {data.fill1.map(([x, y], i) => (
          <rect key={`f1-${i}`} x={x} y={y} width="1.02" height="1.02" />
        ))}
      </g>
    </svg>
  );
}

function ZoomIcon({ type }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-5 w-5" shapeRendering="crispEdges">
      <rect x="4.5" y="0.5" width="3" height="1" fill="currentColor" />
      <rect x="2.5" y="1.5" width="7" height="1" fill="currentColor" />
      <rect x="1.5" y="2.5" width="2" height="1" fill="currentColor" />
      <rect x="8.5" y="2.5" width="2" height="1" fill="currentColor" />
      <rect x="0.5" y="4.5" width="1.5" height="3" fill="currentColor" />
      <rect x="9.5" y="4.5" width="1.5" height="3" fill="currentColor" />
      <rect x="1.5" y="8.5" width="2" height="1" fill="currentColor" />
      <rect x="8.5" y="8.5" width="2" height="1" fill="currentColor" />
      <rect x="2.5" y="9.5" width="7" height="1" fill="currentColor" />
      <rect x="9.5" y="9.5" width="2" height="2" fill="currentColor" />
      <rect x="11.5" y="11.5" width="2" height="2" fill="currentColor" />
      <rect x="13.5" y="13.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="3.5" y="5.5" width="5" height="1" fill="currentColor" />
      {type === "in" && (
        <>
          <rect x="5.5" y="3.5" width="1" height="2" fill="currentColor" />
          <rect x="5.5" y="6.5" width="1" height="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function SoundIcon({ on }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" shapeRendering="crispEdges">
      <rect x="2" y="6" width="3" height="4" fill="currentColor" />
      <rect x="5" y="4" width="2" height="8" fill="currentColor" />
      <rect x="7" y="2" width="2" height="12" fill="currentColor" />
      {on ? (
        <>
          <rect x="11" y="5" width="1.2" height="6" fill="currentColor" />
          <rect x="13" y="3" width="1.2" height="10" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="11" y="5" width="1.2" height="1.2" fill="currentColor" />
          <rect x="13" y="5" width="1.2" height="1.2" fill="currentColor" />
          <rect x="12" y="6.2" width="1.2" height="3.6" fill="currentColor" />
          <rect x="11" y="9.8" width="1.2" height="1.2" fill="currentColor" />
          <rect x="13" y="9.8" width="1.2" height="1.2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function PixelPointerSvg({ pointer }) {
  if (pointer) {
    return (
      <svg
        viewBox="0 0 16 18"
        width="24"
        height="27"
        shapeRendering="crispEdges"
        className="block"
      >
        {/* Crisp Dark Outline */}
        <path
          fill="#070709"
          d="M5 0h2v1H5zM4 1h1v8H4zm3 0h1v7H7zm1 3h2v1H8zm2 1h1v3h-1zm1 0h2v1h-2zm2 1h1v9h-1zM1 7h2v1H1zM0 8h1v2H0zm3 0h1v1H3zm-2 2h1v1H1zm1 1h1v1H2zm1 1h1v1H3zm1 1h1v2H4zm1 2h8v1H5z"
        />
        {/* Bright Cream-White Finger & Thumb Highlights */}
        <path
          fill="#ffffff"
          d="M5 1h2v1H5zm0 1h1v7H5zm3 3h1v2H8zm3 1h1v1h-1zM1 8h2v1H1zm0 1h1v1H1zm1 1h1v1H2zm1 1h1v1H3z"
        />
        {/* Gold Subtle Accent */}
        <path fill="#e4e4e7" d="M9 5h1v1H9z" />
        {/* Warm Phosphor Amber Body & Palm */}
        <path
          fill="#f4f4f5"
          d="M6 2h1v6H6zm2 5h2v1H8zm1-1h1v1H9zm2 1h2v2h-2zm1-1h1v1h-1zM2 9h2v1H2zm1 1h2v1H3zm1 1h1v2H4zm1-3h8v7H5z"
        />
        {/* Extruded 3D Pixel Bronze Drop Shadow */}
        <path
          fill="#71717a"
          d="M14 8h1v7h-1zm-1 7h1v1h-1zm-7 1h8v1H6z"
        />
        <path
          fill="#27272a"
          d="M15 9h1v6h-1zm-1 6h1v2h-1zm-7 2h7v1H7z"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 15 19"
      width="22"
      height="28"
      shapeRendering="crispEdges"
      className="block"
    >
      {/* Crisp Cream-Gold Highlight Spine, Diagonal Slope & Right Shoulder */}
      <path
        fill="#ffffff"
        d="M0 0h1v12H0zm1 1h1v1H1zm1 1h1v1H2zm1 1h1v1H3zm1 1h1v1H4zm1 1h1v1H5zm1 1h1v1H6zm1 1h1v1H7zm1 1h1v1H8zm1 1h1v1H9zm1 1h1v1h-1zM7 11h5v1H7z"
      />
      {/* Warm Gold Inner Rim */}
      <path
        fill="#e4e4e7"
        d="M1 2h1v1H1zm1 1h1v1H2zm1 1h1v1H3zm1 1h1v1H4zm1 1h1v1H5zm1 1h1v1H6zm1 1h1v1H7zm1 1h1v1H8zm1 1h1v1H9zM6 11h1v1H6zM0 12h1v1H0z"
      />
      {/* Main Phosphor Amber Arrowhead & Tail Highlight (Hole-Free) */}
      <path
        fill="#f4f4f5"
        d="M1 3h1v10H1zm1 1h1v9H2zm1 1h1v7H3zm1 1h1v7H4zm1 1h1v6H5zm1 1h1v3H6zm0 4h1v1H6zm1-3h1v2H7zm1 1h1v1H8zM7 14h1v2H7zm1 1h1v2H8zm1 1h1v1H9z"
      />
      {/* Extruded 3D Right Wing & Bevel Mid-Tone */}
      <path
        fill="#71717a"
        d="M7 12h6v1H7zm-4 0h1v2H3zm3 1h2v1H6zm2 1h1v1H8zm1 1h1v1H9zm1 1h1v2h-1z"
      />
      {/* Deep Bronze Under-Shadow Cutout & Tail Depth */}
      <path
        fill="#27272a"
        d="M1 13h1v1H1zm1 0h1v2H2zm1 1h1v1H3zm1-1h2v1H4zm1 1h1v1H5zm1 0h1v2H6zm1 2h1v1H7zm1 1h2v1H8zm1 1h2v1H9zM9 13h3v1H9zm0 1h1v1H9z"
      />
    </svg>
  );
}

const BIOS_BOOT_LINES = [
  "JAZZ-ROM BIOS v1.04 (C) 1996-2026",
  "CPU : 486DX2-66MHz // CREATIVE UI ENGINE OK",
  "RAM : 640K BASE + 16384K EXTENDED ... OK",
  "CD  : JAZZ-OS PORTFOLIO DISC ... MOUNTED",
  "CRT : MONOCHROME PHOSPHOR DISPLAY READY",
  "",
  "Starting JAZZ-OS Desktop..."
];

let sharedAudioCtx = null;

function getSharedAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => { });
  }
  return sharedAudioCtx;
}

function playNoiseBurst(ctx, t, duration, centerFreq, q, peakGain) {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(centerFreq, t);
  filter.Q.setValueAtTime(q, t);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peakGain, t);
  gain.gain.exponentialRampToValueAtTime(0.0008, t + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(t);
  src.stop(t + duration + 0.01);
}

function playTone(ctx, { type = "sine", startFreq, endFreq, startTime, duration, peakGain, lpFreq }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, startTime);
  if (endFreq && endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
  }

  gain.gain.setValueAtTime(0.0008, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.012, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

  if (lpFreq) {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(lpFreq, startTime);
    osc.connect(lp);
    lp.connect(gain);
  } else {
    osc.connect(gain);
  }
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.015);
}

function playSynthBeep(soundOn, kind = "click") {
  const isHardwareSwitch =
    kind === "power_on" ||
    kind === "power_off" ||
    kind === "power" ||
    kind === "bios" ||
    kind === "lamp_on" ||
    kind === "lamp_off" ||
    kind === "cd_eject" ||
    kind === "cd_insert";

  if (!isHardwareSwitch && !soundOn) return;
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    if (kind === "power_on" || kind === "power") {
      // 1) Chunky AT hardware switch clack
      playNoiseBurst(ctx, t, 0.022, 950, 1.4, 0.16);
      playTone(ctx, {
        type: "triangle",
        startFreq: 175,
        endFreq: 65,
        startTime: t,
        duration: 0.048,
        peakGain: 0.16
      });
      // 2) Authentic 60Hz CRT degauss coil thump & hum
      playTone(ctx, {
        type: "sawtooth",
        startFreq: 62,
        endFreq: 56,
        startTime: t + 0.02,
        duration: 0.28,
        peakGain: 0.11,
        lpFreq: 240
      });
      playTone(ctx, {
        type: "triangle",
        startFreq: 124,
        endFreq: 112,
        startTime: t + 0.02,
        duration: 0.25,
        peakGain: 0.08,
        lpFreq: 300
      });
      // 3) PSU fan & CRT flyback high-voltage warm-up sweep
      playTone(ctx, {
        type: "triangle",
        startFreq: 88,
        endFreq: 168,
        startTime: t + 0.05,
        duration: 0.68,
        peakGain: 0.042,
        lpFreq: 260
      });
      playTone(ctx, {
        type: "sine",
        startFreq: 1450,
        endFreq: 6200,
        startTime: t + 0.1,
        duration: 0.48,
        peakGain: 0.018
      });
      // 4) Iconic 1990s motherboard PC-speaker POST beep
      playTone(ctx, {
        type: "square",
        startFreq: 880,
        startTime: t + 0.56,
        duration: 0.13,
        peakGain: 0.052,
        lpFreq: 2200
      });
    } else if (kind === "power_off") {
      // 1) Mechanical switch clack
      playNoiseBurst(ctx, t, 0.02, 820, 1.5, 0.15);
      playTone(ctx, {
        type: "triangle",
        startFreq: 150,
        endFreq: 52,
        startTime: t,
        duration: 0.045,
        peakGain: 0.15
      });
      // 2) CRT tube discharge whine falling off + static collapse
      playTone(ctx, {
        type: "sine",
        startFreq: 4800,
        endFreq: 220,
        startTime: t + 0.018,
        duration: 0.4,
        peakGain: 0.03
      });
      playNoiseBurst(ctx, t + 0.025, 0.11, 3100, 1.1, 0.04);
      // 3) PSU fan & HDD platter spin-down
      playTone(ctx, {
        type: "triangle",
        startFreq: 168,
        endFreq: 38,
        startTime: t + 0.02,
        duration: 0.52,
        peakGain: 0.068,
        lpFreq: 240
      });
    } else if (kind === "lamp_on" || kind === "lamp_off") {
      const turningOn = kind === "lamp_on";
      // Authentic dry mechanical desk-lamp switch ("tik-CLACK" on ON, softer "tik-clack" on OFF)
      // 1) Pre-travel tactile cap touch
      playNoiseBurst(ctx, t, 0.004, 3200, 1.2, 0.08);
      // 2) Main internal brass spring snap transient (zero synth chirp)
      playNoiseBurst(ctx, t + 0.014, 0.008, turningOn ? 2350 : 1750, 0.95, 0.24);
      // 3) Weighted lamp-base desk housing thock
      playNoiseBurst(ctx, t + 0.014, 0.022, turningOn ? 420 : 330, 1.8, 0.16);
      // 4) Whisper-quiet incandescent tungsten filament surge on ON
      if (turningOn) {
        playTone(ctx, {
          type: "sine",
          startFreq: 100,
          startTime: t + 0.018,
          duration: 0.09,
          peakGain: 0.014,
          lpFreq: 220
        });
      }
    } else if (kind === "cd_eject") {
      playNoiseBurst(ctx, t, 0.015, 1200, 1.4, 0.14);
      playTone(ctx, {
        type: "triangle",
        startFreq: 185,
        endFreq: 265,
        startTime: t + 0.015,
        duration: 0.34,
        peakGain: 0.055,
        lpFreq: 420
      });
    } else if (kind === "cd_insert") {
      playNoiseBurst(ctx, t, 0.012, 1650, 1.5, 0.16);
      playTone(ctx, {
        type: "triangle",
        startFreq: 265,
        endFreq: 160,
        startTime: t + 0.06,
        duration: 0.38,
        peakGain: 0.06,
        lpFreq: 380
      });
      playTone(ctx, {
        type: "sine",
        startFreq: 130,
        endFreq: 420,
        startTime: t + 0.36,
        duration: 0.45,
        peakGain: 0.025,
        lpFreq: 680
      });
    } else if (kind === "bios") {
      // Tactile reset micro-switch click + crisp motherboard POST beep
      playNoiseBurst(ctx, t, 0.014, 1300, 1.6, 0.11);
      playTone(ctx, {
        type: "square",
        startFreq: 880,
        startTime: t + 0.14,
        duration: 0.12,
        peakGain: 0.048,
        lpFreq: 2200
      });
    } else {
      playTone(ctx, {
        type: "square",
        startFreq: kind === "open" ? 560 : 760,
        startTime: t,
        duration: 0.055,
        peakGain: 0.028,
        lpFreq: 2400
      });
    }
  } catch {
    // Ignore browser audio restriction
  }
}

function computeRoomGeom(mode = "room") {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1920;
  const vh = typeof window !== "undefined" ? window.innerHeight : 1080;
  const showRoom = vw >= 900 && vh >= 520;

  if (!showRoom) {
    const isPortrait = vw <= vh;
    const sw = isPortrait
      ? Math.max(280, Math.min(vw - 20, vw >= 640 ? 640 : 460))
      : Math.max(300, Math.min(vw - 24, Math.round((vh - 20) * 1.52)));
    const sh = isPortrait
      ? Math.max(460, Math.min(vh - 28, vw >= 640 ? Math.round(sw * 1.25) : vh - 36))
      : Math.max(260, vh - 20);
    const padX = Math.round((vw - sw) / 2);
    const padY = Math.round((vh - sh) / 2);
    return {
      showRoom: false,
      iw: vw,
      ih: vh,
      k: 1,
      ix: 0,
      iy: 0,
      x: padX,
      y: padY,
      w: sw,
      h: sh,
      scale: Math.min(1, sw / 800)
    };
  }

  const iw =
    mode === "room"
      ? Math.max(vw, vh * (1344 / 756))
      : mode === "camera"
        ? Math.max(
          vw,
          vh * (1344 / 756),
          Math.min((vh * 0.68) / 48, (vw * 0.68) / 70) * 1344
        )
        : Math.max(
          vw,
          vh * (1344 / 756),
          Math.min(1.02 * vh * (1344 / 269), 0.94 * vw * (1344 / 380))
        );
  const k = iw / 1344;
  const ih = k * 756;

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const focusX = mode === "camera" ? 408.0 : 673.5;
  const ix = clamp(0.5 * vw - k * focusX, vw - iw, 0);
  const focusY = mode === "camera" ? 97.3 : mode === "room" ? 378 : 333.5;
  const iy = clamp(0.5 * vh - k * focusY, vh - ih, 0);

  const x = ix + k * 483.5;
  const y = iy + k * 199;
  const w = k * 380;
  const h = k * 269;

  return {
    showRoom: true,
    iw,
    ih,
    k,
    ix,
    iy,
    x,
    y,
    w,
    h,
    scale: w / 1120
  };
}

/** Generate a smooth 512px barrel-distortion map for gentle, authentic CRT screen curvature. */
function buildCrtBarrelDisplacement(width, height) {
  if (typeof document === "undefined" || !width || !height) {
    return { url: "", scalePx: 0 };
  }
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { url: "", scalePx: 0 };

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const kx = 0.015;
  const ky = 0.020;
  const maxShiftX = kx * 0.5 * width;
  const maxShiftY = ky * 0.5 * height;
  const maxPx = Math.max(maxShiftX, maxShiftY, 1);

  for (let py = 0; py < size; py += 1) {
    const ny = (py / (size - 1)) * 2 - 1;
    for (let px = 0; px < size; px += 1) {
      const nx = (px / (size - 1)) * 2 - 1;
      const dxNorm = -kx * nx * (1 - ny * ny);
      const dyNorm = -ky * ny * (1 - nx * nx);
      const dxPx = dxNorm * 0.5 * width;
      const dyPx = dyNorm * 0.5 * height;
      const idx = (py * size + px) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(128 + (dxPx / maxPx) * 127)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + (dyPx / maxPx) * 127)));
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL("image/png"), scalePx: Math.round(maxPx * 2) };
}

export default function RetroPCPortfolio() {
  const isMobileStartup =
    typeof window !== "undefined" && (window.innerWidth < 640 || window.innerHeight < 480);
  const [viewMode, setViewMode] = useState("room"); // Starts in cozy Room View, then smoothly zooms into Close-Up CRT
  const [cdStage, setCdStage] = useState(() => (isMobileStartup ? "inserted" : "desk"));
  const [cdHint, setCdHint] = useState("");
  const [cdDrag, setCdDrag] = useState({ active: false, dx: 0, dy: 0 });
  const [poweredOn, setPoweredOn] = useState(true);
  const [booting, setBooting] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const [hddBusy, setHddBusy] = useState(false);
  const [nightLamp, setNightLamp] = useState(false); // Day sunlight (false) <-> Nighttime with Left Desk Lamp ON (true)
  const [warmAnimKey, setWarmAnimKey] = useState(1);
  const [activePage, setActivePage] = useState(null);
  const [windowMaximized, setWindowMaximized] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [processIdx, setProcessIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [cdMusicPlaying, setCdMusicPlaying] = useState(false);
  const [cdTrackIdx, setCdTrackIdx] = useState(0);
  const [clockDisplay, setClockDisplay] = useState({ time: "12:00 AM", date: "--/--/----" });

  // Persistent Lo-Fi / Synth CD Soundtrack sequencer while CD is mounted & powered ON
  useEffect(() => {
    if (!cdMusicPlaying || cdStage !== "inserted" || !poweredOn) return;
    let step = 0;
    const track = CD_TRACKS[cdTrackIdx] || CD_TRACKS[0];
    const intervalMs = track.id === 1 ? 520 : track.id === 2 ? 420 : 460;

    const tick = () => {
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const freq = track.notes[step % track.notes.length];
        playTone(ctx, {
          type: "triangle",
          startFreq: freq,
          endFreq: freq,
          startTime: now,
          duration: 0.36,
          peakGain: 0.032,
          lpFreq: 950
        });
        if (step % 2 === 0) {
          playTone(ctx, {
            type: "sine",
            startFreq: freq * 0.5,
            endFreq: freq * 0.5,
            startTime: now,
            duration: 0.52,
            peakGain: 0.025,
            lpFreq: 320
          });
        }
        step += 1;
      } catch {
        // ignore audio errors
      }
    };

    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [cdMusicPlaying, cdTrackIdx, cdStage, poweredOn]);
  const [journeyPointIdx, setJourneyPointIdx] = useState(0);
  const [journeyChars, setJourneyChars] = useState(HERO_JOURNEY_POINTS[0].length);
  const [journeyDeleting, setJourneyDeleting] = useState(false);
  const [hoveredIconId, setHoveredIconId] = useState(null);
  const [hoveredTaskKey, setHoveredTaskKey] = useState(null);
  const cdTrayRef = useRef(null);
  const cdTimersRef = useRef([]);
  const cdDragStartRef = useRef(null);

  const cursorElRef = useRef(null);
  const cursorTargetRef = useRef({ x: -100, y: -100 });
  const cursorPosRef = useRef({ x: -100, y: -100 });
  const cursorVisibleRef = useRef(false);
  const cursorPointerRef = useRef(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPointer, setCursorPointer] = useState(false);

  // Track single unified custom arrow cursor smoothly via RAF (zero React re-renders per mouse move)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransform = () => {
      const el = cursorElRef.current;
      if (!el) return;
      const offsetX = cursorPointerRef.current ? -8 : 0;
      const { x, y } = cursorPosRef.current;
      el.style.transform = `translate3d(${(x + offsetX).toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (cursorVisibleRef.current) {
        const target = cursorTargetRef.current;
        const pos = cursorPosRef.current;
        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        const alpha = 1 - Math.exp(-34 * dt);

        if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
          pos.x = target.x;
          pos.y = target.y;
          applyTransform();
          rafId = 0;
          return;
        }

        pos.x += dx * alpha;
        pos.y += dy * alpha;
        applyTransform();
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      rafId = 0;
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") {
        if (cursorVisibleRef.current) {
          cursorVisibleRef.current = false;
          setCursorVisible(false);
        }
        return;
      }
      const hit = e.target?.closest?.(
        'button, a, input, textarea, select, [role="button"], label, .cursor-pointer'
      );
      const interactive = !!hit && !hit.disabled;

      cursorTargetRef.current.x = e.clientX;
      cursorTargetRef.current.y = e.clientY;

      if (!cursorVisibleRef.current) {
        cursorPosRef.current.x = e.clientX;
        cursorPosRef.current.y = e.clientY;
        cursorVisibleRef.current = true;
        setCursorVisible(true);
      }
      if (cursorPointerRef.current !== interactive) {
        cursorPointerRef.current = interactive;
        setCursorPointer(interactive);
      }

      applyTransform();
      startLoop();
    };

    const onLeave = () => {
      if (cursorVisibleRef.current) {
        cursorVisibleRef.current = false;
        setCursorVisible(false);
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Contact Copy Feedback State
  const [copiedContactId, setCopiedContactId] = useState(null);
  const copyContactDetail = (id, value) => {
    playSynthBeep(soundOn, "open");
    navigator.clipboard?.writeText(value).catch(() => { });
    setCopiedContactId(id);
    window.setTimeout(() => {
      setCopiedContactId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  // Cycle only the trailing focus point line-by-line while keeping hero bio text static
  useEffect(() => {
    if (!poweredOn || booting) {
      setJourneyPointIdx(0);
      setJourneyChars(HERO_JOURNEY_POINTS[0].length);
      setJourneyDeleting(false);
      return undefined;
    }

    const activePoint = HERO_JOURNEY_POINTS[journeyPointIdx];
    let delay = 52;

    if (!journeyDeleting && journeyChars === activePoint.length) {
      delay = 1900;
    } else if (journeyDeleting && journeyChars === 0) {
      delay = 260;
    } else if (journeyDeleting) {
      delay = 28;
    }

    const timer = window.setTimeout(() => {
      if (!journeyDeleting) {
        if (journeyChars < activePoint.length) {
          setJourneyChars((c) => c + 1);
        } else {
          setJourneyDeleting(true);
        }
      } else if (journeyChars > 0) {
        setJourneyChars((c) => c - 1);
      } else {
        setJourneyDeleting(false);
        setJourneyPointIdx((idx) => (idx + 1) % HERO_JOURNEY_POINTS.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [poweredOn, booting, warmAnimKey, journeyPointIdx, journeyChars, journeyDeleting]);

  // BIOS POST Boot Sequence Timer & Simulated HDD LED Activity
  useEffect(() => {
    if (!booting) {
      setBootStep(0);
      return undefined;
    }
    setBootStep(1);
    let step = 1;
    const stepTimer = window.setInterval(() => {
      step += 1;
      setBootStep(step);
      if (step >= BIOS_BOOT_LINES.length) {
        window.clearInterval(stepTimer);
      }
    }, 200);
    const doneTimer = window.setTimeout(() => {
      setBooting(false);
    }, 1750);
    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(doneTimer);
    };
  }, [booting, warmAnimKey]);

  // Real Old-Theme CRT Room & Glass Cutout Coordinate Math (computed synchronously on mount so button never slides on page reload)
  const [geom, setGeom] = useState(() => computeRoomGeom("room"));
  const crtBarrel = useMemo(
    () => buildCrtBarrelDisplacement(Math.round(geom.w), Math.round(geom.h)),
    [geom.w, geom.h]
  );

  useEffect(() => {
    const compute = () => {
      const next = computeRoomGeom(viewMode);
      setGeom(next);
      if (!next.showRoom && cdStage !== "inserted") {
        setCdStage("inserted");
        setPoweredOn(true);
      }
    };
    compute();
    window.addEventListener("resize", compute);
    window.addEventListener("orientationchange", compute);
    return () => {
      window.removeEventListener("resize", compute);
      window.removeEventListener("orientationchange", compute);
    };
  }, [viewMode, cdStage]);

  // Live visitor time & date matching Windows taskbar style (e.g., 9:31 AM / 1/1/2027)
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const rawHours = now.getHours();
        const period = rawHours >= 12 ? "PM" : "AM";
        const h12 = rawHours % 12 || 12;
        const mm = String(now.getMinutes()).padStart(2, "0");
        const d = now.getDate();
        const m = now.getMonth() + 1;
        const yyyy = now.getFullYear();
        setClockDisplay({
          time: `${h12}:${mm} ${period}`,
          date: `${d}/${m}/${yyyy}`
        });
      } catch {
        setClockDisplay({ time: "12:00 AM", date: "--/--/----" });
      }
    };
    tick();
    const id = window.setInterval(tick, 10000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      cdTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearCdTimers = () => {
    cdTimersRef.current.forEach((id) => window.clearTimeout(id));
    cdTimersRef.current = [];
  };

  const showTemporaryCdHint = (msg) => {
    setCdHint(msg);
    const id = window.setTimeout(() => {
      setCdHint((cur) => (cur === msg ? "" : cur));
    }, 2200);
    cdTimersRef.current.push(id);
  };

  // Any key powers on CRT when off; Escape closes active window
  useEffect(() => {
    const onKey = (e) => {
      if (!poweredOn) {
        playSynthBeep(soundOn, "power_on");
        setActivePage(null);
        setSelectedWork(null);
        setPoweredOn(true);
        setBooting(true);
        setWarmAnimKey((n) => n + 1);
      } else if (e.key === "Escape" && activePage) {
        setActivePage(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [poweredOn, soundOn, activePage]);

  const bootComputer = (soundKind = "bios") => {
    playSynthBeep(soundOn, soundKind);
    setActivePage(null);
    setSelectedWork(null);
    setPoweredOn(true);
    setBooting(true);
    setWarmAnimKey((n) => n + 1);
  };

  const triggerReboot = () => {
    bootComputer("bios");
  };

  const togglePower = () => {
    if (poweredOn) {
      playSynthBeep(soundOn, "power_off");
      setBooting(false);
      setPoweredOn(false);
    } else {
      bootComputer("power_on");
    }
  };

  const handleCdButtonClick = () => {
    clearCdTimers();
    setCdHint("");
    if (cdStage === "desk") {
      playSynthBeep(soundOn, "cd_eject");
      setCdStage("tray_open");
    } else if (cdStage === "tray_open") {
      playSynthBeep(soundOn, "cd_eject");
      setCdStage("desk");
    } else if (cdStage === "inserted") {
      playSynthBeep(soundOn, "cd_eject");
      setCdMusicPlaying(false);
      if (activePage === "cd_video") {
        setActivePage(null);
      }
      setCdStage("tray_open");
      const id = window.setTimeout(() => {
        setCdStage("desk");
      }, 760);
      cdTimersRef.current.push(id);
    }
  };

  const insertCdIntoTray = (skipFly = false) => {
    if (cdStage !== "tray_open") {
      playSynthBeep(soundOn, "click");
      showTemporaryCdHint("Click CD Eject button on CPU first");
      return;
    }
    clearCdTimers();
    setCdHint("");
    setCdDrag({ active: false, dx: 0, dy: 0 });
    playSynthBeep(soundOn, "cd_insert");
    setCdStage(skipFly ? "inserting" : "placing");

    const t1 = window.setTimeout(() => {
      setCdStage("inserting");
    }, skipFly ? 20 : 520);

    const t2 = window.setTimeout(() => {
      setCdStage("inserted");
      setHddBusy(true);
      setPoweredOn(true);
      setBooting(false);
      openPage("cd_video");
    }, skipFly ? 660 : 1180);

    const t3 = window.setTimeout(() => {
      setHddBusy(false);
    }, skipFly ? 1700 : 2200);

    cdTimersRef.current.push(t1, t2, t3);
  };

  const handleDeskCdPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();
    if (cdStage !== "tray_open") {
      playSynthBeep(soundOn, "click");
      showTemporaryCdHint("Click CPU CD button to open tray first");
      return;
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
    cdDragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false
    };
    setCdDrag({ active: true, dx: 0, dy: 0 });
  };

  const handleDeskCdPointerMove = (e) => {
    const start = cdDragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;
    const dx = e.clientX - start.startX;
    const dy = e.clientY - start.startY;
    if (Math.hypot(dx, dy) > 6) {
      start.moved = true;
    }
    setCdDrag({ active: true, dx, dy });
  };

  const handleDeskCdPointerUp = (e) => {
    const start = cdDragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;
    cdDragStartRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    if (!start.moved) {
      insertCdIntoTray(false);
      return;
    }

    const trayRect = cdTrayRef.current?.getBoundingClientRect();
    const droppedNearTray =
      trayRect &&
      e.clientX >= trayRect.left - 80 &&
      e.clientX <= trayRect.right + 80 &&
      e.clientY >= trayRect.top - 80 &&
      e.clientY <= trayRect.bottom + 80;

    setCdDrag({ active: false, dx: 0, dy: 0 });
    if (droppedNearTray) {
      insertCdIntoTray(true);
    } else {
      showTemporaryCdHint("Place CD on the open CPU tray");
    }
  };

  const toggleLamp = () => {
    const nextLamp = !nightLamp;
    playSynthBeep(soundOn, nextLamp ? "lamp_on" : "lamp_off");
    setNightLamp(nextLamp);
  };

  useEffect(() => {
    if (viewMode !== "camera") return;
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setViewMode("room");
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [viewMode]);

  /** Open a desktop section inside the CRT window, or launch external CV directly. */
  const openPage = (pageId, { skipWindowOpen = false } = {}) => {
    playSynthBeep(soundOn, "open");
    setHddBusy(true);
    window.setTimeout(() => setHddBusy(false), 260);
    setHoveredIconId(null);
    setHoveredTaskKey(null);
    if (pageId === "cv") {
      if (!skipWindowOpen) {
        window.open(RESUME_CV_URL, "_blank", "noopener,noreferrer");
      }
      return;
    }
    setSelectedWork(null);
    setWindowMaximized(false);
    setActivePage(pageId);
  };

  /** Return shared link/button element config so CV opens directly without duplicating markup. */
  const getPageTriggerConfig = (pageId) =>
    pageId === "cv"
      ? {
        Tag: "a",
        props: {
          href: RESUME_CV_URL,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: () => openPage("cv", { skipWindowOpen: true })
        }
      }
      : {
        Tag: "button",
        props: {
          type: "button",
          onClick: () => openPage(pageId)
        }
      };

  const pageLabel = useMemo(() => {
    if (activePage === "cd_video") return "GAMES.EXE";
    return DESKTOP_PAGES.find((p) => p.id === activePage)?.label || "";
  }, [activePage]);

  const visibleJourneyPoint = HERO_JOURNEY_POINTS[journeyPointIdx].slice(0, journeyChars);

  return (
    <div
      className={`crt-env crt-custom-cursor relative h-[100dvh] w-screen overflow-hidden bg-[#070709] select-none ${viewMode === "room" ? "crt-view-room" : "crt-view-close"
        }`}
    >
      {/* Shared SVG CRT Curved Tube ClipPath & Smooth Barrel Curvature Filter */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      >
        <defs>
          <clipPath id="crt-tube-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.044,0.008 Q 0.5,-0.002 0.956,0.008 Q 0.994,0.008 0.994,0.056 Q 1,0.5 0.994,0.944 Q 0.994,0.992 0.956,0.992 Q 0.5,1.002 0.044,0.992 Q 0.006,0.992 0.006,0.944 Q 0,0.5 0.006,0.056 Q 0.006,0.008 0.044,0.008 Z" />
          </clipPath>
          {crtBarrel.url && (
            <filter
              id="crt-barrel-curve"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
              primitiveUnits="userSpaceOnUse"
            >
              <feImage
                href={crtBarrel.url}
                width={Math.round(geom.w)}
                height={Math.round(geom.h)}
                preserveAspectRatio="none"
                result="dispMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="dispMap"
                scale={crtBarrel.scalePx}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          )}
        </defs>
      </svg>

      {/* MOBILE BLURRED DESKTOP ROOM BACKGROUND BEHIND CURVED CRT SCREEN */}
      {!geom.showRoom && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#141210]">
          <img
            src="/retro-pc/room-old-day.png"
            alt=""
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center blur-[7px] brightness-[0.8] saturate-[0.98]"
          />
          <img
            src="/retro-pc/room-old-night.png"
            alt=""
            style={{ opacity: nightLamp ? 1 : 0 }}
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center blur-[7px] brightness-[0.76] saturate-[0.98] transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.34)_100%)]" />
        </div>
      )}

      {/* LAYER 1 (z-10): CURVED CRT SCREEN REGION (BEHIND REAL MONITOR BEZEL & GLASS REFLECTION) */}
      <div
        key={warmAnimKey}
        style={{
          left: `${geom.x}px`,
          top: `${geom.y}px`,
          width: `${geom.w}px`,
          height: `${geom.h}px`,
          clipPath: geom.showRoom ? "url(#crt-tube-clip)" : "inset(0px round 28px)"
        }}
        className={`fixed z-10 overflow-hidden bg-[#070709] text-[#f4f4f5] transition-all duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${poweredOn ? "crt-warm-enter" : ""
          }`}
      >
        <div
          style={crtBarrel.url ? { filter: "url(#crt-barrel-curve)" } : undefined}
          className="h-full w-full"
        >
          {poweredOn ? (
            booting ? (
              <div
                style={
                  geom.showRoom
                    ? {
                      width: "1120px",
                      height: "792.84px",
                      transform: `scale(${geom.scale})`,
                      transformOrigin: "top left"
                    }
                    : { width: "100%", height: "100%" }
                }
                className={`crt-text-glow relative flex flex-col justify-between overflow-hidden font-chivo text-[#f4f4f5] transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${geom.showRoom ? "p-[64px]" : "p-5 sm:p-6"}`}
              >
                <div className={`space-y-3 ${geom.showRoom ? "text-[17px]" : "text-xs sm:text-sm"}`}>
                  <div className="mb-6 flex items-center justify-between border-b border-[#f4f4f5]/30 pb-3 text-[13px] opacity-80">
                    <span>JAZZ-PC SYSTEM MONITOR // POST</span>
                    <span>REV 1.04</span>
                  </div>
                  {BIOS_BOOT_LINES.slice(0, bootStep).map((line, i) => (
                    <p key={i} className="min-h-[1.3em] tracking-wide">
                      {line}
                      {i === bootStep - 1 && <span className="crt-caret" aria-hidden="true" />}
                    </p>
                  ))}
                </div>
                <p className="text-[12px] text-[#f4f4f5]/60">
                  Initializing monochrome phosphor desktop...
                </p>
              </div>
            ) : (
              <div
                style={
                  geom.showRoom
                    ? {
                      width: "1120px",
                      height: "792.84px",
                      transform: `scale(${geom.scale})`,
                      transformOrigin: "top left"
                    }
                    : { width: "100%", height: "100%" }
                }
                className="crt-text-glow relative flex flex-col justify-between overflow-hidden font-chivo text-[#f4f4f5] transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              >
                {/* DESKTOP WORKSPACE */}
                <div
                  className={`relative flex-1 ${geom.showRoom ? "overflow-hidden" : "overflow-y-auto overscroll-contain"}`}
                >
                  <div
                    className={
                      geom.showRoom
                        ? "relative block h-full p-0"
                        : "flex min-h-full flex-col justify-between px-4 py-3.5 sm:px-6 sm:py-5"
                    }
                  >
                    {/* Desktop 2x2 Grid; Responsive Mobile 2x2 / Tablet 4x1 Grid */}
                    <nav
                      aria-label="Pages"
                      className={
                        geom.showRoom
                          ? "absolute top-[62px] left-[64px] grid grid-cols-2 gap-x-[48px] gap-y-[22px]"
                          : "grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 sm:gap-4"
                      }
                    >
                      {DESKTOP_PAGES.map((page) => {
                        const isHighlighted = activePage === page.id || hoveredIconId === page.id;
                        const { Tag: ItemTag, props: itemProps } = getPageTriggerConfig(page.id);
                        return (
                          <ItemTag
                            key={page.id}
                            {...itemProps}
                            onMouseEnter={() => setHoveredIconId(page.id)}
                            onMouseLeave={() => setHoveredIconId(null)}
                            className={`group flex w-full touch-manipulation cursor-none flex-col items-center gap-1.5 text-center focus-visible:outline-2 focus-visible:outline-[#f4f4f5] ${geom.showRoom ? "w-[96px] gap-2" : ""}`}
                          >
                            <div>
                              <PixelSvg
                                id={page.id}
                                size={geom.showRoom ? 44 : 36}
                                highlighted={isHighlighted}
                              />
                            </div>
                            <span
                              className={`relative inline-flex items-center justify-center leading-tight ${geom.showRoom ? "px-2.5 py-[3px] text-[14px]" : "px-2 py-[3px] text-[12px]"}`}
                            >
                              <span
                                aria-hidden="true"
                                style={{ filter: "drop-shadow(0 0 7px rgba(244, 244, 245, 0.65))" }}
                                className={`pointer-events-none absolute inset-0 transition-opacity duration-75 ${isHighlighted
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                                  }`}
                              >
                                <span
                                  className="block h-full w-full bg-[#f4f4f5]"
                                  style={{
                                    clipPath:
                                      "polygon(3px 2px, 14px 2px, 14px 1px, 54% 1px, 54% 0px, calc(100% - 2px) 0px, calc(100% - 2px) 3px, 100% 3px, 100% calc(100% - 3px), calc(100% - 2px) calc(100% - 3px), calc(100% - 2px) 100%, 4px 100%, 4px calc(100% - 2px), 1px calc(100% - 2px), 1px calc(100% - 5px), 0px calc(100% - 5px), 0px 4px, 3px 4px)"
                                  }}
                                />
                              </span>
                              <span
                                className={`relative z-10 whitespace-nowrap transition-colors duration-75 ${isHighlighted
                                  ? "font-semibold text-[#070709] [text-shadow:none]"
                                  : "font-medium text-[#f4f4f5] group-hover:font-semibold group-hover:text-[#070709] group-hover:[text-shadow:none] group-focus-visible:font-semibold group-focus-visible:text-[#070709] group-focus-visible:[text-shadow:none]"
                                  }`}
                              >
                                {page.label}
                              </span>
                            </span>
                          </ItemTag>
                        );
                      })}
                    </nav>

                    {/* Right Static Bio + Inline Cycling Journey Point + Giant Hey, I'am Jazz Title */}
                    <div
                      className={
                        geom.showRoom
                          ? "absolute right-[76px] bottom-[68px] flex w-[880px] flex-col items-end gap-[16px]"
                          : "mt-2 mb-1 flex flex-col gap-1 sm:mt-3 sm:mb-2 sm:gap-1.5"
                      }
                    >
                      <p
                        className={
                          geom.showRoom
                            ? "min-h-[76px] w-[390px] text-[15px] leading-[1.32] text-[#f4f4f5]/90"
                            : "min-h-[34px] max-w-full text-[11px] leading-[1.3] text-[#f4f4f5]/90 sm:max-w-[460px] sm:text-xs"
                        }
                      >
                        <span>{STATIC_HERO_BIO} </span>
                        <span className="font-semibold text-[#ffffff]">{visibleJourneyPoint}</span>
                        <span className="crt-caret" aria-hidden="true" />
                      </p>
                      <h1
                        className={
                          geom.showRoom
                            ? "crt-hero-glow whitespace-nowrap font-jersey text-[148px] leading-[0.78] font-normal tracking-normal text-[#f4f4f5]"
                            : "crt-hero-glow whitespace-nowrap font-jersey text-[clamp(2.2rem,min(12.5vw,11vh),4.5rem)] leading-[0.82] font-normal tracking-normal text-[#f4f4f5]"
                        }
                      >
                        Hey, I'am Jazz
                      </h1>
                    </div>

                    {/* Bottom Prompt Above Horizontal Rule */}
                    {geom.showRoom && (
                      <p className="absolute bottom-[10px] left-[64px] text-[13px] text-[#f4f4f5]/80">
                        Open an icon to see a page
                      </p>
                    )}
                  </div>

                  {/* ACTIVE WINDOW OVERLAY INSIDE CRT SCREEN */}
                  {activePage && (
                    <div
                      role="dialog"
                      aria-label={pageLabel}
                      className={`absolute z-30 flex flex-col overflow-hidden rounded-none border-2 border-[#f4f4f5] bg-[#070709]/98 shadow-[0_0_40px_rgba(7,7,9,0.95)] transition-all duration-300 ease-out ${windowMaximized
                        ? geom.showRoom
                          ? "inset-x-[48px] top-[34px] bottom-[24px]"
                          : "inset-1.5 sm:inset-2.5"
                        : geom.showRoom
                          ? "inset-x-[136px] top-[64px] bottom-[52px]"
                          : "inset-2.5 sm:inset-5"
                        }`}
                    >
                      <div
                        onDoubleClick={() => {
                          playSynthBeep(soundOn, "click");
                          setWindowMaximized((v) => !v);
                        }}
                        className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#070709] bg-[#f4f4f5] px-3 py-1.5 text-[#070709] [text-shadow:none] sm:px-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#070709] sm:text-[14px]">
                          <button
                            type="button"
                            onClick={() => setActivePage(null)}
                            className="shrink-0 cursor-none hover:underline"
                          >
                            Desktop
                          </button>
                          <span className="shrink-0">/</span>
                          <span className="truncate font-bold text-[#070709]">{pageLabel}</span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            aria-label={windowMaximized ? "Restore small screen" : "Maximize full screen"}
                            title={windowMaximized ? "Restore" : "Maximize"}
                            onClick={() => {
                              playSynthBeep(soundOn, "click");
                              setWindowMaximized((v) => !v);
                            }}
                            style={{
                              borderRadius: 0,
                              boxShadow: "inset 1px 1px 0 #ffffff, 2px 2px 0 rgba(0, 0, 0, 0.55)"
                            }}
                            className="flex h-7 w-7 touch-manipulation cursor-none items-center justify-center rounded-none border border-[#e4e4e7] bg-[#141418] text-[#f4f4f5] outline-none transition-transform duration-75 hover:bg-[#27272a] focus:outline-none active:translate-x-[1px] active:translate-y-[1px] active:shadow-none sm:h-[26px] sm:w-[26px]"
                          >
                            {windowMaximized ? (
                              <svg
                                viewBox="0 0 12 12"
                                aria-hidden="true"
                                shapeRendering="crispEdges"
                                className="h-3.5 w-3.5"
                              >
                                <path
                                  d="M4 1h7v7H9V3H4V1ZM1 4h7v7H1V4Zm1.5 2v3.5h4V6h-4Z"
                                  fill="currentColor"
                                />
                              </svg>
                            ) : (
                              <svg
                                viewBox="0 0 12 12"
                                aria-hidden="true"
                                shapeRendering="crispEdges"
                                className="h-3.5 w-3.5"
                              >
                                <rect x="2" y="2" width="8" height="2" fill="currentColor" />
                                <rect x="2" y="8" width="8" height="2" fill="currentColor" />
                                <rect x="2" y="2" width="2" height="8" fill="currentColor" />
                                <rect x="8" y="2" width="2" height="8" fill="currentColor" />
                              </svg>
                            )}
                          </button>
                          <button
                            type="button"
                            aria-label={`Close ${pageLabel}`}
                            title="Close"
                            onClick={() => {
                              playSynthBeep(soundOn, "click");
                              setActivePage(null);
                            }}
                            style={{
                              borderRadius: 0,
                              boxShadow: "inset 1px 1px 0 #ffffff, 2px 2px 0 rgba(0, 0, 0, 0.55)"
                            }}
                            className="flex h-7 w-7 touch-manipulation cursor-none items-center justify-center rounded-none border border-[#e4e4e7] bg-[#141418] text-[#f4f4f5] outline-none transition-transform duration-75 hover:bg-[#27272a] focus:outline-none active:translate-x-[1px] active:translate-y-[1px] active:shadow-none sm:h-[26px] sm:w-[26px]"
                          >
                            <svg
                              viewBox="0 0 12 12"
                              aria-hidden="true"
                              shapeRendering="crispEdges"
                              className="h-3.5 w-3.5"
                            >
                              <path
                                d="M2 2h2v1h1v1h2V3h1V2h2v2H9v1H8v2h1v1h1v2H8V9H7V8H5v1H4v1H2V8h1V7h1V5H3V4H2V2Z"
                                fill="currentColor"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7">
                        {/* WORK */}
                        {activePage === "work" && !selectedWork && (
                          <div>
                            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f4f4f5]/25 pb-3">
                              <h2 className="crt-hero-glow font-jersey text-4xl text-[#f4f4f5] sm:text-6xl">
                                Projects
                              </h2>
                              <span className="text-xs text-[#f4f4f5]/65">
                                Newest first · {WORK_PROJECTS.length} projects
                              </span>
                            </div>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                              {WORK_PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() => {
                                    playSynthBeep(soundOn, "open");
                                    setSelectedWork(proj);
                                  }}
                                  className="group cursor-none text-left"
                                >
                                  <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-[#f4f4f5]/35 bg-[#070709] transition-all duration-200 group-hover:border-[#ffffff] group-hover:shadow-[0_0_12px_rgba(244,244,245,0.38)]">
                                    <img
                                      src={proj.image}
                                      alt={proj.alt}
                                      loading="lazy"
                                      className="h-full w-full object-cover grayscale contrast-125 brightness-95 transition-all duration-300 group-hover:scale-[1.07] group-hover:brightness-105"
                                    />
                                  </div>
                                  <div className="mt-2.5 flex flex-col items-center text-center">
                                    <span className="relative inline-flex items-center justify-center px-3 py-0.5 text-base font-bold leading-tight">
                                      <span
                                        aria-hidden="true"
                                        style={{ filter: "drop-shadow(0 0 6px rgba(244, 244, 245, 0.55))" }}
                                        className="pointer-events-none absolute inset-0 rounded-none bg-[#f4f4f5] opacity-0 transition-opacity duration-100 group-hover:opacity-100 group-focus-visible:opacity-100"
                                      />
                                      <span className="relative z-10 text-[#ffffff] transition-colors duration-100 group-hover:text-[#070709] group-hover:[text-shadow:none] group-focus-visible:text-[#070709] group-focus-visible:[text-shadow:none]">
                                        {proj.shortName || proj.name}
                                      </span>
                                    </span>
                                    <p className="mt-1 text-xs text-[#f4f4f5]/60 transition-colors duration-100 group-hover:text-[#f4f4f5]/90">
                                      {proj.year}
                                    </p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* WORK DETAIL */}
                        {activePage === "work" && selectedWork && (
                          <div className="space-y-5">
                            <button
                              type="button"
                              onClick={() => setSelectedWork(null)}
                              className="cursor-none border border-[#f4f4f5]/50 px-3 py-1 text-xs text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                            >
                              ← Back to Projects
                            </button>
                            <div className="grid gap-6 md:grid-cols-12">
                              <div className="overflow-hidden border border-[#f4f4f5]/35 md:col-span-7">
                                <img
                                  src={selectedWork.image}
                                  alt={selectedWork.alt}
                                  className="aspect-[4/3] w-full object-cover grayscale contrast-115"
                                />
                              </div>
                              <div className="space-y-4 md:col-span-5">
                                <p className="text-xs text-[#f4f4f5]/70">
                                  {selectedWork.category} · {selectedWork.year}
                                </p>
                                <h2 className="crt-hero-glow font-jersey text-5xl text-[#f4f4f5]">
                                  {selectedWork.name}
                                </h2>
                                <p className="text-sm leading-relaxed text-[#ffffff]">
                                  {selectedWork.summary}
                                </p>
                                <div className="flex flex-wrap gap-2.5">
                                  {selectedWork.liveUrl && (
                                    <a
                                      href={selectedWork.liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => playSynthBeep(soundOn, "open")}
                                      className="inline-flex touch-manipulation cursor-none items-center gap-1.5 bg-[#f4f4f5] px-4 py-2 text-xs font-bold text-[#070709] hover:bg-[#ffffff]"
                                    >
                                      Visit Live Site ↗
                                    </a>
                                  )}
                                  {selectedWork.figmaUrl && (
                                    <a
                                      href={selectedWork.figmaUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => playSynthBeep(soundOn, "open")}
                                      className={`inline-flex touch-manipulation cursor-none items-center gap-1.5 px-4 py-2 text-xs font-bold ${selectedWork.liveUrl
                                        ? "border border-[#f4f4f5]/50 text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                                        : "bg-[#f4f4f5] text-[#070709] hover:bg-[#ffffff]"
                                        }`}
                                    >
                                      View in Figma ↗
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => openPage("contact")}
                                    className={`cursor-none px-4 py-2 text-xs font-bold ${selectedWork.liveUrl || selectedWork.figmaUrl
                                      ? "border border-[#f4f4f5]/50 text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                                      : "bg-[#f4f4f5] text-[#070709]"
                                      }`}
                                  >
                                    Connect for similar project →
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* ABOUT ME */}
                        {activePage === "about" && (
                          <div className="space-y-8">
                            <div className="grid items-start gap-6 md:grid-cols-12 md:gap-8">
                              <div className="space-y-4 md:col-span-7">
                                <h2 className="crt-hero-glow font-jersey text-5xl text-[#f4f4f5]">
                                  About me
                                </h2>
                                <div className="space-y-1">
                                  <p className="text-lg font-bold tracking-tight text-[#ffffff] sm:text-xl">
                                    Hello, I&apos;m Jasmin Rathod.
                                  </p>
                                  <span className="inline-block border border-[#f4f4f5]/45 bg-[#f4f4f5]/10 px-2.5 py-0.5 text-xs font-bold tracking-wide uppercase text-[#f4f4f5]">
                                    UI/UX Designer
                                  </span>
                                </div>
                                <p className="text-sm leading-relaxed text-[#ffffff]/90 sm:text-[15px]">
                                  I&apos;m a passionate UI/UX Designer with 1+ year of experience at
                                  KOKO STUDIO. I enjoy transforming ideas into meaningful digital
                                  experiences through creative thinking, user-focused design, and
                                  attention to detail. My goal is to create interfaces that are not
                                  only visually appealing but also simple, intuitive, and enjoyable
                                  to use.
                                </p>
                              </div>
                              <div className="border border-[#f4f4f5]/35 bg-[#f4f4f5]/5 p-2.5 md:col-span-5">
                                <div className="overflow-hidden border border-[#f4f4f5]/25 bg-[#070709]">
                                  <img
                                    src="/about-jasmin.jpg"
                                    alt="Jasmin Rathod — UI/UX Designer"
                                    className="aspect-[4/5] max-h-[260px] w-full object-cover object-top grayscale contrast-115 transition-all duration-300 hover:scale-[1.02] hover:grayscale-0 hover:contrast-100 md:max-h-none"
                                  />
                                </div>
                                <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#f4f4f5]/80">
                                  <span className="font-bold text-[#ffffff]">Jasmin Rathod</span>
                                  <span>1+ Yr · KOKO STUDIO</span>
                                </div>
                              </div>
                            </div>

                            {/* 1. Experience / Expertise / My Focus (Two-column clean monochrome icon rows) */}
                            <div className="grid items-start gap-5 border-t border-[#f4f4f5]/25 pt-6 md:grid-cols-12">
                              <div className="md:col-span-4">
                                <h3 className="crt-hero-glow font-jersey text-4xl text-[#f4f4f5]">
                                  Experience
                                </h3>
                                <p className="mt-1 text-xs text-[#f4f4f5]/65">
                                  1+ Year of Experience
                                </p>
                              </div>

                              <div className="divide-y divide-[#f4f4f5]/20 rounded-none border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.02] md:col-span-8">
                                {EXPERIENCE_ROWS.map((row) => (
                                  <div
                                    key={row.id}
                                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[#f4f4f5]/[0.06]"
                                  >
                                    <div className="flex min-w-0 items-center gap-3.5">
                                      <div
                                        style={{ boxShadow: "2px 2px 0 #52525b" }}
                                        className="h-9 w-9 shrink-0 rounded-none border border-[#f4f4f5] bg-[#070709] p-2 text-[#f4f4f5]"
                                      >
                                        <AboutPillarIcon id={row.id} />
                                      </div>
                                      <div className="min-w-0">
                                        <p className="text-xs font-bold text-[#ffffff] sm:text-sm">
                                          {row.title}
                                        </p>
                                        <p className="mt-0.5 text-[11px] leading-snug text-[#f4f4f5]/75">
                                          {row.subtitle}
                                        </p>
                                      </div>
                                    </div>

                                    <span className="shrink-0 rounded-none border border-[#f4f4f5]/35 bg-[#070709] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#f4f4f5]/85">
                                      {row.period}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* 2. Tools I Design With (Centered monochrome old pixel icon row) */}
                            <div className="border border-[#f4f4f5]/30 bg-[#f4f4f5]/[0.03] px-4 py-6 text-center">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/60">
                                Tools
                              </p>
                              <h3 className="crt-hero-glow mt-1 font-jersey text-3xl text-[#f4f4f5] sm:text-4xl">
                                Tools I Design With
                              </h3>

                              <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-start justify-center gap-4 sm:gap-5">
                                {DAILY_TOOLS.map((tool) => (
                                  <div
                                    key={tool.id}
                                    className="group flex w-[84px] flex-col items-center gap-2 sm:w-[92px]"
                                  >
                                    <div
                                      style={{ boxShadow: "3px 3px 0 #52525b" }}
                                      className="h-11 w-11 rounded-none border border-[#f4f4f5] bg-[#070709] p-2 text-[#f4f4f5] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:bg-[#f4f4f5] group-hover:text-[#070709]"
                                    >
                                      <AboutPillarIcon id={tool.id} />
                                    </div>
                                    <p className="text-[11px] font-bold text-[#ffffff]">
                                      {tool.name}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="border border-[#f4f4f5]/35 p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f4f5]/25 pb-3 text-xs">
                                <span className="font-bold uppercase tracking-wider">
                                  How a project runs · Setup: your project
                                </span>
                                <span>{PROCESS_STEPS[processIdx].step}</span>
                              </div>
                              <div className="mt-4">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="font-jersey text-3xl text-[#ffffff]">
                                    {PROCESS_STEPS[processIdx].title}
                                  </h3>
                                  <span className="text-xs text-[#f4f4f5]/75">
                                    {PROCESS_STEPS[processIdx].time}
                                  </span>
                                </div>
                                <p className="mt-2 text-sm text-[#ffffff]/90">
                                  {PROCESS_STEPS[processIdx].desc}
                                </p>
                                <p className="mt-2 text-xs font-bold text-[#f4f4f5]">
                                  {PROCESS_STEPS[processIdx].out}
                                </p>
                                <div className="mt-4 flex gap-2">
                                  <button
                                    type="button"
                                    disabled={processIdx === 0}
                                    onClick={() => setProcessIdx((i) => Math.max(0, i - 1))}
                                    className="cursor-none border border-[#f4f4f5] px-3 py-1 text-xs disabled:opacity-35"
                                  >
                                    Back
                                  </button>
                                  <button
                                    type="button"
                                    disabled={processIdx === PROCESS_STEPS.length - 1}
                                    onClick={() =>
                                      setProcessIdx((i) => Math.min(PROCESS_STEPS.length - 1, i + 1))
                                    }
                                    className="cursor-none bg-[#f4f4f5] px-3 py-1 text-xs font-bold text-[#070709] disabled:opacity-35"
                                  >
                                    Next
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* 3. Slow Seamless Black & White Photo Scroll Strip (No text) */}
                            <div className="overflow-hidden border-t border-[#f4f4f5]/25 pt-5">
                              <div className="animate-memory-scroll">
                                {[0, 1].map((dupIdx) => (
                                  <div key={dupIdx} className="flex shrink-0 gap-3 pr-3">
                                    {MEMORY_IMAGES.map((src, idx) => (
                                      <div
                                        key={`${dupIdx}-${idx}`}
                                        style={{ boxShadow: "2px 2px 0 #52525b" }}
                                        className="group h-[148px] w-[138px] shrink-0 overflow-hidden rounded-none border border-[#f4f4f5]/40 bg-[#070709] p-1 transition-colors duration-200 hover:border-[#ffffff] sm:h-[172px] sm:w-[168px]"
                                      >
                                        <img
                                          src={src}
                                          alt=""
                                          loading="lazy"
                                          className="h-full w-full object-cover object-center grayscale contrast-115 transition-all duration-300 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-100"
                                        />
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* CONTACT */}
                        {activePage === "contact" && (
                          <div className="space-y-6">
                            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#f4f4f5]/25 pb-4">
                              <div>
                                <h2 className="crt-hero-glow font-jersey text-5xl text-[#f4f4f5]">
                                  Let&apos;s Connect
                                </h2>
                                <p className="mt-1 text-xs text-[#f4f4f5]/75">
                                  Jasmin Rathod · UI / UX Designer &amp; Vibe Coder
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-2 border border-[#f4f4f5]/50 bg-[#f4f4f5]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f4f4f5]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#f4f4f5] shadow-[0_0_6px_#f4f4f5]" />
                                Open to Collaborations
                              </span>
                            </div>

                            <div className="grid gap-3.5 sm:grid-cols-2">
                              {CONTACT_CHANNELS.map((ch) => (
                                <a
                                  key={ch.id}
                                  href={ch.href}
                                  target={ch.external ? "_blank" : undefined}
                                  rel={ch.external ? "noopener noreferrer" : undefined}
                                  onClick={() => playSynthBeep(soundOn, "open")}
                                  style={{ boxShadow: "3px 3px 0 #52525b" }}
                                  className="group flex flex-col justify-between border border-[#f4f4f5]/45 bg-[#070709] p-4 transition-colors duration-150 hover:border-[#ffffff] hover:bg-[#f4f4f5]/[0.06] touch-manipulation cursor-none"
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                      <div
                                        style={{ boxShadow: "2px 2px 0 #52525b" }}
                                        className="h-9 w-9 shrink-0 border border-[#f4f4f5] bg-[#070709] p-2 text-[#f4f4f5] transition-colors group-hover:bg-[#f4f4f5] group-hover:text-[#070709]"
                                      >
                                        <AboutPillarIcon id={ch.id} />
                                      </div>
                                      <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#ffffff]">
                                          {ch.label}
                                        </p>
                                        <p className="text-[11px] text-[#f4f4f5]/60">{ch.hint}</p>
                                      </div>
                                    </div>
                                    <span className="border border-[#f4f4f5]/35 bg-[#070709] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f4f4f5] group-hover:bg-[#f4f4f5] group-hover:text-[#070709]">
                                      {ch.action}
                                    </span>
                                  </div>

                                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#f4f4f5]/15 pt-2.5">
                                    <span className="truncate text-xs font-semibold text-[#ffffff]">
                                      {ch.handle}
                                    </span>
                                    {ch.copyValue && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          copyContactDetail(ch.id, ch.copyValue);
                                        }}
                                        className="shrink-0 cursor-none border border-[#f4f4f5]/40 bg-[#070709] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                                      >
                                        {copiedContactId === ch.id ? "COPIED ✓" : "COPY"}
                                      </button>
                                    )}
                                  </div>
                                </a>
                              ))}
                            </div>

                            <div className="grid gap-4 border-t border-[#f4f4f5]/25 pt-4 text-xs sm:grid-cols-3">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/55">
                                  Location
                                </p>
                                <p className="mt-1 font-medium text-[#ffffff]">
                                  Ahmedabad, Gujarat, India
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/55">
                                  Direct Call
                                </p>
                                <a
                                  href="tel:+917600580542"
                                  onClick={() => playSynthBeep(soundOn, "open")}
                                  className="mt-1 inline-block cursor-none font-medium text-[#ffffff] underline decoration-[#f4f4f5]/40 underline-offset-4 hover:decoration-[#ffffff]"
                                >
                                  +91 76005 80542
                                </a>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/55">
                                  Resume PDF
                                </p>
                                <a
                                  href={RESUME_CV_URL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => playSynthBeep(soundOn, "open")}
                                  className="mt-1 inline-block cursor-none font-bold text-[#f4f4f5] underline decoration-[#f4f4f5]/40 underline-offset-4 hover:text-[#ffffff] hover:decoration-[#ffffff]"
                                >
                                  Open Jasmin-Resume.pdf ↗
                                </a>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* CV */}
                        {activePage === "cv" && (
                          <div className="space-y-5 text-xs">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f4f4f5]/30 pb-3">
                              <div>
                                <h2 className="crt-hero-glow font-jersey text-5xl text-[#f4f4f5]">
                                  Jazz — Resume
                                </h2>
                                <p className="text-[#ffffff]/80">
                                  Designer &amp; Creative Developer · Kalamaja, Tallinn
                                </p>
                              </div>
                              <div className="flex flex-col items-start gap-2 sm:items-end">
                                <span className="font-bold text-[#f4f4f5]">hello@milovarga.ee</span>
                                <a
                                  href={RESUME_CV_URL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => playSynthBeep(soundOn, "open")}
                                  style={{ boxShadow: "2px 2px 0 #52525b" }}
                                  className="inline-flex touch-manipulation cursor-none items-center gap-1.5 bg-[#f4f4f5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#070709] transition-colors hover:bg-[#ffffff]"
                                >
                                  View Resume ↗
                                </a>
                              </div>
                            </div>
                            <div className="grid gap-6 md:grid-cols-2">
                              <div className="space-y-3">
                                <p className="font-bold uppercase text-[#f4f4f5]">Experience</p>
                                {TIMELINE.map((t) => (
                                  <div key={t.year} className="border-l-2 border-[#f4f4f5]/40 pl-3">
                                    <span className="font-bold text-[#f4f4f5]">{t.year}</span>
                                    <p className="text-[#ffffff]">{t.text}</p>
                                  </div>
                                ))}
                              </div>
                              <div className="space-y-3">
                                <p className="font-bold uppercase text-[#f4f4f5]">Practice</p>
                                <p className="leading-relaxed text-[#ffffff]/90">
                                  Identities, packaging systems, dieline production, press checks, Framer
                                  websites and indie studio launch kits.
                                </p>
                                <p className="font-bold uppercase text-[#f4f4f5] pt-2">Recognition</p>
                                <p className="text-[#ffffff]">
                                  European Design Awards Shortlist (2025)
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        {/* CD-ROM AUTORUN LAUNCHER SUITE */}
                        {activePage === "cd_video" && (
                          <CdAutoRunLauncher
                            onEject={handleCdButtonClick}
                            onOpenPortfolioPage={openPage}
                            experienceRows={EXPERIENCE_ROWS}
                            tools={DAILY_TOOLS}
                            soundEnabled={soundOn}
                            musicPlaying={cdMusicPlaying}
                            setMusicPlaying={setCdMusicPlaying}
                            trackIdx={cdTrackIdx}
                            setTrackIdx={setCdTrackIdx}
                            onPlayClick={() => playSynthBeep(soundOn, "click")}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* EXACT BOTTOM CRT TASKBAR MATCHING SCREENSHOT 1:1 */}
                <footer
                  className={`relative z-20 flex shrink-0 items-center justify-between border-t border-[#f4f4f5]/35 bg-[#070709]/92 ${geom.showRoom
                    ? "gap-4 px-[72px] pr-[88px] pt-[12px] pb-[24px]"
                    : "gap-2 px-4 pt-2.5 pb-4 sm:px-6"
                    }`}
                >
                  {/* Left: 5 Square Mechanical Keys + Vertical Rule + Now Status */}
                  <div className="flex min-w-0 items-center gap-2 sm:gap-4">
                    <div className="flex shrink-0 items-center gap-1.5">
                      {DESKTOP_PAGES.map((p) => {
                        const isLit = activePage === p.id || hoveredTaskKey === p.id;
                        const { Tag: KeyTag, props: keyProps } = getPageTriggerConfig(p.id);
                        return (
                          <div key={p.id} className="relative">
                            {hoveredTaskKey === p.id && (
                              <span
                                style={{ boxShadow: "2px 2px 0 #52525b" }}
                                className="pointer-events-none absolute -top-[27px] left-0 z-30 bg-[#f4f4f5] px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#070709]"
                              >
                                {p.label}
                              </span>
                            )}
                            <KeyTag
                              {...keyProps}
                              aria-label={p.label}
                              onMouseEnter={() => setHoveredTaskKey(p.id)}
                              onMouseLeave={() => setHoveredTaskKey(null)}
                              className={`as-key touch-manipulation cursor-none ${geom.showRoom ? "h-[36px] w-[36px]" : "h-[30px] w-[30px]"
                                } ${isLit ? "as-lit" : "text-[#f4f4f5]"}`}
                            >
                              <PixelSvg
                                id={p.id}
                                size={geom.showRoom ? 18 : 15}
                                glow={false}
                                color={isLit ? "#070709" : "#f4f4f5"}
                              />
                            </KeyTag>
                          </div>
                        );
                      })}
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-7 w-px shrink-0 bg-[#f4f4f5]/40 ${geom.showRoom ? "inline-block" : "hidden"}`}
                    />

                    <span
                      className={`truncate text-[13px] text-[#f4f4f5]/90 ${geom.showRoom ? "inline" : "hidden"}`}
                    >
                      Now: launch kit for Last Light, a game by Farol
                    </span>
                  </div>

                  {/* Right: Sound Key + Live Time & Date */}
                  <div className={`flex shrink-0 items-center ${geom.showRoom ? "gap-[16px]" : "gap-2 sm:gap-3"}`}>
                    <div className="relative">
                      {hoveredTaskKey === "sound" && (
                        <span
                          style={{ boxShadow: "2px 2px 0 #52525b" }}
                          className="pointer-events-none absolute -top-[27px] left-1/2 z-30 -translate-x-1/2 bg-[#f4f4f5] px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#070709]"
                        >
                          {soundOn ? "Sound on" : "Sound off"}
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={soundOn ? "Mute sound" : "Enable sound"}
                        onMouseEnter={() => setHoveredTaskKey("sound")}
                        onMouseLeave={() => setHoveredTaskKey(null)}
                        onClick={() => {
                          const next = !soundOn;
                          setSoundOn(next);
                          if (next) {
                            playSynthBeep(true, "open");
                          }
                        }}
                        className={`as-key touch-manipulation cursor-none ${geom.showRoom ? "h-[36px] w-[36px]" : "h-[30px] w-[30px]"
                          } ${soundOn || hoveredTaskKey === "sound" ? "as-lit" : "text-[#f4f4f5]"}`}
                      >
                        <SoundIcon on={soundOn} />
                      </button>
                    </div>

                    <div
                      className={`flex shrink-0 flex-col items-end justify-center text-right font-medium whitespace-nowrap text-[#f4f4f5] tabular-nums leading-[1.25] ${geom.showRoom ? "gap-[2px] text-[13px]" : "gap-[1px] text-[10px] sm:text-[11px]"
                        }`}
                    >
                      <span>{clockDisplay.time}</span>
                      <span className="text-[#f4f4f5]/90">{clockDisplay.date}</span>
                    </div>
                  </div>
                </footer>
              </div>
            )
          ) : (
            <div
              onClick={togglePower}
              className="grid h-full w-full cursor-pointer place-items-center bg-[#010306] px-6 text-center"
            >
              <p className="font-sans text-sm font-medium text-white/35">
                Press any key or the power button
              </p>
            </div>
          )}
        </div>
      </div>

      {/* LAYER 2 (z-20): CRT GLASS SCANLINES, SUBTLE GRILLE, SPECULAR SHEEN & CURVED VIGNETTE */}
      <div
        aria-hidden="true"
        style={{
          left: `${geom.x}px`,
          top: `${geom.y}px`,
          width: `${geom.w}px`,
          height: `${geom.h}px`,
          clipPath: geom.showRoom ? "url(#crt-tube-clip)" : "inset(0px round 28px)"
        }}
        className="pointer-events-none fixed z-20 overflow-hidden transition-all duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
      >
        <div className="relative h-full w-full">
          {/* Convex CRT Glass Specular Dome Highlight */}
          <div
            style={{
              background:
                "radial-gradient(ellipse 90% 80% at 32% 24%, rgba(255,255,255,0.045) 0%, rgba(244,244,245,0.03) 45%, transparent 72%)"
            }}
            className="absolute inset-0"
          />
          {/* Crisp Horizontal Scanlines Slicing Through Phosphor Display */}
          <div
            style={{
              background:
                "repeating-linear-gradient(to bottom, rgba(0,0,0,0.32) 0 1px, transparent 1px 3px)"
            }}
            className="absolute inset-0"
          />
          {/* Subtle Vertical Phosphor Pixel Grille */}
          <div
            style={{
              background:
                "repeating-linear-gradient(to right, rgba(244,244,245,0.03) 0 1px, transparent 1px 3px)"
            }}
            className="absolute inset-0"
          />
        </div>
        {/* Outer Curved CRT Glass Corner Frame (desktop CRT bezel only; kept clear of taskbar text & icons) */}
        {geom.showRoom && (
          <svg
            viewBox="0 0 1000 710"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              fill="#040406"
              fillRule="evenodd"
              d="M 0,0 H 1000 V 710 H 0 Z M 44,6 Q 500,0 956,6 Q 994,6 994,40 Q 999,355 994,670 Q 994,704 956,704 Q 500,710 44,704 Q 6,704 6,670 Q 1,355 6,40 Q 6,6 44,6 Z"
            />
          </svg>
        )}
        <div
          style={{
            background:
              "radial-gradient(ellipse 84% 80% at 50% 45%, transparent 74%, rgba(0,0,0,0.28) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 14px 2px rgba(0,0,0,0.34)"
          }}
          className="absolute inset-0"
        />
        <div className="crt-flicker absolute inset-0 bg-black" />
      </div>

      {/* LAYER 3 (z-30): OLD-THEME PHYSICAL MONITOR ROOM OVERLAY (DAY <-> NIGHT WITH LEFT DESK LAMP) */}
      {geom.showRoom ? (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
          {/* Shared Unified Stage Wrapper locks all room imagery + lamp controls 1:1 during zoom with zero detach/jitter */}
          <div
            style={{
              left: `${geom.ix}px`,
              top: `${geom.iy}px`,
              width: `${geom.iw}px`,
              height: `${geom.ih}px`
            }}
            className="pointer-events-none absolute transition-all duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
          >
            <img
              src="/retro-pc/room-old-day.png"
              alt=""
              className="absolute inset-0 h-full w-full max-w-none"
            />

            <img
              src="/retro-pc/room-old-night.png"
              alt=""
              style={{ opacity: nightLamp ? 1 : 0 }}
              className="absolute inset-0 h-full w-full max-w-none transition-opacity duration-700 ease-in-out"
            />

            {/* Warm Volumetric Tungsten Halo from Left Lamp Shade (visible when Night Lamp ON) */}
            <div
              style={{
                background:
                  "radial-gradient(ellipse 16% 23% at 17% 37%, rgba(255, 198, 105, 0.24), rgba(255, 175, 72, 0.08) 45%, transparent 74%)",
                opacity: nightLamp ? 1 : 0,
                mixBlendMode: "screen"
              }}
              className="absolute inset-0 transition-opacity duration-700 ease-in-out"
            />

            <img
              src="/retro-pc/room-lit.webp"
              alt=""
              style={{
                opacity: nightLamp ? (poweredOn ? 0.14 : 0.05) : poweredOn ? 0.65 : 0.38,
                mixBlendMode: "screen"
              }}
              className="absolute inset-0 h-full w-full max-w-none transition-opacity duration-700"
            />

            {/* Slow Floating "Click here" Prompt + Small Downward Arrow Locked Above Lamp Power Button */}
            <div
              aria-hidden="true"
              style={{
                left: "9.375%",
                top: "78.5%"
              }}
              className="click-hint-bob pointer-events-none absolute flex flex-col items-center gap-[1px]"
            >
              <span className="rounded-[2px] border border-[#f4f4f5]/75 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] leading-tight font-medium tracking-wide whitespace-nowrap text-[#f4f4f5]">
                Click here
              </span>
              <svg
                viewBox="0 0 10 6"
                width="8"
                height="5"
                aria-hidden="true"
                className="text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
              >
                <path d="M1 1 L5 5 L9 1 Z" fill="currentColor" />
              </svg>
            </div>

            {/* Static Clean Circular Power Symbol (⏻) Button on Rounded Lamp Base (No background glow) */}
            <button
              type="button"
              onClick={toggleLamp}
              aria-pressed={nightLamp}
              aria-label={nightLamp ? "Lamp ON - Click to turn OFF" : "Lamp OFF - Click to turn ON"}
              style={{
                left: "9.375%",
                top: "80.423%",
                width: "0.85%",
                minWidth: "13px",
                minHeight: "13px",
                aspectRatio: "1 / 1",
                transform: "translate(-50%, -50%)"
              }}
              className={`pointer-events-auto absolute flex items-center justify-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#f4f4f5] ${nightLamp
                ? "border-[#ffd97d] bg-[#161413] text-[#fff4c4]"
                : "border-[#4a4037] bg-[#161413] text-[#9e896f] hover:border-[#ffb648]/80 hover:text-[#ffb648]"
                }`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[64%] w-[64%]">
                <path
                  d="M12 3.5v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M7.05 6.6a7.4 7.4 0 1 0 9.9 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Physical Clickable Monitor Power Button */}
            <button
              type="button"
              onClick={togglePower}
              aria-label="Screen power"
              style={{
                left: "63.988%",
                top: "67.46%",
                width: "1.488%",
                height: "1.323%",
                borderRadius: "2px"
              }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f4f4f5]"
            />

            {/* Physical Glowing Green Monitor LED */}
            <div
              style={{
                left: "65.327%",
                top: "67.46%",
                width: `${Math.max(4, geom.k * 3)}px`,
                height: `${Math.max(4, geom.k * 3)}px`,
                background: poweredOn ? "rgb(93, 255, 155)" : "rgba(93, 255, 155, 0.12)",
                boxShadow: poweredOn
                  ? "0 0 6px rgb(93, 255, 155), 0 0 14px rgba(93, 255, 155, 0.45)"
                  : "none"
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            />

            {/* Real CPU Tower Status LEDs & Interactive Power / Reset Buttons */}
            {/* 1) CPU Power LED (Emerald Green) */}
            <div
              style={{
                left: "79.873%",
                top: "66.27%",
                width: `${Math.max(4, geom.k * 3)}px`,
                height: `${Math.max(4, geom.k * 3)}px`,
                background: poweredOn ? "rgb(74, 222, 128)" : "rgba(74, 222, 128, 0.14)",
                boxShadow: poweredOn
                  ? "0 0 6px rgb(74, 222, 128), 0 0 12px rgba(74, 222, 128, 0.5)"
                  : "none"
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150"
            />

            {/* 2) CPU HDD Activity LED (Amber Flash on Boot & Disk Read) */}
            <div
              style={{
                left: "79.873%",
                top: "67.86%",
                width: `${Math.max(3.5, geom.k * 2.8)}px`,
                height: `${Math.max(3.5, geom.k * 2.8)}px`,
                background:
                  poweredOn && (booting || hddBusy)
                    ? "rgb(251, 146, 60)"
                    : "rgba(251, 146, 60, 0.12)",
                boxShadow:
                  poweredOn && (booting || hddBusy)
                    ? "0 0 6px rgb(251, 146, 60), 0 0 12px rgba(251, 146, 60, 0.65)"
                    : "none"
              }}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-100 ${booting ? "animate-pulse" : ""
                }`}
            />

            {/* 3) CPU Tower Main Silver Oval Power Button */}
            <button
              type="button"
              onClick={togglePower}
              aria-pressed={poweredOn}
              aria-label={poweredOn ? "Turn PC off" : "Boot PC"}
              style={{
                left: "79.873%",
                top: "71.69%",
                width: "1.35%",
                height: "5.2%"
              }}
              className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-[#f4f4f5]"
            >
              <span className="pointer-events-none absolute top-1/2 right-[135%] -translate-y-1/2 rounded-[2px] border border-[#f4f4f5]/60 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] font-medium whitespace-nowrap text-[#f4f4f5] opacity-0 shadow-[0_2px_6px_rgba(0,0,0,0.8)] transition-opacity duration-150 group-hover:opacity-100">
                {poweredOn ? "Power OFF" : "Boot PC"}
              </span>
            </button>

            {/* 4) CPU Tower Reset / BIOS Reboot Oval Button */}
            <button
              type="button"
              onClick={triggerReboot}
              aria-label="Reboot PC (BIOS)"
              style={{
                left: "79.873%",
                top: "75.93%",
                width: "1.05%",
                height: "2.3%"
              }}
              className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-[#f4f4f5]"
            >
              <span className="pointer-events-none absolute top-1/2 right-[145%] -translate-y-1/2 rounded-[2px] border border-[#f4f4f5]/60 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] font-medium whitespace-nowrap text-[#f4f4f5] opacity-0 shadow-[0_2px_6px_rgba(0,0,0,0.8)] transition-opacity duration-150 group-hover:opacity-100">
                Reboot BIOS
              </span>
            </button>

            {/* 5) CPU CD-ROM Drive #2 Activity LED (exact Drive #2 LED dot) */}
            <div
              style={{
                left: "76.64%",
                top: "44.05%",
                width: `${Math.max(4, geom.k * 3.2)}px`,
                height: `${Math.max(2.5, geom.k * 2)}px`,
                background:
                  cdStage === "placing" || cdStage === "inserting"
                    ? "rgb(251, 146, 60)"
                    : cdStage === "tray_open" || cdStage === "inserted"
                      ? "rgb(74, 222, 128)"
                      : "rgba(74, 222, 128, 0.14)",
                boxShadow: cdStage !== "desk" ? "0 0 6px currentColor" : "none"
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150"
            />

            {/* 6) Recessed Drive #2 Dark Bay Cavity + Photorealistic Sliding CD-ROM Tray */}
            <div
              style={{
                left: "75.372%",
                top: "41.402%",
                width: "8.780%",
                height: "1.852%",
                background:
                  "linear-gradient(180deg, rgba(10, 8, 6, 0.98) 0%, rgba(22, 18, 14, 0.94) 100%)",
                boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.85)",
                opacity:
                  cdStage === "tray_open" || cdStage === "placing" || cdStage === "inserting"
                    ? 1
                    : 0,
                transition:
                  cdStage === "tray_open"
                    ? "opacity 140ms ease-out"
                    : "opacity 160ms ease-in 480ms"
              }}
              className="pointer-events-none absolute"
            />

            <div
              style={{
                left: "75.149%",
                top: "41.402%",
                width: "9.821%",
                height: "4.497%"
              }}
              className="group pointer-events-none absolute"
            >
              <div
                style={{
                  clipPath: "inset(0 -14% -30% 0)",
                  WebkitClipPath: "inset(0 -14% -30% 0)"
                }}
                className="relative h-full w-full"
              >
                <div
                  ref={cdTrayRef}
                  onClick={() => {
                    if (cdStage === "tray_open") insertCdIntoTray(false);
                  }}
                  style={{
                    transform:
                      cdStage === "tray_open" || cdStage === "placing"
                        ? "translate3d(0, 0, 0)"
                        : "translate3d(-4.5%, -36.8%, 0)",
                    opacity:
                      cdStage === "tray_open" || cdStage === "placing" ? 1 : 0,
                    transition:
                      cdStage === "tray_open" || cdStage === "placing"
                        ? "transform 680ms cubic-bezier(0.22, 0.85, 0.28, 1), opacity 90ms ease-out"
                        : "transform 620ms cubic-bezier(0.32, 0.72, 0.25, 1), opacity 110ms ease-in 510ms"
                  }}
                  className={`relative h-full w-full ${cdStage === "tray_open"
                    ? "pointer-events-auto cursor-pointer"
                    : "pointer-events-none"
                    }`}
                >
                  <img
                    src="/retro-pc/cd-tray-sprite.png"
                    alt=""
                    style={{ opacity: nightLamp ? 0 : 1 }}
                    className="h-full w-full max-w-none select-none transition-opacity duration-700 ease-in-out"
                  />
                  <img
                    src="/retro-pc/cd-tray-sprite-night.png"
                    alt=""
                    style={{ opacity: nightLamp ? 1 : 0 }}
                    className="pointer-events-none absolute inset-0 h-full w-full max-w-none select-none transition-opacity duration-700 ease-in-out"
                  />
                  {cdStage === "inserting" && (
                    <>
                      <img
                        src="/retro-pc/cd-desk-sprite.png"
                        alt=""
                        style={{
                          left: "15.91%",
                          top: "5.88%",
                          width: "66.67%",
                          height: "29.41%",
                          opacity: nightLamp ? 0 : 1
                        }}
                        className="pointer-events-none absolute max-w-none select-none transition-opacity duration-700 ease-in-out"
                      />
                      <img
                        src="/retro-pc/cd-desk-sprite-night.png"
                        alt=""
                        style={{
                          left: "15.91%",
                          top: "5.88%",
                          width: "66.67%",
                          height: "29.41%",
                          opacity: nightLamp ? 1 : 0
                        }}
                        className="pointer-events-none absolute max-w-none select-none transition-opacity duration-700 ease-in-out"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Slow Floating Prompt + Small Upward Arrow Below CPU Eject Button (stays clear of open tray) */}
            {(cdStage === "desk" || cdStage === "tray_open" || cdStage === "inserted") && (
              <div
                aria-hidden="true"
                style={{
                  left: "83.18%",
                  top: "46.1%"
                }}
                className="click-hint-bob-below pointer-events-none absolute z-20 flex flex-col items-center gap-[1px]"
              >
                <svg
                  viewBox="0 0 10 6"
                  width="8"
                  height="5"
                  aria-hidden="true"
                  className="text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                >
                  <path d="M1 5 L5 1 L9 5 Z" fill="currentColor" />
                </svg>
                <span className="rounded-[2px] border border-[#f4f4f5]/75 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] leading-tight font-medium tracking-wide whitespace-nowrap text-[#f4f4f5]">
                  {cdStage === "tray_open"
                    ? "Close Tray"
                    : cdStage === "inserted"
                      ? "Eject CD"
                      : "Open Tray"}
                </span>
              </div>
            )}

            {/* 7) CPU CD-ROM Drive #2 Eject Button (exact physical button at bottom-right of Drive #2) */}
            <button
              type="button"
              onClick={handleCdButtonClick}
              aria-label={
                cdStage === "tray_open"
                  ? "Close CD tray"
                  : cdStage === "inserted"
                    ? "Eject CD"
                    : "Open CD tray"
              }
              style={{
                left: "83.18%",
                top: "44.44%",
                width: "1.8%",
                height: "1.5%"
              }}
              className="pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-[2px] focus-visible:outline-2 focus-visible:outline-[#f4f4f5]"
            />

            {/* 8) Photorealistic Real Optical CD Lying on Desk Next to Mouse */}
            {(cdStage === "desk" || cdStage === "tray_open" || cdStage === "placing") && (
              <div
                onPointerDown={handleDeskCdPointerDown}
                onPointerMove={handleDeskCdPointerMove}
                onPointerUp={handleDeskCdPointerUp}
                onPointerCancel={handleDeskCdPointerUp}
                role="button"
                tabIndex={0}
                aria-label="JAZZ-OS Portfolio CD"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    insertCdIntoTray(false);
                  }
                }}
                style={{
                  left: cdStage === "placing" ? "76.71%" : "83.036%",
                  top: cdStage === "placing" ? "41.67%" : "82.011%",
                  width: cdStage === "placing" ? "6.55%" : "12.798%",
                  height: cdStage === "placing" ? "1.32%" : "7.672%",
                  transform: cdDrag.active
                    ? `translate3d(${cdDrag.dx}px, ${cdDrag.dy}px, 0) scale(1.04)`
                    : cdStage === "tray_open"
                      ? "translate3d(0, -3px, 0)"
                      : "translate3d(0, 0, 0)",
                  transition: cdDrag.active
                    ? "none"
                    : "left 500ms cubic-bezier(0.22, 1, 0.36, 1), top 500ms cubic-bezier(0.22, 1, 0.36, 1), width 500ms cubic-bezier(0.22, 1, 0.36, 1), height 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms ease-out"
                }}
                className="group pointer-events-auto absolute z-20 cursor-pointer touch-none select-none focus-visible:outline-2 focus-visible:outline-[#f4f4f5]"
              >
                <img
                  src="/retro-pc/cd-desk-sprite.png"
                  alt="JAZZ-OS Game CD"
                  draggable={false}
                  style={{ opacity: nightLamp ? 0 : 1 }}
                  className="h-full w-full max-w-none select-none transition-opacity duration-700 ease-in-out"
                />
                <img
                  src="/retro-pc/cd-desk-sprite-night.png"
                  alt=""
                  draggable={false}
                  style={{ opacity: nightLamp ? 1 : 0 }}
                  className="pointer-events-none absolute inset-0 h-full w-full max-w-none select-none transition-opacity duration-700 ease-in-out"
                />
              </div>
            )}

            {/* Slow Floating Prompt + Small Downward Arrow Locked Above Desk CD */}
            {(cdStage === "desk" || cdStage === "tray_open") && !cdDrag.active && (
              <div
                aria-hidden="true"
                style={{
                  left: "89.435%",
                  top: "81.1%"
                }}
                className="click-hint-bob pointer-events-none absolute flex flex-col items-center gap-[1px]"
              >
                <span className="rounded-[2px] border border-[#f4f4f5]/75 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] leading-tight font-medium tracking-wide whitespace-nowrap text-[#f4f4f5]">
                  {cdHint && cdStage === "desk"
                    ? cdHint
                    : cdStage === "tray_open"
                      ? "Click / Drag CD"
                      : "Game CD"}
                </span>
                <svg
                  viewBox="0 0 10 6"
                  width="8"
                  height="5"
                  aria-hidden="true"
                  className="text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                >
                  <path d="M1 1 L5 5 L9 1 Z" fill="currentColor" />
                </svg>
              </div>
            )}

            {/* Top-Left Shelf Vintage 35mm Camera In-Place Gallery (Zooms directly onto shelf camera) */}
            <CameraFilmViewer
              images={MEMORY_IMAGES}
              isZoomed={viewMode === "camera"}
              nightLamp={nightLamp}
              soundEnabled={true}
              scaleK={geom.k}
              onZoomIn={() => {
                playSynthBeep(soundOn, "click");
                setViewMode("camera");
              }}
            />
          </div>

          {poweredOn && (
            <div
              style={{
                background: `radial-gradient(ellipse ${geom.w * 0.95}px ${geom.h * 0.9}px at ${geom.x + geom.w / 2
                  }px ${geom.y + geom.h / 2}px, rgba(244, 244, 245, ${nightLamp ? 0.07 : 0.045}), transparent 70%)`
              }}
              className="absolute inset-0 transition-opacity duration-700"
            />
          )}
        </div>
      ) : (
        /* Curved CRT Screen Rim & Tube Depth Only (No Bezel Border or Bottom Bar) */
        <div
          aria-hidden="true"
          style={{
            left: `${geom.x}px`,
            top: `${geom.y}px`,
            width: `${geom.w}px`,
            height: `${geom.h}px`
          }}
          className="pointer-events-none fixed z-30 rounded-[28px] shadow-[0_22px_55px_rgba(0,0,0,0.85),inset_0_0_32px_rgba(0,0,0,0.94)] ring-1 ring-white/10"
        />
      )}

      {/* Single Unified Beveled Pixel Amber Cursor (Arrow + Clickable Hand, No Back Glow) */}
      <div
        ref={cursorElRef}
        aria-hidden="true"
        style={{
          transform: `translate3d(${(cursorPosRef.current.x + (cursorPointer ? -8 : 0)).toFixed(2)}px, ${cursorPosRef.current.y.toFixed(2)}px, 0)`,
          opacity: cursorVisible ? 1 : 0,
          willChange: "transform"
        }}
        className="pointer-events-none fixed top-0 left-0 z-[50] transition-opacity duration-100"
      >
        <PixelPointerSvg pointer={cursorPointer} />
      </div>

      {/* BOTTOM-LEFT PIXEL CAMERA ZOOM CONTROLS (Room <-> Close-up / Game Boy / Photography) */}
      {geom.showRoom && (
        <div className="fixed bottom-6 left-6 z-40 flex items-end gap-2.5">
          <div
            role="group"
            aria-label="Camera"
            className="flex flex-col gap-0.5 rounded-xl bg-[#070709]/75 p-1 text-[#f4f4f5] shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
          >
            <button
              type="button"
              aria-label="Zoom in"
              title="Zoom in"
              disabled={viewMode === "close" || viewMode === "camera"}
              onClick={() => {
                playSynthBeep(soundOn, "click");
                setViewMode("close");
              }}
              className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-[#f4f4f5]/15 disabled:cursor-default disabled:opacity-30"
            >
              <ZoomIcon type="in" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              title="Zoom out"
              disabled={viewMode === "room"}
              onClick={() => {
                playSynthBeep(soundOn, "click");
                setViewMode("room");
              }}
              className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-[#f4f4f5]/15 disabled:cursor-default disabled:opacity-30"
            >
              <ZoomIcon type="out" />
            </button>
          </div>

          {viewMode === "camera" && (
            <button
              type="button"
              onClick={() => {
                playSynthBeep(soundOn, "click");
                setViewMode("room");
              }}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-[#f4f4f5]/35 bg-[#070709]/85 px-3 font-chivo text-[11px] font-medium text-[#f4f4f5] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#f4f4f5] hover:text-[#070709]"
            >
              <span>← Back to Desk</span>
              <span className="text-[10px] opacity-65">(Esc)</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
