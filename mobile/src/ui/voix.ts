// La voix du rival : les répliques enregistrées du site (audio/rival/<id>_<langue>.mp3), jouées l'une après l'autre.
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { SITE } from "@/contenu";

let lecteur: AudioPlayer | null = null;
let file: string[] = [];

export function taire() {
  file = [];
  if (lecteur) { try { lecteur.pause(); lecteur.remove(); } catch {} lecteur = null; }
}

function suivant(langue: string) {
  const id = file.shift();
  if (!id) return taire();
  const l = langue === "en" || langue === "es" ? langue : "fr";
  if (lecteur) { try { lecteur.remove(); } catch {} }
  lecteur = createAudioPlayer({ uri: `${SITE}/audio/rival/${id}_${l}.mp3` });
  lecteur.addListener("playbackStatusUpdate", s => { if (s.didJustFinish) suivant(langue); });
  lecteur.play();
}

export function dire(clips: string[], langue: string) {
  taire();
  file = clips.slice();
  setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  try { suivant(langue); } catch { taire(); }
}
