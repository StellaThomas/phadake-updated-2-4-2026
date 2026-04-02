


import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function PurchaseregPrint({ state }) {

  const {
    startDate = "",
    endDate = "",
    partyName = "",
    rows: rawRows = []
  } = state || {};

  const rows = Array.isArray(rawRows) ? rawRows : [];

  /* ---------- Convert numbers ---------- */

  const toNumber = (val) => {
    if (!val) return 0;
    return Number(String(val).replace(/,/g, ""));
  };

  /* ---------- Totals ---------- */

  const totalBill = rows.reduce((s, r) => s + toNumber(r.Bill_Amt), 0);
  const totalTaxable = rows.reduce((s, r) => s + toNumber(r.Taxable_IGST_VAT), 0);
  const totalCGST = rows.reduce((s, r) => s + toNumber(r.CGST), 0);
  const totalSGST = rows.reduce((s, r) => s + toNumber(r.SGST), 0);
  const totalAmount = rows.reduce((s, r) => s + toNumber(r.Amount), 0);

  /* ---------- Table Data ---------- */

  const body = rows.map((r) => [
    r.Date || "",
    r.PV_No || "",
    r.Supplier_Name || "",
    r.GSTIN || "",
    r.Bill_No || "",
    r.Bill_Date || "",
    r.Bill_Amt || "0.00",
    r.Purchase_Type || "",
    r.Taxable_IGST_VAT || "0.00",
    "",
    r.CGST || "0.00",
    r.SGST || "0.00",
    r.Account_Head || "",
    r.Amount || "0.00"
  ]);

  /* ---------- Total Row ---------- */

  body.push([
    "",
    "",
    "Total",
    "",
    "",
    "",
    totalBill.toFixed(2),
    "",
    totalTaxable.toFixed(2),
    "",
    totalCGST.toFixed(2),
    totalSGST.toFixed(2),
    "",
    totalAmount.toFixed(2)
  ]);

  /* ---------- Create PDF ---------- */

  const pdf = new jsPDF("l", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();

  autoTable(pdf, {

    startY: 35,

    head: [[
      "Date",
      "PV No",
      "Supplier Name",
      "GSTIN",
      "Bill No",
      "Bill Date",
      "Bill Amt",
      "Purchase Type",
      "Taxable",
      "IGST/VAT",
      "CGST",
      "SGST",
      "Account Head",
      "Amount"
    ]],

    body,

    styles: {
      fontSize: 8,
      font: "times"
    },

    columnStyles: {
      6: { halign: "right" },
      8: { halign: "right" },
      10: { halign: "right" },
      11: { halign: "right" },
      13: { halign: "right" }
    },

    didDrawPage: function () {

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
        "Purchase Register",
        pageWidth / 2,
        17,
        { align: "center" }
      );

      pdf.setFontSize(10);

      pdf.text(
        `Selected Party - ${partyName || "All Parties"}  From ${startDate} to ${endDate}`,
        pageWidth / 2,
        23,
        { align: "center" }
      );

    }

  });

  /* ---------- Open PDF ---------- */

  window.open(pdf.output("bloburl"), "_blank");

  return null;
}

export default PurchaseregPrint;