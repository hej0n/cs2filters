(function () {
  "use strict";

  var STORAGE_KEY = "cs2filters.lang";

  var META = {
    en: {
      title: "CS2 Filters — whole-screen filters, joke effects and kill highlights for CS2",
      description: "A native Windows app: whole-screen color filters with display gamma and NVIDIA DVC, no DLL or injection; optional joke effects in CS2; kill flash and sounds via official CS2 GSI. Not a cheat.",
      ogDescription: "Whole-screen color filters without a DLL or injection, optional joke effects inside CS2 and kill flash/sounds via official GSI. Honest about risks and limits. Not a cheat."
    },
    ru: {
      title: "CS2 Filters — фильтры всего экрана, шуточные эффекты и вспышки за убийства в CS2",
      description: "Нативное приложение для Windows: цветокоррекция всего экрана через гамму дисплея и NVIDIA DVC без DLL и инъекции, необязательные шуточные эффекты в CS2 и вспышки со звуками за убийства по официальным данным CS2 GSI. Это не чит.",
      ogDescription: "Цветокоррекция всего экрана без DLL и инъекции, необязательные шуточные эффекты в CS2 и вспышки со звуками за убийства по официальным данным GSI. Честно о рисках и ограничениях. Это не чит."
    }
  };

  var EN = {
    skip: "Skip to content",
    brandAria: "CS2 Filters — home",
    navAria: "Page sections",
    navHow: "How it works",
    navFilters: "Filters",
    navEffects: "Effects",
    navKills: "Kills",
    navUpdates: "Updates",
    navFaq: "FAQ",
    langAria: "Language",
    downloadShort: "Download",
    heroSpec: "Windows 10/11 · x64 · no .NET",
    heroTitleLead: "Whole-screen color filters.",
    heroTitleDim: "Joke effects and kill highlights for CS2.",
    heroLede: "Filters change the whole display — display gamma and NVIDIA saturation — with no DLL and no injection, and restore the original colors on exit. Kills adds a flash and sounds from official CS2 GSI. Effects is the only risky tab: eleven joke modes via CS2FiltersHook.dll inside CS2, off by default. Not a cheat: no memory reading, no aimbot, no auto-fire.",
    heroDownload: "Download installer",
    heroHow: "How it works",
    heroFine: "Installs into your user profile. No administrator rights required.",
    figFiltersAlt: "CS2 Filters window, Filters tab: six gamma and color sliders, NVIDIA saturation and vibrance, and honest scope notes",
    figFiltersCap: "Actual app interface — Filters tab",
    barLive: "Live frame",
    howEyebrow: "01 / Getting started",
    howTitle: "Three tabs, three honest risk levels.",
    howLede: "Filters and Kills need no DLL and no injection. Only Effects uses a DLL inside CS2, and it is marked with an amber dot and off by default. The app never launches CS2 or injects into it.",
    step1Title: "Install",
    step1Text: "The installer places the app in your user profile, creates shortcuts and an entry in Apps. No drivers or services.",
    step2Title: "Filters and Kills — no DLL",
    step2Text: "Filters adjust the display gamma curve and, on NVIDIA, saturation and vibrance; the whole screen changes, not just CS2. Kills reads official CS2 GSI events on localhost. Neither needs a DLL, injection or launch options.",
    step3Title: "Effects — DLL inside CS2",
    step3Text: "Eleven joke modes run through <code>CS2FiltersHook.dll</code> inside CS2 and only in a match. The app itself has no launch or inject code: the hook is loaded separately, and CS2 needs <code>-allow_third_party_software</code> — outside Trusted Mode, a small ban risk.",
    adjEyebrow: "02 / Filters",
    adjTitle: "The whole screen, not just CS2 — with no DLL.",
    adjText: "Six gamma and color sliders build a display gamma ramp; saturation and vibrance go through NVIDIA's NVAPI DVC and need an NVIDIA GPU. There is no sharpness — it changes the game frame and requires a DLL. Each slider resets on its own or all at once, and the original gamma and NVIDIA level return when Filters is switched off or the app exits.",
    paramBrightness: "Brightness",
    paramContrast: "Contrast",
    paramExposure: "Exposure",
    paramGamma: "Gamma",
    paramTemperature: "Temperature",
    paramTint: "Tint",
    paramSaturation: "Saturation",
    paramVibrance: "Vibrance",
    specAria: "Technical details",
    specTitle: "What's inside",
    specGamma: "Gamma & color",
    specGammaValue: "Display gamma ramp",
    specVibrance: "Saturation & vibrance",
    specVibranceValue: "NVIDIA NVAPI DVC",
    specDll: "In-game DLL",
    specDeps: "Dependencies",
    specValueNone: "None",
    specRights: "Rights",
    specValueUser: "User",
    specHotkey: "Hotkey",
    specNote: "The Filters tab never touches CS2 or its memory: it changes the display gamma curve and the NVIDIA digital vibrance level, and restores the originals on exit.",
    effectsEyebrow: "03 / Effects",
    effectsTitle: "Joke effects — off by default, honestly marked.",
    effectsLede: "The Effects tab holds eleven optional joke modes that draw over the CS2 frame through CS2FiltersHook.dll. They work only in a match, stay off until you turn on Effects mode, and carry an amber dot: a DLL inside CS2 means a small ban risk outside Trusted Mode. The app has no launch or inject code — without the hook loaded into the game, the rail shows Offline.",
    effectsSub: "How the tab works",
    effectsP1: "Everything on the tab is opt-in. Turn on Effects mode and choose only the modes you want; they run only in a match, so the menu and lobby stay clean. Each wave effect has its own schedule: “Effects per period” and “Period” make it fire a set number of times at random moments within the interval, and overlapping waves run simultaneously. The “Shared rhythm” button in the header switches to one schedule for all enabled wave effects: N of any of them per T seconds, with a random kind on every event, while each effect keeps its own wave duration. Blink and Stamina stay active on their own timers, Schizophrenia schedules its own cats and sounds, Cowboy reacts to your inventory through CS2 GSI, and Flash follows player.state.flashed — a whiteout while your eyes are blinded by a flashbang.",
    effectsP2: "Two joke modes simulate standard Windows input: Stamina holds your walk key (Shift by default) when the bar runs out, and Epilepsy moves the mouse to shake the crosshair. Both make the game harder, never easier, and F9 or “Stop everything” ends all effects and releases Shift immediately.",
    effectsP3: "Epilepsy no longer fires. Since version 1.6.24 there are no synthetic left-click presses, no input injection into game modules and no window messages — only the frame shake and crosshair jitter.",
    effectsP4: "Risk note: Effects run through <code>CS2FiltersHook.dll</code> inside CS2. Third-party DLLs require launching the game with <code>-allow_third_party_software</code>, which turns off Trusted Mode — a small ban risk. The app neither launches CS2 nor injects the DLL.",
    effectsAlt: "CS2 Filters window, Effects tab: eleven effect cards, including Flash, with toggles and per-effect settings",
    effectsCap: "Actual app interface — Effects tab",
    eff1Name: "Schizophrenia",
    eff1Text: "Random sound cues and surprise cats on independent timers.",
    eff2Name: "Blink",
    eff2Text: "Blurs the frame if you do not press the blink key for too long.",
    eff3Name: "Stamina",
    eff3Text: "A stamina bar; at zero the app holds Shift so you walk instead of running.",
    eff4Name: "Acid trip",
    eff4Text: "Rainbow hue drift, saturation pulses and chromatic edges; 3 levels.",
    eff5Name: "Drunk camera",
    eff5Text: "Tilt, sway and double vision; 3 levels.",
    eff6Name: "Pixel art",
    eff6Text: "Turns the frame into large pixels; 2, 4 or 8.",
    eff7Name: "Epilepsy",
    eff7Text: "Hard frame shake and strong crosshair shake; no auto-fire.",
    eff8Name: "Dementia",
    eff8Text: "Records a few seconds of gameplay and replays them full-screen.",
    eff9Name: "Slow motion",
    eff9Text: "Stutters the frame around 9 fps with a slow zoom and darkened edges.",
    eff10Name: "Cowboy",
    eff10Text: "With only an R8 and shotguns, a hat, a wheat stalk and a song appear via GSI.",
    eff11Name: "Flash",
    eff11Text: "Whiteout while your eyes are flashed by a flashbang, driven by CS2 GSI; fades as your sight returns.",
    killsEyebrow: "04 / Kills",
    killsTitle: "Kill flash and sounds via official GSI — no DLL.",
    killsLede: "The Kills tab is a separate, safe app module: no DLL in the game, no injection, no game memory reading. It listens to the official CS2 Game State Integration feed on localhost and reacts only to your own kills.",
    killsSub: "What's on the tab",
    killPoint1: "Kills only: events are matched to your SteamID (or taken from the GSI provider) and detected by growing round_kills / match_stats.kills counters. A new round resets the streak.",
    killPoint2: "Flash: separate colours for a regular kill and a headshot, saved in settings, plus intensity, a 550 ms ease-out fade and an optional vignette. The colour picker offers a saturation/brightness square, a hue strip and quick swatches; changes apply live and Esc cancels.",
    killPoint3: "Sounds: every kill plays its own sound, and 3-, 4- and 5-kill streaks add theirs. Each of the four has a toggle and volume; the 4th kill replaces the 3rd streak sound, the 5th replaces the 4th, and from the 6th only the per-kill sound remains.",
    killPoint4: "Setup: the app writes the standard GSI config into CS2's cfg folder automatically and listens on localhost. Settings apply instantly; after the config is created or its port changes, CS2 needs a restart.",
    killsNote: "One limitation: the flash is a separate transparent window, so it works only in CS2's Fullscreen Windowed mode — exclusive fullscreen covers it. Sounds do not depend on display mode.",
    killsAlt: "CS2 Filters window, Kills tab: flash colour fields, sound toggles with volume and the GSI event feed",
    killsCap: "Actual app interface — Kills tab",
    fairEyebrow: "05 / Fair play",
    fairTitle: "CS2 Filters is not a cheat.",
    fairLede: "No memory reading or writing, no enemy information, no aimbot, no auto-fire, no game logic changes. Here is the honest boundary of the product.",
    fairVerdict: "<strong>Short version:</strong> CS2 Filters is a picture and sound tool. It gives no gameplay advantage and promises no anti-cheat bypass.",
    fair1Title: "Honest about what changes",
    fair1Text: "Filters change the whole screen — desktop, browser and game — through the display gamma curve and NVIDIA DVC, with no DLL, no injection and no driver install; the originals come back on exit. Kills works without touching the game. Effects changes only the rendered CS2 frame through CS2FiltersHook.dll, and the app never launches CS2 or injects it.",
    fair2Title: "No enemy information",
    fair2Text: "The app does not read or write CS2 memory and gives no wallhack, radar, player positions, health or bomb data. Kills, Cowboy and Flash use only the official GSI feed — your own stats, inventory, flash state and round phase.",
    fair3Title: "No aimbot, triggerbot or auto-fire",
    fair3Text: "There is no aiming assistance, no recoil control and no firing for you. Your input is not intercepted or altered for aiming. The optional joke modes only hinder the player — Stamina holds Shift to walk, Epilepsy shakes the crosshair — and F9 stops them instantly.",
    fair4Title: "DLL only on Effects — outside Trusted Mode",
    fair4Text: "Filters and Kills need no DLL, injection or launch options. Effects runs through <code>CS2FiltersHook.dll</code> inside CS2: the game only accepts third-party DLLs with <code>-allow_third_party_software</code>, which turns off Trusted Mode. Anti-cheat works differently there — a small ban risk. The app itself has no launch or inject code; loading the hook is your choice, with no bypass promises.",
    fair5Title: "Does not hide from the system",
    fair5Text: "The running app is visible in Task Manager, USB history and system logs. CS2 Filters is a visible tool, not a concealment method.",
    fair6Title: "No telemetry or accounts",
    fair6Text: "No accounts, analytics or telemetry. The only network request is checking updates.json and downloading the installer from the product site.",
    updEyebrow: "06 / Updates",
    updTitle: "New versions arrive inside the app.",
    updText: "On startup CS2 Filters quietly checks the update feed. If a newer version exists, a line appears at the bottom of the left rail: download, SHA-256 verification and installation are launched from the app. Settings stay in place.",
    verLabel: "Current version",
    verDate: "December 20, 2026",
    logOlder: "Older releases",
    "cl-1.7.5": [
      "New Filters tab: whole-screen color correction without a DLL or injection. Six gamma and color sliders — brightness, contrast, exposure, gamma, temperature and tint — use the display gamma ramp; saturation and vibrance use NVIDIA NVAPI DVC (an NVIDIA GPU is required). Reset one slider or all at once; the original gamma and NVIDIA level return when Filters is turned off or the app exits.",
      "Filters is honest about its scope: the whole screen changes — desktop, browser and game — and HDR, advanced color or exclusive fullscreen may block the gamma ramp. There is no sharpness and no in-frame filter anymore: the old preview, presets, F8 hotkey and Launch CS2 controls were removed.",
      "Kills is now clearly marked safe: flash and sounds come only from official CS2 GSI, with no DLL in the game and no injection. Regular-kill and headshot flash colors are saved in settings and restored on the next launch.",
      "Effects: new Flash effect — a whiteout while your eyes are flashed, driven by CS2 GSI <code>player.state.flashed</code> and drawn on top of other effects. Eleven joke effects in total, still off by default.",
      "Only Effects keeps the amber risk dot: it runs through <code>CS2FiltersHook.dll</code> inside CS2, which requires launching the game with <code>-allow_third_party_software</code> outside Trusted Mode. The app itself has no launch or inject code, and the help window now explains all three tabs."
    ],
    "cl-1.7.4": [
      "Effects: a “Shared rhythm” button in the page header enables one schedule for all enabled wave effects — N of any of them per T seconds (default 2 in 40 s), with a random wave kind picked for each event. Individual “Effects per period” and “Period” no longer apply in this mode, while each effect keeps its own wave duration.",
      "The “Shared rhythm” window has a toggle, “Any effects per period” (1–10) and “Period” (10–300 s, step 5); changes are saved instantly and the enabled button shows “Shared rhythm · N / T s”.",
      "Switching the mode, count, period or the set of enabled wave effects rebuilds the shared schedule from the current moment without cutting running waves. “Check in game” still previews effects one by one and returns to the shared schedule."
    ],
    "cl-1.7.3": [
      "Effects: each wave effect now has “Effects per period” (1–10) and “Period” (10–300 s) instead of pause “from/to”, plus its own wave duration; within each period it fires exactly N times at random moments.",
      "Overlapping waves no longer wait for one another: different effects start together, and a repeated trigger of the same effect restarts its wave. The sidebar shows “name +N” when several waves are active.",
      "Existing pause settings from settings.ini migrate automatically to the new rhythm, and “Check in game” still previews effects one by one before returning to the normal schedule."
    ],
    "cl-1.7.2": [
      "Effects: Cowboy keeps an empty gear slot between “?” and the switch, so the help icon sits on the same vertical line as on every other card.",
      "Sidebar: when an update is available, the “Download update” button now uses the soft accent style — orange tint, border and <code>#FF7A33</code> text — instead of a solid white fill, so primary actions stay in focus.",
      "Filters: hovering a parameter no longer highlights the cell or enlarges the slider thumb; dragging and the resize cursor are unchanged."
    ],
    "cl-1.7.1": [
      "Effects now form two tidy columns of equal height: cards with quick settings sit in the top rows, compact cards fill the bottom, and the reserved gear slot keeps the “?” button on one line.",
      "Filters: sliders fill in <code>#FF5500</code> with a white thumb, the active preset is a <code>#1F2229</code> plate with white text, and the preview is frameless with 10 px corners.",
      "Kills: new default flash colours — <code>#3B82F6</code> for a regular kill and <code>#EF4444</code> for a headshot (old <code>#0A58FF</code> migrates on load), 6 px swatches with a subtle outline, sound row dividers and equal Port / SteamID fields."
    ],
    "cl-1.7.0": [
      "RU/EN language switch in the title bar: on first launch the app follows the Windows display language, remembers an explicit choice in settings.ini and translates every tab, hint, dialog and update note.",
      "Refreshed interface in the same graphite-and-orange language: grouped rail (presets, behavior, updates), larger preview, clearer slider bank with value hierarchy and one-click reset, instrument-style Effects and Kills modules with section headers.",
      "Site screenshots now match the page language, and the Russian name of the Acid trip card is shortened to «Кислота» so it fits the card cleanly."
    ],
    "cl-1.6.24": [
      "Epilepsy no longer fires by itself: synthetic left-click input, window-message injection and mouse-state overrides in game modules have been removed. The effect now only shakes the frame and strongly jerks the crosshair every 30 ms — without firing a shot."
    ],
    "cl-1.6.23": [
      "Convenient flash colour picking in Kills: click the colour swatch or hex code to open a picker with a saturation/brightness square, hue strip and quick palette. Colours apply live while dragging; <code>Esc</code> cancels the pick."
    ],
    "cl-1.6.22": [
      "New Kills tab: screen flash and sounds for kills powered by CS2 GSI, with no game-memory reading and no extra injection. Regular-kill and headshot colours are configurable (default blue <code>#0A58FF</code>), flash strength starts at 60%, fade-out lasts 550 ms, and there is a Vignette mode.",
      "The per-kill sound always plays; 3-, 4- and 5-kill streaks add their own tracks, with the 4th overriding the 3rd and the 5th overriding the 4th; from the 6th kill only the per-kill sound remains. All four sounds have their own toggle and volume, and a new round resets the streak.",
      "Colours, intensity, fade, vignette, SteamID and sounds apply instantly. The flash works only in CS2's Fullscreen Windowed mode — exclusive fullscreen covers regular windows. Filters and Cowboy are unchanged."
    ],
    "cl-1.6.21": [
      "Fixed Cowboy flickering after buying the revolver: removed an erroneous 1.5 s GSI timeout. CS2 sends event-driven snapshots with pauses longer than 10 s, so the effect no longer turns off and on by itself between events.",
      "Cowboy now triggers for Counter-Terrorists too: the default pistol (USP-S/P2000) and the defuse kit in the GSI weapon list no longer count as extra weapons. The Glock does not interfere on T side either.",
      "Fixed a stuck state after buying a gun: a purchased gun is remembered until the end of the round while it stays in the inventory, even if it briefly disappears from a GSI snapshot or is dropped and picked up again; selling or dropping it clears the block. The block carries over into the next round together with the gun.",
      "Purchases are detected across adjacent GSI snapshots (0.5 s window), and the USP-S price is fixed. Losing or dropping the revolver immediately removes the effect; after death it no longer flashes at the start of a new round.",
      "After a short pause (returning to the game window, re-triggering the effect) the song resumes from the same position instead of restarting; after a long pause it starts from the beginning."
    ],
    "cl-1.6.18": [
      "Diagnostic build: catches the first exception during CS2 startup and writes the fault address, registers and stack to CS2FiltersCrash.log.",
      "Cowboy and effect logic follow the 1.6.16 rules."
    ],
    "cl-1.6.16": [
      "A knife kill now keeps Cowboy active as well — alongside the revolver, shotguns and grenades (including Molotov). Any other weapon, including the Zeus, removes the effect until the end of the round."
    ],
    "cl-1.6.15": [
      "A grenade kill (HE, Molotov, incendiary and others) now keeps Cowboy active, just like a revolver or shotgun kill. Any other weapon, including knives and the Zeus, removes the effect until the end of the round."
    ],
    "cl-1.6.14": [
      "A grenade kill no longer keeps Cowboy active: throwing HE, a Molotov or an incendiary is tracked via the inventory, and a kill shortly after the throw blocks the effect until the end of the round, even if a revolver or shotgun is already in hand."
    ],
    "cl-1.6.13": [
      "Fixed: a kill with anything other than a revolver or shotgun removes Cowboy again until the end of the round — including knives, grenades and the Zeus. The effect remains only after a kill with the R8 or a shotgun."
    ],
    "cl-1.6.12": [
      "Refined purchase detection: if the money spent exactly matches the price of one of the new guns, only that gun is blocked — a Cowboy gun picked up at the same moment will not disable it."
    ],
    "cl-1.6.11": [
      "Cowboy rewritten around state layers: picking up or carrying a gun over no longer resets the effect. A kill with another firearm blocks it until the end of the round; knives, grenades and the Zeus do not — previously a knife finish at the end of a round disabled the effect.",
      "Buying a new gun (not a shotgun) still disables the effect, but the purchased gun is now remembered: selling or dropping it brings Cowboy back, even if a gun carried over from the previous round remains. Buying a shotgun does not block it.",
      "Death and spectator stats no longer break the state: other players' weapons and counters are ignored until the new round, and after respawning the effect returns when the inventory holds only the revolver and shotguns."
    ],
    "cl-1.6.10": [
      "Fixed Cowboy turning off falsely after picking up a weapon: a picked-up or carried-over gun no longer counts as a purchase at the start of the next round. The effect now ends only after a kill with another weapon (not a shotgun or revolver) until the end of the round.",
      "GSI delay removed completely: <code>buffer</code> and <code>throttle</code> are now <code>0</code>. After updating, CS2 must be restarted once so it reloads the config."
    ],
    "cl-1.6.9": [
      "Cats are now drawn on top of the Cowboy hat and wheat stalk.",
      "Blink (frame blur and closing eyelids) is applied over the hat and stalk: Cowboy blurs and is covered by the eyelids along with the rest of the frame."
    ],
    "cl-1.6.8": [
      "GSI config accelerated to ~15 ms (<code>buffer</code> and <code>throttle</code> 0.015, <code>heartbeat</code> 0.1) and requests only the needed blocks: <code>map</code>, <code>round</code>, <code>player_state</code>, <code>player_weapons</code>, <code>player_match_stats</code>. After updating, CS2 must be restarted once so it reloads the config.",
      "Cowboy stays on when the inventory holds only the R8 revolver and shotguns (Nova, XM1014, Sawed-Off, MAG-7) — buying a shotgun no longer disables the effect.",
      "The effect persists between rounds and at round end, including after picking up or carrying over another gun; it re-enables when only the revolver and shotguns remain in hand.",
      "A revolver kill no longer disables Cowboy — only a kill with something other than a shotgun or revolver blocks it. Dropping or losing the revolver still disables the effect.",
      "Death hides all effects until the next round without resetting Cowboy's armed state."
    ],
    "cl-1.6.7": [
      "Fixed Cowboy flickering: removed the 6-second timeout reset — CS2 sends GSI with pauses that made the hat and song disappear and return. Snapshots no longer expire by time, and an empty phase arrives when leaving the match.",
      "If a gun is carried over from the previous round and nothing was bought in the buy phase, an armed Cowboy keeps working even if the revolver is not the only weapon.",
      "Buying a new gun in the buy phase still disables the effect; selling down to just the revolver brings it back. Picking up a weapon in combat is not mistaken for a purchase (price and new gun are checked).",
      "A new round is detected by round number, score and kill-counter reset — the post-kill block does not carry into the next round even if GSI skipped phases."
    ],
    "cl-1.6.6": [
      "Cowboy triggers immediately when the R8 revolver appears (bought or picked up) — without waiting for a money update; the hat and song are visible right in the buy menu.",
      "Picking up another weapon does not remove the effect: it continues until the next round's buy phase. A kill with anything other than a shotgun removes Cowboy until the end of the round; a shotgun kill (Nova, XM1014, Sawed-Off, MAG-7) keeps it.",
      "In a new round, buying another weapon or pistol disables the effect; selling everything back so only the revolver remains brings it back.",
      "After the player dies, all effects — waves, cats, random sounds, Cowboy and the song — are hidden until the next round.",
      "The GSI config now requests <code>player_match_stats</code> (the kill counter) and a 1 s heartbeat. If CS2 was started before the update, the app asks for a restart on first launch."
    ],
    "cl-1.6.5": [
      "Fixed Cowboy: the song plays again (ID3 tags that prevented MCI from opening the MP3 were removed), the hat is opaque, the wheat stalk is lowered past the bottom edge, and a subtle yellow frame tint was added.",
      "Arming no longer depends on GSI being fresher than 6 seconds and is not reset in the buy menu: the effect appears right after buying the R8 and lasts until round end, losing the revolver or death.",
      "The Cowboy song does not cut off while the buy menu is open and fades out smoothly when the effect is disabled."
    ],
    "cl-1.6.4": [
      "The Memes tab became Effects, and the “deco” photo and its sound were removed. Cats now appear and vanish abruptly, with no animation, zoom or jump-scare effect.",
      "New Cowboy effect driven by CS2 GSI: after buying the R8 revolver with no other firearm, a hat appears on top, a wheat stalk in the bottom-left corner, and a song plays. Everything fades at round end or when the revolver is lost.",
      "The GSI config is created automatically; if CS2 was already running, the card asks you to restart the game.",
      "Effect cards are arranged in a 4 × 3 grid, the view toggle moved to the bottom row, and Cowboy no longer has an unnecessary settings gear.",
      "Schizophrenia became simpler: cats, random sounds and their intervals remain."
    ],
    "cl-1.6.3": [
      "The taskbar and shortcut icon now updates: the window loads its icon from resources and flushes the shell icon cache, so the old orange square with a circle no longer sticks around after an update.",
      "Every effect has its own settings behind the gear on its card or list row: pause “from/to”, wave duration, and for Schizophrenia also cat and sound intervals. The shared rhythm bar is gone.",
      "About effect became compact — 440 × 220 instead of 420 × 260: the description sits tight under the title and excess empty space is gone.",
      "Epilepsy fired in short bursts with 0.1–0.4 s pauses: the left button was released during pauses so knife swaps did not break firing. If the player held the left button, auto-fire stayed out of the way.",
      "The rail showed the auto-fire phase: “burst” or “pause”."
    ],
    "cl-1.6.2": [
      "Effect level selection works in both grid and list views again: time “−/+” controls no longer overlap the segments, and About effect opens only from its own button.",
      "Time and rhythm settings change when holding “−/+”: the first step is immediate, then repeats accelerate. Settings are written once when released.",
      "Epilepsy auto-fire became more reliable in a match: the game sees the pressed left button even when polling directly in inputsystem, toolframework2 and SDL3.",
      "The update window was redesigned: two versions, a What's new block, a prominent status and Open site / action buttons.",
      "The active segment of the grid/list toggle no longer sticks to the edge of the panel."
    ],
    "cl-1.6.1": [
      "The title-bar icon is now readable: an orange tile with three faders instead of a tiny badge. The same icon is used in the window, tray and installer.",
      "Memes can be shown as a grid or a compact list: an icon toggle sits in the header and the choice is remembered.",
      "Cat display time is configurable from 0.2 to 4 seconds; the rhythm bar now has six values.",
      "The update block was redesigned: version and status are separate, and Check for updates sits at the bottom of the rail. F8 no longer sticks to the toggle.",
      "Epilepsy shakes the crosshair more noticeably and jolts the frame harder."
    ],
    "cl-1.6.0": [
      "New interface: a title bar with Filters / Memes tabs, a 240 px rail, a tidy card grid and system Windows fonts instead of bundled ones.",
      "Memes no longer show walls of text: each effect has a compact control and an About effect link with a short description.",
      "Epilepsy now really fires: the left button is held via SDL3 inside the game process, and an auto-fire indicator appears in the rail.",
      "The “deco” photos no longer sit still — copies drift slowly and chaotically across the screen without leaving its edges."
    ],
    "cl-1.5.2": [
      "Slow motion now really stutters: the frame updates about nine times per second as stop-frames, with a slow zoom and darkened edges.",
      "Dementia records at 640×360 instead of 480×270, and the replay is slightly blurred — the heavy mosaic look is gone.",
      "Stamina gained a thin bar on the left, slightly above screen centre: running drains it, resting restores it a little slower, and Shift is released at 30% so you can run again."
    ],
    "cl-1.5.1": [
      "Sounds, cats and deco photos no longer wait for a wave: they follow their own timers and can appear during any effect.",
      "Dementia, Epilepsy and Slow motion rotate in a cycle — each eventually appears even if only one is enabled.",
      "Sound is louder, cats stay visible for 3 seconds, and the Dementia recording no longer disappears before the replay."
    ],
    "cl-1.5.0": [
      "Three new effects: Epilepsy jolts the frame and crosshair and fired by itself, Dementia records 4–7 seconds and replays them full-screen, and Slow motion drags in slow-mo without stopping the match.",
      "Schizophrenia became quieter and glitch-free: a random sound every two minutes, deco photos stay while the track plays, and cats follow their own timer.",
      "Effects do not stack: one effect at a time in the frame, with heavy ones no more often than once every 35–60 seconds. Blink and Stamina run continuously, outside the random schedule.",
      "New icon — an orange tile with “&lt;|&gt;”, like on the site. The round icon was removed from the window, tray and installer."
    ],
    "cl-1.4.1": [
      "After installing an update the window can no longer stay hidden: the app always shows itself on startup.",
      "The installer checks that app and filter files are not locked and never mixes versions. If CS2 is running, the update stops and asks you to close the game.",
      "The uninstaller now updates together with the app instead of staying from an older version."
    ],
    "cl-1.4.0": [
      "Memes turn on only in a match: the frame stays clean in menus and lobbies, and the rail shows Match or Menu.",
      "Wave rhythm is configurable: pause “from/to”, duration and cat interval; a random cat fills the screen once every two minutes.",
      "Acid became rainbow-coloured and deeper, and the drunk camera and pixel art were polished.",
      "The close button hides the app to the tray — filters and memes keep running. Full exit is in the tray menu.",
      "New before/after icon: a circle on an orange tile, legible at 16–32 px."
    ],
    "cl-1.3.0": [
      "New Memes tab: Schizophrenia, Blink, Stamina, Acid trip, Drunk camera and Pixel art. Off by default.",
      "F9 is an emergency stop: it turns memes off and releases Shift even if auto-walk is holding it.",
      "Live meme telemetry in the rail: Blink, Stamina and the current on-screen event."
    ],
    "cl-1.2.0": [
      "New flat interface: a rail with presets and toggles, a large preview, a 3×3 grid and calm modal dialogs.",
      "IBM Plex Sans and IBM Plex Mono are embedded in the exe — consistent typography without installing fonts.",
      "A hint about comparing the frame, tidy disabled-filter states and a refreshed update block.",
      "Installer and auto-update preserve settings and presets."
    ],
    "cl-1.1.1": [
      "Uninstalling no longer requires closing the app manually: the installer closes it itself, even when minimised to the tray."
    ],
    "cl-1.1.0": [
      "New interface: graphite, a single signal orange and a tight grid with no glow effects.",
      "Update checks on startup and on demand, installer download and installation from the window.",
      "SHA-256 verification before launching the installer.",
      "Improved game connection states and the before/after preview.",
      "Fixed minor preset-saving and startup bugs."
    ],
    updHash: "Feed: hej0n.github.io/cs2filters/updates.json",
    faqEyebrow: "07 / FAQ",
    faqTitle: "The short version.",
    faq1Q: "Is this a cheat?",
    faq1A: "No. CS2 Filters is not a cheat: it does not read or write CS2 memory, does not show enemy positions or extra game information, does not aim, shoot or control recoil for you, and does not change game logic. Filters change the display's gamma curve and NVIDIA level, Kills reacts to official CS2 GSI events, and the optional joke effects give no gameplay advantage. Only Effects uses a third-party DLL inside CS2; Filters and Kills need no DLL in the game.",
    faq2Q: "Does Epilepsy still fire automatically?",
    faq2A: "No. Since version 1.6.24 synthetic left-click presses, input hooks and window-message injection were removed. In a match Epilepsy only shakes the frame and strongly jitters the crosshair; nothing is fired.",
    faq3Q: "What does the Effects tab do?",
    faq3A: "It holds eleven optional joke modes: Schizophrenia (random sounds and cats), Blink, Stamina, Acid trip, Drunk camera, Pixel art, Epilepsy, Dementia, Slow motion, Cowboy and Flash (whiteout while blinded by a flashbang, via GSI). They are off by default, work only in a match, have individual settings, and F9 stops all of them at once. Stamina and Epilepsy simulate input (Shift or mouse movement) only to make the game harder for the player, never to help.",
    faq4Q: "Do I need administrator rights?",
    faq4A: "No. Installation goes into your user profile: <code>%LOCALAPPDATA%\\Programs\\CS2Filters</code>. Settings are stored in <code>%APPDATA%\\CS2Filters</code>.",
    faq5Q: "Does the app launch CS2 or inject the DLL?",
    faq5A: "No. The app has no launch or inject code. Filters works through the display gamma ramp and NVIDIA DVC, Kills listens to CS2 GSI on localhost, and neither needs a launch option. Effects is the only part that needs <code>CS2FiltersHook.dll</code> loaded inside CS2, which requires starting the game with <code>-allow_third_party_software</code> outside Trusted Mode; while the hook is not loaded, the Effects rail shows Offline.",
    faq6Q: "Does it work in fullscreen?",
    faq6A: "Each tab behaves differently. Filters relies on the display gamma ramp, which HDR, advanced color and exclusive fullscreen may block — the rail shows Blocked when that happens. Kills' flash is a separate transparent window, so it works only in CS2's Fullscreen Windowed mode. Effects draws inside the game frame at presentation, so display mode does not matter there.",
    faq7Q: "What does the Kills tab do?",
    faq7A: "It shows a screen flash and plays sounds for your kills using official CS2 GSI — no game-memory reading, no DLL in the game and no injection. Regular-kill and headshot colours are picked in a window with a saturation/brightness square, hue strip and quick palette and saved in settings; intensity, fade, vignette, SteamID and the volume of each of the four sounds apply live. The flash is a separate transparent window, so it works only in Fullscreen Windowed mode; sounds do not depend on display mode.",
    faq8Q: "What happens to settings on update?",
    faq8A: "Settings stay in your profile. The installer replaces only the app files and restarts the app.",
    faq9Q: "What network requests does the app make?",
    faq9A: "Only checking <code>updates.json</code> and downloading the installer from the product site. No telemetry, analytics or accounts.",
    faq10Q: "How do I uninstall CS2 Filters?",
    faq10A: "Through Settings → Apps or the <code>Uninstall.exe</code> file in the install folder. During removal you can keep settings or erase them along with the app.",
    bandTitle: "Install it and try all three tabs.",
    bandText: "Installer v1.7.5. No .NET, no drivers, no administrator rights.",
    bandBtn: "Download CS2 Filters",
    footerFine: "CS2 Filters is not affiliated with Valve Corporation. Counter-Strike 2 is a trademark of Valve Corporation. CS2 Filters is not a cheat and does not promise to bypass anti-cheat or provide an in-game advantage."
  };

  var RU = {
    skip: "Перейти к содержимому",
    brandAria: "CS2 Filters — на главную",
    navAria: "Разделы страницы",
    navHow: "Как работает",
    navFilters: "Фильтры",
    navEffects: "Эффекты",
    navKills: "Килы",
    navUpdates: "Обновления",
    navFaq: "Вопросы",
    langAria: "Язык",
    downloadShort: "Скачать",
    heroSpec: "Windows 10/11 · x64 · без .NET",
    heroTitleLead: "Цветокоррекция всего экрана.",
    heroTitleDim: "Шуточные эффекты и вспышки за убийства для CS2.",
    heroLede: "«Фильтры» меняют цвет всего дисплея — гамму экрана и насыщенность NVIDIA — без DLL и инъекции и возвращают исходные цвета при выходе. «Килы» добавляют вспышку и звуки по официальным событиям CS2 GSI. «Эффекты» — единственная рискованная вкладка: одиннадцать шуточных режимов через CS2FiltersHook.dll внутри CS2, выключены по умолчанию. Это не чит: без чтения памяти, аимбота и автострельбы.",
    heroDownload: "Скачать установщик",
    heroHow: "Как это работает",
    heroFine: "Установка в профиль пользователя. Права администратора не нужны.",
    figFiltersAlt: "Окно CS2 Filters, вкладка «Фильтры»: шесть ползунков гаммы и цвета, насыщенность и сочность NVIDIA и честные примечания о границах",
    figFiltersCap: "Реальный интерфейс программы — вкладка «Фильтры»",
    barLive: "Живой кадр",
    howEyebrow: "01 / С чего начать",
    howTitle: "Три вкладки — три честных уровня риска.",
    howLede: "«Фильтрам» и «Килам» не нужны DLL и инъекция. Только «Эффекты» работают через DLL внутри CS2 — они помечены янтарной точкой и выключены по умолчанию. Программа сама никогда не запускает CS2 и ничего в неё не вставляет.",
    step1Title: "Установи",
    step1Text: "Установщик кладёт программу в профиль пользователя, создаёт ярлыки и запись в списке приложений. Без драйверов и служб.",
    step2Title: "«Фильтры» и «Килы» — без DLL",
    step2Text: "«Фильтры» настраивают кривую гаммы дисплея, а на NVIDIA — насыщенность и сочность; меняется весь экран, а не только CS2. «Килы» читают официальные события CS2 GSI на localhost. Ни тому, ни другому не нужны DLL, инъекция или параметры запуска.",
    step3Title: "«Эффекты» — DLL внутри CS2",
    step3Text: "Одиннадцать шуточных режимов работают через <code>CS2FiltersHook.dll</code> внутри CS2 и только в матче. В самой программе нет кода запуска или инъекции: хук подключается отдельно, а CS2 запускается с <code>-allow_third_party_software</code> — вне Trusted Mode, это небольшой риск бана.",
    adjEyebrow: "02 / Фильтры",
    adjTitle: "Весь экран, а не только CS2 — и без DLL.",
    adjText: "Шесть ползунков гаммы и цвета строят гамма-рампу дисплея, а насыщенность и сочность идут через NVIDIA NVAPI DVC и требуют видеокарту NVIDIA. Резкости нет: она меняет кадр игры и требует DLL. Каждый ползунок сбрасывается отдельно или все сразу, а исходная гамма и уровень NVIDIA возвращаются при выключении «Фильтров» и выходе из программы.",
    paramBrightness: "Яркость",
    paramContrast: "Контраст",
    paramExposure: "Экспозиция",
    paramGamma: "Гамма",
    paramTemperature: "Температура",
    paramTint: "Оттенок",
    paramSaturation: "Насыщенность",
    paramVibrance: "Сочность",
    specAria: "Технические характеристики",
    specTitle: "Что внутри",
    specGamma: "Гамма и цвет",
    specGammaValue: "Гамма-рампа дисплея",
    specVibrance: "Насыщенность и сочность",
    specVibranceValue: "NVIDIA NVAPI DVC",
    specDll: "DLL в игре",
    specDeps: "Зависимости",
    specValueNone: "Нет",
    specRights: "Права",
    specValueUser: "Пользователь",
    specHotkey: "Горячая клавиша",
    specNote: "Вкладка «Фильтры» не трогает CS2 и её память: она меняет кривую гаммы дисплея и уровень цифровой сочности NVIDIA, а при выходе возвращает исходные значения.",
    effectsEyebrow: "03 / Эффекты",
    effectsTitle: "Шуточные эффекты — выключены по умолчанию и честно помечены.",
    effectsLede: "На вкладке «Эффекты» — одиннадцать необязательных шуточных режимов, которые рисуются поверх кадра CS2 через CS2FiltersHook.dll. Они работают только в матче, включаются вручную и помечены янтарной точкой: DLL внутри CS2 означает небольшой риск бана вне Trusted Mode. В программе нет кода запуска или инъекции — пока хук не загружен в игру, рельс показывает «Оффлайн».",
    effectsSub: "Как устроена вкладка",
    effectsP1: "Всё на вкладке включается по желанию. Включите «Режим эффектов» и выберите нужные режимы; они работают только в матче, поэтому меню и лобби остаются чистыми. У каждого волнового эффекта своё расписание: «Эффектов за период» и «Период» — за отрезок времени эффект срабатывает заданное число раз в случайные моменты, а пересекающиеся волны идут одновременно. Кнопка «Общий ритм» в шапке включает одно расписание на все включённые волновые эффекты: N любых из них за T секунд, вид выбирается случайно на каждое событие, а длительность волны у каждого эффекта остаётся своя. «Моргание» и «Стамина» работают на собственных таймерах, «Шизофрения» сама запускает котов и звуки, «Ковбой» реагирует на инвентарь через CS2 GSI, а «Вспышка» следует за player.state.flashed — белая пелена, пока глаза ослеплены светошумовой.",
    effectsP2: "Два шуточных режима имитируют обычный ввод Windows: «Стамина» зажимает клавишу шага (по умолчанию Shift), когда полоска запаса пустеет, а «Эпилепсия» двигает мышь, чтобы трясти прицел. Оба усложняют игру, а не помогают, а F9 или «Остановить всё» сразу выключают эффекты и отпускают Shift.",
    effectsP3: "«Эпилепсия» больше не стреляет. С версии 1.6.24 убраны синтетические нажатия ЛКМ, подмена ввода в модулях игры и отправка сообщений в окно — остались только дрожь кадра и тряска прицела.",
    effectsP4: "Риск: «Эффекты» работают через <code>CS2FiltersHook.dll</code> внутри CS2. Для сторонних DLL игру нужно запускать с <code>-allow_third_party_software</code> — это отключает Trusted Mode и несёт небольшой риск бана. Программа сама не запускает CS2 и не вставляет DLL.",
    effectsAlt: "Окно CS2 Filters, вкладка «Эффекты»: карточки одиннадцати эффектов, включая «Вспышку», с переключателями и настройками",
    effectsCap: "Реальный интерфейс программы — вкладка «Эффекты»",
    eff1Name: "Шизофрения",
    eff1Text: "Случайные звуки и неожиданные коты по собственным таймерам.",
    eff2Name: "Моргание",
    eff2Text: "Размывает кадр, если долго не нажимать клавишу моргания.",
    eff3Name: "Стамина",
    eff3Text: "Полоска запаса сил; когда она пустеет, программа зажимает Shift — вы идёте шагом вместо бега.",
    eff4Name: "Кислота",
    eff4Text: "Радужные переливы оттенка, пульсация насыщенности и хроматическая кайма; 3 уровня.",
    eff5Name: "Пьяная камера",
    eff5Text: "Крен кадра, покачивание и двоение; 3 уровня.",
    eff6Name: "Пиксель-арт",
    eff6Text: "Превращает кадр в крупные пиксели; 2, 4 или 8.",
    eff7Name: "Эпилепсия",
    eff7Text: "Резкая дрожь кадра и сильная тряска прицела; без автострельбы.",
    eff8Name: "Деменция",
    eff8Text: "Записывает несколько секунд геймплея и показывает их на весь экран.",
    eff9Name: "Замедление",
    eff9Text: "Замедляет обновление кадра до ~9 к/с, добавляя медленный зум и затемнение краёв.",
    eff10Name: "Ковбой",
    eff10Text: "Если в инвентаре только револьвер R8 и дробовики, появляются шляпа, колосок и песня — по данным GSI.",
    eff11Name: "Вспышка",
    eff11Text: "Белая пелена, пока глаза ослеплены светошумовой, по данным CS2 GSI; плавно растворяется, когда зрение возвращается.",
    killsEyebrow: "04 / Килы",
    killsTitle: "Вспышка и звуки за убийства по официальным данным GSI — без DLL.",
    killsLede: "Вкладка «Килы» — отдельный безопасный модуль программы: без DLL в игре, без инъекции и без чтения памяти CS2. Он слушает официальные события CS2 Game State Integration на localhost и реагирует только на ваши убийства.",
    killsSub: "Что есть на вкладке",
    killPoint1: "Только свои убийства: события сверяются с вашим SteamID (или берутся из GSI) и определяются по росту счётчиков round_kills / match_stats.kills. Новый раунд сбрасывает серию.",
    killPoint2: "Вспышка: отдельные цвета для обычного убийства и хедшота, они сохраняются в настройках, плюс сила, плавное затухание 550 мс и виньетка по желанию. В окне выбора цвета есть квадрат насыщенности и яркости, полоса оттенка и быстрые образцы; изменения применяются сразу, Esc отменяет выбор.",
    killPoint3: "Звуки: каждое убийство играет свой звук, а серии из 3, 4 и 5 убийств добавляют свои. У каждого из четырёх звуков свой выключатель и громкость; 4-е убийство заменяет звук серии из 3, 5-е — из 4, а с 6-го остаётся только звук каждого убийства.",
    killPoint4: "Настройка: программа сама записывает стандартный конфиг GSI в папку cfg игры и слушает localhost. Настройки применяются сразу; после создания конфига или смены порта CS2 нужно перезапустить.",
    killsNote: "Одно ограничение: вспышка — отдельное прозрачное окно, поэтому она работает только в режиме CS2 «Полный экран в окне» — эксклюзивный полный экран её перекрывает. Звуки от режима экрана не зависят.",
    killsAlt: "Окно CS2 Filters, вкладка «Килы»: поля цветов вспышки, переключатели и громкость звуков и блок приёма событий GSI",
    killsCap: "Реальный интерфейс программы — вкладка «Килы»",
    fairEyebrow: "05 / Честная игра",
    fairTitle: "CS2 Filters — это не чит.",
    fairLede: "Без чтения и записи памяти игры, без информации о врагах, без аимбота, автострельбы и вмешательства в логику. Ниже — честные границы продукта.",
    fairVerdict: "<strong>Коротко:</strong> CS2 Filters — инструмент для картинки и звука. Он не даёт преимущества в игре и не обещает обход античита.",
    fair1Title: "Честно о том, что меняется",
    fair1Text: "«Фильтры» меняют весь экран — рабочий стол, браузер и игру — через кривую гаммы дисплея и NVIDIA DVC, без DLL, инъекции и установки драйверов; при выходе всё возвращается. «Килы» работают, не трогая игру. «Эффекты» меняют только итоговый кадр CS2 через CS2FiltersHook.dll, а программа сама не запускает CS2 и не вставляет DLL.",
    fair2Title: "Никакой информации о врагах",
    fair2Text: "Программа не читает и не изменяет память CS2 и не даёт валлхака, радара, позиций игроков, здоровья или данных о бомбе. «Килы», «Ковбой» и «Вспышка» используют только официальные данные GSI — вашу статистику, инвентарь, состояние ослепления и фазу раунда.",
    fair3Title: "Без аимбота, триггербота и автострельбы",
    fair3Text: "Нет помощи в прицеливании, контроля отдачи и стрельбы за вас. Ввод не перехватывается и не изменяется для прицеливания. Необязательные шуточные режимы только мешают игроку — «Стамина» зажимает Shift для шага, «Эпилепсия» трясёт прицел — а F9 мгновенно их останавливает.",
    fair4Title: "DLL только в «Эффектах» — вне Trusted Mode",
    fair4Text: "«Фильтрам» и «Килам» не нужны DLL, инъекция и параметры запуска. «Эффекты» работают через <code>CS2FiltersHook.dll</code> внутри CS2: игра принимает сторонние DLL только с <code>-allow_third_party_software</code>, а этот параметр отключает Trusted Mode. Античит там работает иначе — это небольшой риск бана. В самой программе нет кода запуска или инъекции: подключать хук или нет — ваш выбор, без обещаний обхода.",
    fair5Title: "Не прячется от системы",
    fair5Text: "Запущенная программа видна в диспетчере задач, истории USB и системных журналах. CS2 Filters — заметный инструмент, а не способ сокрытия.",
    fair6Title: "Без телеметрии и аккаунтов",
    fair6Text: "Никаких аккаунтов, аналитики и телеметрии. Единственный сетевой запрос — проверка updates.json и скачивание установщика с сайта продукта.",
    updEyebrow: "06 / Обновления",
    updTitle: "Новая версия приходит в окно программы.",
    updText: "При запуске CS2 Filters тихо проверяет канал обновлений. Если версия новее, внизу левого рельса появляется строка «Доступна версия»: скачивание, проверка SHA-256 и установка запускаются из программы. Настройки остаются на месте.",
    verLabel: "Текущая версия",
    verDate: "20 декабря 2026",
    logOlder: "Прошлые версии",
    "cl-1.7.5": [
      "Новая вкладка «Фильтры»: цветокоррекция всего экрана без DLL и инъекции. Шесть ползунков гаммы и цвета — яркость, контраст, экспозиция, гамма, температура и оттенок — работают через гамма-рампу дисплея; насыщенность и сочность — через NVIDIA NVAPI DVC (нужна видеокарта NVIDIA). Сброс одного ползунка или всех сразу; при выключении и выходе исходная гамма и уровень NVIDIA возвращаются.",
      "«Фильтры» честно говорят о границах: меняется весь экран — рабочий стол, браузер и игра, — а HDR, расширенный цвет и эксклюзивный полный экран могут заблокировать гамма-рампу. Резкости и фильтра поверх кадра больше нет: старые превью, пресеты, клавиша F8 и кнопки запуска CS2 удалены.",
      "«Килы» теперь явно помечены как безопасные: вспышка и звуки идут только по официальным событиям CS2 GSI, без DLL в игре и без инъекции. Цвета вспышки для обычного убийства и хедшота сохраняются в настройках и восстанавливаются при следующем запуске.",
      "«Эффекты»: новая «Вспышка» — белая пелена, пока глаза ослеплены, по данным CS2 GSI <code>player.state.flashed</code>; рисуется поверх остальных эффектов. Всего одиннадцать шуточных эффектов, по-прежнему выключены по умолчанию.",
      "Янтарная точка риска осталась только у «Эффектов»: они работают через <code>CS2FiltersHook.dll</code> внутри CS2, а игру нужно запускать с <code>-allow_third_party_software</code> вне Trusted Mode. В самой программе нет кода запуска или инъекции, а окно справки теперь объясняет все три вкладки."
    ],
    "cl-1.7.4": [
      "«Эффекты»: кнопка «Общий ритм» в шапке включает одно расписание на все включённые волновые эффекты — N любых из них за T секунд (по умолчанию 2 за 40 с), вид на каждое событие выбирается случайно. Индивидуальные «Эффектов за период» и «Период» в этом режиме не действуют, а длительность волны у каждого эффекта остаётся своя.",
      "Окно «Общий ритм»: переключатель, «Любых эффектов за период» (1–10) и «Период» (10–300 с, шаг 5); изменения сохраняются сразу, а включённая кнопка показывает «Общий ритм · N / T с».",
      "Переключение режима, числа, периода или набора включённых волновых эффектов пересоздаёт общее расписание от текущего момента; уже идущие волны не обрываются. «Проверить в игре» по-прежнему показывает эффекты по очереди и возвращает общее расписание."
    ],
    "cl-1.7.3": [
      "«Эффекты»: у каждого волнового эффекта вместо паузы «от/до» теперь «Эффектов за период» (1–10) и «Период» (10–300 с), а длительность волны осталась отдельной настройкой; за период эффект срабатывает ровно N раз в случайные моменты.",
      "Пересекающиеся волны больше не ждут друг друга: разные эффекты запускаются одновременно, а повтор того же эффекта перезапускает его волну. В рельсе при нескольких волнах видно «имя +N».",
      "Старые паузы из settings.ini переносятся в новый ритм автоматически; «Проверить в игре» по-прежнему показывает эффекты по очереди, а затем возвращает обычное расписание."
    ],
    "cl-1.7.2": [
      "«Эффекты»: у «Ковбоя» между «?» и тумблером остаётся пустая заглушка слота шестерёнки, поэтому иконка «?» стоит на одной вертикали со всеми карточками.",
      "Сайдбар: когда доступно обновление, кнопка «Скачать обновление» теперь мягкая акцентная — оранжевая заливка 14 %, рамка 30 % и текст <code>#FF7A33</code> вместо сплошной белой заливки, чтобы главные действия оставались в фокусе.",
      "«Фильтры»: наведение на параметр больше не подсвечивает ячейку и не увеличивает бегунок; перетаскивание и курсор изменения размера остались прежними."
    ],
    "cl-1.7.1": [
      "«Эффекты» выстроены в две аккуратные колонки одинаковой высоты: карточки с быстрыми настройками занимают верхние ряды, компактные — нижние, а зарезервированное место под шестерёнку держит «?» на одной вертикали.",
      "«Фильтры»: заполнение ползунков — <code>#FF5500</code> с белым бегунком, активный пресет — плашка <code>#1F2229</code> с белым текстом, превью без рамки со скруглением 10 px.",
      "«Килы»: новые цвета вспышки по умолчанию — <code>#3B82F6</code> за обычное убийство и <code>#EF4444</code> за хедшот (старый <code>#0A58FF</code> мигрирует при загрузке), свотчи 6 px с тонкой обводкой, разделители строк в «Звуках» и одинаковые поля «Порт» и «SteamID»."
    ],
    "cl-1.7.0": [
      "Переключатель языка RU/EN в титлбаре: при первом запуске программа следует языку Windows, запоминает выбор в settings.ini и переводит все вкладки, подсказки, диалоги и примечания к обновлениям.",
      "Обновлённый интерфейс в том же графитово-оранжевом языке: сгруппированный рельс (пресеты, поведение, обновления), крупное превью, понятный блок ползунков с иерархией значений и сбросом в один клик, приборные модули «Эффекты» и «Килы» с заголовками разделов.",
      "Скриншоты на сайте теперь совпадают с языком страницы, а русское название карточки Acid trip сокращено до «Кислота», чтобы аккуратно помещаться в карточке."
    ],
    "cl-1.6.24": [
      "«Эпилепсия» больше не стреляет сама: убраны синтетические нажатия ЛКМ, отправка ввода в окно игры и подмена опроса мыши в модулях игры. Эффект только дёргает кадр и сильно трясёт прицел — каждые 30 мс в противоположные стороны, без выстрелов."
    ],
    "cl-1.6.23": [
      "Удобный выбор цвета вспышки в «Килах»: клик по цветному квадрату или hex-коду открывает окно с квадратом насыщенности и яркости, полосой оттенка и быстрой палитрой. Цвет применяется сразу при перетаскивании, <code>Esc</code> отменяет выбор."
    ],
    "cl-1.6.22": [
      "Новая вкладка «Килы»: вспышка экрана и звуки за убийства по данным CS2 GSI, без чтения памяти игры и новой инъекции. Цвет обычного убийства и хедшота настраивается (по умолчанию синий <code>#0A58FF</code>), сила вспышки 60 %, плавное затухание 550 мс, есть режим «Виньетка».",
      "Звук каждого убийства играет всегда; серии из 3, 4 и 5 убийств добавляют свои звуки, 4-й перебивает 3-й, 5-й — 4-й, с 6-го остаётся только звук каждого убийства. У каждого из четырёх звуков свой выключатель и громкость, а в новом раунде серия сбрасывается.",
      "Цвета, сила, затухание, виньетка, SteamID и звуки применяются сразу. Вспышка работает только в режиме CS2 «Полный экран в окне» — эксклюзивный полный экран перекрывает обычные окна. Фильтры и «Ковбой» не изменились."
    ],
    "cl-1.6.21": [
      "Исправлено мерцание «Ковбоя» после покупки револьвера: убран ошибочный таймаут GSI в 1,5 с. CS2 присылает снимки по событиям с паузами больше 10 с, поэтому эффект больше не выключается и не включается сам по себе между событиями.",
      "«Ковбой» теперь включается и за контр-террористов: пистолет по умолчанию (USP-S/P2000) и набор для разминирования в списке GSI больше не считаются лишним оружием. За T Glock тоже не мешает.",
      "Исправлено залипание после покупки ствола: купленный ствол помнится до конца раунда, пока лежит в инвентаре, даже если он на миг пропал из снимка GSI или его выбросили и подняли снова; продажа или выброс снимают блок. В новый раунд блок переезжает вместе со стволом.",
      "Покупка определяется по соседним снимкам GSI (окно 0,5 с), исправлена цена USP-S. Потеря или выброс револьвера сразу снимает эффект; после смерти в новом раунде он не мелькает.",
      "Песня после короткой паузы (возврат в окно игры, повторный взвод) продолжает играть с того же места, а не начинается заново; после долгой паузы стартует с начала."
    ],
    "cl-1.6.18": [
      "Диагностическая сборка: перехват первого исключения при запуске CS2 и запись адреса сбоя, регистров и стека в CS2FiltersCrash.log.",
      "Логика «Ковбоя» и эффектов работает по правилам 1.6.16."
    ],
    "cl-1.6.16": [
      "Убийство ножом теперь тоже оставляет «Ковбоя» — вместе с револьвером, дробовиками и гранатами (включая коктейль Молотова). Другое оружие, включая электрошокер, эффект убирает до конца раунда."
    ],
    "cl-1.6.15": [
      "Убийство гранатой (HE, коктейль Молотова, зажигательная и другие) теперь оставляет «Ковбоя», как и убийство из револьвера или дробовика. Любое другое оружие, включая нож и электрошокер, эффект убирает до конца раунда."
    ],
    "cl-1.6.14": [
      "Килл гранатой больше не оставляет «Ковбоя»: бросок HE, коктейля Молотова или зажигательной отслеживается по инвентарю, и килл вскоре после броска блокирует эффект до конца раунда, даже если в руках уже револьвер или дробовик."
    ],
    "cl-1.6.13": [
      "Исправлено: убийство не из револьвера и не из дробовика снова убирает «Ковбоя» до конца раунда — включая нож, гранаты и электрошокер. Эффект остаётся только после убийства из R8 или дробовика."
    ],
    "cl-1.6.12": [
      "Уточнено определение покупки: если списание денег точно совпадает с ценой одного из новых стволов, блокируется только он — подобранный в тот же момент ствол «Ковбоя» не выключит."
    ],
    "cl-1.6.11": [
      "«Ковбой» переписан на слои состояния: подбор и перенос ствола больше не сбрасывают эффект. Убийство из другого огнестрельного оружия блокирует его до конца раунда; нож, гранаты и электрошокер не блокируют — раньше ножевой добив в конце раунда гасил эффект.",
      "Покупка нового ствола (не дробовика) по-прежнему гасит эффект, но теперь запоминается сам купленный ствол: продажа или выброс возвращает «Ковбоя», даже если остался перенесённый из прошлого раунда ствол. Покупка дробовика не блокирует.",
      "Смерть и статистика спектейта больше не ломают состояние: чужие оружие и счётчики игнорируются до нового раунда, а после возрождения эффект возвращается, когда в инвентаре только револьвер и дробовики."
    ],
    "cl-1.6.10": [
      "Исправлено ложное выключение «Ковбоя» после подбора оружия: подобранный или перенесённый ствол больше не считается покупкой на старте следующего раунда. Эффект гаснет только от убийства из другого оружия (не дробовика и не револьвера) до конца раунда.",
      "GSI-задержка убрана полностью: <code>buffer</code> и <code>throttle</code> теперь <code>0</code>. После обновления CS2 нужно перезапустить один раз, чтобы она перечитала конфиг."
    ],
    "cl-1.6.9": [
      "Коты теперь рисуются поверх шляпы и колоса «Ковбоя».",
      "«Моргание» (размытие кадра и смыкающиеся веки) накладывается поверх шляпы и колоса: ковбой размывается и перекрывается веками вместе с остальным кадром."
    ],
    "cl-1.6.8": [
      "GSI-конфиг ускорен до ~15 мс (<code>buffer</code> и <code>throttle</code> 0.015, <code>heartbeat</code> 0.1) и запрашивает только нужные блоки: <code>map</code>, <code>round</code>, <code>player_state</code>, <code>player_weapons</code>, <code>player_match_stats</code>. После обновления CS2 нужно перезапустить один раз, чтобы она перечитала конфиг.",
      "«Ковбой» не гаснет, если в инвентаре только револьвер R8 и дробовики (Nova, XM1014, Sawed-Off, MAG-7) — покупка дробовика больше не выключает эффект.",
      "Эффект сохраняется между раундами и в конце раунда, в том числе после подбора или переноса другого ствола; заново включается, когда в руках снова только револьвер и дробовики.",
      "Убийство из револьвера больше не выключает ковбоя — блокирует только убийство не из дробовика и не из револьвера. Выброс или потеря револьвера по-прежнему гасит эффект.",
      "Смерть скрывает все эффекты до следующего раунда, не сбрасывая взвод ковбоя."
    ],
    "cl-1.6.7": [
      "Исправлено мерцание «Ковбоя»: убран сброс по 6-секундному таймауту — CS2 присылает GSI с паузами, из-за которых шляпа и песня пропадали и возвращались. Теперь снимок не сбрасывается по времени, а при выходе из матча приходит пустая фаза.",
      "Если ствол остался с прошлого раунда и в закупке ничего не покупалось, взведённый ковбой продолжает работать, даже если револьвер не единственное оружие.",
      "Покупка нового ствола в закупке по-прежнему гасит эффект, продажа до одного револьвера возвращает. Подбор оружия в бою не путается с покупкой (проверяется цена и новый ствол).",
      "Новый раунд определяется по номеру раунда, счёту и сбросу счётчика убийств — блокировка после килла не переезжает в следующий раунд, даже если GSI пропустил фазы."
    ],
    "cl-1.6.6": [
      "«Ковбой» срабатывает сразу при появлении револьвера R8 (куплен или подобран) — без ожидания обновления денег; шляпа и песня видны уже в меню покупки.",
      "Подбор другого оружия эффект не снимает: он продолжается до закупки следующего раунда. Убийство не из дробовика снимает ковбоя до конца раунда, убийство из дробовика (Nova, XM1014, Sawed-Off, MAG-7) оставляет.",
      "В новом раунде покупка другого оружия или пистолета гасит эффект; если продать всё обратно и остаться только с револьвером, эффект возвращается.",
      "После смерти игрока все эффекты — волны, коты, случайные звуки, ковбой и песня — скрываются до следующего раунда.",
      "GSI-конфиг теперь запрашивает <code>player_match_stats</code> (счётчик убийств) и heartbeat 1 с. Если CS2 была запущена до обновления, при первом запуске она попросит перезапуск."
    ],
    "cl-1.6.5": [
      "Починен «Ковбой»: песня снова играет (из MP3 убраны ID3-теги, из-за которых MCI не открывал файл), шляпа стала непрозрачной, колосок опущен и заходит за нижний край, добавлен лёгкий жёлтый фильтр кадра.",
      "Взвод больше не зависит от 6-секундной свежести GSI и не сбрасывается в меню покупки: эффект появляется сразу после покупки R8 и держится до конца раунда, потери револьвера или смерти.",
      "Песня ковбоя не прерывается, пока открыто меню покупки, и плавно затухает при отключении эффекта."
    ],
    "cl-1.6.4": [
      "Вкладка «Мемы» стала «Эффектами», а фото «деко» и его звук удалены. Коты теперь появляются и исчезают резко, без анимации, зума и эффекта испуга.",
      "Новый эффект «Ковбой» по данным CS2 GSI: после покупки револьвера R8 без другого огнестрела сверху появляется шляпа, слева внизу — колосок, играет песня. Всё гаснет в конце раунда или при потере револьвера.",
      "GSI-конфиг создаётся автоматически; если CS2 была запущена раньше, карточка попросит перезапустить игру.",
      "Карточки эффектов перестроены в сетку 4 × 3, переключатель переехал в нижний ряд, а у «Ковбоя» нет лишней шестерёнки.",
      "«Шизофрения» стала проще: остались коты, случайные звуки и их интервалы."
    ],
    "cl-1.6.3": [
      "Значок панели задач и ярлыков обновляется: окно берёт иконку из ресурса и сбрасывает кэш оболочки — старый оранжевый квадрат с кругом больше не остаётся после обновления.",
      "У каждого эффекта свои настройки по шестерёнке на карточке или в строке списка: пауза «от/до», длительность волны, а у «Шизофрении» — ещё кот и звук. Общая полоса ритма убрана.",
      "«О эффекте» стало компактным — 440 × 220 вместо 420 × 260: описание вплотную к заголовку, лишнее пустое место убрано.",
      "«Эпилепсия» стреляет короткими нажатиями с паузами 0,1–0,4 с: в паузе ЛКМ отпущена, поэтому свап ножа не ломает стрельбу. Если ЛКМ держит сам игрок, автоогонь не вмешивается.",
      "В рельсе у автоогня видна фаза: «очередь» или «пауза»."
    ],
    "cl-1.6.2": [
      "Выбор силы эффекта снова работает в сетке и списке: «−/+» времени больше не перекрывают сегменты, а «О эффекте» открывается только по своей кнопке.",
      "Настройки времени и ритма меняются на удержании «−/+»: первый шаг сразу, дальше повтор с ускорением. Настройки пишутся один раз при отпускании.",
      "«Эпилепсия» надёжнее сама стреляет в матче: игра видит нажатую ЛКМ и при прямом опросе в inputsystem, toolframework2 и SDL3.",
      "Окно обновлений переделано: две версии, блок «Что нового», заметный статус и кнопки «Открыть сайт» / действие.",
      "Активный сегмент переключателя «сетка/список» больше не упирается в край панели."
    ],
    "cl-1.6.1": [
      "Значок в титлбаре стал читаемым: оранжевая плитка с тремя фейдерами вместо мелкой плашки. Та же иконка — в окне, трее и установщике.",
      "«Мемы» показываются сеткой или компактным списком: переключатель с иконками в шапке, выбор запоминается.",
      "Время показа кота настраивается от 0,2 до 4 секунд; в полосе ритма теперь шесть значений.",
      "Блок обновлений переделан: версия и статус отдельно, кнопка «Проверить обновления» — внизу рельса. F8 больше не липнет к переключателю.",
      "«Эпилепсия» трясёт прицел заметнее, а кадр дёргается резче."
    ],
    "cl-1.6.0": [
      "Новый интерфейс: титлбар с вкладками «Фильтры / Мемы», рельс 240 px, аккуратная сетка карточек и системные шрифты Windows вместо встроенных.",
      "В «Мемах» больше нет простыней текста: рядом с эффектом — компактная настройка и ссылка «О эффекте» с коротким описанием.",
      "«Эпилепсия» теперь действительно стреляет: ЛКМ зажимается через SDL3 внутри процесса игры, а в рельсе виден индикатор автоогня.",
      "Фото «деко» больше не висят на месте — копии медленно и хаотично блуждают по экрану, не выходя за края."
    ],
    "cl-1.5.2": [
      "«Замедление» теперь действительно лагает: кадр обновляется около девяти раз в секунду стоп-кадрами, с медленным зумом и затемнением по краям.",
      "«Деменция» записывает 640×360 вместо 480×270, а повтор слегка размыт — крупная мозаика ушла.",
      "У «Стамины» появилась тонкая полоска слева чуть выше середины экрана: бег тратит запас, отдых возвращает его чуть медленнее, Shift отпускается на 30 %, чтобы можно было снова бежать."
    ],
    "cl-1.5.1": [
      "Звуки, коты и фото «деко» больше не ждут волну: они идут по своим таймерам и могут появляться во время любого эффекта.",
      "«Деменция», «Эпилепсия» и «Замедление» чередуются по кругу — каждый эффект рано или поздно выпадает, даже если включён один.",
      "Звук стал громче, кот виден 3 секунды, а запись «Деменции» больше не пропадает перед повтором."
    ],
    "cl-1.5.0": [
      "Три новых эффекта: «Эпилепсия» дёргает кадр и прицел и сама стреляет, «Деменция» записывает 4–7 секунд и показывает их на весь экран, «Замедление» вязнет в слоу-мо, не останавливая матч.",
      "«Шизофрения» стала тише и без глитча: случайный звук раз в две минуты, фото «деко» висят, пока звучит трек, коты — по своему таймеру.",
      "Эффекты не накладываются: в кадре всегда один эффект, тяжёлые — не чаще раза в 35–60 секунд. Моргание и стамина работают постоянно, вне случайного расписания.",
      "Новый значок — оранжевая плитка с «&lt;|&gt;», как на сайте. Круглая иконка убрана из окна, трея и установщика."
    ],
    "cl-1.4.1": [
      "После установки обновления окно больше не может остаться скрытым: программа всегда показывается при старте.",
      "Установщик проверяет, свободны ли файлы программы и фильтра, и не смешивает версии. Если CS2 запущена, обновление останавливается с подсказкой закрыть игру.",
      "Деинсталлятор теперь обновляется вместе с программой, а не остаётся от прошлой версии."
    ],
    "cl-1.4.0": [
      "Мемы включаются только в матче: в меню и лобби кадр чистый, а в рельсе видно «Матч» или «Меню».",
      "Ритм волн настраивается: пауза «от/до», длительность и интервал кота; случайный кот раз в две минуты занимает весь экран.",
      "Кислота стала радужной и объёмной, пьяная камера и пиксель-арт отполированы.",
      "Крестик прячет программу в трей — фильтры и мемы продолжают работать. Полный выход — в меню трея.",
      "Новый значок «до/после»: круг на оранжевой плитке, читается в 16–32 px."
    ],
    "cl-1.3.0": [
      "Вкладка «Мемы»: шизофрения, моргание, стамина, кислотный приход, пьяная камера и пиксель-арт. Выключены по умолчанию.",
      "F9 — аварийный стоп: выключает мемы и отпускает Shift, даже если его удерживает автошим.",
      "Живая телеметрия мемов в рельсе: моргание, стамина и событие в кадре."
    ],
    "cl-1.2.0": [
      "Новый плоский интерфейс: рельс с пресетами и переключателями, крупное превью, сетка 3×3 и спокойные модальные окна.",
      "IBM Plex Sans и IBM Plex Mono встроены в exe — единая типографика без установки шрифтов.",
      "Подсказка о сравнении кадра, аккуратные состояния выключенных фильтров и обновлённый блок обновлений.",
      "Установщик и автообновление сохраняют настройки и пресеты."
    ],
    "cl-1.1.1": [
      "Удаление больше не требует закрывать программу вручную: установщик сам закрывает её, даже если она свёрнута в трей."
    ],
    "cl-1.1.0": [
      "Новый интерфейс: графит, один сигнальный оранжевый и плотная сетка без свечений.",
      "Проверка обновлений при запуске и вручную, скачивание установщика и установка из окна.",
      "Проверка SHA-256 перед запуском установщика.",
      "Улучшены состояния подключения к игре и превью «до/после».",
      "Исправлены мелкие ошибки сохранения пресетов и запуска."
    ],
    updHash: "Канал: hej0n.github.io/cs2filters/updates.json",
    faqEyebrow: "07 / Вопросы",
    faqTitle: "Коротко о главном.",
    faq1Q: "Это читы?",
    faq1A: "Нет. CS2 Filters — не чит: программа не читает и не изменяет память CS2, не показывает позиции врагов и лишнюю игровую информацию, не целится, не стреляет и не контролирует отдачу за вас и не меняет логику игры. «Фильтры» меняют кривую гаммы дисплея и уровень NVIDIA, «Килы» реагируют на официальные события CS2 GSI, а необязательные шуточные эффекты не дают игрового преимущества. Сторонняя DLL внутри CS2 используется только в «Эффектах»; «Фильтрам» и «Килам» DLL в игре не нужна.",
    faq2Q: "«Эпилепсия» всё ещё стреляет сама?",
    faq2A: "Нет. С версии 1.6.24 убраны синтетические нажатия ЛКМ, хуки ввода и отправка сообщений в окно игры. В матче «Эпилепсия» только дёргает кадр и сильно трясёт прицел — выстрелов нет.",
    faq3Q: "Что умеет вкладка «Эффекты»?",
    faq3A: "На ней одиннадцать необязательных шуточных режимов: «Шизофрения» (случайные звуки и коты), «Моргание», «Стамина», «Кислота», «Пьяная камера», «Пиксель-арт», «Эпилепсия», «Деменция», «Замедление», «Ковбой» и «Вспышка» (белая пелена, пока глаза ослеплены светошумовой, по данным GSI). Они выключены по умолчанию, работают только в матче, у каждого есть собственные настройки, а F9 останавливает всё сразу. «Стамина» и «Эпилепсия» имитируют ввод (Shift или движение мыши) только чтобы усложнить игру игроку, а не помочь ему.",
    faq4Q: "Нужны ли права администратора?",
    faq4A: "Нет. Установка идёт в профиль пользователя: <code>%LOCALAPPDATA%\\Programs\\CS2Filters</code>. Настройки хранятся в <code>%APPDATA%\\CS2Filters</code>.",
    faq5Q: "Программа запускает CS2 или вставляет DLL?",
    faq5A: "Нет. В программе нет кода запуска или инъекции. «Фильтры» работают через гамма-рампу дисплея и NVIDIA DVC, «Килы» слушают CS2 GSI на localhost — ни тем, ни другим не нужен параметр запуска. Только «Эффектам» нужна <code>CS2FiltersHook.dll</code> внутри CS2, а для этого игру запускают с <code>-allow_third_party_software</code> вне Trusted Mode; пока хук не подключён, рельс «Эффектов» показывает «Оффлайн».",
    faq6Q: "Работает ли это в полноэкранном режиме?",
    faq6A: "У каждой вкладки по-своему. «Фильтры» опираются на гамма-рампу дисплея, которую могут блокировать HDR, расширенный цвет и эксклюзивный полноэкранный режим — тогда рельс показывает «Заблокировано». Вспышка «Килов» — отдельное прозрачное окно, поэтому работает только в режиме CS2 «Полный экран в окне». «Эффекты» рисуются внутри кадра игры на этапе вывода, поэтому режим экрана им не важен.",
    faq7Q: "Что умеет вкладка «Килы»?",
    faq7A: "Вспышка экрана и звуки за убийства по официальным событиям CS2 GSI — без чтения памяти игры, без DLL в игре и без инъекции. Цвета обычного убийства и хедшота выбираются в окне с квадратом насыщенности/яркости, полосой оттенка и быстрой палитрой и сохраняются в настройках; сила, затухание, виньетка, SteamID и громкость каждого из четырёх звуков применяются сразу. Вспышка — отдельное прозрачное окно, поэтому работает только в режиме CS2 «Полный экран в окне»; звуки от режима экрана не зависят.",
    faq8Q: "Что будет с настройками при обновлении?",
    faq8A: "Настройки остаются в профиле. Установщик заменяет только файлы программы и перезапускает её.",
    faq9Q: "Какие сетевые запросы делает программа?",
    faq9A: "Только проверку <code>updates.json</code> и скачивание установщика с сайта продукта. Телеметрии, аналитики и аккаунтов нет.",
    faq10Q: "Как удалить CS2 Filters?",
    faq10A: "Через «Параметры → Приложения» или файл <code>Uninstall.exe</code> в папке установки. При удалении можно оставить настройки или стереть их вместе с программой.",
    bandTitle: "Поставь и попробуй все три вкладки.",
    bandText: "Установщик v1.7.5. Без .NET, без драйверов, без прав администратора.",
    bandBtn: "Скачать CS2 Filters",
    footerFine: "CS2 Filters не связан с Valve Corporation. Counter-Strike 2 — товарный знак Valve Corporation. CS2 Filters не является читом и не обещает обход античита или преимущество в игре."
  };

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ru") return saved;
    } catch (e) {
      /* localStorage may be disabled; fall back to the default language */
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyLang(lang) {
    var dict = lang === "ru" ? RU : EN;
    var meta = META[lang === "ru" ? "ru" : "en"];

    document.documentElement.lang = lang === "ru" ? "ru" : "en";
    document.title = meta.title;
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.ogDescription);

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var textKey = textNodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, textKey)) {
        textNodes[i].textContent = dict[textKey];
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlKey = htmlNodes[j].getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, htmlKey)) {
        htmlNodes[j].innerHTML = dict[htmlKey];
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < altNodes.length; k++) {
      var altKey = altNodes[k].getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, altKey)) {
        altNodes[k].setAttribute("alt", dict[altKey]);
      }
    }

    var shotNodes = document.querySelectorAll("[data-src-en]");
    for (var s = 0; s < shotNodes.length; s++) {
      var shotSrc = lang === "ru" ? shotNodes[s].getAttribute("data-src-ru") : shotNodes[s].getAttribute("data-src-en");
      if (shotSrc) shotNodes[s].setAttribute("src", shotSrc);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var ariaKey = ariaNodes[a].getAttribute("data-i18n-aria-label");
      if (Object.prototype.hasOwnProperty.call(dict, ariaKey)) {
        ariaNodes[a].setAttribute("aria-label", dict[ariaKey]);
      }
    }

    var lists = document.querySelectorAll("[data-i18n-list]");
    for (var l = 0; l < lists.length; l++) {
      var listKey = lists[l].getAttribute("data-i18n-list");
      var items = dict[listKey];
      if (!Array.isArray(items)) continue;
      var list = lists[l];
      while (list.firstChild) list.removeChild(list.firstChild);
      for (var n = 0; n < items.length; n++) {
        var li = document.createElement("li");
        li.innerHTML = items[n];
        list.appendChild(li);
      }
    }

    var buttons = document.querySelectorAll("[data-lang]");
    for (var b = 0; b < buttons.length; b++) {
      var active = buttons[b].getAttribute("data-lang") === lang;
      buttons[b].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function initSpy() {
    var links = document.querySelectorAll('.nav a[href^="#"]');
    if (!links.length) return;
    var items = [];
    for (var i = 0; i < links.length; i++) {
      var sec = document.getElementById(links[i].getAttribute("href").slice(1));
      if (sec) items.push({ link: links[i], sec: sec });
    }
    if (!items.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var line = window.scrollY + 140;
      var current = null;
      for (var j = 0; j < items.length; j++) {
        if (items[j].sec.offsetTop <= line) current = items[j].link;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1].link;
      }
      for (var k = 0; k < items.length; k++) {
        var active = items[k].link === current;
        items[k].link.classList.toggle("is-active", active);
        if (active) items[k].link.setAttribute("aria-current", "location");
        else items[k].link.removeAttribute("aria-current");
      }
    }

    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();
  }

  function init() {
    applyLang(getSavedLang());
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang") === "ru" ? "ru" : "en";
        saveLang(lang);
        applyLang(lang);
      });
    }
    initSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
