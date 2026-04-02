

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function YearlyTDSRegisterPrint(startDate, endDate, rows) {

  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();

  /* ===============================
     TABLE BODY
  =============================== */

  const body = rows.map((row, index) => [

    row.Sr || index + 1,
    row.PAN || "",
    row["Account Name"] || "",
    row.Address || "",
    row.Type || ""

  ]);

  /* ===============================
     AUTOTABLE
  =============================== */

  autoTable(pdf, {

    startY: 35,

    head: [[
      "Sr",
      "PAN",
      "Account Name",
      "Address",
      "Type"
    ]],

    body,

    styles: {
      font: "times",
      fontSize: 10,
      cellPadding: 3
    },

    headStyles: {
      fillColor: [255,255,255],
      textColor: [0,0,0],
      lineWidth: 0.1
    },

    bodyStyles: {
      lineWidth: 0.1
    },

    columnStyles: {
      0: { cellWidth: 15 },
      1: { cellWidth: 40 },
      2: { cellWidth: 50 },
      3: { cellWidth: 60 },
      4: { cellWidth: 25 }
    },

    margin: { left: 10, right: 10 },

    didDrawPage: () => {

      pdf.setFont("times", "bold");
      pdf.setFontSize(14);

      pdf.text(
        "Phadke Prakashan, Kolhapur",
        pageWidth / 2,
        10,
        { align: "center" }
      );

      pdf.setFontSize(12);

      pdf.text(
        "Yearly TDS Register",
        pageWidth / 2,
        18,
        { align: "center" }
      );

      pdf.setFontSize(10);

      pdf.text(
        `Period : ${startDate} to ${endDate}`,
        pageWidth / 2,
        25,
        { align: "center" }
      );

    }

  });

  pdf.save("YearlyTDSRegister.pdf");

}