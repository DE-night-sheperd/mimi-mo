import { useEffect, useState } from "react";
import { isMuted, playPop, setMuted, subscribe } from "@/lib/audio";
import { MusicIcon, MusicOffIcon } from "./icons";
import SpotifyEmbed from "./SpotifyEmbed";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { BIRTH_YEAR } from "@/lib/dates";

export default function Song() {
  const [muted, setMutedState] = useState(isMuted());
  useEffect(() => subscribe(setMutedState), []);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    if (!next) playPop();
  };

  return (
    <section id="song" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <SectionHeader
              index="05"
              kicker="Now playing"
              title={
                <>
                  Their song. <em>Yes, that one.</em>
                </>
              }
              intro={
                <>
                  After twenty years, a stack of cake and a small mountain of bows, there is exactly one song allowed on
                  the aux. Press play. If it's too loud, that's the point.
                </>
              }
            />

            <Reveal delay={140} className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                className="btn btn-ghost h-11 gap-2 px-4 text-sm"
                aria-pressed={!muted}
                aria-label={muted ? "Turn sound effects on" : "Turn sound effects off"}
              >
                {muted ? <MusicOffIcon size={18} /> : <MusicIcon size={18} />}
                <span>UI sounds {muted ? "off" : "on"}</span>
              </button>
              <p className="text-sm text-ink-soft">
                Track is streamed from Spotify · est. {BIRTH_YEAR}, still claiming they're 24.
              </p>
            </Reveal>
          </div>

          <Reveal delay={180} className="md:col-span-6">
            <div className="mx-auto w-full max-w-[420px]">
              <SpotifyEmbed title="Mimi & Mo's song: 24" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
