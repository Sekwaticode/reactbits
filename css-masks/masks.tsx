'use client';

import type { ComponentProps, CSSProperties } from 'react';

/** A CSS length. Numbers are treated as pixels unless noted otherwise. */
type Length = number | string;

type DivProps = ComponentProps<'div'>;

const toUnit = (value: Length | undefined, unit: string) =>
  value === undefined ? undefined : typeof value === 'number' ? `${value}${unit}` : value;

/** Merges mask custom properties into the style prop; user `style` wins. */
function withVars(vars: Record<`--${string}`, string | undefined>, style?: CSSProperties): CSSProperties {
  const defined = Object.fromEntries(Object.entries(vars).filter(([, v]) => v !== undefined));
  return { ...defined, ...style } as CSSProperties;
}

const cx = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(' ');

/* ------------------------------------------------------------------ */
/* Hex                                                                 */
/* ------------------------------------------------------------------ */

export type HexMaskProps = DivProps;

/** Rounded hexagon, centered and scaled to fit (`contain`). */
export function HexMask({ className, ...props }: HexMaskProps) {
  return <div className={cx('mask-hex', className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Asterisk                                                            */
/* ------------------------------------------------------------------ */

export type AsteriskMaskProps = DivProps;

/** Six-armed asterisk, centered and scaled to fit (`contain`). */
export function AsteriskMask({ className, ...props }: AsteriskMaskProps) {
  return <div className={cx('mask-asterisk', className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Fade                                                                */
/* ------------------------------------------------------------------ */

export type FadeDirection =
  | 'to top'
  | 'to bottom'
  | 'to left'
  | 'to right'
  | 'to top left'
  | 'to top right'
  | 'to bottom left'
  | 'to bottom right'
  | (string & {});

export interface FadeMaskProps extends DivProps {
  /** Gradient direction, e.g. `'to bottom'` or `'135deg'`. Default `'to bottom'`. */
  direction?: FadeDirection;
  /** Where the fade begins. Numbers are percentages. Default `40`. */
  start?: Length;
  /** Where the content is fully transparent. Numbers are percentages. Default `100`. */
  end?: Length;
}

/** Eased (smoothstep-like) fade to transparent. */
export function FadeMask({ direction, start, end, className, style, ...props }: FadeMaskProps) {
  return (
    <div
      className={cx('mask-fade', className)}
      style={withVars(
        {
          '--fade-direction': direction,
          '--fade-start': toUnit(start, '%'),
          '--fade-end': toUnit(end, '%')
        },
        style
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Inner round (notched corner)                                        */
/* ------------------------------------------------------------------ */

export interface InnerRoundMaskProps extends DivProps {
  /** Width of the notch cut from the top-right corner. Default `72`. */
  notchWidth?: Length;
  /** Height of the notch cut from the top-right corner. Default `72`. */
  notchHeight?: Length;
  /** Radius of every corner, inner and outer. Default `20`. */
  radius?: Length;
}

/** Rounded rectangle with a rounded notch cut out of the top-right corner (room for a badge or button). */
export function InnerRoundMask({ notchWidth, notchHeight, radius, className, style, ...props }: InnerRoundMaskProps) {
  return (
    <div
      className={cx('mask-inner-round', className)}
      style={withVars(
        {
          '--notch-width': toUnit(notchWidth, 'px'),
          '--notch-height': toUnit(notchHeight, 'px'),
          '--radius': toUnit(radius, 'px')
        },
        style
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Squircle                                                            */
/* ------------------------------------------------------------------ */

export interface SquircleMaskProps extends DivProps {
  /** Size of each superellipse corner. `'50%'` gives a full squircle. Default `'50%'`. */
  corner?: Length;
}

/** Superellipse ("iOS icon") corners. */
export function SquircleMask({ corner, className, style, ...props }: SquircleMaskProps) {
  return (
    <div
      className={cx('mask-squircle', className)}
      style={withVars({ '--corner': toUnit(corner, 'px') }, style)}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Torn paper                                                          */
/* ------------------------------------------------------------------ */

export interface TornMaskProps extends DivProps {
  /** Which edge is torn. Default `'bottom'`. */
  edge?: 'top' | 'bottom';
  /** Height of the torn strip. Default `18`. */
  tear?: Length;
  /** Width of one repeat of the tear pattern. Default `360`. */
  tearWidth?: Length;
}

/** Ragged, torn-paper edge along the top or bottom. */
export function TornMask({ edge = 'bottom', tear, tearWidth, className, style, ...props }: TornMaskProps) {
  return (
    <div
      className={cx(edge === 'top' ? 'mask-torn-top' : 'mask-torn', className)}
      style={withVars({ '--tear': toUnit(tear, 'px'), '--tear-width': toUnit(tearWidth, 'px') }, style)}
      {...props}
    />
  );
}
