// Icônes au trait (24 px, trait 2), dans l'esprit de IC() sur le site.
import Svg, { Path, Circle, Rect } from "react-native-svg";

type P = { couleur: string; taille?: number };
const base = (t: number, c: string) => ({ width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const IcAccueil = ({ couleur, taille = 24 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M3 10.5 12 3l9 7.5" /><Path d="M5 9.5V20h14V9.5" /><Path d="M10 20v-5h4v5" /></Svg>
);
export const IcLivre = ({ couleur, taille = 24 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><Path d="M4 21V5" /><Path d="M8 7h7M8 11h5" /></Svg>
);
export const IcMoi = ({ couleur, taille = 24 }: P) => (
  <Svg {...base(taille, couleur)}><Circle cx="12" cy="8" r="4" /><Path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></Svg>
);
export const IcCadenas = ({ couleur, taille = 20 }: P) => (
  <Svg {...base(taille, couleur)}><Rect x="5" y="11" width="14" height="10" rx="2" /><Path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>
);
export const IcOk = ({ couleur, taille = 20 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M5 12.5 10 17l9-10" /></Svg>
);
export const IcFilm = ({ couleur, taille = 18 }: P) => (
  <Svg {...base(taille, couleur)}><Rect x="3" y="5" width="18" height="14" rx="2" /><Path d="M10 9.5v5l4.5-2.5z" /></Svg>
);
export const IcFlamme = ({ couleur, taille = 18 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.5 1 2.5 2 3 0-3-1-5.5.5-8z" /></Svg>
);
export const IcFermer = ({ couleur, taille = 22 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M6 6l12 12M18 6 6 18" /></Svg>
);
export const IcEclair = ({ couleur, taille = 24 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M13 2 4 14h7l-1 8 9-12h-7z" /></Svg>
);
export const IcLecture = ({ couleur, taille = 16 }: P) => (
  <Svg {...base(taille, couleur)}><Circle cx="12" cy="12" r="9" /><Path d="M10 8.6l5.2 3.4-5.2 3.4z" fill={couleur} /></Svg>
);
export const IcEtoile = ({ couleur, taille = 14 }: P) => (
  <Svg {...base(taille, couleur)}><Path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></Svg>
);
export const IcHorloge = ({ couleur, taille = 14 }: P) => (
  <Svg {...base(taille, couleur)}><Circle cx="12" cy="12" r="9" /><Path d="M12 7v5l3 2" /></Svg>
);
