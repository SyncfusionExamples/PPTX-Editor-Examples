# Syncfusion EJ2 PPTX Editor QuickStart

A TypeScript and Webpack sample application that demonstrates the Syncfusion EJ2 PPTX Editor SDK. It opens a PowerPoint presentation in the browser and provides a familiar slide-viewing experience.

The sample loads `Sample.pptx` from the Syncfusion CDN by default.

## Features

- Browser-based viewing for `.pptx` presentations
- Thumbnail and keyboard navigation
- Mouse and touch interaction
- Slide zoom and magnification
- Full-screen slideshow mode
- Speaker notes
- Printing
- Export to `.pptx`
- High-fidelity rendering for text, images, shapes, tables, charts, and other presentation elements
- Slide virtualization for large presentations

## Prerequisites

- Node.js
- npm
- A modern web browser

## Quick Start

1. Clone the repository:

   ```bash
   git clone https://github.com/SyncfusionExamples/ej2-quickstart-webpack.git
   cd ej2-quickstart-webpack
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open `http://localhost:4000` if it does not open automatically.

## Load a Presentation

Set `documentPath` in `src/app/app.ts` to a local or hosted `.pptx` URL:

```typescript
let editor: PptxEditor = new PptxEditor({
  documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});

editor.appendTo('#pptxEditor');
```

The injected modules in `src/app/app.ts` enable the toolbar, thumbnails, magnification, navigation, printing, and slideshow features.

## Available Commands

| Command | Description |
| --- | --- |
| `npm start` | Start the Webpack development server on port 4000 |
| `npm run build` | Create a production bundle in `dist` |
| `npm run serve` | Serve the application for end-to-end tests |
| `npm run update-webdriver` | Update the WebDriver used by the test setup |
| `npm run test` | Run the Jasmine end-to-end tests |

## Project Structure

```text
src/
  app/app.ts       PPTX Editor initialization
  index.html       Application host element
  styles/styles.css Syncfusion theme import
  resources/       Static resources such as the favicon
  response.md      PPTX Editor feature overview
e2e/               End-to-end test configuration and specs
webpack.config.js  Webpack and development-server configuration
```

## Current Editing Status

The current SDK primarily supports presentation viewing capabilities. Full editing functionality is under active development and is planned for the 2026 Volume 4 main release, scheduled for December 15, 2026.

For the latest details, see the [PPTX Editor release notes](https://help.syncfusion.com/document-processing/release-notes/v35.2.12?type=all#pptx-editor).

## Testing

The project includes a Protractor and Jasmine end-to-end test setup.

Start the application in a separate terminal:

```bash
npm run serve
```

Run the tests:

```bash
npm run test
```

Before running tests for the first time, update WebDriver:

```bash
npm run update-webdriver
```

Protractor-based test execution requires Java to be available in the local environment.

## Resources

- [PPTX Editor SDK product information](https://www.syncfusion.com/pptx-editor-sdk)
- [Syncfusion PPTX Editor documentation](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview)
- [Syncfusion PPTX Editor demos](https://document.syncfusion.com/#/pptx-editor-sdk)
- [NPM package: @syncfusion/ej2-pptxeditor](https://www.npmjs.com/package/@syncfusion/ej2-pptxeditor)
