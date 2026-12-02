# PRODUCTION BLUEPRINT
## The Art Is Still Missing — Channel-Identity Recreation

**Document type:** Standalone production handoff (no code, no assets generated)
**Project:** *The Art Is Still Missing* — Gardner Museum heist documentary
**Prepared for:** Channel owner / editor / any Claude account continuing this project
**Status:** APPROVED — production in progress. Audio foundation and caption corrections are implemented; visual build follows in staged slices.
**Reference analysed:** `C:\Users\yasir\Downloads\gdhd.mp4` — De Jure Academy legal documentary (Bengali), 11:56, 1920×1080, 30 fps
**User decision recorded:** Option (খ) — recreate the existing *The Art Is Still Missing* video under the new production rules, while preserving channel identity.

> This document is self-contained. It assumes the reader has not seen the previous conversation.

### DECISIONS LOCKED BY OWNER (read this before the rest)

1. **Aspect ratio:** 16:9 only. No 2.39:1 letterbox. Any letterbox mention below is superseded.
2. **Duplicate reward:** keep `$10,000,000 REWARD` in both Part 4 and Part 7. Do not change Part 7 to “STILL MISSING”.
3. **Typography:** **Inter only.** No Fraunces, no new serif dependency. Where this document says “Fraunces”, read **Inter 600/700** with tighter tracking.
4. **Stickers:** the existing `CaseSticker` polaroid/pin system stays as a channel signature. It must be audited for size, frequency, and collision before the visual build.

---

## 0. EXECUTIVE SUMMARY

The new reference is a **document-led legal documentary**, not a cinematic mood piece. Its power comes from four things:

1. **Evidence on screen** — real gazettes, case documents, stamps, article screenshots.
2. **Typographic chapter cards** — one idea per card, held long enough to read.
3. **A restrained visual system** — navy field, cream paper, gold rules, crimson alerts.
4. **A calm, authoritative edit** — slow pushes, long holds, few hard cuts, no decorative transitions.

Our existing Gardner film already has the right palette and a strong evidence-first narration. What it lacks is the reference's **document forensics, chapter architecture, and editorial restraint**. The current edit relies on continuous atmospheric motion (fog, rain, dust, drifting AI stills) and animated word-by-word captions, which reads more like a mood reel than a case file.

**Decision:** keep the existing 7-part narration and story spine, but rebuild the visual system around an **“Evidence Room”** concept: every claim is anchored to a document, a map, a timeline, or a labelled reconstruction. Adopt the reference's chapter cards, source strips, stamps, highlight markers, numbered reason cards, and calm captions. Reject its Bengali typography, its exact branding, its long CTA block, and its occasional overuse of full-frame text.

**Target runtime:** 9:30–10:15 (existing narration is ~9:41; current cut ~9:51).
**Target format:** 1920×1080, 60 fps, 16:9, Rec.709, −14 LUFS integrated, true peak ≤ −1.5 dBTP.

---

## 1. REFERENCE ANALYSIS (OBSERVED)

### 1.1 Technical read — measured

| Property | Observed value | Notes |
|---|---|---|
| File | `gdhd.mp4` | 81.4 MB, AV1 video + AAC stereo |
| Duration | 11:56 (716.05 s) | Long-form, YouTube documentary |
| Resolution | 1920×1080 | 16:9 |
| Frame rate | 30 fps | Our channel standard remains 60 fps |
| Integrated loudness | **−14.3 LUFS** | Exactly YouTube's normal target |
| Loudness range | 2.7 LU | Very controlled, compressed dynamics |
| True peak | −0.5 dBFS | Hot; we will target −1.5 dBTP |
| Scene cuts detected | 15 above 0.28 threshold | Confirms a slow, dissolve-heavy edit |
| Language | Bengali (burned-in captions) | Display serif + caption sans |
| Branding | “DE JURE Academy” top-left | Vertical bar mark, white, persistent |
| Caption position | Bottom-centre, 2 lines max | White text, black stroke/shadow, no bar |

**Confidence:** high for file, duration, fps, loudness; medium for cut count (scene detector under-counts slow dissolves).

### 1.2 Reference scene-by-scene breakdown

Times are approximate, sampled every 10 seconds plus targeted frame grabs. “Observed” means visible in the frame; “Estimated” means inferred from continuity.

| # | Time (approx.) | What is on screen | Technique | Confidence |
|---|---|---|---|---|
| 1 | 0:00–0:40 | Cream government document / law-ministry letterhead; gazette cover “গণপ্রজাতন্ত্রী বাংলাদেশ সরকার / মন্ত্রিপরিষদ বিভাগ / প্রজ্ঞাপন” | Cold open on real paper, not scenery | Observed |
| 2 | 0:40–1:20 | Macro legal text; yellow marker blocks; red circle around “রিমান্ড”; dark card “বিচারকদের বিরুদ্ধে নয়” with three person icons | Document forensics + icon diagram | Observed |
| 3 | 1:20–2:00 | Chapter card “ফাঁদ ১ / র্যাংক চেক”; document pages “আদেশ” / “তফসিল”; red stamp “বিলম্বে দায়ের” | Signature chapter template + stamp punctuation | Observed |
| 4 | 2:00–2:40 | English law-book page with highlights; AI/stock judge at desk; lower thirds | Bilingual evidence; reconstruction B-roll | Observed |
| 5 | 2:40–3:20 | Document macro with red circle “গ্রেফতার”; hand holding phone; office conversation; night street with police van | Evidence → contemporary B-roll | Observed |
| 6 | 3:20–4:00 | Gazette pages; “শর্ত গুলো” header; news-app UI mock “হ্যাঁ রিমান্ড মঞ্জুর হলে”, red “ক্লিক করুন”, 7-day clock | Return to evidence; interface explainer | Observed |
| 7 | 4:00–4:40 | Title “জামিনযোগ্য? সম্পূর্ণ মিথ্যা?”; gold-node flow jail → medical → bail; prison corridor | Rhetorical card + process diagram + consequence | Observed |
| 8 | 4:40–5:20 | Village courtyard; news card “টুটোর ঝাপ”; pull-quote “The process itself is the punishment.” | Quiet consequence + quote card | Observed |
| 9 | 5:20–6:00 | Document macros; flow “তদন্তে গতি”; icon “অভিযোগপত্র”; Lady Justice / “Nemo judex in causa sua” | Evidence → icon → classical metaphor | Observed |
| 10 | 6:00–6:40 | Court-hierarchy flow; quote “সব এক্সিকিউটিভ ম্যাজিস্ট্রেট নয়”; judge portrait + English quote | Authority map + portrait card | Observed |
| 11 | 6:40–7:20 | Crowd march “সবচেয়ে বড় যতিচিহ্ন”; document quote “Executive magistrate led mobile court illegal”; alley “নিরাপত্তা?” | Scale → evidence → threat | Observed |
| 12 | 7:20–8:00 | News card “লক্ষ্মীপুরের এডিন ও ইউএনওকে হাইকোর্টে তলব”; court + “মে ২০১৯”; gear “সার্কিট হেফাজতে”; “কারণ ১ / মাছদর হোসেন মামলা” | Headline → location → reason card | Observed |
| 13 | 8:00–8:40 | “Laws of Bangladesh” screenshot; court B-roll; portrait “বিচারপতি মোস্তফা কামাল”; “কারণ ২ / Ultra Vires”; gazette “রাষ্ট্রপতির আদেশক্রমে” | Database evidence + reason card + document | Observed |
| 14 | 8:40–9:20 | Authority flow; “RULES OF BUSINESS 1996”; “কারণ ৩ / কপিরাইটেড কেন্দ্রিগিরি নয়”; heartbeat line | Diagram + white document card + dark explainer | Observed |
| 15 | 9:20–10:00 | AI officer with red arrows (“হুমকি / পদোন্নতি / বদলি / চাকরি”); file room; “৫০৬-ক ধারা”; prisoner; courtroom “অন্যায় চাপ”; blank documents | Annotated reconstruction → consequence montage | Observed |
| 16 | 10:00–10:40 | “অপরাধ দমন করতে চান?”; green pills; crimson “পুলিশি ও আমলাতান্ত্রিক শ্রুশাসন”; “কোনো দলের নয়” | Rhetorical CTA cards | Observed |
| 17 | 10:40–11:20 | De Jure Academy logo card; stamps “সার্টিফিকেট / চার্জশিট”; student B-roll; “মানুষের রক্ষাকবচ” | Brand card + audience identification | Observed |
| 18 | 11:20–11:56 | Blank cheque; share icon “১৬,০০০+ শেয়ার”; white CTA card; logo + “Follow De Jure Academy” | Cheque metaphor + long CTA tail | Observed |

> **Timing note:** the source was sampled every 10 seconds. Because the reference relies on long dissolves, these ranges are accurate to roughly **±45 seconds**, not frame-accurate. The final ~75 seconds (10:40–11:56) are a branded CTA tail; we will not copy its length. Our outro stays under 5 seconds.

### 1.3 Storytelling structure (reference)

1. **Cold open on a document** (not a landscape). The first promise is “this is real paper, not opinion.”
2. **Immediate thesis**: a legal procedure is being abused.
3. **Chapter system**: each major idea gets a card (“ফাঁদ ১”), then evidence, then a diagram, then a consequence visual.
4. **Question → proof → consequence** repeats. The narration asks; the document answers; the B-roll shows who pays.
5. **Reason stack**: four numbered causes are previewed as pillars, then proven one by one.
6. **Quote as verdict**: English legal maxims and pull-quotes break the document rhythm.
7. **Branded close**: identity card, audience identification, share prompt, follow prompt.

**What makes it feel premium despite simple assets:** consistency, negative space, readable holds, and never mixing too many ideas in one frame.

### 1.4 Visual grammar (reference)

- **Backgrounds:** deep navy-to-charcoal radial gradient, subtle paper/scan texture, vignette; occasionally a desaturated photo darkened to 20–35% luminance behind type.
- **Composition:** centred typography; subject on one third; persistent logo top-left; captions bottom-centre; header cards at top-centre.
- **Documents:** full-bleed or 85% width, slightly rotated (0.5–2°), soft drop shadow, slow 3–6% push, edge falloff.
- **Annotations:** fluorescent-yellow marker blocks, 3 px crimson circles, red rubber stamps, thin gold connectors, dark translucent pills for labels.
- **Iconography:** single-weight line icons, white or gold; red only for labels/alerts.
- **Photography:** shallow depth of field, muted teal shadows, warm practical lights, no oversaturation.
- **Transitions:** mostly 8–20-frame dissolves and slow fades; hard cuts reserved for chapter changes; no wipes, spins, glitches, or zoom punches.

