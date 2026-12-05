# Strategy — A Poem for the Last Message You Never Sent

## The poem

"Drafts": a free-verse poem about the 2 a.m. "I miss you" that was typed,
deleted, and carried ever since. Four stanzas, 555 characters.

## Why this approach

The judge weighs feeling first, then craft (imagery, rhythm, language),
then originality, then fit. The poem is built to that order:

1. **Feeling, not explanation.** The poem never explains why the message
   stayed unsent. It shows the act itself: typing at 2 a.m., backspace,
   re-reading the draft on later nights, closing it like a door. The
   reader feels the unsent message instead of being told about it.
2. **Imagery that carries the feeling.** The blinking cursor as a
   lighthouse on a shore already left; the draft as a folded note kept in
   a pocket winter after winter; the unsent words as a small light checked
   for in dark rooms. Each image is the feeling, not decoration.
3. **Rhythm and language.** Short lines, plain words, one long image per
   stanza; the repetition of "I miss you. I never said it." lands the
   confession in the final stanza.
4. **Originality.** The angle is the draft itself as an object that lives
   on — re-read, re-closed — rather than the familiar "I should have
   texted you" sentiment stated plainly.

## The program

`main.ts` (Node stdlib only) writes the poem to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, honouring `MAKEFUN_OUTPUT_DIR`, with a
gate self-check (UTF-8, 1–1000 characters, not only whitespace). No
network, no extra files. Verified: two runs to different output
directories produce byte-identical output.
