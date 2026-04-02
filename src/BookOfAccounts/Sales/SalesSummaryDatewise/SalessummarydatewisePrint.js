

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function SalesSummaryDatewisePrint({
  startDate,
  endDate,
  party = "",
  rows = []
}) {

  const totalNet = rows.reduce((a, b) => a + Number(b["Net Amount"] || 0), 0);
  const totalRound = rows.reduce(
    (a, b) => a + Number(b["Other Charges / Round Off"] || 0),
    0
  );
  const totalCash = rows.reduce((a, b) => a + Number(b["Cash"] || 0), 0);
  const totalCredit = rows.reduce((a, b) => a + Number(b["Credit"] || 0), 0);

  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();

  /* ================= TABLE BODY ================= */

  const body = rows.map((r) => [
    r["Date"],
    r["Particulars"],
    Number(r["Net Amount"] || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2
    }),
    Number(r["Other Charges / Round Off"] || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2
    }),
    Number(r["Cash"] || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2
    }),
    Number(r["Credit"] || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2
    })
  ]);

  /* ================= TOTAL ROW ================= */

  body.push([
    "",
    "Total",
    totalNet.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
    totalRound.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
    totalCash.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
    totalCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
  ]);

  /* ================= TABLE ================= */

  autoTable(pdf, {
    startY: 40,

    head: [
      [
        "Date",
        "Particulars",
        "Net Amount",
        "Other Charges / Round Off",
        "Cash",
        "Credit"
      ]
    ],

    body: body,

    styles: {
      fontSize: 9,
      font: "times"
    },

    headStyles: {
      fillColor: [255, 255, 255],
      textColor: [0, 0, 0],
      lineWidth: 0.2
    },

    columnStyles: {
      2: { halign: "right" },
      3: { halign: "right" },
      4: { halign: "right" },
      5: { halign: "right" }
    },

    didDrawPage: function (data) {

      /* HEADER */

      pdf.setFont("times", "bold");
      pdf.setFontSize(14);

      pdf.text(
        "Phadke Prakashan, Kolhapur.",
        pageWidth / 2,
        10,
        { align: "center" }
      );

      pdf.setFontSize(12);

      pdf.text(
        "Sales Register Summary",
        pageWidth / 2,
        17,
        { align: "center" }
      );

      pdf.setFontSize(10);

      pdf.text(
        `From ${startDate} to ${endDate} ${party || ""}`,
        pageWidth / 2,
        23,
        { align: "center" }
      );

      /* PAGE NUMBER */

      const pageNumber = pdf.internal.getNumberOfPages();

      pdf.text(
        `Page ${pageNumber}`,
        pageWidth - 20,
        10
      );

    }
  });

  /* ================= OPEN PDF ================= */

  window.open(pdf.output("bloburl"), "_blank");

  return null;
}