### 1.5 Typography (reference)

- **Display:** a Bengali serif with high contrast and traditional feel; very large (90–150 px at 1080p), centred, tight leading.
- **Kicker:** small caps / letterspaced crimson label above a thin rule.
- **Body/captions:** clean Bengali sans, 44–52 px, white with black stroke, two lines maximum.
- **Hierarchy:** size and weight do the work; colour is reserved for one highlighted word, not whole paragraphs.
- **Lesson for us:** pair a high-contrast **English serif** for titles/quotes with **Inter** for metadata and captions. Do not set whole paragraphs in the display face.

### 1.6 Color treatment (reference, sampled visually)

| Role | Approx. hex | Use |
|---|---|---|
| Navy field | `#0B1A24` → `#132833` | Backgrounds, cards |
| Charcoal | `#1A1D1F` | Pills, lower-third plates |
| Cream paper | `#EFE6D2` | Document backgrounds, highlight text |
| Muted gold | `#D2A85F` | Rules, connectors, icons, numbers |
| Crimson | `#B3202A` | Kickers, stamps, circled evidence, alerts |
| White | `#F5F2EA` | Display type, captions |
| Highlight yellow | `#F4E27A` | Document marker only |

**Discipline observed:** crimson appears in less than ~5% of any frame. Gold is structural, not decorative. Green appears only in the CTA pills and is the one palette break we should reject.

### 1.7 Motion graphics language (reference)

| Template | Behaviour | Duration |
|---|---|---|
| Chapter card | Kicker fades, rule draws left→right, title rises 12 px, subtitle fades | 1.2 s in, hold 4–8 s |
| Document push | Scale 1.00 → 1.05, 0.5° drift | entire shot (8–20 s) |
| Highlighter | Marker block wipes across a phrase, slight overshoot | 0.35 s |
| Red circle | Hand-drawn ellipse draws around a word | 0.5 s |
| Stamp | Scale 1.15 → 1.00 with 2-frame impact, slight rotation | 0.25 s |
| Connector map | Gold lines draw between nodes, labels fade | 0.8–1.5 s |
| Numbered pillars | Numbers count/fade up, pillars rise | 0.6 s stagger |
| Quote card | Rule + kicker, then line-by-line fade | 1.5 s |
| Lower third | Plate slides 16 px, text fades | 0.4 s |

**No:** particle bursts, camera shake on text, RGB glitch, spinning logos, animated gradients, kinetic typography per word.

### 1.8 Audio direction (reference, observed/estimated)

- **Measured:** −14.3 LUFS integrated, 2.7 LU range, −0.5 dBFS true peak. Loud, controlled, broadcast-style.
- **Observed:** narration is dominant and dry; music sits low; no obvious hard effects except soft transitions and stamp/paper accents.
- **Estimated:** a sparse ambient bed (pad/low strings) runs under most of the film, ducked under voice; chapter cards get a low swell; document reveals get paper/stamp foley.
- **Lesson:** the reference trusts silence and voice. It does not compete with itself.

### 1.9 Branding (reference)

- Logo **top-left**, ~70×70 px, white, 48 px margin, present on almost every shot.
- No logo in the centre, no watermark over faces.
- Chapter metadata uses small letterspaced caps.
- End card: brand mark, one-line promise, follow prompt.
- Captions are part of the brand: consistent position, stroke, and type size.

### 1.10 What works / what to reject

**Works and should be adopted**
- Document-first cold open.
- Chapter cards with kicker + rule + serif title.
- Evidence annotations (highlight, circle, stamp).
- Numbered reason cards and flow diagrams.
- Source lines under documents.
- Calm two-line captions.
- Persistent top-left logo.
- Long, readable holds.
- −14 LUFS delivery.

**Reject or adapt**
- Bengali script and De Jure branding (not ours).
- Green CTA pills and the long (~75-second) CTA tail.
- Full-frame text for more than ~8 seconds (retention risk for US audience).
- News-app mockups tied to Bangladeshi legal procedurals (not relevant).
- Repeated rhetorical question cards (we will use one per act break, not every 20 s).
- Overuse of floating labels on every B-roll frame.
- Hot −0.5 dBTP master (we target −1.5).

---

## 2. COMPARISON WITH OUR ESTABLISHED PRODUCTION STYLE

### 2.1 Our baseline identity (as established)

- Premium cinematic documentary, US YouTube audience.
- Evidence-driven, no sensationalism.
- Dark navy, charcoal, warm cream, muted gold, controlled crimson.
- Editorial typography, professional motion graphics.
- Cinematic footage, purposeful transitions, consistent branding.
- Professional English narration and presentation.

### 2.2 What the current Gardner edit actually does

Observed from the current project files:

- 7 parts, ~9:51 total, 1920×1080 at 60 fps.
- Inter only (300/500); amber `#E3A24F` + warm white `#F2EEE6`.
- One global grade: contrast 1.10, saturation 0.82, brightness 0.96, sepia 0.10, teal shadow wash, amber highlight wash, vignette, film grain.
- Many shots have fog, dust, rain, flicker, CRT, or light-sweep effects simultaneously.
- Constant slow camera movement on almost every shot (push/pull/slide/pan/macro).
- Frequent cross-dissolves between clips, plus “jolt” dips to black.
- Word-by-word animated captions that highlight the active word in amber and scale it.
- Floating full-screen text labels at the bottom (e.g., `1:24 AM`, `81 MINUTES`, `$10,000,000 REWARD`).
- Branding: logo in intro/outro only; no persistent channel mark during the film.

### 2.3 Adopt / conflict / new / unique / consistent

| Category | Item | Decision |
|---|---|---|
| **Adopt** | Document-first cold open | Yes — open on a real archive document, not fog |
| **Adopt** | Chapter card system (kicker + rule + serif title) | Yes — one card per part, 3.5–5 s |
| **Adopt** | Highlight / circle / stamp annotations | Yes — core evidence grammar |
| **Adopt** | Numbered reason cards | Yes — “Why it stays unsolved” stack in Part 7 |
| **Adopt** | Flow / authority / timeline diagrams | Yes — 81-minute timeline, reward ladder, case chain |
| **Adopt** | Source line under documents | Yes — ethical and premium |
| **Adopt** | Two-line static captions | Yes — replace word-by-word karaoke |
| **Adopt** | Persistent small logo top-left | Yes — during film, at 70% opacity |
| **Adopt** | Long readable holds | Yes — but cap full-frame text at 8 s |
| **Adopt** | −14 LUFS delivery | Yes — already in our render pipeline |
| **Conflict** | Bengali display serif | No — use English editorial serif |
| **Conflict** | De Jure logo / name / exact palette | No — our mark and palette |
| **Conflict** | Green CTA pills | No — gold/crimson only |
| **Conflict** | Long (~75-second) CTA tail | No — 3–5 s outro + standard end screen |
| **Conflict** | News-app UI mockups | No — not relevant to a 1990 heist |
| **Conflict** | Repeated rhetorical cards | Limit to act breaks only |
| **New** | “RECONSTRUCTION” disclosure tag on AI footage | Yes — trust-building |
| **New** | “OPEN QUESTION” bridge card at part end | Yes — retention device |
| **New** | Case-file progress tab (“FILE 03 / 07”) | Yes — orientation |
| **New** | Evidence integrity strip (source + date) | Yes — every document |
| **Video-specific** | Gardner empty frames, Dutch Room, 81-minute night | Must remain unique to this film |
| **Video-specific** | Reward ladder, $10M, 2013 FBI announcement | Must remain unique |
| **Consistent** | Palette, logo, caption system, audio loudness, end card | Across all channel videos |
| **Consistent** | Evidence-first voice, no fabricated documents | Across all channel videos |

### 2.4 What must not be copied

- Any De Jure Academy logo, name, typographic lockup, or exact card layout.
- Bengali text, Bangladeshi legal references, or South Asian news branding.
- The reference's green CTA buttons and 16,000-share prompt.
- Its exact navy/gold values; we keep our own warmer amber-cream system.
- Its pacing at the CTA tail. US documentary retention falls off a cliff after the emotional close.

---

## 3. VIDEO-SPECIFIC CREATIVE DIRECTION

### 3.1 Visual concept — “The Evidence Room”

The film is staged as a **guided examination of a case file**, not a tour of foggy streets. The viewer sits at a metal table in a dim archive. A folder opens; documents, photographs, maps, and evidence bags are placed under a lamp. Every atmospheric shot is a *reconstruction of a moment we cannot see*, and it is labelled as such.

Recurring physical motif: **the empty frame**. It appears in the cold open, at the end of each act as a “missing” punctuation, and in the final shot. The film's thesis is visual: the absence is the exhibit.

### 3.2 Storytelling approach

- **Cold open on an artifact:** a 1990 newspaper front page or the museum's own empty-frame photograph, with the line “March 18, 1990” typed onto the evidence, not floated.
- **Seven file tabs, seven questions.** Each part opens with a chapter card and closes with an “OPEN QUESTION” card that the next part answers.
- **Claim → document → consequence.** Every factual assertion gets a source strip. When no document exists, the narration says so and the visual becomes a labelled reconstruction.
- **The twist is structural, not a reveal effect.** Part 7 stops asking “who” and starts asking “why the art can never surface.” The edit slows down; the frames get longer; the music thins.
- **No invented narration.** All voice-over is the existing approved SRT text. New on-screen words are production copy only (titles, labels, source lines), listed in the copy deck.

### 3.3 Color treatment

| Role | Hex | Notes |
|---|---|---|
| Deep navy | `#08131C` | Base field, chapter cards |
| Slate navy | `#12242E` | Secondary panels |
| Charcoal | `#1B1D1E` | Lower-third plates |
| Warm cream | `#EFE6D3` | Paper, primary display text on dark |
| Muted gold | `#C9A15E` | Rules, connectors, numbers, icons |
| Archive amber | `#E3A24F` | Keep as channel accent for highlights |
| Controlled crimson | `#A62B2B` | Stamps, alerts, “unsolved” states |
| Bone white | `#F4F0E6` | Captions and body text |

