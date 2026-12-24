# Short-form video: brief

The owner wants a dedicated Instagram page with a short video explaining each item, ending by sending the viewer to the website linked in the profile. This brief covers the videos and the profile copy. Read `editorial-brief.md` and `design-brief.md` first.

## What a video is

One vertical video per item on the dashboard, 20 to 40 seconds, made to be understood with the sound off. It is the item's first fact and its state, then the way to the full page. It adds nothing the item's page does not say.

- **Frame:** 1080 x 1920 (9:16), 30 frames a second, MP4 (H.264, yuv420p, faststart), no audio track needed. Also export the first held frame of each as a PNG cover.
- **Safe areas:** keep everything that matters about 250px clear of the top, 320px clear of the bottom and 120px clear of the right edge, where the platform draws its controls, then inset by 48px inside that.
- **Look:** this publication, not a template. The cream ground, the serif for what speaks, the sans for what counts, hairline rules, navy as the single accent, the gilt tag, the review marks. (The owner's Night Desk system sets video frames dark; this site's identity is the cream page, so the videos stay on cream. Check legibility on a phone-sized render and raise sizes rather than change the ground.) Type is large: nothing a viewer must read is under 44px at 1080 wide; the headline is in the 72 to 96px range.
- **Motion:** slow enough to follow, one thing moving at a time, nothing bounces or springs. A line draws, a number counts up, a mark fills, text arrives by a short fade and rise. Hold 1.5 seconds after anything finishes before the next beat. The last frame holds for 2 seconds.
- **No stock anything:** no photos, no footage, no icons, no music beds, no emoji, no hashtags burned in.

## The beats

Use these, in this order, and adapt the count to the item (4 to 6 beats):

1. **The fact.** The item's headline, set large, alone. If the headline is long, a shortened form that keeps its number, its date and its meaning.
2. **The measure.** The key figure counting up, with its label and source. For the 2 reviewed items, the signature figure may be redrawn for the vertical frame from the same data (the unit ladders; the 9 locks) if it reads at phone size; if it does not, use the key figure.
3. **Why it is still there, or what was found.** 1 or 2 sentences from the item's page: for an open item, why the fix has not shipped; for a closed item, why the proposal does not pass; for an item in research, the proposed fix, attributed.
4. **The state.** "Open since 1975" with the 7 marks filling in and the tally; or "Closed after review" with the marks; or "In research. No verdict yet." with the 1 or 2 things the review still needs. An item in research never looks like a recommendation.
5. **The end card.** The wordmark, the item's subject, and the line that sends the viewer to the full page with its sources, at the link in the profile. No web address is printed: the site has no public address yet.

Every frame after the first carries the wordmark small, and the source for whatever figure is on screen. Every video is marked as what it is on its state beat (a review, or research with no verdict).

## Words

- Every sentence on screen comes from the item's own page, shortened if needed, never extended. No new facts, no new numbers, no adjectives that sell. A figure keeps its date, its unit and the word "estimated" where the page has it.
- Add a build-time check, like the one for key figures: every number that appears in a video's text must appear in that item's page text, or the build fails.
- The copy rules hold: numerals always, sentence case, no question as a title, no en or em dashes, no exclamation marks, no emoji, none of the banned words, no political parties.
- 60 to 110 words on screen per video in total. A viewer gets about 3 words a second.

## Also write

- **A caption for each post** (`reels/captions.md`): 2 to 4 sentences in the site's voice saying what the item is and that the full page with sources is at the link in the profile. No hashtags, no emoji, no calls to like or follow.
- **Profile copy** (`reels/profile.md`): 3 options for the name line and the 150-character bio, plain and exact, plus a line saying what the link in the profile should point to. The owner creates the account; nothing here does.
- **A posting order** for the 15, with a sentence on why.

## How to build it

- The videos are generated from the site's own content and tokens, so they cannot drift from the pages: a `noindex` route per item (for example `/reels/<slug>/`) that plays the beats from a small data file per item, excluded from the dashboard and the navigation, and a script (`npm run reels`) that renders each route to frames with a controlled clock and encodes them with ffmpeg (installed at `/usr/bin/ffmpeg`; Playwright and Chromium are preinstalled). Rendering must be deterministic: the same input gives the same frames.
- Rendered files go to `reels/out/` (ignored by git: videos are not committed). The data files, the route, the script, the captions and the profile copy are committed.
- Reduced motion and no-JavaScript do not matter for a rendered video, but the route must not break the site's build, checks or preview build.
