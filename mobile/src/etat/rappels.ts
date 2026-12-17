// Rappel quotidien (remCard et sw.js sur le site) : une notification à l'heure choisie,
// seulement les jours où le joueur n'a pas encore joué. On programme les 7 prochains jours,
// et on reprogramme à chaque ouverture de l'appli et à chaque jour joué.
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { traduire } from "./langue";
import type { Joueur } from "./joueur";
import { dstr } from "./regles";

export const HEURES = [12, 17, 18, 19, 20];

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

// Demande la permission au téléphone. Renvoie true si c'est accepté.
export async function autoriser() {
  if (Platform.OS === "web") return false;
  const actuel = await Notifications.getPermissionsAsync();
  if (actuel.granted) return true;
  const r = await Notifications.requestPermissionsAsync();
  return r.granted;
}

export async function programmerRappels(j: Joueur) {
  if (Platform.OS === "web") return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!j.remN || !(await Notifications.getPermissionsAsync()).granted) return;
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("rappel", { name: traduire("Rappel quotidien", j.langue), importance: Notifications.AndroidImportance.DEFAULT });
    }
    const h = j.remH ?? 18, maintenant = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(); d.setDate(d.getDate() + i); d.setHours(h, 0, 0, 0);
      if (d <= maintenant) continue;
      if (i === 0 && j.days[dstr(0)]) continue; // déjà joué aujourd'hui
      await Notifications.scheduleNotificationAsync({
        content: {
          title: traduire("Kash Quest : ta flamme t'attend", j.langue),
          body: traduire("Une leçon rapide pour garder ta série ?", j.langue),
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: d, channelId: "rappel" },
      });
    }
  } catch {
    // Un rappel raté n'empêche pas de jouer : on ignore l'erreur.
  }
}
