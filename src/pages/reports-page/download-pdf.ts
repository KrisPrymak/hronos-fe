import type { TDocumentDefinitions } from "pdfmake/interfaces";

export async function downloadPdf(
  fileName: string,
  title: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const [pdfModule, fontsModule] = await Promise.all([
    import("pdfmake/build/pdfmake"),
    import("pdfmake/build/vfs_fonts"),
  ]);
  const pdfMake = pdfModule.default;
  const fonts = fontsModule.default as unknown as Record<string, string>;

  const definition: TDocumentDefinitions = {
    content: [
      { text: title, style: "title" },
      {
        table: {
          headerRows: 1,
          widths: headers.map(() => "*"),
          body: [
            headers.map((header) => ({ text: header, bold: true })),
            ...rows.map((row) => row.map(String)),
          ],
        },
        layout: "lightHorizontalLines",
      },
    ],
    styles: { title: { bold: true, fontSize: 18, margin: [0, 0, 0, 16] } },
    defaultStyle: { fontSize: 10 },
  };

  await new Promise<void>((resolve) => {
    pdfMake.createPdf(definition, undefined, undefined, fonts).download(fileName, resolve);
  });
}