Rules:
- Grade footage cooler and flatter than the current edit: teal-slate shadows, warm practicals, saturation 0.78–0.84, no orange-teal cliché.
- Crimson only for evidence stamps, redaction, and one-word alerts. Never for large backgrounds.
- Gold is structural: 1–2 px rules, connectors, small caps, numbers.
- Paper is the only large bright area. Dark scenes stay dark; do not lift blacks.

### 3.4 Typography

| Level | Face | Weight / size | Usage |
|---|---|---|---|
| Display | **Fraunces** (or licensed equivalent: Canela / Editorial New) | 600, 84–128 px | Chapter titles, pull-quotes |
| Secondary display | Fraunces | 400 italic, 44–56 px | Pull-quote attributions, dates |
| UI / labels | **Inter** | 500, 18–24 px, +8–14% tracking, uppercase | File tabs, source strips, lower thirds |
| Captions | Inter | 400/500, 42–46 px, 1.35 line height | Burned-in English captions |
| Numerals | Inter tabular | 500 | Timelines, reward ladder, counters |

Rules:
- Maximum two families. No all-caps serif paragraphs.
- Title case for chapter titles; uppercase only for metadata.
- Captions: sentence case, US spelling, two lines max, 42 px, white with a soft black shadow (no heavy stroke).
- Do not animate captions word-by-word. Fade the block in/out over 4–6 frames; highlight at most one key term in gold, and only when the narration stresses it.

**Licensing note:** Fraunces is open source (SIL OFL). If the channel prefers a licensed face, substitute only after approval; do not ship an unlicensed font.

### 3.5 Footage direction

- **Tier 1 — authentic:** real documents, newspaper scans, museum photography, FBI statements, court filings, maps. These carry the film.
- **Tier 2 — archival-style stills:** public-domain paintings, 1990 Boston streets, museum interiors, security equipment.
- **Tier 3 — reconstruction:** existing AI clips/stills, re-graded and slowed. Always tagged `RECONSTRUCTION` in the top-right, 14 px, 45% opacity.
- **Tier 4 — abstract texture:** paper grain, microfilm scratches, dust in a light beam. Use sparingly as transitions, not as wallpaper.

Reduce the current reliance on fog/rain/dust on every shot. Atmosphere should come from **lighting and composition**, not from stacked overlays. Keep one “weather” scene (the night exterior) and one “texture” scene (the empty gallery) per act, maximum.

### 3.6 Motion graphics language

**Reusable systems (built once, used across all seven parts):**

1. **File Tab** — top-right, `CASE FILE 001 · FILE 03 / 07`, with a thin gold progress rule.
2. **Chapter Card** — crimson kicker, 2 px gold rule, serif title, one-line subtitle.
3. **Evidence Frame** — document plate with soft shadow, 1° rotation, source strip, optional highlight layer.
4. **Marker** — yellow block wipe on a phrase; red hand-drawn ellipse on a name/number.
5. **Stamp** — crimson rubber stamp with 2-frame impact and 0.6° rotation.
6. **Connector Map** — gold nodes and lines for timelines, authority chains, and suspect/case links.
7. **Number Counter** — tabular numerals count up for money, years, minutes.
8. **Quote Card** — kicker, rule, large serif quote, attribution.
9. **Reason Card** — numbered gold tab + short claim + evidence thumbnail.
10. **Open Question** — end-of-part bridge card, 2.5 s, single line.
11. **Lower Third** — name/role/date plate, slide 16 px, never over a face.
12. **Source Strip** — `SOURCE · DOCUMENT · DATE` bottom-left, 16 px Inter.
13. **Reconstruction Tag** — top-right, persistent on AI shots.
14. **End Card** — channel mark, one-line promise, subscribe, next-video slot.

**Motion rules:** 4–8% scale over the full shot; 12–20-frame eases; no bounce except stamp; no parallax on documents (it makes text wobble); no animated grain direction changes.

### 3.7 Branding implementation

- **Top-left:** channel mark at 64×52 px, 48 px margin, 72% opacity, present on all film content except the cold open's first 1.5 s and the end card.
- **Top-right:** file tab, 18 px Inter, letterspaced, gold rule underneath.
- **Bottom-left:** source strip when evidence is on screen; otherwise empty.
- **Bottom-centre:** captions only; no logo collision.
- **No mid-roll subscribe CTA.** The previous mid-roll CTA is already removed and must stay removed.
- **Outro:** 4–5 s, channel mark, “CASE UNRESOLVED.”, subscribe line, next-video slot.

### 3.8 Audio direction

- **Voice:** existing narration, cleaned; target −16 LUFS short-term, −1.5 dBTP.
- **Music:** sparse, low, almost sub-audible; −27 to −24 LUFS under voice. One sustained cello/pad bed per act, not a wall of strings.
- **Silence:** use 0.5–1.0 s of true silence before each chapter card and before the Part 7 twist. Silence is the reference's strongest effect.
- **SFX:** paper slide, stamp thud, pin press, folder open, distant city, clock tick (Part 4 only), CRT hum (Part 5 only), low sub drop at reveals.
- **No:** trailer braams, riser-into-hit every 30 s, loud whooshes on text, music that resolves before the narration does.
- **Delivery:** integrated −14 LUFS, LRA ≤ 6 LU, true peak ≤ −1.5 dBTP.

### 3.9 Editing rhythm

- **Act scale:** 7 parts, 60–120 s each. Each part has 5–8 visual beats.
- **Shot scale:** documents/cards 8–14 s; B-roll 3–6 s; chapter cards 3.5–5 s; open-question cards 2.5 s.
- **Cuts:** hard cuts on narration beats; 8–12-frame dissolves only when moving between evidence and reconstruction; no dissolves between two text cards.
- **Jolts:** keep the existing five jolt moments, but reduce them to a **sound + 6-frame dip**, not a 24-frame blackout. They should feel like a file being stamped, not a trailer hit.
- **Match cuts:** frame → empty frame; corkboard → corkboard; door → door. Use at least three.
- **Breathing:** after every three evidence beats, one wide atmospheric shot with no text.

### 3.10 Overall cinematic atmosphere

Cold, procedural, quiet. The viewer should feel **close to the paper** and **far from the truth**. Warm lamp light, navy shadows, dust in the air, the sound of a folder opening. Not a horror film; not a news package. A case file read at midnight.

---

## 4. NARRATIVE ARCHITECTURE

| Part | Runtime (approx.) | On-screen title | Central question | Evidence anchor | End bridge |
|---|---|---|---|---|---|
| Cold open | 0:00–0:04 | — | “What is missing?” | 1990 front page / empty frame | Title card |
| 1 | 0:04–1:35 | THE NIGHT BELL | How did they get in? | Museum history, will, 1:24 a.m. | “The guard opened the door.” |
| 2 | 1:35–2:47 | THE DOOR | Why did he open it? | Buzzer, uniforms, handcuffs | “81 minutes.” |
| 3 | 2:47–4:05 | THE DUTCH ROOM | What did they take? | 13 works, empty frames, eagle | “Only the thieves know.” |
| 4 | 4:05–5:25 | THE MORNING AFTER | How did the world respond? | 2:45 a.m., 8:15 a.m., reward ladder | “Still nothing.” |
| 5 | 5:25–6:45 | THE FOOTAGE | Did the investigation fail? | Wrong-man video, one agent, inside-job rumor | “None of them brought the paintings home.” |
| 6 | 6:45–7:49 | THE DEAD ENDS | Where did the leads go? | Craigslist, France/yacht, hidden art | “The clock was ticking.” |
| 7 | 7:49–9:47 | THE PERFECT FUGITIVES | Why can't the art surface? | 2013 FBI statement, 2026 book, will, $10M | “Still waiting.” |
| Outro | 9:47–9:51 | — | — | Empty frame / case unresolved | End card |

**Note:** these on-screen titles are new production copy. They are not narration and must be approved as titles before use.

---

## 5. SCENE-BY-SCENE PRODUCTION BLUEPRINT

### 5.0 How to read this section

- **Timestamps are global** (from the start of the finished film), approximate to ±0.3 s.
- **Narration is verbatim from the existing approved SRTs.** It is quoted, not invented. Where the SRT has a known typo (missing hour), the correction is marked in brackets.
- **Asset Type codes:** `DOC` authentic document/scan · `ARCH` archive photo/newspaper · `EXIST` existing project asset · `AI-RECON` AI-generated reconstruction · `STOCK` licensed stock · `MG` motion-graphic-only frame · `TYPE` typographic card.
- **Branding code `STD`** means: channel mark top-left (72% opacity) + file tab top-right + burned-in captions bottom-centre + source strip bottom-left whenever a document is on screen.
- **`RECON`** means the `RECONSTRUCTION` disclosure tag is visible top-right.
- **Template IDs** refer to Section 6.
- **Editing** describes the dominant transition and hold, not every frame.

