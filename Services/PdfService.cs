using DinkToPdf;
using DinkToPdf.Contracts;

public class PdfService : IPdfService
{
    private readonly IConverter _converter;

    public PdfService(IConverter converter)
    {
        _converter = converter;
    }

    public byte[] GeneratePdf(string htmlContent)
    {
        var pdfDocument = new HtmlToPdfDocument()
        {
            GlobalSettings = new GlobalSettings
            {
                ColorMode = ColorMode.Color,
                Orientation = Orientation.Portrait,
                PaperSize = PaperKind.A4,
                Margins = new MarginSettings { Top = 10, Bottom = 10 },
            }
        };

        // Add an ObjectSettings instance to the document's Objects collection
        pdfDocument.Objects.Add(new ObjectSettings
        {
            PagesCount = true,
            HtmlContent = htmlContent, // The HTML content for the page
            WebSettings = { DefaultEncoding = "utf-8" },
            HeaderSettings = { FontSize = 9, Right = "[page] of [toPage]", Line = true },
            FooterSettings = { FontSize = 9, Center = "Generated PDF" }
        });

        return _converter.Convert(pdfDocument);
    }

    public byte[] GeneratePdfFromUrl(string pageUrl)
    {
        throw new NotImplementedException();
    }
}
