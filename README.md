<h1 align="center"><img src="assets/textures/generic_ping.png" width="56" alt=""><br>lolPing</h1>

<p align="center">
  English | <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  League of Legends pings and emotes for your whole desktop, on Windows and macOS.<br>
  Hold <b>Alt</b> (<b>⌥ Option</b> on a Mac), drag, and let go on a ping. The animation pops and the sound plays on top of any app, on any monitor.<br>
  Hold <b>Ctrl</b> (<b>⌃ Control</b> on a Mac) and drag for the emote wheel: League's emotes, or your own images.<br>
  Turn on the AI teammate and ping anything with <b>Win</b> (<b>⌘</b>) to have a model or a coding agent answer at that spot.
</p>

<p align="center">
  <a href="https://github.com/darrenprx/lolPing/releases/latest"><b>Download for Windows</b></a> ·
  <a href="https://github.com/darrenprx/lolPing/releases/latest"><b>Download for Mac</b></a> (Apple Silicon, experimental)
</p>

<p align="center">
  <a href="https://github.com/darrenprx/lolPing/actions/workflows/ci.yml"><img src="https://github.com/darrenprx/lolPing/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/darrenprx/lolPing/releases/latest"><img src="https://img.shields.io/github/v/release/darrenprx/lolPing" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/darrenprx/lolPing" alt="MIT license"></a>
</p>

<p align="center"><img src="docs/media/demo.gif" width="880" alt="An app freezes with a not-responding dialog, and the ping wheel drops three Enemy Missing pings on it"></p>

Pings and emotes show up in whole-screen capture, so friends watching your Discord or OBS stream see them too. lolPing is a desktop toy: it doesn't read, change or hook into League itself.

## Windows Rust release (this fork)

