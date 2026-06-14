# Holo-Garage

<a href="https://holo-garage.fly.dev" aria-label="Open Holo-Garage">
  <img src="./docs/holo-garage-preview.png" alt="Holo-Garage interactive 3D chopper anatomy preview showing the Indian Larry Grease Monkey tribute bike" width="100%" />
</a>

**Holo-Garage** is an interactive 3D chopper anatomy experience built with
React, Three.js, and Vite. It opens on an Indian Larry inspired Grease Monkey
tribute bike, then lets visitors orbit, zoom, tap parts, switch builders, start
the engine, explode the assembly, and take a guided garage-school tour.

[Open live app](https://holo-garage.fly.dev) | [Run locally](#run-locally) | [Deploy to Fly.io](#deploy-to-flyio)

> GitHub does not run WebGL apps directly inside README files, so the preview
> above is a repo-native image. Click it to launch the real 3D garage.

## What People See First

- Indian Larry Grease Monkey tribute as the default bike.
- Twisted downtube, spoked wheels, exposed mechanics, jockey shift, and red/cream paint.
- Billy Lane mode with a hollow hubless rear wheel and Psycho Billy Cadillac styling.
- Mobile-first controls with the bike visible immediately and the info sheet collapsed.

<details>
<summary><strong>Garage Controls</strong></summary>

- Drag or swipe to orbit the bike.
- Scroll, pinch, or use `+` / `-` to zoom.
- Tap a part to focus the camera and open its story.
- Use `X-Ray` to strip back paint and highlight anatomy.
- Use `Explode` to separate systems and see how the bike is built.
- Use `Start Engine` for the procedural V-twin idle.

</details>

<details>
<summary><strong>Experience Highlights</strong></summary>

- 27 clickable motorcycle parts.
- Knucklehead, Panhead, and Shovelhead engine eras.
- Indian Larry, Billy Lane, Legends, and stock builder modes.
- Procedural tank paint textures, chrome, leather, concrete, garage lighting, and neon.
- Guided Garage School flow with part quizzes.
- WebGL fallback message for unsupported browsers.

</details>

## Run Locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Vite will print the local URL, usually `http://localhost:5173`.

To test from another device on your network:

```sh
npm run dev:host
```

To test the production build locally:

```sh
npm run build
npm run preview
```

## Deploy To Fly.io

Install and sign in to Fly first:

```sh
brew install flyctl
fly auth login
```

Create the Fly app once using the checked-in `fly.toml`:

```sh
fly launch --copy-config --no-deploy
```

If `holo-garage` is not available as an app name, choose another name when Fly
asks and let it update `fly.toml`.

After that, deploy with:

```sh
npm run deploy
```

This project builds a static Vite bundle in Docker and serves it with nginx on
port `8080`, which matches `fly.toml`.

## Tech Stack

- React 19
- Three.js
- Vite
- Docker multi-stage build
- nginx static hosting
- Fly.io deployment config
