import type { ReactNode } from 'react';
import { AsteriskMask, FadeMask, HexMask, InnerRoundMask, SquircleMask, TornMask } from './masks';

const art = 'bg-[conic-gradient(from_210deg_at_30%_30%,#f97316,#ec4899,#8b5cf6,#06b6d4,#22c55e,#f97316)]';

function Card({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="grid h-56 place-items-center">{children}</div>
      <figcaption>
        <p className="font-medium">{title}</p>
        <code className="text-xs text-white/50">{code}</code>
      </figcaption>
    </figure>
  );
}

export default function MasksDemo() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-semibold">CSS Masks</h1>
      <p className="mt-2 text-white/60">Tailwind utilities from masks.css, wrapped as React components.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Hex" code="<HexMask />">
          <HexMask className={`size-48 ${art}`} />
        </Card>

        <Card title="Asterisk" code="<AsteriskMask />">
          <AsteriskMask className={`size-44 ${art}`} />
        </Card>

        <Card title="Squircle" code='<SquircleMask corner="50%" />'>
          <SquircleMask className={`size-48 ${art}`} />
        </Card>

        <Card title="Squircle (fixed corners)" code="<SquircleMask corner={40} />">
          <SquircleMask corner={40} className={`h-40 w-full ${art}`} />
        </Card>

        <Card title="Inner round" code="<InnerRoundMask notchWidth={64} notchHeight={64} />">
          <div className="relative h-48 w-full">
            <InnerRoundMask notchWidth={64} notchHeight={64} radius={18} className={`size-full ${art}`} />
            <button
              type="button"
              aria-label="Open"
              className="absolute top-0 right-0 grid size-14 cursor-pointer place-items-center rounded-full bg-white text-xl text-black"
            >
              ↗
            </button>
          </div>
        </Card>

        <Card title="Fade" code='<FadeMask start={30} end={100} />'>
          <FadeMask start={30} className="h-48 w-full overflow-hidden text-sm leading-relaxed text-white/80">
            {Array.from({ length: 8 }, (_, i) => (
              <p key={i} className="mb-2">
                Masks hide parts of an element using the alpha channel of an image or gradient. This paragraph fades out
                smoothly instead of being cut off.
              </p>
            ))}
          </FadeMask>
        </Card>

        <Card title="Torn (bottom)" code="<TornMask tear={18} />">
          <TornMask className="h-48 w-full bg-amber-50 p-5 text-neutral-800">
            <p className="font-serif text-lg">Receipt</p>
            <p className="mt-2 text-sm">1 × Coffee ............ 3.50</p>
            <p className="text-sm">1 × Croissant ......... 2.80</p>
          </TornMask>
        </Card>

        <Card title="Torn (top)" code='<TornMask edge="top" tear={24} />'>
          <TornMask edge="top" tear={24} className={`h-48 w-full ${art}`} />
        </Card>
      </div>
    </div>
  );
}