### 5.1 Cold open + Part 1 — THE NIGHT BELL (0:00–1:35)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| C1 | 0:00–0:04 | *(no voice)* | 1990 newspaper front page on a dark table; headline emerges from shadow; a hand sets down a file folder | DOC + ARCH | Top-down, document at 4°, lamp pool centre, heavy vignette | `TPL-03` push 1.04; `MARCH 18, 1990` types onto the paper edge | 4 s, no cuts; fade from black 12 f | Low boom at 0.35 s, paper slide, room tone | Logo fades in at 1.5 s; no tab |
| P1-1 | 0:04–0:08 | “March 18, 1990. Boston.” | Museum exterior at night, rain on stone, one lit window | EXIST (`foggy`, `court`) + RECON | Wide 16:9, subject lower third, negative sky | Location lower third: `BOSTON · 1:24 A.M.` | Hard cut on “Boston”; 4 s push | City bed in, distant siren | STD + RECON |
| P1-2 | 0:08–0:11.6 | “Two men in police uniforms ring the night bell of a museum.” | Macro of a finger pressing a brass buzzer; breath on glass | EXIST (`bell`) + RECON | Macro 1.9×, buzzer on right third | Red circle draws around the button after press | Hard cut; 3.6 s hold | Diegetic buzzer, coat rustle | STD + RECON |
| P1-3 | 0:11.6–0:20.4 | “81 minutes later, they are gone. And they take 13 works of art worth hundreds of millions of dollars.” | Empty gilded frames on a dark wall; one spotlight | EXIST (`frame`, `spot`) | Wide, frames on thirds, deep shadow | `TPL-08` counter 0→13 lower-left; `81 MIN` small annotation | Match cut frame→frame; 8.8 s slow pull | Low drone; clock tick enters | STD |
| P1-4 | 0:20.4–0:29.7 | “More than 36 years later, nothing has been found. The empty frames still hang… the FBI says it knows who did it.” | Slow lateral move across empty frames; dust in light | EXIST (`corridor`, `dust`) | 2.39-style wide crop inside 16:9, frames repeating | `TPL-07` timeline draws 1990→2026 under the frames | 9.3 s, no cut; dissolve 12 f at end | Drone swell; tick continues | STD |
| P1-5 | 0:29.7–0:36.5 | “So why is the art still missing? This is unsealed archive, evidence first, rumors last.” | Master evidence board: 13 work thumbnails, red strings, empty centre pin | EXIST (`cork`, `bundle`) + MG | Top-down board, centre negative space for title | `TPL-06` pins drop, strings draw; title `WHY IS IT STILL MISSING?` | 6.8 s hold; hard cut out | Pin presses, paper, low bed | STD |
| P1-6 | 0:36.5–0:47.3 | “The Isabella Stewart Gardner Museum in Boston looks like a palace from Venice.” | Museum courtyard / Venetian loggia, archival colour | ARCH + STOCK | Wide, architecture symmetry, warm lamps | `TPL-11` lower third: `ISABELLA STEWART GARDNER MUSEUM · BOSTON` | 10.8 s slow push; dissolve from board | Room tone, distant traffic | STD |
| P1-7 | 0:47.3–1:08.8 | “Isabella Stewart Gardner built it… opened to the public in 1903… she said it was for the education and enjoyment of the public forever… She lived inside the museum until she died there in 1924.” | Portrait of Gardner; museum interior; the will document | ARCH + DOC | Portrait on left third, document inserts right; will full-bleed at end | `TPL-04` highlight “forever”; date strip `1903 → 1924`; `TPL-03` document plate | 3 cuts on dates; 8 s will hold | Paper, pen, quiet room | STD |
| P1-8 | 1:08.8–1:31.8 | “Now jump ahead to the night of March 17, 1990… St. Patrick’s Day weekend… two young guards… the security is old…” | Night street, security desk, corridor; guards as silhouettes | EXIST (`side`, `desk`, `corridor`) + RECON | Mixed wide/mid; desk POV; avoid inventing faces | `TPL-02` file tab progress 25%; `1:24 A.M.` annotation | 4 cuts; 4–7 s each; no dissolves | City bed, footsteps, fluorescent hum | STD + RECON |
| P1-9 | 1:31.8–1:35.4 | “[1]:24 in the morning, the side door buzzer rings.” | Doorbell macro, then black | EXIST (`bell`) | Macro, button centre, shallow focus | `TPL-10` open question: `WHO WAS AT THE DOOR?` | Hard cut to black on buzz; 2.5 s card | Buzzer, then **silence** | Card only |

### 5.2 Part 2 — THE DOOR (1:35–2:47)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P2-1 | 1:35.9–1:40.7 | “Outside there are two men. They are dressed like police officers.” | Two silhouettes through frosted glass; uniform cap and badge detail | AI-RECON | Wide through glass, figures soft, rain beads | `RECON` tag; no labels | 4.8 s, slow push | Rain, muffled street, breath | STD + RECON |
| P2-2 | 1:40.7–1:47.4 | “They say they are there because of a disturbance. The guard at the desk looks at them. They look real.” | Security-desk POV; fake badge close-up; guard’s hands | AI-RECON + EXIST (`desk`) | Over-shoulder, badge centre, monitor glow | `TPL-11` label `FAKE BADGE · 1:24 A.M.` | 3 cuts; 2–3 s each | Radio hiss, desk hum | STD + RECON |
| P2-3 | 1:47.4–1:58.9 | “So he does something he is not supposed to do. He opens the door.” | Door opening inward, cold light spilling on floor | EXIST (`c_door`) | Wide, door right third, light wedge | None until final 1 s | Match cut to door; 5 s hold | Creak, latch, low sub | STD |
| P2-4 | 1:58.9–2:15.6 | “The thieves did not break in. The guard let them in… They tell him to call that guard over… handcuffs…” | Empty doorway, then basement, handcuffs and tape | EXIST (`doorway`, `handcuffs`, `workbench`) | Static wide doorway; macro cuffs | `TPL-05` stamp `LET IN · NOT BROKEN IN`; `TPL-06` two-guard separation diagram | Hard cut on “let them in”; 4 s stamp hold | Stamp thud, cuff ratchet, tape rip | STD |
| P2-5 | 2:15.6–2:36.5 | “This is not a police visit. This is a robbery… basement… duct tape… away from each other… no one can call for help.” | Dark basement, single bulb, two empty chairs back-to-back | AI-RECON + EXIST (`workbench`) | Low angle, bulb top-centre, chairs on thirds | `TPL-09` quote card `NOT A POLICE VISIT.` at 2:15.6 | 2 cuts; 8 s basement hold | Bulb hum, distant drip, sub | STD + RECON |
| P2-6 | 2:36.5–2:47.0 | “Remember the time. [1]:30 in the morning… less than an hour and a half… the world would never see these paintings again.” | Clock at 1:30; then the same wall of empty frames from P1 | EXIST (`clock`, `frame`) | Clock macro; match cut to frames wide | `TPL-08` time counter `1:24 → 1:30`; `81 MIN` tally; open question `81 MINUTES. THEN WHAT?` | Match cut clock→frame; 2.5 s card | Tick loud, then silence, low note | STD |

### 5.3 Part 3 — THE DUTCH ROOM (2:47–4:05)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P3-1 | 2:47.4–2:55.4 | “The thieves go upstairs to a room called the Dutch Room. This room once held more than half of the art that was stolen that night.” | Dutch Room wide: gilt frames, dark green walls, one lamp | ARCH/STOCK + EXIST (`court`) | Symmetrical wide; room label lower-left | `TPL-11` room label `THE DUTCH ROOM · SECOND FLOOR` | 8 s push; no cut | Room tone, floorboard creak | STD |
| P3-2 | 2:55.4–3:01.2 | “They cut a painting by Vermeer out of its frame. It is called the Concert.” | *The Concert* on the wall, then the empty frame with canvas threads | DOC (public-domain painting) + EXIST (`canvas`) | Painting centred; cut to frame macro | `TPL-04` highlight title; `TPL-05` stamp `CUT FROM FRAME` | Hard cut painting→empty frame; 3 s each | Blade slice, canvas tear, sub | STD |
| P3-3 | 3:01.2–3:08.1 | “They cut a painting by Rembrandt out of its frame. It shows Jesus in a boat during a storm on the Sea of Galilee.” | *Storm on the Sea of Galilee*; detail of the boat; empty frame | DOC + EXIST (`frame`) | Painting detail, then wide frame | `TPL-03` document/painting plate; title lower third | 2 cuts; 3 s holds | Storm swell (low), canvas tear | STD |
| P3-4 | 3:08.1–3:25.2 | “They also take works by Degas and Manet. One of them, a Manet called Chez Tortoni… 13 works are gone. Among them two Rembrandts, one Vermeer, and five small Degas drawings.” | 13-work grid builds; each work appears as an evidence card with title and status | DOC + MG | Grid 4×4 with one empty cell; centre counter | `TPL-08` counter 0→13; each card stamps `STOLEN` | 8 cards on narration beats; 10 s hold | Paper taps, stamp ticks | STD |
| P3-5 | 3:25.2–3:44.4 | “But here is a strange detail. The thieves leave something behind. A famous Rembrandt self portrait stays hanging… they take things that make no sense… a small metal eagle… worth far, far less…” | Split screen: self-portrait still on wall / eagle ornament in hand | DOC + EXIST (`eagle`) | Vertical split at 50%, gold 2 px divider | `TPL-06` comparison labels `LEFT` / `TAKEN`; red circle on eagle | Split reveal on “strange detail”; 10 s hold | Room tone, metal ting | STD |
| P3-6 | 3:44.4–3:54.6 | “Investigators say it is puzzling… They also take the museum’s security videotapes… the one thing that could show their faces.” | VHS tape on a desk; CRT static; empty shelf | EXIST (`vhs`, `crt`) | Macro tape; CRT in background | `TPL-04` highlight `SECURITY VIDEOTAPES`; label `THE ONLY RECORD` | 2 cuts; 4 s each | Tape clack, static burst | STD |
| P3-7 | 3:54.6–4:05.4 | “How long were they inside? 81 minutes. And after? The guards were tied up? No one knows exactly… only the thieves know.” | Corridor clock, empty chairs, fading light | EXIST (`corridor`, `clock`) | Wide corridor, clock small in frame | `TPL-08` 81 count; `TPL-10` open question `ONLY THE THIEVES KNOW` | Slow push 9 s; cut to card | Tick, sub, silence | STD |

