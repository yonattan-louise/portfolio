# Yonattan Louise — Engineering Portfolio

Static portfolio covering product leadership, software engineering and applied AI.

**Website:** https://yonattan-louise.github.io/portfolio/

## Repository structure

```text
index.html               Landing page
projects/                Individual project case studies
assets/
    css/                 Shared styles and project-specific styles
    js/                  Theme, navigation and interactive demonstrations
    images/
        profile/         Profile photograph
        projects/        Project illustrations
    documents/
        resumes/         Downloadable CVs
        certificates/    Credential documents
```

## Local development

No dependencies or build step are required. From the repository root, run:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. Test both themes and the interactive AGV and Zephyr demonstrations.

## Deployment

GitHub Pages serves the repository root from the configured publishing branch. Keep `index.html` at the root and preserve relative asset paths. Project URLs now use `projects/<project-name>.html`.

Review the CVs and credential documents before publishing personal information. ADAS, Voice Assistant and FastSLAM case studies are still in development.
