// Bruitages et vibrations, comme sfx() et vib() sur le site.
// Les sons sont ceux du site, enregistrés une fois en petits fichiers (assets/sons) par scripts/sons.py.
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

const FICHIERS = {
  ok: require("../../assets/sons/ok.wav"),
  ko: require("../../assets/sons/ko.wav"),
  reward: require("../../assets/sons/reward.wav"),
  level: require("../../assets/sons/level.wav"),
  lose: require("../../assets/sons/lose.wav"),
  zap: require("../../assets/sons/zap.wav"),
};
export type Bruit = keyof typeof FICHIERS;

let actif = true;
const lecteurs: Partial<Record<Bruit, AudioPlayer>> = {};

// Le réglage « Sons et vibrations » (G.sfx sur le site).
export function activerSons(oui: boolean) { actif = oui; }

export function bruit(k: Bruit) {
  if (!actif) return;
  try {
    let p = lecteurs[k];
    if (!p) {
      setAudioModeAsync({ playsInSilentMode: false }).catch(() => {});
      p = lecteurs[k] = createAudioPlayer(FICHIERS[k]);
    }
    p.seekTo(0).catch(() => {});
    p.play();
  } catch {}
  vibrer(k);
}

// Une vibration qui va avec chaque son (vib sur le site).
function vibrer(k: Bruit) {
  if (Platform.OS === "web") return;
  const H = Haptics;
  if (k === "ok") H.notificationAsync(H.NotificationFeedbackType.Success).catch(() => {});
  else if (k === "ko") H.notificationAsync(H.NotificationFeedbackType.Error).catch(() => {});
  else if (k === "zap") H.impactAsync(H.ImpactFeedbackStyle.Heavy).catch(() => {});
  else if (k === "level" || k === "reward") H.impactAsync(H.ImpactFeedbackStyle.Medium).catch(() => {});
}
