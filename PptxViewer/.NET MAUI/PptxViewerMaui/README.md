# PptxViewerMaui (.NET 10: iOS + Windows)

Minimal .NET MAUI app: pick a .pptx, convert it to PDF on the device with the
Syncfusion Presentation library, and show it in the Syncfusion MAUI PDF Viewer. No server.

Targets: net10.0-ios and net10.0-windows10.0.19041.0 (Windows target is added only when building on Windows).

1. Install the .NET 10 SDK and the MAUI workload (`dotnet workload install maui`).
   - Windows: build/run the Windows app directly (`dotnet build -f net10.0-windows10.0.19041.0`), or use Visual Studio 2026.
   - iOS: needs a Mac (or a Windows machine paired to a Mac) with Xcode.
2. Put your Syncfusion licence key in `MauiProgram.cs`.
3. Pin the four Syncfusion package versions in the .csproj to the same version (one that supports net10.0).
4. Run, tap "Open PowerPoint (.pptx)", pick a file.

View-only: no PPTX editing. The Windows build runs unpackaged (plain .exe).