### 5.4 Part 4 — THE MORNING AFTER (4:05–5:25)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P4-1 | 4:05.8–4:16.6 | “[2]:45 in the morning, the thieves leave. They make two trips to their car carrying the art. That is 81 minutes after they rang the bell.” | Man carrying a bundle to a car; tail lights in fog; second trip | EXIST (`carry`, `c_tail`) | Wide street, car right third, bundle silhouette | `TPL-08` timestamp `2:45 A.M.`; trip counter `1 / 2` | 2 shots; 5 s each; dissolve 8 f | Car door, engine, wet footsteps | STD + RECON |
| P4-2 | 4:16.6–4:22.4 | “And the guards stay in the basement, taped, handcuffed for hours.” | Empty basement chairs, cut tape on floor, single bulb | EXIST (`workbench`) | Top-down / low wide, negative space | `TPL-07` time-lapse bar `2:45 → 8:15` | 6 s hold; no text | Bulb hum, tape peel | STD |
| P4-3 | 4:22.4–4:30.1 | “[8]:15 in the morning that the police are called. That is more than five hours after the thieves are gone.” | Police car in blue morning light; clock 8:15 | EXIST (`police`, `clock`) | Wide street; clock macro insert | `TPL-08` counter `5 HRS 30 MIN`; stamp `5 HOURS LATE` | 2 cuts; 4 s each | Siren distant, radio | STD |
| P4-4 | 4:30.1–4:40.7 | “The news spreads fast. At first, officials say the art is worth at least $200 million. They call it the largest art heist in history.” | Newspaper front pages montage; headline zoom | ARCH/DOC | Full-bleed scans, 1° rotation, stacked | `TPL-04` highlight `LARGEST ART HEIST`; `TPL-08` `$200M` | 3 headlines; hard cuts on beat | Paper, teletype, low pulse | STD |
| P4-5 | 4:40.7–4:54.9 | “Over the years, that number grows. By 2005, the estimate is $500 million. Today, a former FBI agent… says it could be worth nearly $1 billion.” | Value ladder: 1990 $200M → 2005 $500M → today $1B | MG | Centred ladder, gold rungs, cream labels | `TPL-07` + `TPL-08`; amounts count up | One continuous 14 s build; no cuts | Soft pulse per rung | STD |
| P4-6 | 4:54.9–5:02.9 | “According to reports, none of the stolen art was insured.” | Insurance policy document; empty coverage line | DOC + MG | Document 80% width, 1.5° rotation | `TPL-05` stamp `NO INSURANCE` | 8 s hold; stamp at midpoint | Stamp thud, paper | STD |
| P4-7 | 5:02.9–5:17.8 | “Three days after the theft, the museum offers a $1 million reward… By 1997, the reward is 5 million. By 2017 it is $10 million. And still no one comes forward.” | Reward ladder 1990 $1M → 1997 $5M → 2017 $10M | MG + DOC | Horizontal ladder, years on baseline, amounts above | `TPL-07` + `TPL-08`; each step stamps `NO ANSWER` | 3 beats; 4 s each; final 6 s hold | Counter ticks, stamp, sub | STD |
| P4-8 | 5:17.8–5:25.3 | “$10 million for information that leads to the safe return of the art. And still nothing.” | Reward poster / FBI notice; empty frame behind | DOC + ARCH | Poster centre, frame ghosted behind | `TPL-05` stamp `STILL NOTHING`; `TPL-10` bridge `STILL NOTHING` | 5 s hold; 2.5 s card | Sub drop, silence | STD |

### 5.5 Part 5 — THE FOOTAGE (5:25–6:45)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P5-1 | 5:26.0–5:34.0 | “From the start. The FBI has a big problem. There is no usable video from the night of the robbery.” | Wall of CCTV monitors, one dead screen | EXIST (`crt`) | Symmetrical wall, one screen black | `TPL-05` label `NO USABLE VIDEO`; `RECON` not needed | 8 s slow push; no cut | CRT hum, static | STD |
| P5-2 | 5:34.0–5:43.0 | “So investigators release video from the night before. It shows a museum employee walking into the building after his car broke down.” | Grainy CCTV of a man entering; timecode; parking lot | EXIST (`crt`) + AI-RECON | CCTV frame within frame, scanlines, timestamp | `TPL-11` `NIGHT BEFORE · NOT THE THEFT` | 3 cuts; 3 s each | Tape whir, static, footsteps | STD + RECON |
| P5-3 | 5:43.0–5:49.7 | “People notice. Rumors start. Was he checking the place before the robbery? Years of suspicion follow.” | Newspaper headlines + red arrows connecting guard to “suspect” | DOC + MG | Collage, three headlines, connector lines | `TPL-06` accusation map; `TPL-04` highlight `SUSPICION` | 6.7 s, one build | Paper, murmurs, low pulse | STD |
| P5-4 | 5:49.7–6:00.1 | “But a former FBI agent who led the case says that man was later found to have nothing to do with it… the decision… became a lasting distraction.” | Quote card over dark navy; document exoneration line | TYPE + DOC | Quote centred, attribution bottom | `TPL-09` quote; `TPL-05` stamp `CLEARED` | 6 s quote; 4 s document | Voice forward, music thins | STD |
| P5-5 | 6:00.1–6:09.7 | “The case also had a slow start. At first, the FBI put only one agent on it. That same former agent says this slowed down the investigation.” | One desk, one chair, one file stack in a large empty room | AI-RECON | Wide, subject tiny, negative space | `TPL-08` counter `1 AGENT`; label `1990` | 9.6 s slow pull; no cut | Fluorescent hum, chair creak | STD + RECON |
| P5-6 | 6:09.7–6:28.1 | “Then came another question… Was it an inside job? The guard… always said he had no part in it. He died in 2024. We are not going to guess… no public proof…” | Empty chair, guard’s photo turned face-down, document | AI-RECON + DOC | Chair centre, photo edge, document insert | `TPL-05` stamp `NO PUBLIC PROOF`; `TPL-04` highlight `DIED IN 2024` | 3 cuts; 5 s each | Room tone, clock stop | STD + RECON |
| P5-7 | 6:28.1–6:45.2 | “Meanwhile, tips poured in. Some pointed to the IRA. Some pointed to Boston mob figures. But none of them brought the paintings home.” | Boston map with pins: IRA, mob, France; lines converge on museum | MG | Map 70% width, museum pin gold, suspects crimson | `TPL-06` pins drop, lines draw, labels fade; `TPL-10` `NONE CAME HOME` | 17 s build; 2 cuts; 2.5 s card | Pin drops, low drone, silence | STD |

### 5.6 Part 6 — THE DEAD ENDS (6:45–7:49)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P6-1 | 6:45.9–6:52.7 | “As the years go by, leads come and go. Some of them are very strange.” | File drawer opens; tabs labelled 1990…2026 | EXIST (`desk`) + MG | Top-down drawer, tabs in a row | `TPL-02` tabs flip; year counter | 6.8 s, one move | Drawer slide, paper | STD |
| P6-2 | 6:52.7–7:06.4 | “In 2017, a man in West Virginia was charged in a plan to sell some of the stolen paintings on Craigslist. Someone answered his ad. It was the museum’s own head of security. He passed it to the FBI.” | Laptop with a generic classified-ad UI (no real names/photos); chat bubble; FBI badge | STOCK/AI-RECON | Laptop 60% width, screen glow, dark room | `TPL-04` red circle `MUSEUM'S OWN SECURITY`; `TPL-06` ad→FBI line | 4 cuts; 3 s each | Typing, mouse click, modem | STD + RECON |
| P6-3 | 7:06.4–7:25.0 | “Another lead took investigators all the way to France… watched through binoculars while FBI agents, pretending to be rich buyers, relaxed on a yacht… suspected mob figures from Corsica… the art did not appear.” | Yacht at night, binocular POV, map route Boston→France→Corsica | EXIST (`yacht`, `binoc`) + MG | Yacht wide; binocular vignette; map insert | `TPL-06` route draw; `TPL-11` `CORSICA` | 5 cuts; 4 s each; dissolve on map | Sonar, water, low strings | STD |
| P6-4 | 7:25.0–7:34.5 | “According to the FBI, the stolen pieces are probably hidden, maybe in more than one place. And some of the people who have them may not even know where they came from.” | Storage unit: wrapped frames, crates, no labels | AI-RECON | Wide, aisles, single bulb | `TPL-03` label `LOCATION UNKNOWN`; dotted map behind | 9.5 s slow push | Echo, distant door | STD + RECON |
| P6-5 | 7:34.5–7:46.4 | “They may not know what they are worth. That is a scary thought. Somewhere, a masterpiece may be hanging in a stranger’s home or sitting in a closet, and no one knows.” | Suburban living room, a wrapped painting leaning behind a sofa | AI-RECON | Wide domestic interior, painting edge visible | `TPL-04` highlight `NO ONE KNOWS` | 6 s hold; cut to clock | TV murmur, room tone | STD + RECON |
| P6-6 | 7:46.4–7:49.5 | “And all that time, the clock was ticking.” | Clock macro, second hand | EXIST (`clock`) | Macro, hand centre | `TPL-10` `THE CLOCK WAS TICKING` | 3 s; cut to black | Tick, sub, silence | Card only |

### 5.7 Part 7 — THE PERFECT FUGITIVES (7:49–9:47)

| Scene | Timestamp | Narration | Visual Concept | Asset Type | Composition | Motion Graphics | Editing | Audio | Branding |
|---|---|---|---|---|---|---|---|---|---|
| P7-1 | 7:49.9–7:52.8 | “So what does the FBI actually know?” | FBI seal / statement cover page on dark table | DOC | Top-down, seal centre, lamp pool | `TPL-03` source strip; `1990–2026` tab | 3 s hold; hard cut | Paper, low room tone | STD |
| P7-2 | 7:52.8–8:08.4 | “In March of 2013, 23 years after the theft, the FBI made a big announcement. It said it knew who stole the art… a criminal organization… would not say their names.” | 2013 press conference archive; newspaper “FBI KNOWS”; timeline | ARCH + DOC | Press photo wide; headline insert; timeline bottom | `TPL-07` 1990→2013; `TPL-04` highlight `23 YEARS` | 4 cuts; 4 s each | Camera shutters, low pulse | STD |
| P7-3 | 8:08.4–8:31.2 | “It said the case was still open because the art had not been found. Then, in 2026, a former FBI agent… wrote a book… we are not going to repeat those names… These are one man’s claims. They are not court findings.” | Book object (plain cover, title text only); document; “CLAIM ≠ FINDING” stamp | DOC + MG | Book on table, 3° angle; stamp across page | `TPL-05` `CLAIM ≠ FINDING`; `TPL-04` highlight `NOT COURT FINDINGS` | 5 beats; 4 s each | Page turn, stamp, sub | STD |
| P7-4 | 8:31.2–8:49.0 | “He says the theft was likely the work of a loose group of Boston area criminals, not international masterminds… by the time investigators looked closer… the time limit for bringing charges had run out… very little power to make people talk.” | Boston map with local pins; statute book; clock/expiry | MG + DOC | Map left, document right; split at 55% | `TPL-06` local network; `TPL-05` `STATUTE EXPIRED` | 4 cuts; 4 s each | Map pin, page, clock stop | STD |
| P7-5 | 8:49.0–9:07.0 | “So here is the twist. Knowing who did it was never the hard part. Finding the art is. The former agent calls the paintings perfect fugitives…” | Dark gallery; a painting in a crate; single light | AI-RECON | Wide, crate centre, deep shadow | `TPL-09` quote `PERFECT FUGITIVES`; `TPL-08` no numbers | 18 s one shot; no cuts; slow push | Music drops out; sub; silence before quote | STD + RECON |
| P7-6 | 9:07.0–9:26.6 | “They are so famous that no one can sell them in public. Stealing them was easy. Making money from them, he says, is the hard part… the paintings still exist… they will show up one day… after the thieves are gone.” | Empty frames; museum will document; city skyline at dawn | EXIST (`frame`) + DOC + ARCH | Wide gallery; will insert; dawn skyline | `TPL-04` highlight will clause; `TPL-07` `1990 → ?` | 4 cuts; 5 s each | Sparse piano, room tone | STD |
| P7-7 | 9:26.6–9:32.4 | “And back in Boston, the museum has no choice. Because of Isabella Gardner’s will, nothing there can be changed.” | Will clause close-up; empty frame behind | DOC + EXIST | Document 70%, frame ghosted | `TPL-04` highlight `NOTHING … CAN BE CHANGED` | 6 s hold; no cut | Paper, pen, low bed | STD |
| P7-8 | 9:32.4–9:44.5 | “So the empty frames still hang on the wall, silent, waiting. In a museum where nothing can be replaced, the biggest exhibit is the thing that is not there. If you know anything. The museum is offering up to $10 million… The FBI tip information is in the description.” | Wide empty gallery; reward poster; FBI tip card | EXIST (`frame`, `lamp`) + DOC | Wide, frames on wall, single spotlight; poster insert | `TPL-09` quote `THE BIGGEST EXHIBIT IS ABSENCE`; `TPL-08` `$10,000,000`; lower third `TIP LINE · FBI.GOV` | 3 cuts; final 8 s hold | Music swells then thins; paper | STD |
| P7-9 | 9:44.5–9:47.7 | “The thieves may be gone, but the paintings are not. Somewhere, 13 of the most valuable works ever stolen are still waiting to be found. This is unsealed archive, evidence first, rumors last.” | 13 empty-frame silhouettes in a row; last frame fades | MG + EXIST (`frame`) | 13 vertical frames, centre one lit | `TPL-08` 13 markers; final `13 STILL MISSING` | 3.2 s; cut to black | Sub, silence, one low note | STD |
| O1 | 9:47.7–9:50.7 | *(no voice)* | End card: mark, `CASE UNRESOLVED.`, subscribe, next video | MG | Centred card, mark top, text centre | `TPL-12` | 3 s, fade in/out | Low note tail | End card only |

