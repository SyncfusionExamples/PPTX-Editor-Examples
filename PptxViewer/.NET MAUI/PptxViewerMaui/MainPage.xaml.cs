using Syncfusion.Pdf;
using Syncfusion.Presentation;
using Syncfusion.PresentationRenderer;

namespace PptxViewerMaui;

public partial class MainPage : ContentPage
{
    public MainPage() => InitializeComponent();

    private async void OnOpenClicked(object? sender, EventArgs e)
    {
        try
        {
            var pptxType = new FilePickerFileType(new Dictionary<DevicePlatform, IEnumerable<string>>
            {
                { DevicePlatform.iOS, new[] { "org.openxmlformats.presentationml.presentation" } },
                { DevicePlatform.WinUI, new[] { ".pptx" } },
            });

            FileResult? file = await FilePicker.Default.PickAsync(new PickOptions
            {
                PickerTitle = "Select a PowerPoint file",
                FileTypes = pptxType,
            });
            if (file is null) return;

            Busy.IsRunning = true;
            OpenButton.IsEnabled = false;

            // Everything below runs on the device: PPTX -> PDF in memory, no server.
            using Stream input = await file.OpenReadAsync();
            MemoryStream pdfStream = await Task.Run(() => ConvertPptxToPdf(input));

            PdfViewer.DocumentSource = pdfStream;
        }
        catch (Exception ex)
        {
            await DisplayAlert("Error", ex.Message, "OK");
        }
        finally
        {
            Busy.IsRunning = false;
            OpenButton.IsEnabled = true;
        }
    }

    private static MemoryStream ConvertPptxToPdf(Stream pptxStream)
    {
        using IPresentation presentation = Presentation.Open(pptxStream);
        using PdfDocument pdfDocument = PresentationToPdfConverter.Convert(presentation);

        var output = new MemoryStream();
        pdfDocument.Save(output);
        output.Position = 0;
        return output;
    }
}
