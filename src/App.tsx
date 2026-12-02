import { useEffect, useRef, useState } from 'react';
import GiftBox, { type GiftBoxHandle } from '../giftbox/giftbox';
import MasksDemo from '../css-masks/MasksDemo';

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <>
      <nav className="fixed top-4 right-4 z-20 flex gap-1 rounded-full bg-white/10 p-1 text-sm text-white backdrop-blur">
        <a href="#" className={`rounded-full px-3 py-1 ${hash !== '#masks' ? 'bg-white text-black' : ''}`}>
          Gift box
        </a>
        <a href="#masks" className={`rounded-full px-3 py-1 ${hash === '#masks' ? 'bg-white text-black' : ''}`}>
          Masks
        </a>
      </nav>
      {hash === '#masks' ? (
        <main className="min-h-dvh bg-neutral-950 text-white">
          <MasksDemo />
        </main>
      ) : (
        <GiftBoxDemo />
      )}
    </>
  );
}

function GiftBoxDemo() {
  const gift = useRef<GiftBoxHandle>(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <main className="relative h-dvh overflow-hidden bg-neutral-950 text-white">
      <GiftBox ref={gift} onReveal={() => setRevealed(true)}>
        <div className="rounded-3xl border border-white/15 bg-white/5 px-12 py-10 text-center">
          <p className="text-4xl font-semibold">Surprise!</p>
          <p className="mt-2 text-white/70">Put anything you like in here.</p>
        </div>
      </GiftBox>
      {revealed && (
        <button
          type="button"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-medium text-black"
          onClick={() => {
            gift.current?.reset();
            setRevealed(false);
          }}
        >
          Wrap it again
        </button>
      )}
    </main>
  );
}
