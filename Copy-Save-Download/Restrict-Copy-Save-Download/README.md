## React PPTX Editor - Restricted Viewer Sample

This sample demonstrates how to configure the **Syncfusion React PPTX Editor** as a restricted presentation viewer. It disables copy, text selection, printing, downloading, and the Ctrl/Cmd+C, Ctrl/Cmd+S, and Ctrl/Cmd+P keyboard shortcuts.

### Features

- Loads the sample presentation from Syncfusion's document resources.
- Disables copying through the Ribbon UI and context menu with `enableCopy={false}`.
- Disables text selection with `enableTextSelection={false}`.
- Removes the Print option from the File menu with `enablePrint={false}`.
- Removes the Export option from the File menu with `enableDownload={false}`.
- Handles Ctrl/Cmd+C, Ctrl/Cmd+S, and Ctrl/Cmd+P in the editor's `keyDown` event to prevent the built-in editor and browser actions.

> **Note:** These restrictions prevent common content extraction actions within the application, but cannot completely prevent capture. Users may still use operating system screenshot tools, screen recording software, or external devices.

---

## Prerequisites

- Node.js 18+
- React 18+
- Syncfusion React PPTX Editor package

---

## Installation

Install the required packages:

```Shell
npm install
```

---

## Configuration Options

| Property | Description |
| --- | --- |
| `enableCopy={false}` | Disables copying through the PPTX Editor Ribbon UI and context menu. |
| `enableTextSelection={false}` | Prevents users from selecting slide content. |
| `enableDownload={false}` | Removes the **File → Export** option. |
| `enablePrint={false}` | Removes the **File → Print** option. |
| `keyDown={onKeyDown}` | Handles Ctrl/Cmd+C, Ctrl/Cmd+S, and Ctrl/Cmd+P shortcuts. |

The `onKeyDown` handler sets `args.isHandled` to prevent the editor's built-in action and calls `args.event.preventDefault()` to prevent the browser's default action.

---

## Running the Sample

Start the development server:

```Shell
npm run dev
```

Open the application in your browser and verify that the presentation loads and the configured restrictions are applied.

---

## Expected Behavior

| Action | Result |
| --- | --- |
| Copy from Ribbon or context menu | Disabled |
| Text selection | Disabled |
| Export from File menu | Disabled |
| Print from File menu | Disabled |
| Ctrl/Cmd + C | Built-in editor copy action is prevented |
| Ctrl/Cmd + S | Built-in editor action and browser save action are prevented |
| Ctrl/Cmd + P | Built-in editor action and browser print action are prevented |

---

## Security Considerations

The sample restricts content interactions within the application by disabling editor commands and intercepting keyboard events. Browser-based applications cannot completely prevent content capture through operating system-level screenshot tools, screen recording software, or external devices.
