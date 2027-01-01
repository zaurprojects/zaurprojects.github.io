# zaurprojects.github.io

My personal portfolio site, drawn as a 3D data pipeline.

**Live:** https://zaurprojects.github.io

![Screenshot of the site](assets/img/screenshot.jpg)

## About

Each node is one part of the pipeline: me as the source, my skills as the transform step, my projects in the middle and contact as the output. Click a node to open its details, or use **View as list** for a plain one-page version.

## Built with

- Plain HTML, CSS and JavaScript, with no frameworks or libraries
- A small hand-written 3D renderer on a 2D canvas (rotation, perspective, depth sorting)
- Hosted on GitHub Pages

## Structure

```
├── index.html
└── assets/
    ├── css/style.css     styles
    ├── js/
    │   ├── content.js    node and project text, links and colors
    │   ├── scene.js      3D scene: camera, drawing, mouse control
    │   ├── panel.js      side panel for a clicked node
    │   ├── list.js       "View as list" page
    │   └── main.js       starts everything
    ├── img/              favicon, link preview, screenshot
    └── cv/               CV (PDF)
```

The node and project text lives in `assets/js/content.js`, in the `NODES` list. The page header and link-preview text are in `index.html`.

## Run locally

Open `index.html` in a browser, or start a small local server from this folder:

```
python -m http.server 8000
```

Then go to http://localhost:8000.
