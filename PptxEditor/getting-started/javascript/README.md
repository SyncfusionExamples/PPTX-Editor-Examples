# Syncfusion EJ2 PPTX Editor QuickStart

A JavaScript and Webpack sample application that demonstrates the Syncfusion EJ2 PPTX Editor SDK. It allows users to open, view, and edit PowerPoint presentations directly in the browser.

The sample loads `Sample.pptx` from the Syncfusion CDN by default.

## Features

- Browser-based viewing and editing of `.pptx`, `.pptm`, `.potx`,`.potm` presentations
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
- Export to `.pptx`, `.pptm`, `.potx`,`.potm` formats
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
  app/app.js                 PPTX Editor initialization
  index.html                 Application host element
  styles/styles.css          Syncfusion theme import
  resources/                 Static resources such as the favicon
  response.md                PPTX Editor feature overview
e2e/                         End-to-end test configuration and specs
webpack.config.js            Webpack and development-server configuration
```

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

- [Syncfusion PPTX Editor documentation](https://help.syncfusion.com/)
- [Syncfusion PPTX Editor demos](https://ej2.syncfusion.com/)
- [NPM package: @syncfusion/ej2-pptxeditor](https://www.npmjs.com/package/@syncfusion/ej2-pptxeditor)