[Download v1.0.0](https://github.com/RobertLin-cl/lolPing/releases/tag/desktop-v1.0.0) for Windows 11 x64 with WebView2 Runtime.
Run `lolPing-Desktop-Pilot-Setup-1.0.0-x64.exe`. The host uses Rust/Tauri, the existing web interface and C++ input helper;
the AI teammate stays disabled. macOS and Linux still use the Electron version described below.

Before switching, turn off Electron's login startup and quit it from the tray. Rust installs separately as
`lolPing Desktop Pilot`, imports settings on first launch and keeps its own data in `%APPDATA%/com.lolping.desktop-pilot`.
Original settings and assets are not changed. To switch back, disable Rust's login startup, quit it and reopen Electron.
This installer is not code-signed. Physical input, sound, mixed-DPI displays and login after installation still need broader testing.

This Rust release is GitHub Latest. Its compatibility `latest.yml` still reports Electron v0.6.7, so Electron v0.6.7
finds no update and downloads nothing. Older Windows versions can still fetch the original Electron v0.6.7 installer.
Install Rust v1.0.0 manually; later Rust updates use their own manifest and installer, never the Electron compatibility file.

## Linux (experimental)

This source tree includes an **X11 Linux port**, with AppImage and Debian package targets. It requires a genuine X11 session, XInput 2.1/XTest and a compositor. Wayland sessions, including XWayland inside Wayland, are not supported yet. Caps Lock triggers and automatic fullscreen-game detection are not available on Linux. Build with Node.js 22.12+, a C++20 compiler and `libx11-dev libxi-dev libxtst-dev`, then run `npm ci` and `npm run dist:linux`.

See [Linux build, installation and testing instructions](docs/linux.md) for package usage, desktop shortcut conflicts, tray requirements, HiDPI behavior and manual updates. Upstream releases may not yet contain this port.

## Install

### Windows

1. Download `lolPing-Setup-<version>.exe` from the [latest release](https://github.com/darrenprx/lolPing/releases/latest).
2. Run it. The installer isn't code-signed, so Windows SmartScreen may say "Windows protected your PC". Select **More info**, then **Run anyway**.
3. lolPing opens its settings and moves to the tray. Hold Alt and drag anywhere to ping.

lolPing is built for Windows 11, 64-bit. Windows 10 may work, but it isn't tested.

### macOS (experimental)

The Mac version needs an Apple Silicon Mac (M1 or later) and macOS 13 or later. It is built and tested automatically, but hasn't had much use on real Macs yet. Please [report](https://github.com/darrenprx/lolPing/issues) anything that doesn't work.

1. Download `lolPing-<version>-arm64.dmg` from the [latest release](https://github.com/darrenprx/lolPing/releases/latest), open it, and drag lolPing into Applications.
2. Open lolPing. It isn't signed by a registered Apple developer, so macOS says it can't check it for malware. Select **Done**, open **System Settings → Privacy & Security**, scroll down, select **Open Anyway** next to the lolPing message, and confirm.
   If macOS instead says lolPing "is damaged", run `xattr -dr com.apple.quarantine /Applications/lolPing.app` in Terminal and open it again.
3. lolPing asks for **Accessibility** access, which it needs to read the mouse and keyboard. Select **Open System Settings** and turn lolPing on. Pinging starts as soon as it's allowed.
4. lolPing lives in the menu bar. Hold ⌥ Option and drag anywhere to ping.

**After every update**, macOS forgets the Accessibility permission, because the app isn't signed with a fixed developer identity. In **Privacy & Security → Accessibility**, select lolPing, remove it with **–**, then turn it on again. The settings window walks you through it.

### Updating an older version

Updating from v0.4 or earlier: download the new version by hand once. From v0.5 on, lolPing updates itself (see [Updates](#updates)).

## Use

| To | Do this |
| --- | --- |
| Ping | Hold **Alt**, drag, and let go on a slice |
| Emote | Hold **Ctrl**, drag, and let go on an emote |
| Cancel | Let go in the centre, right-click, or press **Esc** |
| Pause or resume pinging | **Ctrl + Alt + P** |
| Type a line to the room (in a room) | **Ctrl + Enter**, type, then press **Enter** |
| Show who is in the room (in a room) | Hold **Tab** for half a second |
| Ask the AI teammate (when it's on) | Hold **Win**, drag, and let go on a ping over what you're asking about |
| Ask the teammate in your own words | **Win + click** |
| Open settings | Click the tray icon |
| Quit, or restart the input helper | Right-click the tray icon |

On a Mac, use **⌥ Option** instead of Alt, **⌃ Control** instead of Ctrl for emotes, **⌘** instead of Win to ask (double-tap **⌘** to ask in words), **⌃⌥P** to pause, and the ping icon in the menu bar instead of the tray icon.

The wheel, from the top going clockwise: Danger, Push, On My Way, All In, Assist Me, Need Vision, Enemy Missing, Enemy Vision. You can rearrange it and add Bait, Vision Cleared or an upside-down Enemy Missing ("¿") in settings. The emote wheel has 8 slots too, and you pick its emotes in settings. Each imported image plays its own signature effect (a spin, a bounce, a heartbeat...), picked by right-clicking it in the settings window from a grid where every effect plays live on that image.

## Settings

<img src="docs/media/settings.png" width="760" alt="The lolPing settings window, with sections for switches, sound, wheel, pings, emotes, room and app">

- **Switches:** the **enable / disable shortcut**, which must include Ctrl, Alt or Win (⌃, ⌥ or ⌘ on a Mac). Below it, the AI teammate (off by default, see [AI teammate](#ai-teammate)), and the parts you can turn off when you don't use them: emotes, and rooms with chat, votes and the room panel under it. A feature that is off has no keys, no settings section, sends nothing and ignores what friends send for it.
- **Sound:** **Mute all sounds**, volume, emote sound and the wheel's tick sound.
- **Wheel:** the size of both the ping and emote wheels, without changing placed pings or emotes, how far to drag before the wheel opens, and how long pings stay. **Keep my last ping on screen** leaves your newest ping up until your next one or until you pause lolPing, for example to mark where you stopped reading.
- **Pause in fullscreen apps:** on by default. A fullscreen game keeps every click — trigger + click does nothing there — and gestures resume on the desktop and on other monitors. Windowed games aren't detected, and with an auto-hiding taskbar only borderless fullscreen counts. Windows only for now.
- **Pings:** the trigger key, Alt + click, the ping size and the ping wheel. Drag any ping onto any slice, including Bait, Vision Cleared and the upside-down Enemy Missing, or onto the centre to make it the Alt + click ping. Click a ping to preview it. **Reset to default** brings back League's layout.
- **Trigger key:** Alt, Ctrl, Shift, Win, Caps Lock, Mouse 4, Mouse 5 or any other key (on a Mac: Option, Control, Shift, Command, Mouse 4, Mouse 5 or any other key). On Windows, a custom key reaches other apps immediately, including repeats while held. Its normal action can also happen when opening a wheel. On macOS and Linux, a custom key types on release and holding it alone doesn't repeat.
- **Alt + click places a ping:** off by default, so ordinary Alt + click shortcuts keep working. The ping is the one in the centre of the wheel editor (Generic unless you change it).
- **Emotes:** the emote key (Ctrl by default, or off), **Ctrl + click places an emote** (off by default), the size of League's emotes and, apart from it, of custom emotes and the emote wheel, which you edit like the ping wheel. **Add image…**, or dropping a file on the list, adds your own images: PNG, JPG, GIF or WebP, up to 24. Animated ones play on your screen only. The speaker on one of your images gives it a sound (MP3, OGG or WAV, up to 1 MB and 5 seconds), which plays on your computer only.
- **Room:** your name and tag colour, **Mute room** (keep sending, but hide everyone else's pings, emotes and text), how friends' text appears (in the chat window, at the spot they pointed at, or scrolling across the top as 弹幕), how long the chat window stays up, the **text shortcut** (Ctrl + Enter by default) and the **room panel key** (Tab by default). The panel key always reaches other apps; the text shortcut does too, except while you are in a room.
- **Launch at Windows startup** (**Open at login** on a Mac): starts hidden in the tray or menu bar.
- **Language:** follows the system display language, or pick English, 简体中文 or 繁體中文. Taiwan, Hong Kong and Macao get 繁體中文, with emote names from League's Taiwan client.

Settings are saved in `%APPDATA%\lolPing\settings.json` on Windows and `~/Library/Application Support/lolPing/settings.json` on a Mac.

## Updates

lolPing checks GitHub for a new version 10 seconds after it starts, then every 6 hours. When there is one, you get a notice on screen, and the tray menu and **Settings → App → About** offer **Update**. It asks first: nothing downloads until you click.

- **Windows:** one click downloads the installer, verifies it, installs it silently into the same folder and restarts lolPing. The settings window opens after the restart.
- **Mac:** lolPing downloads the disk image to your Downloads folder, verifies it, explains what to do, opens it, and quits. Drag lolPing into Applications, choose **Replace**, open it, and allow Accessibility again.
- **Check for updates** in the tray menu, or in **Settings → App → About**, checks right away. From the tray, the result (up to date, or what went wrong) appears as a notice on screen.
- **Check for updates automatically** (Settings → App, on by default) controls the scheduled checks. With it off, lolPing contacts GitHub only when you click **Check for updates** or **Update**.
- **Privacy:** a check tells GitHub your IP address and lolPing's version, nothing else.

## Ping with friends (rooms)

Join a room and everyone in it sees your pings on their own screen, at the same spot (scaled to their resolution), with your name under them. Their pings show up on yours. It works between Windows and Mac.

1. One person opens **Settings → Room** (or the tray menu → **Room**) and clicks **Create room**.
2. They copy the code, such as `PING-7KQ4M-2HXTR`, and send it to friends.
3. Each friend copies it and clicks **Join from clipboard** in the tray menu, or pastes it into the Room page and clicks **Join**.

- **Same network:** the first time, Windows asks whether lolPing may use the network: allow it, and set your Wi‑Fi to **Private** (Windows blocks it on Public networks). A Mac asks to find devices on the local network.
- **Different networks:** with **Allow internet connections** on (the default), friends anywhere join with the same code. Their pings travel through free public [Nostr](https://nostr.com) relays and take a moment longer than on a local network, which is still used whenever it works. Virtual LANs such as ZeroTier or Radmin VPN work too, and Tailscale users simply connect over the internet.
- A ping lands on the display with the same number (1 is the primary display), or on display 1.
- **Emotes** travel like pings: friends see yours on their own screen with your name under it. Your own images reach friends as a still picture: a small one first, then a sharper one of up to 512 px, which over the internet can take a minute or two for a whole wheel. Animations and sounds stay on your computer. Friends on older versions only get the small picture. Friends' images are kept in a small cache on your computer. **Show friends' custom emotes** in Settings → Room turns this off both ways: nothing is sent or fetched, and friends' images show as "?". Friends on v0.4 or older don't see emotes, and the Room page says so under their names. Friends on older versions may not see newer message types.
- **Text:** press **Ctrl + Enter** (**Control + Return** on a Mac) to open the chat window, type up to 120 characters and press **Enter**. The box keeps the keyboard, so you can send several lines. **Esc** or **Enter** on an empty box leaves the box but keeps the keyboard in the window: **Enter** goes back in, and a second **Esc** closes the window and gives the keyboard back to the game. A click outside gives it back too, and the window stays up until it hides by itself. Friends see the line with your name in their chat window, at the spot where your pointer was, or scrolling across the top of their screen, as they chose in Settings → Room. You see it too.
- **Chat window:** it shows this session's lines and stays hidden until a line comes in or you press the text shortcut. Drag its title bar to move it and its edges to resize it; it opens there next time. It hides by itself 8 seconds after the last line (Settings → Room changes this), but not while your pointer is on it or you are typing in it. **×** hides it at once. `/ff`, `/noff` and `/ready` work as in League's chat and are not sent as text. `/mute <name>` mutes that member for this session, and typing it again unmutes them, like the Mute button; `/mute all` does the same for everyone else in the room; only you see the note it leaves in the log. `/w <name> <message>` whispers one member and `/r <message>` answers the last member who whispered you, as in League. Whispers show in violet in the chat window, which comes up for one whatever the text style, and only the two of you see them; a member on an older lolPing, or with chat off, can't get one. The category chips in the room panel’s History tab show or hide text, pings, scoreboard lines, votes and whispers. Your choices are saved and apply to both History and the chat window. Hidden lines stay in the log and never bring up chat; command notes always show. **Tab** completes a command from its start (`/re` → `/ready`), after `/mute ` `all` or a member's name, `all` first, and after `/w ` a member's name; pressing it again cycles through the ones that fit, and **Shift + Tab** goes back.
- **Votes:** `/ff` or the **Surrender** button on the panel starts a surrender vote. It passes when 70% of the people in the room say yes (4 of 5), and ends early once the result is clear. **Ready check** needs everyone to accept. **Kick** (the button on a person's row) removes someone when more than half of the others say yes. Votes last 60 seconds, a ready check 15. A missing answer counts as no. Answer a surrender or kick vote with the ✓ and ✗ at the right edge of your screen, and a ready check with Accept or Decline in the centre, which plays League's ready check sounds at your ping volume; they take clicks without taking focus from your game or app.
- **Kick is best effort:** every app counts the votes itself, so a lost packet can leave someone in a room that others have left. A kicked person can join again by typing the room code again; to keep someone out, leave and create a new room.
- **Room panel:** hold **Tab** for half a second (Settings → Room changes how long) to see everyone in the room, with their tag colour, whether they are on, paused, muted or can't see text and votes, and whether they are on your network or the internet. Click a name to post "<name> - Alive", as on League's scoreboard. The speaker button mutes one person. The **History** tab lists this session's text, pings and vote results, up to 500 lines, and is cleared when you leave. Your pings and other members' pings also appear as League's chat sentences, except Generic pings and emotes. They bring up chat only with the Chat window text style; Spot and Scrolling text only keep them in the log. Every line in the chat window and History starts with your local time as `[HH:MM:SS]` (24-hour clock).
- **Chat sound:** off by default; enable Chat and scoreboard sounds in Settings → Sound. New visible typed messages, whispers and scoreboard reports, yours and friends’, share League’s team-chat cue at the global volume. Hidden categories and Mute all sounds silence it. Opening history or changing filters does not replay it. Pings and votes keep their own sounds; command notes get no extra chat cue.
- **Summoner spell settings (Windows):** Settings → Summoner spells sits below Emotes and has its own switch, off by default. D/F choices and local cast sounds stay visible but grey out while it is off. D defaults to Heal and F to Flash. Both icon slots share one spell grid, with checkmarks on the selected spells. Picking the other key’s spell swaps D and F. Rooms must be enabled. Bare D/F presses now update local cooldowns while in a room, including while typing; held-key repeats do not cast again. Room peers now receive your spell choices and cooldown end times. The room panel shows both icons, a cooldown sweep and seconds; Smite shows charges. Click an icon to post its state in the Scoreboard category, or right-click your own to reset that slot. Casting does not post chat. Cast sounds play only on your machine and follow the volume, Mute all sounds and the summoner sound switch.
- **Tab and other apps:** the app you are in still gets each press of Tab, so a game's own scoreboard and an editor's Tab keep working; only the repeats of a held Tab are kept from it, so nothing keeps moving under the panel. The panel doesn't show over a fullscreen game while **Pause in fullscreen apps** is on (Windows), and Alt + Tab, Ctrl + Tab and Shift + Tab never show it. You can pick another panel key or turn the panel off in Settings → Room and Settings → Switches.
- **Mute room**, muting one person, and an **Incoming ping, emote and text limit** (up to Unlimited, counted together) keep the spam under control. Pausing lolPing with the shortcut pauses all room content too.
- A room holds up to 16 people. To remove someone, start a kick vote, or leave and create a new room.
- **Privacy:** When summoner spells are enabled on Windows, lolPing observes bare D/F in a room, including while typing, and lets the keys pass through. Your spell choices and cooldown end times are shared with room members. Pings, emotes, text, votes, spell state, your emote images and names are end-to-end encrypted with a key made from the room code, and text and votes use no new network hosts. People on your network can see your local IP address. With internet connections on, public relays see your IP address, an anonymous room ID and when you send, but never your content, images or name. A whisper is also encrypted for its one recipient: the other members can't read it or tell who sent it or to whom. On your local network it goes only to them; over the relays it goes under a key made for that one message, so the others see only that some whisper went by. Turn **Allow internet connections** off to stay on your local network.

## AI teammate

Ping something on your screen with the ask wheel and an AI teammate answers at that spot: a short line, its own pings on what it means, and a card with the full answer. It can also do the thing you pinged, after asking you. It uses a model you have a key for, a local model, or a coding agent on your computer. It is off until you turn it on in **Settings → Switches**, and works on Windows and macOS (not on Linux yet).

1. Turn on **AI teammate** in Settings → Switches. A short card sets the ask key and who answers.
2. **Add profile** in Settings → Teammate: pick a provider, paste your key, **Check key** (it lists the models, without using any tokens) and choose a model. The model has to read images. Or pick a coding agent such as Claude Code.
3. Hold **Win** (⌘ on a Mac), drag, and let go on a ping over what you're asking about.

Each ping asks for something. You can rename each one, change what it asks for, or switch it off in Settings → Teammate → Intents.

| Ping | Asks |
| --- | --- |
| Enemy Missing (?) | **Explain** what this is or means |
| Push | **Keep going**: continue the thread at the new spot |
| Danger | **What's wrong**: errors, typos, wrong numbers, risky terms, scams |
| Assist Me | **Show me how**, step by step, without changing anything |
| On My Way | **Do it**: write the reply, fill the form, or with an agent edit the code |
| Need Vision | **Look it up**: background, definitions, sources |
| All In | **Whole picture**: a summary of the whole page or file |
| Enemy Vision | **Grab** text, a table or a date into the clipboard or your calendar |
| Vision Cleared | **Polish** the text there, ready to replace it |
| Upside-down Missing (¿) | **Translate** it |
| Bait | **Save for later** in history |

- **In your own words:** Win + click opens a box at the spot for a typed question. Double-tapping the ask key opens the same box at the pointer. On a Mac, double-tapping ⌘ is on and ⌘ + click is off by default; on Windows it's the other way round. Both are in Settings → Teammate → Ask key.
- **Several spots:** keep the ask key held and ping up to 4 spots on one screen, for example three prices to compare. They go as one ask when you let go.
- **Answers:** a line by the spot, the teammate's pings on what it means, and **More** for the card. Reply in the card, or ping Push at a new spot, to continue. When you scroll, move the window or switch apps, the teammate's pings fade, since what they pointed at has moved.
- **Same key:** the ask key can be the ping key (**Same as the ping key**). Your pings then go to the teammate only, not to friends in a room.
- **Doing things:** copy happens at once. Paste, replace, a calendar event and opening a link ask first on a card: **Allow once**, **Always allow** or **Decline**. A form fill always shows a preview of every field first, never fills passwords, card numbers or ID numbers, and never submits. Paste waits until your hands are off the mouse and keyboard, and puts your clipboard back after. **Always allowed** in Settings lists what you allowed for good, each with Remove.
- **Profiles:** Anthropic, OpenAI, Google Gemini, DeepSeek, Qwen, Kimi, GLM, Doubao, MiniMax, Mistral, xAI, OpenRouter, Ollama, LM Studio, or any OpenAI-compatible address. **App rules** send asks from one app to one profile, and a **Whole picture profile** can take the long answers.
- **Coding agents:** Claude Code and DeepSeek Harness are tested. Codex, Gemini CLI, Qwen Code, Copilot CLI, Cursor CLI, opencode, Kimi Code, Auggie, Goose, Droid, Qoder CLI and Kiro CLI are included but not tested yet. An agent runs in its project folder, a fixed one or the one open in your editor. lolPing asks you before Claude Code edits a file or runs a command; other agents follow their own approval settings. **Suggest rules for my editors** sends Do it and What's wrong from VS Code, Cursor and JetBrains IDEs to the agent. **Open in <agent>** in History continues an agent's session in a terminal.
- **Agents ping you:** with **Let agents ping me** on, a coding agent you run yourself (in a terminal or an editor) can draw a ping or say a line near your pointer while it works. **Connect an app** copies the snippet for Claude Code, Claude Desktop, Codex, Cursor, VS Code, Windsurf, Zed, JetBrains IDEs and others; lolPing never edits their files.
- **Your instructions:** a text box in Settings → Teammate sent with every ask, for example your tone, language, and the name and details to use in forms and replies.
- **History:** asks and answers are kept on your computer, encrypted, for 30 days (up to 500 threads). Pause, clear or open it in Settings → Teammate. **Usage this month** shows the tokens your providers reported.
- **Privacy:** nothing is captured until you ask. An ask sends a picture of the display under the spot, a closer view around it, the app and window title, what the teammate reads, the thread so far and Your instructions to the provider of the profile, and to no one else. **What the teammate reads** sets which of these it may read: text and buttons on screen, selected text and the focused field, the file behind the window (for Whole picture), and PDFs you view in the browser (off by default; the PDF is then downloaded once from its address, without your cookies). A coding agent gets the same through a local connection that has no network port, and sends it to its own provider. Keys, Your instructions and history stay on your computer, encrypted by the system. lolPing contacts no hosts of its own for this: only the providers you set up, and whatever an agent reaches.
- On a Mac the teammate needs **Screen Recording** as well as Accessibility. The settings window walks you through it.

## Known limitations

- The wheel can't open over windows running as administrator, such as Task Manager. Windows hides their input from normal apps.
- Exclusive-fullscreen games draw above the overlay.
- Sharing a single window doesn't include the pings. Share your entire screen instead.
- While you are in a room, Ctrl + Enter opens the chat window instead of reaching the app underneath. Change the shortcut, or turn chat off, in Settings → Room and Settings → Switches.
- While lolPing is on, Ctrl + drag opens the emote wheel instead of copying files or text. Pick another emote key, or turn it off, in Settings → Emotes.
- The AI teammate isn't available on Linux yet. It can't paste into windows running as administrator, and it can't fill form fields that an app hides from accessibility tools.
- On a Mac, the wheel can't open while a secure screen is showing, such as the login window or a password prompt, and Accessibility has to be allowed again after each update.

## Build from source

You need Node 22.12 or later, plus:

- **Windows:** Windows 11 and Visual Studio 2022 or later with the "Desktop development with C++" workload.
- **macOS:** an Apple Silicon Mac with the Xcode Command Line Tools (`xcode-select --install`). Allow Accessibility for the app that runs `npm run dev` (for example Terminal) so the helper can read input.

```bash
npm install
npx install-electron
npm run build:helper
npm run dev
```

`npx install-electron` downloads the Electron binary that `npm run dev` needs.

| Command | What it does |
| --- | --- |
| `npm test` | TypeScript tests, including a protocol test that runs the real helper in `--simulate` mode |
| `npm run test:helper` | Builds the helper and runs its C++ tests |
| `npm run typecheck` | Type-checks everything |
| `npm run dist` | Builds the Windows installer into `release/` |
| `npm run dist:mac` | Builds the Mac disk image into `release/` (on a Mac) |
| `npm run dev:site` | Serves a browser demo of the wheel (`site/`) |
| `npm run media` | Re-records `docs/media/demo.gif` and `docs/media/og.png` from that demo (needs ffmpeg) |
| `node tools/room-peer/run.mjs <code>` | Joins a room as a fake member that pings at random, to try rooms with one computer; `--relay` joins through the relays and `--emotes` also sends emotes (see [`tools/room-peer`](tools/room-peer)) |
| `node tools/relay-probe/run.mjs` | Tests which public Nostr relays can carry rooms; it chose the list in `src/main/relays.ts` (see [`tools/relay-probe`](tools/relay-probe)) |

### Windows Rust desktop pilot

This is a memory experiment, not a replacement for the full app. It runs the existing wheel renderer and C++ input helper
inside either Tauri or a small Electron host. The Rust host supports settings, drag/click pings, the emote wheel,
previews, importing/removing custom images, animations and sounds, and LAN/Nostr rooms with ping and emote sharing.
Room chat, recipient-only whispers, votes, the room panel, summoner spells and Windows login startup are connected.
Installed Rust builds support their own checked updates; the teammate stays disabled.
Monitor, resolution and scale changes rebuild overlays automatically. Real display changes still need manual testing. macOS and Linux are not part
of this experiment.

Install the Rust MSVC toolchain and WebView2 Runtime as well as the Windows build tools above, then run:

```powershell
npm run build:helper
npm run build:pilot
cargo build --release --manifest-path native/desktop-pilot/Cargo.toml
./tools/run-desktop-pilot.ps1 -Runtime tauri
```

Quit the normal app before testing real gestures. The runner refuses to start a second input helper.
To build a local Windows installer, run `node tools/package-desktop-pilot.mjs`. It needs local NSIS 3
(`LOLPING_MAKENSIS` can point to `makensis.exe`) and writes the installer plus update manifest to
`out/desktop-pilot/package`. It builds clean defaults and packages only the Rust host, input helper and license.
The per-user install, Start menu link and uninstall entry are separate from Electron. WebView2 must already be installed;
the installer does not download it. Uninstall keeps profile data and unrelated files. No version is published by this command.

Before switching, turn off startup in Electron and quit it, then install and launch the Rust pilot. Its first settings
import leaves Rust startup off. To return, turn off Rust startup, quit it and reopen Electron. Each profile keeps its own
edits; the original assets stay read-only. Normal installed launches use the helper beside the executable.
Updates use only this fork's compatible Rust release assets, with manifest, size and SHA-256 checks. Nothing installs
until you click Update. Source/portable builds hide update controls. The Electron release workflow does not publish
Rust artifacts; a maintainer must review and upload them separately. These local installers are unsigned.
From v1.0.2, run `node tools/prepare-desktop-release.mjs` after packaging to check the Rust manifest and installer.
Publish both files under `desktop-pilot-v<version>` and set the release as Latest. Electron compatibility metadata is
no longer included; old Electron clients must switch to Rust manually.
`node tools/test-desktop-update.mjs` tests installation, tamper/redirect rejection, verified upgrade, bundled launch and
uninstall in an isolated workspace directory, without changing the real install or startup entries. Public delivery,
SmartScreen, real login and a production upgrade still need manual checks.

The tray menu quits the pilot. `-Runtime electron` runs the same renderer in the control host. `-Simulate` starts the helper without global
hooks, so either pilot can be measured while the normal app stays open. `-Seconds 40` exits automatically.
`-Demo -Seconds 60` shows a wheel for thirty seconds and releases a ping without OS input.
`-Settings -Simulate` opens the existing settings interface without global hooks. The tray's Settings item opens it
later. Closing settings destroys that WebView. `-Smoke -Seconds 40` checks a settings save/read/restore, runtime pause,
and previews using a separate test folder under `out/desktop-pilot`. It also encodes a real PNG into a linked still/HD
pair, imports it, attaches and removes a sound, changes its effect, and checks wheel repair and file removal.
`-DisplaySmoke` checks synthetic monitor changes in real WebViews. After building the release host,
`node tools/test-desktop-rooms.mjs` checks rooms against original TypeScript peers on loopback, including relay reconnects
and custom still/HD transfers. Both tests use simulated input and isolated settings; neither contacts public relays.
Add `--chat` to check the shared chat page, Ctrl+Enter, Enter/Escape, Tab completion, remembered size and private-message
identity protection against original peers. Add `--panel` to check the roster, vote widgets, spell cooldowns, history
filters and original peer vote/spell interoperability. Physical key pass-through, fullscreen focus and sound still need manual checks.
In a room, the existing text shortcut opens the chat window for typing;
received lines show it without taking focus. The window remembers its bounds and follows the saved auto-hide time.
Room text, ping history, notification sounds, `/mute`, `/w` and `/r` use the existing settings and wording. Real foreground
restoration, IME input, dragging and audible output still need manual checks.

At first launch the Rust host reads the normal app's settings without changing them.
Startup uses a separate Windows login entry and starts quietly in the tray. The first import
leaves startup off; enable it explicitly in the pilot. Moving the executable requires enabling startup again. Simulation
hides the startup control. `node tools/test-desktop-startup.mjs` tests registration in a temporary registry location and
checks hidden launch, without changing the real login entries. Actual sign-out/login still needs a manual check.

Subsequent edits are saved through
a temporary file into `%APPDATA%/com.lolping.desktop-pilot/settings.json`; the normal app keeps its own settings. Changes
reach every overlay and the helper immediately, without rebuilding. Existing custom images are served read-only from
the normal app's emote folder. New files and sound overrides stay in the Rust data folder; removing an inherited emote
only removes it from the Rust list. Local sound overrides also hide the original sound when cleared. Uploads use raw
binary packets, and Rust checks sizes, image dimensions, HD links and content hashes again before writing. File writes
are rolled back if another file or the settings save fails. Reads accept bounded, hash-only paths for current entries
and verified received stills. Friends' stills use a memory cache capped at 400 files and 14 MiB and are fetched again
after restart. Animation and sound files are never shared.
While in a room, the pilot uses the same LAN port and six Nostr relays as the normal app, with the same room encryption.
Rejoin follows the existing setting; leaving closes the connections, and disabling internet leaves only LAN.
The room privacy notes above also apply to the pilot. No new relay hosts are added. The About
page opens this fork's GitHub page only on request. Development downloads Rust crates, and the installed WebView2 Runtime
is managed separately from the app.

`./tools/measure-desktop-pilot.ps1` runs both hosts in simulation mode, waits for renderer readiness, warms assets for
eight seconds and takes ten valid samples of each process tree, including the helper and browser subprocesses.
Valid samples are spaced one second apart; unavailable or incomplete counters are retried.
Results go to `out/desktop-pilot/memory-samples.json`. Private working set measures resident private memory; private bytes
measure committed private memory. Total working set can count shared pages more than once. These results compare the
same limited workload, not full-app feature parity, GPU use, gesture latency or power consumption.

### Releasing

Bump `version` in `package.json`, commit, then push a matching tag such as `v0.2.0`. The Release workflow creates the GitHub release as a draft. The Windows job attaches the installer, `latest.yml` and the installer's `.blockmap`, and the Mac job attaches the disk image. electron-updater needs both `latest.yml` and the `.blockmap` to update installed copies. A last job publishes the release once everything is attached.

## How it works

- **Input:** [`native/hook-helper`](native/hook-helper) is a small C++ process that owns the low-level mouse and keyboard hooks on Windows, or an event tap on macOS. It swallows the Alt + drag so the app underneath never sees it, and talks to Electron in JSON lines over stdin and stdout.
- **Display:** Electron draws the wheel and pings in one transparent, click-through, always-on-top window per monitor ([`src/renderer/overlay`](src/renderer/overlay)), and plays the sounds through Web Audio.
- **Rooms:** [`src/main/roomManager.ts`](src/main/roomManager.ts) keeps the room's members and encrypts every message (AES-256-GCM, key from scrypt over the room code). [`src/main/lanTransport.ts`](src/main/lanTransport.ts) carries the encrypted packets over UDP on the local network, and [`src/main/relayTransport.ts`](src/main/relayTransport.ts) through public Nostr relays as ephemeral events.
- **Updates:** [`src/main/updater.ts`](src/main/updater.ts) runs the schedule and the state the tray and settings show. [`src/main/updateWin.ts`](src/main/updateWin.ts) updates through electron-updater and the `latest.yml` on the release, and [`src/main/updateMac.ts`](src/main/updateMac.ts) reads the GitHub releases API and checks the disk image against its SHA-256.
- **AI teammate:** [`src/main/teammate`](src/main/teammate) runs the asks. A second native process, the context helper (`native/hook-helper/src/context_*`), captures the screen, reads text and form fields through UI Automation or the Accessibility API, and pastes, so none of that runs next to the input hooks. Models are called with plain `fetch` (OpenAI-compatible and Anthropic APIs); coding agents reach lolPing through a stdio MCP server ([`src/main/mcp`](src/main/mcp)) over a local pipe or socket.
- **Settings:** a Fluent UI window ([`src/renderer/settings`](src/renderer/settings)) with Mica on Windows, restyled like System Settings on macOS.
- **Demo page:** [`site`](site) runs the same overlay code in the browser, with a small input shim in place of the helper. The README GIF is recorded from it.
- **Design notes:** [docs/design.md](docs/design.md) covers the protocol, the input state machine and the multi-monitor maths. [docs/design-macos.md](docs/design-macos.md) covers the Mac port.

## Contributing

Pull requests and ideas are welcome. Before you start:

- Read [AGENTS.md](AGENTS.md): the layout, the behaviour every change keeps, and the code, test and commit conventions. If you use an AI tool, give it that file too. Claude Code reads it through `CLAUDE.md`, and most other agents read `AGENTS.md` on their own.
- Title the pull request in [Conventional Commits](https://www.conventionalcommits.org/) style, such as `fix(helper): keep clicks in order after a cancelled wheel`. Pull requests are squash-merged, so the title becomes the commit on `main`.
- Keep one change per pull request and fill in the template. CI has to pass on Windows and macOS before anything merges.
- For bigger ideas, open an issue or a [discussion](https://github.com/darrenprx/lolPing/discussions) first, so we can agree on the approach before you write it.

## Ping assets

The summoner spell icons in `assets/summoners` are original CommunityDragon PNGs from League patch 16.21, downloaded by `tools/extract-assets/extract_assets.py --summoner-icons`. Their WAV sounds come from Riot’s `Common.wad.client` through the existing WAD/BNK decoder, vgmstream and FFmpeg. Downloads run only when a developer extracts assets, not while the app runs.

The icons in `assets/textures` and the sounds in `assets/sounds` come from a local League of Legends install. [`tools/extract-assets`](tools/extract-assets) explains how to extract them again after a patch. The emote animations, icons and sounds in `assets/emotes` are © Riot Games too, and `tools/extract-assets --emotes` bakes them from the same install.

## License

The code is under the [MIT license](LICENSE). The ping and emote icons, animations and sounds are © Riot Games and aren't covered by it. If you represent Riot Games and want something removed, please open an issue.

lolPing isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
