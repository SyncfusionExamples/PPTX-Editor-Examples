# Syncfusion EJ2 PPTX Editor QuickStart

A TypeScript and Webpack sample application that demonstrates the Syncfusion EJ2 PPTX Editor SDK. It allows users to open, view, and edit PowerPoint presentations directly in the browser.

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

## Getting Started

Clone the `ej2-quickstart` repository and navigate to the project directory:

```bash
git clone https://github.com/syncfusion/ej2-quickstart.git quickstart
cd quickstart
```

## Installing

The required Syncfusion Essential JS 2 packages are configured in the `package.json` file.

Install the project dependencies:

```bash
npm install
```

## Running

The application uses Webpack and `webpack-dev-server` for development.

To start the application, run:

```bash
npm run start
```

The application will open in your default browser.

## Testing

The project includes end-to-end tests written in Jasmine and executed using Protractor.

Before running tests, update WebDriver:

```bash
npm run update-webdriver
```

Start the application in a separate terminal:

```bash
npm run serve
```

Run the tests:

```bash
npm run test
```

> **Note:** Protractor uses the Selenium Standalone Server, which requires the Java Development Kit (JDK) to be installed locally.

## Resources

- [Syncfusion Documentation](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview)
- [Syncfusion EJ2 Demos](https://document.syncfusion.com/#/pptx-editor-sdk)
- [Syncfusion EJ2 PPTX Editor NPM Package](https://www.npmjs.com/package/@syncfusion/ej2-pptxeditor)
