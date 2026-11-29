# Judge review — Lullock

Reviewed against the five ranked criteria in the kit's judge block, after
playing the finished game end to end in a real browser.

## 1. A complete bedtime puzzle game — STRONG

One session, one slow wheel: six petals ride a ring that drifts on its own
like a music box, the player turns it with keys or a drag, and presses Space
to settle a petal into its home when it glows. Six settles, then four slow
breaths, then good night. No score, no timer, no fail state, no fast action.
The four screenshots show the arc plainly: bright start, dimmed middle with
a petal glowing home, the dim end with every petal settled, and the breathing
cue. The whole session was played through with real key presses in headless
Chrome: title → play → six settles → breath → good night → R begins again.

## 2. Calm fun and depth — STRONG

Nothing rushes. The wheel drifts at 4°/s on its own and at most 18°/s under
a held key; a full turn takes a minute and a half. Each petal comes into line
at its own wheel angle (2°, 12°, 22°, 32°, 42°, 52°), so the player watches,
waits for the glow, and settles — six small decisions across one slow sixth
of a turn, then the breathing cue. Pressing Space with nothing near home does
nothing at all: no buzz, no shake, no penalty. The session lasts a few
unhurried minutes, which is the point.

One fix from review: the first build started the wheel at 0°, where the first
petal sat 2° from home and could be settled without turning at all. The wheel
now starts at 330°, so the opening is quiet and the first glow arrives after
the wheel has drifted a while.

## 3. Feel and polish — STRONG

Brightness falls 0.11 per settle (1.00 → 0.34) and the pad's gain falls with
it (0.50 → 0.14), both eased over seconds, never in a jump; the play test
confirmed the target brightness lands exactly at 0.34 after six settles.
Stars fade in as the sky deepens. The breathing cue is four breaths, four
seconds in and four seconds out, with a circle that swells and shrinks and
the words "breathe in…" / "breathe out…" — verified in the browser, ending on
"good night".

## 4. Look and originality — GOOD

An original idea, not a copy of anything: a night-bloom wheel under a small
moon, six soft hues on a deep indigo sky, low contrast throughout, with the
words kept in warm off-white so they stay readable as the scene darkens to
0.34. Every screen is cared for: title, play with its changing hint line,
breath, good night. The screenshots were checked by eye at full size and
read at a glance. Weakness to note: the art is deliberately plain — soft
ellipses and a thin ring — so against a richer scene it may look spare; the
counterweight is that the spareness is the calm, and the palette and the
dimming arc are consistent across all four frames.

## 5. Structure — STRONG

Eight source files, one job each, named for what they do: config (pace,
light, sound), puzzle (wheel, turning, settling), audio (pad and chime),
breath (the closing cue), render (the night, drawn), input (keyboard and
mouse), shots (the four photographed moments), main (loop, screens,
dimming). The outline the judge sees is short and the names carry the design.

## Verdict: prize level

The entry meets all five criteria, with the first three — the ones that
decide — strong. It is a complete, playable, genuinely unhurried wind-down
with a smooth dimming and quieting arc and a clear breathing close, and the
screenshots prove each stage. The remaining risk is taste: a judge that
prefers busier art may rank a more elaborate scene above this one, but on
the criteria as written — calm, smooth, original, well structured — this
belongs at the prize line.
