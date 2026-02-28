# QR Code Generator

A web application that takes user inputs to generate static QR codes conforming to the ISO/IEC 18004 standard. It provides options for image scaling, margin adjustment, colors, and embedding a custom logo in the center.

> **Note**: This version has been rewritten to run completely in the browser using client-side JavaScript, specifically designed to be hosted directly on **GitHub Pages**.

## Features
- Complete client-side QR code generation (no backend required!)
- Customizable data, scale, error correction, and coloring
- Logo embedding within the QR code using HTML5 Canvas
- Zero server dependencies

## How to Host on GitHub Pages
This project is fully structural for GitHub pages. 

1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Initialize GitHub Pages site"
   git push origin main
   ```
2. On your GitHub repository page:
   - Go to **Settings** > **Pages**
   - Under **Build and deployment**, set the Source to **Deploy from a branch**.
   - Select your `main` branch and the `/ (root)` folder.
   - Click **Save**.
3. In a few minutes, your site will be live at `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/`

## Licensing
This project is open-sourced under the [MIT License](LICENSE). 

## Open Source Acknowledgments

This project relies on open-source libraries. Please find below the respective licenses of our dependencies:
- [node-qrcode](https://github.com/soldair/node-qrcode) - MIT License

Thank you to the maintainers of these projects!
