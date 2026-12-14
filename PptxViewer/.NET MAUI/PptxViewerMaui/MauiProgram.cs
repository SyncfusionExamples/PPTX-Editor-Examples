using Syncfusion.Maui.Core.Hosting;

namespace PptxViewerMaui;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        // Paste your Community / trial licence key here (validated offline, no internet needed).
        Syncfusion.Licensing.SyncfusionLicenseProvider.RegisterLicense("YOUR_LICENSE_KEY");

        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .ConfigureSyncfusionCore();
        return builder.Build();
    }
}
