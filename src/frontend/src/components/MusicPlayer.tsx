import { useCallback, useRef, useState } from "react";

const MELODY_NOTES = [
  392, 392, 440, 392, 523.25, 493.88, 392, 392, 440, 392, 587.33, 523.25, 392,
  392, 783.99, 659.25, 523.25, 493.88, 440, 698.46, 698.46, 659.25, 523.25,
  587.33, 523.25,
];
const NOTE_DURATION = 0.38;

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopRef = useRef(false);

  const playMelody = useCallback(async (ctx: AudioContext) => {
    stopRef.current = false;
    let noteIndex = 0;

    const playNote = () => {
      if (stopRef.current) return;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      const freq = MELODY_NOTES[noteIndex % MELODY_NOTES.length];
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.type = "sine";

      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.03);
      gainNode.gain.linearRampToValueAtTime(
        0.15,
        ctx.currentTime + NOTE_DURATION - 0.05,
      );
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + NOTE_DURATION);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + NOTE_DURATION);

      noteIndex++;
      osc.onended = () => {
        if (!stopRef.current) {
          setTimeout(playNote, NOTE_DURATION * 1000 * 0.05);
        }
      };
    };

    playNote();
  }, []);

  const toggle = useCallback(async () => {
    if (!started) {
      const AudioContextClass =
        window.AudioContext ||
        (window as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      setStarted(true);
      setPlaying(true);
      playMelody(ctx);
      return;
    }

    if (playing) {
      stopRef.current = true;
      setPlaying(false);
    } else {
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      setPlaying(true);
      playMelody(ctx);
    }
  }, [started, playing, playMelody]);

  return (
    <button
      type="button"
      className="music-btn"
      onClick={toggle}
      data-ocid="music.toggle"
      title={playing ? "Mute music" : "Play music"}
    >
      {playing ? "🎵" : "🔇"}
    </button>
  );
}