---

## 6. ASSET & MOTION GRAPHICS PLAN

### 6.1 Reusable motion-graphics templates

These are built once and become part of the channel system. All are 1920×1080, designed at 2× for scale safety, and animated in Remotion (not generated as video files) unless noted.

| ID | Template | Spec | Animation | Reuse | Priority |
|---|---|---|---|---|---|
| TPL-01 | Chapter Card | Navy field; crimson kicker 22 px; 2 px gold rule 420 px; Fraunces 104 px title; Inter 24 px subtitle | Kicker fade 8 f → rule draw 14 f → title rise 12 px / 18 f → subtitle fade 10 f | Every part | P0 |
| TPL-02 | File Tab / Progress | Top-right; `CASE FILE 001` + `FILE 03 / 07`; 1 px gold rule; 18 px Inter | Number crossfade; rule fills 0→100% across the part | Every part | P0 |
| TPL-03 | Evidence Plate | Document/photo on charcoal; 1° rotation; 24 px shadow; source strip bottom-left | Push 1.00→1.04; plate settle 0.4° over 20 f | Documents, photos | P0 |
| TPL-04 | Highlight Marker | Yellow block at 18% opacity behind a phrase; optional red underline | Wipe 10 f with 2 px overshoot; stays for 2 s | Documents, quotes | P0 |
| TPL-05 | Evidence Stamp | Crimson rubber-stamp ring + text; 0.6° rotation; 3 px border | Scale 1.15→1.00, 2 f impact, 1 px shake | Key verdicts | P0 |
| TPL-06 | Connector Map | Gold 1.5 px lines; 8 px nodes; Inter labels; navy field | Lines draw 14–24 f; nodes pop 6 f; labels fade 8 f | Maps, timelines, case links | P0 |
| TPL-07 | Timeline / Ladder | Horizontal baseline; year ticks; gold rungs; cream labels | Build left→right; active tick brightens | Part 4, 7 | P0 |
| TPL-08 | Number Counter | Inter tabular 64–120 px; optional `$`, `%`, unit | Count 0→value over 30–60 f; no bounce | Money, years, minutes | P0 |
| TPL-09 | Quote Card | Navy field; crimson kicker; 2 px gold rule; Fraunces 72–96 px quote; 20 px attribution | Line-by-line fade 12 f stagger | Part 5, 6, 7 | P1 |
| TPL-10 | Bridge / Open Question | Full navy; 24 px gold label `OPEN QUESTION`; one line Fraunces 56 px | Fade in 10 f; hold 2 s; fade out 8 f | End of parts | P0 |
| TPL-11 | Lower Third | Charcoal plate 42% opacity; Inter 20 px name, 16 px role/date; 12 px gold bar | Slide 16 px / 10 f; fade 8 f | Names, places | P1 |
| TPL-12 | End Card | Navy; mark; `CASE UNRESOLVED.`; subscribe; next-video slot | Fade 12 f; rule draw | Every video | P0 |
| TPL-13 | Caption System | Inter 42 px; 2 lines max; white; soft shadow; 84 px bottom safe | Block fade 4 f; one gold term max | Every video | P0 |
| TPL-14 | Reconstruction Tag | Top-right; `RECONSTRUCTION` 14 px, 45% white; 1 px rule | Static (no flicker) | All AI shots | P0 |

**New templates that do not exist in the current project:** TPL-01, TPL-02, TPL-03, TPL-05, TPL-06, TPL-07, TPL-09, TPL-10, TPL-12, TPL-14.
**Templates that can be evolved from current code:** highlight/circle annotation, number counter, lower third, caption system, end card.

### 6.2 Video-specific asset register

| ID | Scene ref | Description | Dimensions / AR | Source | Animation | Priority | Reusable? |
|---|---|---|---|---|---|---|---|
| A-01 | C1, P1-1 | 1990 newspaper front page (Boston Globe / AP archive), headline about the heist | 3000×4000 scan, 3:4 | Licensed archive or library microfilm | Slow push, 1° drift | P0 | No |
| A-02 | P1-1 | Museum exterior at night, rain, one lit window | 3840×2160, 16:9 | Existing `foggy`/`court` re-grade or licensed Boston stock | Push 4% | P0 | No |
| A-03 | P1-2, P1-9 | Brass buzzer / doorbell macro | 3840×2160, 16:9 | Existing `bell` | Push 6% | P0 | No |
| A-04 | P1-3, P1-4, P7-7/8 | Empty gilded frames on dark wall | 3840×2160, 16:9 | Existing `frame`, `spot`, `lamp` | Slow lateral / push | P0 | No |
| A-05 | P1-5, P7-9 | Master evidence board with 13 work thumbnails and red strings | 1920×1080 MG | Build from TPL-06 + stills | Pins drop, strings draw | P0 | No |
| A-06 | P1-7 | Isabella Stewart Gardner portrait | 2400×3000, 4:5 | Public domain (Gardner Museum open access / Wikimedia) | Push 3% | P0 | No |
| A-07 | P1-6 | Museum courtyard / Venetian loggia | 3840×2160, 16:9 | Licensed stock or museum press image (licensed) | Push 4% | P1 | No |
| A-08 | P1-7, P7-7 | Gardner's will / trust document clause | 3000×4000 scan, 3:4 | Public record / museum archive (verify rights) | Highlight wipe | P0 | No |
| A-09 | P1-8, P2-2 | Security desk at night, monitor glow | 3840×2160, 16:9 | Existing `desk` + RECON tag | Push 4% | P0 | No |
| A-10 | P2-3 | Wooden door opening inward, light spill | 1920×1080, 16:9 | Existing `c_door.mp4` | Native clip, slowed 0.85× | P0 | No |
| A-11 | P2-4, P2-5, P4-2 | Handcuffs, duct tape, basement chairs | 3840×2160, 16:9 | Existing `handcuffs`, `workbench` | Push / macro | P0 | No |
| A-12 | P3-1 | Dutch Room wide with gilt frames and green walls | 3840×2160, 16:9 | Licensed museum image or AI-RECON | Push 3% | P0 | No |
| A-13 | P3-2 | Vermeer, *The Concert* | 3000×2400, 5:4 | Public domain painting; museum open access | Still + highlight | P0 | No |
| A-14 | P3-3 | Rembrandt, *The Storm on the Sea of Galilee* | 3000×2400, 5:4 | Public domain painting; museum open access | Still + detail crop | P0 | No |
| A-15 | P3-4 | Manet, *Chez Tortoni* | 2400×3000, 4:5 | Public domain painting | Still + grid card | P1 | No |
| A-16 | P3-5 | Rembrandt self-portrait (the one left behind) | 2400×3000, 4:5 | Public domain painting | Split screen | P0 | No |
| A-17 | P3-5 | Bronze eagle ornament | 3840×2160, 16:9 | Existing `eagle` / `c_eagle` | Macro push | P1 | No |
| A-18 | P3-6, P5-1 | VHS tape and CRT static | 1920×1080, 16:9 | Existing `vhs`, `crt`, `c_crt` | Static / tape clack | P0 | No |
| A-19 | P4-4, P5-3 | 1990–2013 newspaper headlines montage | 3000×4000 scans | Licensed archive | Stacked push, highlight | P0 | No |
| A-20 | P4-8, P7-8 | FBI / museum reward notice ($10M) | 2400×3000, 4:5 | FBI public domain / museum press (verify) | Push + stamp | P0 | No |
| A-21 | P5-2 | Night-before CCTV of museum employee | 1920×1080, 16:9 | Existing `crt` + RECON tag | Scanline overlay, timecode | P0 | No |
| A-22 | P5-5 | One desk, one chair, one file stack in empty office | 3840×2160, 16:9 | AI-RECON | Slow pull | P1 | No |
| A-23 | P5-7, P7-4 | Boston / New England map with pins and routes | 1920×1080 MG | Build from open map data (attribution) | Pins, line draw | P0 | No |
| A-24 | P6-3 | Yacht at night, binocular POV, Corsica route | 1920×1080 clips + MG | Existing `c_yacht`, `yacht`, `binoc` | Native clip + map | P1 | No |
| A-25 | P6-4 | Storage unit with wrapped frames | 3840×2160, 16:9 | AI-RECON | Push 4% | P1 | No |
| A-26 | P7-2 | 2013 FBI press conference / announcement | 1920×1080 archive | Licensed news archive or FBI public domain | Push, highlight | P0 | No |
| A-27 | P7-3 | Plain book object, title text only (no cover art) | 3000×2000, 3:2 | Prop photo or MG mock | Push, stamp | P1 | No |
| A-28 | P7-3/4 | Court filing / statute excerpt | 3000×4000 scan | Public record | Highlight | P0 | No |
| A-29 | P7-9 | 13 empty-frame silhouettes | 1920×1080 MG | Build from TPL-06/07 | Sequential light-up | P0 | No |
| A-30 | All | Archival texture pack: paper grain, microfilm scratch, dust plate | 1920×1080 overlays | Generate in-house (MG) | 24 fps cadence, low opacity | P1 | Yes |
| A-31 | All | Score + SFX pack: low cello/pad, paper, stamp, pin, sub drop, clock, CRT | 48 kHz stereo | Licensed library or in-house | N/A | P0 | Yes |
| A-32 | O1 | End card | 1920×1080 MG | TPL-12 | Fade | P0 | Yes |

