

import React, { useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const SalesChallanPrint = React.forwardRef(({ rows = [] }, ref) => {

  useEffect(() => {

    if (!rows || rows.length === 0) return;

    const doc = new jsPDF("p", "mm", "a4");

    /* HEADER LEFT */

    doc.setFont("Times", "bold");
    doc.setFontSize(14);
    doc.text("Phadke Prakashan, Kolhapur.", 14, 15);

    doc.setFont("Times", "normal");
    doc.setFontSize(10);
    doc.text("Phadke Bhavan, Near Hari Mandir, Dudhali", 14, 21);
    doc.text("Kolhapur - 416012", 14, 26);

    /* HEADER RIGHT */

    doc.setFont("Times", "bold");
    doc.setFontSize(14);
    doc.text("PHADKE BOOK HOUSE", 135, 15);

    doc.setFontSize(11);
    doc.text("Sales Challan", 160, 22);

    /* TABLE HEADERS */

    const tableColumn = [
      "Sr",
      "Code",
      "Class",
      "Description",
      "Qty",
      "Rate"
    ];

    /* TABLE DATA */

    const tableRows = rows.map((item) => [
      item.Sr,
      item.Code,
      item.Class,
      item.Description,
      item.Qty,
      Number(item.Rate).toFixed(2)
    ]);

    /* AUTOTABLE */

    autoTable(doc, {
      startY: 35,
      head: [tableColumn],
      body: tableRows,
      theme: "grid",

      styles: {
        font: "times",
        fontSize: 10
      },

      headStyles: {
        fillColor: [255, 255, 255],
        textColor: 0,
        lineWidth: 0.2
      },

      columnStyles: {
        4: { halign: "right" },
        5: { halign: "right" }
      }
    });

    /* OPEN PDF */

    window.open(doc.output("bloburl"), "_blank");

  }, [rows]);

  return null;

});

export default SalesChallanPrint;