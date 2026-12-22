# Feedback · Visible Sequencer

**Premise:** Feedback — making a system's internal state readable to the participant.

## What changed
The sequence now exposes three pieces of state while it runs: the current playhead position, the number of active notes, and whether the next step will play or rest. The participant can also edit the pattern and hear the resulting loop.

## How to use
Select **Play sequence** to start or stop the loop. Select individual step tiles to toggle them. Use **Change pattern** to alter the pattern and observe the visible state indicators.

## Before / after comparison
**Before:** the loop can play without clearly showing which step is active, how many notes are enabled, or what comes next.

**After:** the highlighted playhead shows the current step; the active-notes counter reports the number of enabled steps; the next-event label reports ON or REST for the upcoming step.

## Participant check
A real participant test has not yet been recorded. Do not treat this README as evidence of a completed test.

## AI use
ChatGPT helped draft and revise the interface and state-update code. I rejected a display that only showed a generic “playing” message and specified separate indicators for current step, active-note count, and next event.

## Credits
Interactive Media Applications lab., Mert Seven, PhD.