### 6.3 Sourcing rules (non-negotiable)

1. **Documents are never fabricated.** If a document is not available, use a labelled reconstruction or omit it; do not invent text, signatures, seals, or headlines.
2. **AI is only for moments with no camera.** Never generate a real person's face, a fake document, a fake news headline, or a fake FBI statement. Tag every AI shot `RECONSTRUCTION`.
3. **Public domain first:** paintings, US government works, pre-1930 publications. Verify each item; keep a licence log with URL, date, and usage.
4. **Licensed archive second:** newspapers, press photos, stock footage. No YouTube rips, no watermark removal.
5. **Existing project assets are re-graded, not deleted.** Keep the originals in `raw/`; do not overwrite.
6. **Music and SFX must be cleared for YouTube monetisation.** Keep a cue sheet.

### 6.4 Asset priority

- **P0 — blocks the edit:** A-01, A-04, A-05, A-08, A-12, A-13, A-14, A-16, A-19, A-20, A-23, A-26, A-29, A-31, TPL-01/02/03/05/06/07/10/12/13/14.
- **P1 — elevates the film:** A-06, A-07, A-15, A-17, A-22, A-24, A-25, A-27.
- **P2 — polish:** A-30, extra texture plates, alternate newspaper pages.

---

## 7. US AUDIENCE ADAPTATION

### 7.1 Language and presentation

- Use **US English** spelling and punctuation: “museum,” “theater,” “gray,” “defense,” “realize.”
- Dates: **March 18, 1990**; times: **1:24 a.m.** (lowercase, periods). Never “24 in the morning.”
- Money: **$10 million** in narration; **$10,000,000** only in a poster/graphic.
- Measurements: keep minutes/hours; no metric conversions needed.
- Legal terms: explain “statute of limitations” in plain words on first use (“the time limit for bringing charges”).
- Avoid British documentary phrasing (“whilst,” “amongst,” “he was sat”). The existing SRT is already mostly US-neutral; copy-edit only, never change facts.

### 7.2 Names and pronunciation guide (for VO pickup / caption review)

| Name | Say | Note |
|---|---|---|
| Isabella Stewart Gardner | IZ-uh-BEL-uh STOO-ert GARD-ner | “Stewart,” not “Stuart” |
| Vermeer | ver-MEER | |
| Rembrandt | REM-brant | |
| Degas | deh-GAH | |
| Manet | mah-NEH | |
| Chez Tortoni | shay tor-toh-NEE | Correct spelling is **Tortoni** |
| Corsica | KOR-si-kuh | |
| Isabella Stewart Gardner Museum | … GARD-ner myoo-ZEE-um | |

### 7.3 Cultural and visual adaptation

- The Gardner heist is familiar to US true-crime audiences; do not over-explain the museum, but do explain the **will** and the **empty frames** because they carry the emotional thesis.
- Replace the reference's Bangladeshi legal/news context with **US institutions**: FBI, Boston Police, US Attorney's Office, museum trustees.
- Use US editorial conventions: a high-contrast serif, generous margins, restrained captions. Avoid the reference's South Asian news-card layouts and green CTA pills.
- Keep the film's point of view **American but not parochial**: Boston-specific detail, national stakes.
- Accessibility: captions at 42 px, contrast ≥ 4.5:1, no flashing above 3 Hz, no text over faces, 5% title-safe margins.

### 7.4 Retention structure for US YouTube

- **First 15 seconds:** document + “March 18, 1990” + the empty frame. No logo animation, no channel intro.
- **Every 60–90 seconds:** a chapter card or an open-question bridge. This replaces the reference's slow 20-second holds with a US-friendly rhythm.
- **No mid-roll CTA.** The only subscribe ask is the end card.
- **Payoff at 8:49:** the “perfect fugitives” twist. Hold the shot; drop the music; let the line land.
- **Last 30 seconds:** resolve the thesis, give the tip line, end on the empty frame. No long CTA tail.

---

## 8. PRODUCTION HANDOFF

### 8.0 Storyboard keyframes (minimum set)

These twelve frames define the visual grammar. An editor or another AI account should be able to build the film from these plus Section 5.

| SB | Time | Frame description | Template | Must show |
|---|---|---|---|---|
| SB-01 | 0:00 | Top-down 1990 newspaper on dark table, lamp pool, file folder entering frame | TPL-03 | Date, paper texture, no logo yet |
| SB-02 | 0:02 | Title card: `THE ART IS STILL MISSING`, `A CASE FILE IN SEVEN PARTS` | TPL-01 variant | Serif title, gold rule, mark |
| SB-03 | 0:12 | Wall of empty gilt frames, one spotlight, dust | — | Absence, warm gold, deep navy |
| SB-04 | 0:30 | Evidence board: 13 thumbnails, red strings, empty centre pin | TPL-06 | 13 works, centre title |
| SB-05 | 1:32 | Chapter card `FILE 01 · THE NIGHT BELL` | TPL-01 | Kicker, rule, title, file tab |
| SB-06 | 2:55 | Dutch Room wide, *The Concert* on wall, empty frame cut | TPL-03 | Painting, frame, room label |
| SB-07 | 3:15 | 13-work grid with one empty cell, `13 STOLEN` | TPL-07/08 | Grid, counter, stamps |
| SB-08 | 5:10 | Reward ladder 1990 $1M → 1997 $5M → 2017 $10M | TPL-07 | Years, amounts, `NO ANSWER` |
| SB-09 | 5:30 | CCTV wall, one dead screen, `NO USABLE VIDEO` | TPL-05 | Dead screen, label |
| SB-10 | 7:10 | Yacht at night, binocular vignette, route map inset | TPL-06 | Yacht, map, `CORSICA` |
| SB-11 | 8:49 | `PERFECT FUGITIVES` quote card over dark gallery | TPL-09 | Quote, attribution, silence |
| SB-12 | 9:45 | 13 empty-frame silhouettes, one lit, `13 STILL MISSING` | TPL-08 | Absence, final line |

### 8.1 Technical specifications

| Item | Specification |
|---|---|
| Resolution | 1920×1080 |
| Aspect ratio | 16:9 (letterbox decision pending — see 8.8) |
| Frame rate | 60 fps (channel standard); motion designed with 24 fps cadence for filmic feel |
| Colour | Rec.709, 8-bit delivery; grade in linear or DaVinci wide gamut if available |
| Video codec | H.264 High Profile, 2-pass or CRF 16–18; 20–28 Mbps VBR |
| Audio codec | AAC-LC 320 kbps, 48 kHz, stereo |
| Loudness | −14 LUFS integrated; LRA ≤ 6 LU; true peak ≤ −1.5 dBTP |
| Captions | Burned-in English + sidecar `.srt` for accessibility |
| Safe areas | 5% title safe; 10% bottom safe for YouTube UI |
| Runtime | 9:30–10:15 target |
| Render | GitHub Actions workflow; no local render without approval |
| Deliverables | `final.mp4`, `final.srt`, thumbnail candidates, `LICENSE_LOG.csv` updated |

### 8.2 Branding rules

1. **Mark:** channel logo top-left, 64×52 px, 48 px margin, 72% opacity, all film content except the first 1.5 s and the end card.
2. **File tab:** top-right, `CASE FILE 001 · FILE 0X / 07`, Inter 18 px, +10% tracking, gold 1 px rule.
3. **Captions:** bottom-centre, Inter 42 px, 2 lines max, white, soft shadow, no bar.
4. **Source strip:** bottom-left, `SOURCE · DOCUMENT · DATE`, Inter 16 px, 60% opacity.
5. **Reconstruction tag:** top-right, `RECONSTRUCTION`, Inter 14 px, 45% opacity, static.
6. **No logo over faces or documents.** No mid-roll subscribe CTA. No channel intro animation.
7. **End card:** 4–5 s maximum; mark, “CASE UNRESOLVED.”, subscribe, next-video slot.
8. **Colour discipline:** crimson ≤ 5% of any frame; no green; no pure black backgrounds except transitions.

### 8.3 Audio plan

| Element | Level / treatment |
|---|---|
| Narration | −16 LUFS short-term, dry, 80 Hz high-pass, gentle 2–4 kHz presence, de-ess |
| Music bed | −27 to −24 LUFS under voice; duck 6–9 dB on narration |
| Chapter swell | −24 LUFS, 2 s rise, cut on card |
| Sub drops | −20 LUFS, 40–60 Hz, mono-safe |
| Paper/stamp/pin SFX | −26 to −22 LUFS, panned centre |
| Silence before reveals | true digital silence, 0.5–1.0 s |
| Final mix | −14 LUFS integrated, −1.5 dBTP, LRA ≤ 6 |
| Music structure | one bed per act; no trailer braams; no riser every 30 s |
| **Narration cleanup (locked)** | `npm run clean:audio` → highpass 85 Hz, lowpass 12 kHz, `afftdn` noise-floor subtraction, gentle compression, per-part `loudnorm I=-16`; output `public/voice-clean/p1..p7.mp3` |
| **Background-noise rule (locked)** | No continuous hum/city/room-tone beds. The old `hum` and `city` beds are removed. Only intentional diegetic sound (Part 4 clock tick) is allowed, and it must sit under the voice. Any residual hiss in a stem is a QC failure. |

