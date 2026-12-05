# Project Demos

Standalone, interactive demos for five projects. Device screens, clipboard items, captions and requests use fictional examples. The demos never request screen capture, clipboard access, or a microphone, and they make no calls to the app servers.

| Project | Demo |
| --- | --- |
| [Clipvault](https://clipvault-live-demo.vercel.app/) | Send a clipboard item, save a sample login in the illustrated vault, and share a file across Windows, Android and iPad views |
| [Jarvis](https://jarvis-live-demo.vercel.app/) | Play a sample voice command, see a reminder or meeting caption, and open a fictional resume draft |
| [DevCon](https://devcon-live-demo.vercel.app/) | Mirror a Windows sample screen onto phone and tablet, change the shared slide, transfer a file, and view a notification |
| [Strážce starosty](https://mayorshield-live-demo.vercel.app/app/) | Review flagged comments, check repeated claims, preview evidence, and simulate Act 106 replies in the original CivShield interface |
| [CareRelay](https://project-demos.vercel.app/#carerelay) | Select sample documents and watch a fictional patient-controlled claim move to review |

## Make a design change

The three device demos share the screen renderer in `demo-stage/`. Each app’s scenes live in `demos/<app>/scenario.js`. Build one and start a local preview:

```sh
node scripts/build-demo.mjs devcon
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist/devcon
```

Open [the resulting local site](http://127.0.0.1:8000/). Use `clipvault` or `jarvis` in the same commands to preview another app. For the demo directory and the CareRelay claim simulation, use `node scripts/build-index.mjs` and serve `dist/index`.

For Strážce, serve `demos/mayorshield/` directly with a static HTTP server. The demo adapter uses in-browser fixtures and the real CivShield interface.

Keep the demo deployments static and use fictional data. The Vercel projects build separately from this repository, so changes can be reviewed in branch previews.
