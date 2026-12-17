# Syncfusion EJ2 PPTX Editor QuickStart

A React TypeScript and Vite sample application that demonstrates the Syncfusion EJ2 PPTX Editor SDK. It allows users to open, view, and edit PowerPoint presentations directly in the browser.

## Features

- Browser-based viewing and editing of `.pptx`, `.pptm`, `.potx`, and `.potm` presentations
- Slide insertion, deletion, duplication, and reordering
- Text and paragraph formatting
- Inserting and modifying shapes, images, and tables
- Thumbnail and keyboard navigation
- Mouse and touch interaction
- Slide zoom and magnification
- Full-screen slideshow mode
- Speaker notes
- Undo and redo operations
- Printing
- Export to `.pptx`, `.pptm`, `.potx`, and `.potm` formats.
- High-fidelity rendering for text, images, shapes, tables, charts, and other presentation elements
- Slide virtualization for large presentations

## Prerequisites

- Node.js
- npm
- A modern web browser

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL displayed in the terminal.

## Building

To create a production build, run:

```bash
npm run build
```

The build artifacts will be generated in the `dist/` directory.

## Preview Production Build

To preview the production build locally, run:

```bash
npm run preview
```

## React Compiler

The React Compiler is not enabled in this template because of its impact on development and build performance.

## Expanding the ESLint Configuration

For production applications, consider enabling type-aware lint rules in the ESLint configuration.

```javascript
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

You can also install `eslint-plugin-react-x` and `eslint-plugin-react-dom` for React-specific lint rules.

```javascript
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      reactX.configs['recommended-typescript'],
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

## Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Syncfusion Documentation](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview)
- [Syncfusion EJ2 Demos](https://document.syncfusion.com/#/pptx-editor-sdk)
- [Syncfusion React PPTX Editor NPM Package](https://www.npmjs.com/package/@syncfusion/ej2-react-pptxeditor)