**Cue sheet required:** track title, composer, publisher, licence ID, source URL, duration used.

### 8.4 Editing guidelines

- Cut on narration beats, not on musical beats.
- Documents hold 8–14 s; B-roll 3–6 s; chapter cards 3.5–5 s; bridge cards 2.5 s.
- Hard cuts for evidence → evidence; 8–12-frame dissolves only evidence ↔ reconstruction.
- Never dissolve between two text cards.
- One idea per frame. If a frame needs two labels, split it.
- Keep the five jolt moments but reduce them to sound + 6-frame dip; no 24-frame blackout.
- Match cuts: frame→frame, corkboard→corkboard, door→door, clock→clock.
- After every three evidence beats, one wide atmospheric shot with no text.
- No zoom punches, glitches, spins, or particle bursts.
- No word-by-word caption animation; fade the caption block.

### 8.5 Quality-control checklist

**Story and facts**
- [ ] Every factual claim is supported by the approved SRT or a cited document.
- [ ] No invented narration, names, dates, amounts, or documents.
- [ ] “Stewart” spelled correctly everywhere; “Chez Tortoni” spelled correctly.
- [ ] All times include the hour (1:24, 1:30, 2:45, 8:15 a.m.).
- [ ] “IRA” capitalised.
- [ ] $200M → $500M → $1B value ladder consistent with narration.
- [ ] $1M → $5M → $10M reward ladder consistent with narration.
- [ ] 81 minutes used consistently; 13 works used consistently.
- [ ] 2013 = 23 years after 1990; 2026 book claim framed as one man's claims.

**Visual**
- [ ] Logo position/size identical on every shot.
- [ ] File tab number matches the part.
- [ ] No text collision with captions or YouTube UI.
- [ ] Documents legible at 1080p; no moiré.
- [ ] Highlights/circles land on the correct word and hold long enough.
- [ ] Stamps do not cover critical text.
- [ ] Colour: navy/cream/gold/crimson only; crimson ≤ 5%.
- [ ] AI shots carry the `RECONSTRUCTION` tag.
- [ ] No fabricated documents, headlines, seals, or faces.
- [ ] No flicker above 3 Hz; grain does not strobe.

**Audio**
- [ ] Narration intelligible at −16 LUFS short-term.
- [ ] Music never masks consonants.
- [ ] No clipping; true peak ≤ −1.5 dBTP.
- [ ] Integrated loudness −14 LUFS ±0.5.
- [ ] Silence before chapter cards and the twist is real silence.
- [ ] SFX sync within ±2 frames.
- [ ] Cue sheet complete.

**Technical**
- [ ] 1920×1080, 60 fps, Rec.709.
- [ ] Runtime 9:30–10:15.
- [ ] Captions burned in and sidecar `.srt` exported.
- [ ] First frame is not black; last frame is not frozen.
- [ ] Thumbnail candidates exported at 1280×720.
- [ ] `LICENSE_LOG.csv` updated for every new asset.
- [ ] Render verified on GitHub Actions, not locally.

### 8.6 Pending inputs and dependencies

| # | Item | Why it matters | Owner | Status |
|---|---|---|---|---|
| 1 | Confirm `gdhd.mp4` is the intended reference | All analysis is based on it | User | **Pending** |
| 2 | Approve the new on-screen part titles | They are new copy, not narration | User | **Pending** |
| 3 | Approve serif font (Fraunces or licensed alternative) | Typography is the biggest visual change | User | **Pending** |
| 4 | Letterbox: 16:9 vs 2.39:1 | Affects every composition | User | **Pending** |
| 5 | Duplicate `$10,000,000 REWARD` (Part 4 + Part 7) | Both are narratively justified; decide keep/vary/cut | User | **Pending** |
| 6 | Music licence / composer | Cannot mix without cleared tracks | User | **Pending** |
| 7 | Archive licences: newspaper scans, museum images, 2013 press footage | Legal exposure | User | **Pending** |
| 8 | Narration: reuse existing VO or re-record | Existing SRT is approved; re-record changes timing | User | **Pending** |
| 9 | Final runtime target | 9:30 vs 10:15 changes hold lengths | User | **Pending** |
| 10 | End-screen / next-video slot | Needed for TPL-12 | User | **Pending** |
| 11 | YouTube title/description/thumbnail brief | Not production-blocking, but needed at handoff | User | **Pending** |
| 12 | Whether to keep the five jolt moments | They are a channel signature but can feel trailer-like | User | **Pending** |

### 8.7 Assumptions (explicit)

1. `gdhd.mp4` (De Jure Academy, 11:56) is the new reference the user intended to provide.
2. The existing narration and SRT timing are approved and canonical; the film is a **re-edit/re-production**, not a re-write.
3. The existing project assets (`public/img`, `public/clip`, `public/sfx`, `public/voice`) are cleared for use.
4. The channel renders via GitHub Actions; no local render is required.
5. US English is the primary language; burned-in captions are required.
6. 16:9 is the default until the letterbox decision is made.
7. All new on-screen titles and labels are production copy, subject to approval, not narration.
8. No new factual claims will be added; the film's factual scope stays inside the existing SRT.

### 8.8 Known unresolved issues carried over

| Issue | Current state | Recommendation |
|---|---|---|
| Duplicate reward text | `$10,000,000 REWARD` at Part 4 (5:17) and Part 7 (9:32) | Keep Part 4 as the fact; at Part 7 use `STILL MISSING · $10,000,000` to avoid repetition |
| Letterbox | `LETTERBOX = false`; 2.39 bars are half-wired | Decide before asset framing; if true, reframe documents inside the bars |
| Hardcoded “07 PARTS” | Intro/outro say “07 PARTS” while the counter is dynamic | Make both read from `PARTS.length` |
| Caption typos | Missing hours, “Stuart,” “Tourtoni,” “ira” | Fix in SRT before any render |
| Caption vs on-screen label overlap | Both sit in the bottom zone | Adopt the source-strip/caption layout in this blueprint; test at 1080p |
| No rendered master | `out/` empty; audio/visual unverified | Render a 30 s test after approval, then full render via Actions |

### 8.9 Implementation log (audio foundation)

Completed on approval:

- Added `tools/clean-voice.mjs` and `npm run clean:audio`.
- Narration chain: high-pass 85 Hz → low-pass 12 kHz → `afftdn` noise-floor subtraction → gentle compression → per-part `loudnorm I=-16` → 48 kHz stereo, 192 kbps.
- `src/Film.tsx` now plays `voice-clean/p1..p7.mp3`.
- Removed the `city` and `hum` beds from `src/config.ts`; only the intentional Part 4 clock tick remains.
- GitHub Actions runs `npm run clean:audio` before rendering; final master targets −14 LUFS / −1.5 dBTP / LRA 6.
- Fixed caption errors: 1:24, 1:30, 2:45, 8:15; “Stewart”; “Chez Tortoni”; “IRA”.
- Measured p1 noise floor: **−83.3 dB → −117.2 dB**; integrated level **−24.9 → −16.5 LUFS**; LRA **3.9 → 2.6 LU**.
- `public/voice-clean/` is generated in CI and git-ignored.

### 8.10 Approval gate

**Production must not start until the user approves:**

- [ ] The reference identification (`gdhd.mp4`).
- [ ] The “Evidence Room” creative direction.
- [ ] The new part titles.
- [ ] The typography change (serif + Inter).
- [ ] The letterbox decision.
- [ ] The duplicate-reward treatment.
- [ ] The asset sourcing plan and music licence path.

**After approval, the build order is:**

1. Fix SRT typos and lock narration timing.
2. Build TPL-01/02/03/05/06/07/10/12/13/14.
3. Assemble Part 1 and Part 7 as pilot acts (strongest opening and close).
4. Review pilot stills and a 30 s motion test.
5. Build Parts 2–6.
6. Mix audio; run QC checklist.
7. Render via GitHub Actions; review; publish.

---

## 9. WHAT STAYS UNIQUE vs WHAT STAYS CONSISTENT

### 9.1 Unique to this video

- Gardner Museum, Dutch Room, the 13 works, the empty frames.
- The 81-minute night and the 1:24 / 1:30 / 2:45 / 8:15 time chain.
- The reward ladder and the $10M poster.
- The 2013 FBI announcement and the 2026 book claim.
- “Perfect fugitives” as the central metaphor.
- The evidence board with 13 thumbnails.

### 9.2 Consistent across all channel videos

- Navy / charcoal / cream / gold / crimson palette.
- Top-left channel mark, top-right file tab, bottom captions.
- Serif display + Inter metadata.
- Evidence-first voice; no fabricated documents.
- `RECONSTRUCTION` disclosure on AI footage.
- −14 LUFS, −1.5 dBTP delivery.
- Short end card; no mid-roll CTA.
- QC checklist and licence log.

---

## 10. COPY DECK (PRODUCTION COPY, NOT NARRATION)

These strings are proposed on-screen text. They must be approved before use. They do not replace or alter narration.

**Chapter titles**
1. THE NIGHT BELL
2. THE DOOR
3. THE DUTCH ROOM
4. THE MORNING AFTER
5. THE FOOTAGE
6. THE DEAD ENDS
7. THE PERFECT FUGITIVES

**File tabs**
`CASE FILE 001 · FILE 01 / 07` … `FILE 07 / 07`

**Open-question bridges**
- `WHO WAS AT THE DOOR?`
- `81 MINUTES. THEN WHAT?`
- `ONLY THE THIEVES KNOW.`
- `STILL NOTHING.`
- `NONE CAME HOME.`
- `THE CLOCK WAS TICKING.`
- `STILL WAITING.`

**Evidence labels**
- `THE DUTCH ROOM · SECOND FLOOR`
- `CUT FROM FRAME`
- `LET IN · NOT BROKEN IN`
- `NO INSURANCE`
- `NO USABLE VIDEO`
- `CLEARED`
- `NO PUBLIC PROOF`
- `CLAIM ≠ FINDING`
- `STATUTE EXPIRED`
- `13 STILL MISSING`
- `RECONSTRUCTION`

**End card**
`CASE UNRESOLVED.`
`EVIDENCE FIRST · RUMORS LAST.`
`SUBSCRIBE FOR THE NEXT FILE.`

---

**END OF BLUEPRINT — AWAITING APPROVAL.**




