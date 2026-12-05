# Project Demos

Five interactive walkthroughs that show how the apps work using fictional records and sample devices. The browser runs each simulation without credentials, a database, or calls to real services.

| Project | Try this workflow |
| --- | --- |
| Clipvault | Send text from a Windows clipboard to an Android inbox |
| Jarvis | Turn a sample voice request into a reminder |
| DevCon | Compare a pairing code, then transfer a sample file |
| MayorShield | Triage a fictional municipal request and review a draft response |
| CareRelay | Select which documents to include in a sample insurance claim |

[Open the live showcase](https://project-workflow-demos.vercel.app/)

## Preview on your machine

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the showcase](http://127.0.0.1:8000/). Use the project tabs to move between demos. The URL fragment identifies each demo, so you can share a direct link.

## Edit a demo

- `demo.js` defines the sample inputs, actions, and messages.
- `index.html` contains the showcase structure and controls.
- `style.css` covers the responsive layout and animation, including reduced-motion preferences.
- `vercel.json` restricts the site to same-origin assets and blocks outgoing connections.

Deploy the repository root as a static Vercel project. Keep fixtures fictional and leave integrations, environment variables, and API routes out of the showcase.
