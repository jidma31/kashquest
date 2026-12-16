// Lecteur vidéo d'une leçon. Prévient quand la vidéo est vue jusqu'au bout.
import { useEventListener } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import { View } from "react-native";

export function LectureVideo({ url, onFin }: { url: string; onFin: () => void }) {
  const player = useVideoPlayer(url, p => { p.loop = false; });
  useEventListener(player, "playToEnd", onFin);
  return (
    <View style={{ width: "100%", aspectRatio: 16 / 9, borderRadius: 18, overflow: "hidden", backgroundColor: "#000" }}>
      <VideoView style={{ width: "100%", height: "100%" }} player={player} nativeControls fullscreenOptions={{ enable: true }} contentFit="contain" />
    </View>
  );
}
