import { useRef, useState } from 'react';
import GiftBox, { type GiftBoxHandle } from '../giftbox/giftbox';

export default function App() {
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
