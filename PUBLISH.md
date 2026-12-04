# Off Carrom - Google Play publish tracker

App id: `com.arcadoff.offcarrom`   Developer: Arcadoff (personal account)

## Status (update after every step)
- [ ] Play Console app created (App id link: ______)
- [ ] AdMob app + 2 ad units (interstitial, rewarded) -> IDs put in src/ads.ts + AndroidManifest
- [ ] Privacy policy hosted: ______
- [ ] Store listing text + graphics uploaded
- [ ] Content rating, data safety, ads declaration, target audience, app access done
- [ ] Internal test release installed on phone, ads work
- [x] Closed test (Alpha) live; testers-community@googlegroups.com set and sent for review 2026-11-02; submitted on Testers Community 2026-11-02 (Day 0/16)
- [ ] Closed test started (date): ______   14 days done on: ______
- [ ] Production access applied
- [ ] Production live (date): ______
- [ ] AdMob: link app to store listing

## Listing text (edit, then paste into Play Console)
**App name (30):** Off Carrom: Carrom Board Game
**Short description (80):**
**Full description (4000):**

## Production-access answers (300 chars each, be honest: a paid testing provider was used)
1. Testers recruitment difficulty:
2. Engagement during test:
3. Feedback collected / changes made:
4. Why ready for production:

## Release log
| versionName | versionCode | track | date | notes |
|---|---|---|---|---|
| 1.1 | 3 | closed alpha | 2026-11-12 | tester feedback: Rate/Share/Privacy/Terms in Options, new description; sent for review |
- [x] Production access applied 2026-11-17 (review ~7 days)
- [x] 2026-11-19: production access approved; production release + 178 countries sent for review (landscape hardware warning ignored on purpose)
- [x] LIVE on Google Play 2026-11-19: https://play.google.com/store/apps/details?id=com.arcadoff.offcarrom ; AdMob store linked; developer website set
- 2026-11-19: Perf update (adaptive render resolution for weak phones, e.g. POCO M2) uploaded as versionCode 5 and sent for review.


## ASO (2026-12-04)
Method: ~/.claude/skills/google-play-aso. Text source of truth: marketing/aso/listings-en.json and marketing/aso/i18n/Off Carrom.json.
- Keywords: primary "carrom board game"; secondary carrom offline, carrom pool, board game; long-tail carrom board offline no wifi, karambol (id), carrom queen.
- Title: "Off Carrom" -> "Off Carrom: Carrom Board Game". Short: "Offline carrom board with a career of 10 venues, boss matches and power-ups". Full description rewritten (keyword first sentence, features, how to play, FAQ).
- Localized listings (own translations, via AI import): es-419, pt-BR, hi-IN, id, fr-FR, de-DE, ru-RU, tr-TR, each with a local keyword title.
- Tags: Arcade, Board, Casual, Physics-based, Table game (category changed to Board).
- Screenshots 5-8 added: real gameplay frames from the reel clips (promo/raw/g1-g4.png), framed by marketing/aso/make-extra-shots.mjs.
- In-app review prompt after the 3rd win (src review.ts), shipped as 1.1 (6) to production, full rollout.
- All changes sent for review 2026-12-04. Re-check Store analysis (search terms, CTR) around 2027-01-15 against the 28 days before 2026-12-04.
