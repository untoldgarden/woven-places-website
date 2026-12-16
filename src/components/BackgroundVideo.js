import React, { useEffect, useRef, useState } from 'react';
import Player from '@vimeo/player';
import './BackgroundVideo.css';

export const VIDEO_ID = 845219902;

// The film opens and closes with white title cards, which would wash out the
// white text laid over it. The background therefore loops only the footage in
// between: from the shot the poster image is taken from (6 s) to the end of the
// last location shot (134.5 s of 140 s).
const START_AT = 6;
const LOOP_END = 134.5;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const savesData = () =>
  typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData;

// Whether the video may start on its own. Visitors who ask for reduced motion or
// reduced data get the still poster instead, and can still start it by hand.
export const autoplayAllowed = () => !prefersReducedMotion() && !savesData();

/**
 * A full-viewport, fixed, muted and looping Vimeo video behind the page.
 * The poster image is always rendered underneath and the video only fades in
 * once it is actually playing, so slow networks, blocked autoplay (iOS low
 * power mode) or a failed embed all just leave the poster in place.
 *
 * `enabled`  – load the player at all.
 * `playing`  – whether it should currently be playing (false while paused by
 *              the visitor, or while the video is covered by the page).
 */
const BackgroundVideo = ({ poster, enabled, playing }) => {
  const mount = useRef(null);
  const player = useRef(null);
  const shouldPlay = useRef(playing);
  const [visible, setVisible] = useState(false);
  shouldPlay.current = playing;

  useEffect(() => {
    if (!enabled || player.current || !mount.current) return undefined;
    let cancelled = false;
    let instance = null;

    // Let the page itself load first; the player is ~1 MB of third-party code.
    const start = () => {
      if (cancelled || !mount.current) return;
      instance = new Player(mount.current, {
        id: VIDEO_ID,
        background: true,
        muted: true,
        loop: true,
        autopause: false,
        dnt: true,
        title: false,
        byline: false,
        portrait: false,
      });
      player.current = instance;
      // Fade in on the first frame actually rendered after the start position is set.
      const reveal = () => {
        setVisible(true);
        instance.off('timeupdate', reveal);
      };
      const keepInRange = ({ seconds }) => {
        if (seconds >= LOOP_END || seconds < START_AT - 1) {
          instance.setCurrentTime(START_AT).catch(() => {});
        }
      };
      instance
        .ready()
        .then(() => instance.setCurrentTime(START_AT))
        .then(() => {
          instance.on('timeupdate', reveal);
          instance.on('timeupdate', keepInRange);
          return shouldPlay.current ? instance.play() : instance.pause();
        })
        .catch(() => setVisible(false));
    };

    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      if (instance) instance.destroy().catch(() => {});
      player.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    const instance = player.current;
    if (!instance) return;
    const action = playing ? instance.play() : instance.pause();
    action.catch(() => {});
  }, [playing, enabled]);

  return (
    <div className="bg-video" aria-hidden="true">
      <img className="bg-video__poster" src={poster} alt="" />
      {enabled && (
        <div
          ref={mount}
          className={`bg-video__frame${visible ? ' bg-video__frame--visible' : ''}`}
        />
      )}
    </div>
  );
};

export default BackgroundVideo;
