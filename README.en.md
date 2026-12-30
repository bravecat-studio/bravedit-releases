# BRAVEDIT

[한국어](README.md) · [Website](https://bravedit.bravecat.studio/en/)

Your footage stays on your PC, AI does the repetitive cutting, and the final call is yours.

BRAVEDIT is a local AI video editor for Windows, made for videos built around speech, such as talks, interviews, and lectures. It is
currently in **beta**. Your video, audio, and transcripts never leave your PC.

## [Download the latest version](https://github.com/bravecat-studio/bravedit-releases/releases/latest)

- `...-setup.exe`: installer. No administrator rights needed. Install a new version over the old one to update.
- `...-portable.zip`: portable version. Unzip and run.

The app is not code-signed yet, so Windows SmartScreen may show a warning. To check your download, compare the SHA-256 listed in the
release with the result of `Get-FileHash filename`.

## Features

- Transcribes speech on your PC. Drag over words to cut them from the video
- Finds silence, filler words, and repeats, and applies only the cuts you approve
- AI commands in plain English or Korean, such as “Remove the part about the hotel”
- Subtitles from the transcript, with SRT/VTT import and export
- Suggests shorts and crops to 9:16 around faces
- Multitrack editing, unlimited undo, autosave, and previous saves

Original files are never modified. AI models are downloaded once from **AI → Install/Remove AI Models**.

The app follows your Windows display language. To change it, open **File → Settings** and choose **Display language**.

## Requirements

| | Minimum | Recommended |
|---|---|---|
| OS | Windows 10 1809 64-bit | Windows 11 64-bit |
| CPU | x64, 4 cores | 6 cores or more |
| Memory | 8GB | 16GB or more |
| Storage | 1GB for the app + about 1.2GB per hour of video | SSD with 50GB or more free |

These are provisional during the beta. **Help → Performance Test** measures the speed of your PC.

## Reporting problems

Open an [issue](https://github.com/bravecat-studio/bravedit-releases/issues/new/choose). **Issues are public.** Do not upload videos,
project files, or crash reports (`.dmp`), because they may contain personal content.

## Documents

[Privacy policy](PRIVACY.md) and [terms of use](EULA.md) (drafts, Korean only) · [Third-party notices](THIRD_PARTY_NOTICES.md) (Korean) ·
[License texts](licenses)

The source code is not public. The third-party notices list where to get the source of the bundled open-source software.
