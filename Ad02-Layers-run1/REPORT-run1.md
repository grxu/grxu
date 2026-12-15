# Ad 02 layers, Higgsfield run 1 (2026-12-15)

Run 1 of each layer only, as Grady asked. Next runs wait for his review.
Requested model: `nano_banana_pro`, 2K, 4:5. **Every job came back labelled `nano_banana_2`.** This is reported per the handoffs. It cost 2 credits per image, the same as the Nano Banana Pro quote, so it may only be Higgsfield's internal label. That isn't confirmed.
Output size for all: 1856x2304. Credits used: 20 (10 images). Balance before: 855.74.

## Clock only (fresh render)
Runs used 1/3. No reference attached: the layout panel shows ticks and has no 10, which clashes with Grady's change.
Prompt changes (Grady's call, not from the fix table): numerals are 10, 11, 12, 1, 2 (10 placed at 14% W, 92% H, mirroring the 2); the 60-tick sentence is replaced with "no tick marks and no minute markers at all".
- Pick1 = job 795501c3-8451-4e51-b236-4c2cdebf7fc9 · Pick2 = job 72b97e0b-897e-4547-9577-88ace58bb03f
- No hands/person/paper: yes, both. Numerals: 10-11-12-1-2 only, clean, no ticks: yes, both.
- **Rim top at about 64%: no.** Pick1 rim top is at 45.5%, pick2 at 49.8%. The clock is about frame-wide, not 111%. Both fail reject rule 4, so the clock is too small and too high. They're kept as placeholders only.
- Next step: run 2 with the fix row "Clock too high, low or big" (repeat the 64% / wider-than-frame sentence at the start).

## Paper sheets
Runs used 1/2. Prompt changes: none.
- Pick1 = job 4a25c22d-fb1c-4009-86e2-023786bd6e03 · Pick2 = job 18bbf086-75bc-48af-bb5b-aa660e55b3a2
- Pick1: 6 sheets, none overlapping, grey bars only, no text, no background shadows. Closest match to the old look.
- Pick2: 6 sheets, none overlapping, two edge-on. The bars are thinner and look more like small text lines, and the background is more saturated.
- The lavender in both is darker than #E6E8FC (pick1 about #CACFED). This is on the fine-to-keep list.

## Man poses (edit from pose 1)
Prompt changes: none.
- **Pose 2: runs used 1/2, no keeper.** Both takes (a1586706, a29f44c5) left a floating extra hand where the original right hand was. He's also 14-20% taller (fails rules 4 and 7).
- **Pose 3: runs used 1/2.** Pick1 = job 8b3731df-d149-4a9c-9fe3-272b59141074, pick2 = job 0f6f18c6-b04b-4a14-9a49-9f8111395f47.
  Same man: yes. Same size and place: yes (height within 2%). Feet height: back foot kicked up, front foot slightly above pose 1. Bundle in left arm: yes. Pick1 and pick2 are almost the same.
- **Pose 4: runs used 1/2.** Pick1 = job 53474208-2f9a-4f05-84bc-756730d688da. The other take (20d452c5) has a ghost hand and a smear on the back leg, so it's rejected.
  Same man: yes. Same size: yes (+1.5%). It sits about 40px further left. Feet: both shoes low, front heel and back toe down. Bundle in left arm: yes.
  The right arm stays forward instead of swinging back. That counts as a "different hand gesture".
- Next step for pose 2: run 2 with the fix row "Size or position drifted", plus a line saying he has exactly two hands and no hand is left in front of him.

Contact sheets: `contact_clock-sheets.jpg` and `contact_poses_p1-2a-2b-3a-3b-4a.jpg` (order: pose 1, 2a, 2b, 3a, 3b, 4a).
