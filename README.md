# Input Search Auto-Suggest — Complete Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/input-search-auto-suggest/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the uploaded 15.17-second screen recording (540 × 960, 30 fps).

## Visible UI in the video

- Dark navy page with a thin orange rectangular frame.
- Heading: `Input Search Auto-Suggest` in light blue.
- Search field with magnifying-glass icon and placeholder `Search frameworks...`.
- Dark slate suggestion dropdown.
- Framework options visible:
  - React
  - Vue.js
  - Angular
  - Svelte
  - Next.js
- Hovered suggestion gets a lighter slate background.
- The list opens under the search field and scrolls when needed.
- Typing narrows the suggestion list; selecting an item fills the input and closes the list.

## Readable CSS extracted from the video

The following `.suggest-list` rule is clearly visible in the lower code panel. Indentation is normalized; small color swatch glyphs shown by the editor are represented as color values.

```css
.suggest-list {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  width: 100%;
  margin: 0;
  padding: 6px;
  list-style: none;
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  box-sizing: border-box;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
  max-height: 220px;
  overflow-y: auto;
  z-index: 100;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px) scale(0.98);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
```

## Functionality implemented

- Live case-insensitive filtering.
- Suggestion dropdown animation.
- Mouse hover and click selection.
- Arrow Up / Arrow Down keyboard navigation.
- Enter to select and Escape to close.
- Clear button to reset the search.
- Click outside to close.
- Empty state when there are no matches.
- Accessible combobox/listbox roles and ARIA states.

## Project structure

- `index.html` — search input and suggestion list.
- `style.css` — dark UI, dropdown styling and transition.
- `script.js` — filtering, selection, keyboard handling and dropdown state.
- `README.md` — extracted code and run instructions.

## Run locally

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or directly in a modern browser.
4. Type `Re`, `Vue`, `Next`, etc. to filter suggestions.
5. Select an item by clicking it or using arrow keys and Enter.

No npm packages or build tools are required.

## Source fidelity

The CSS `.suggest-list` declaration is transcribed from the visible code panel. The complete HTML and JavaScript are reconstructed because their full original source is not shown in the recording.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
