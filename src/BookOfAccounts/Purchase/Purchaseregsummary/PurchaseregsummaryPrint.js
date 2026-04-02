import React from "react";
import { Box, Typography, Divider } from "@mui/material";

export default function PurchaseRegisterSummaryPrint({
  startDate,
  endDate,
  rows = [],
  activeCompany   // ✅ ADD THIS
}) {

  // ✅ SAFE NUMBER CONVERSION
  const toNumber = (val) =>
    Number(String(val || 0).replace(/,/g, "")) || 0;

  // ✅ GRAND TOTAL
  const grandTotal = rows.reduce(
    (sum, row) => sum + toNumber(row["Grand Total"]),
    0
  );

  // ✅ COMPANY DATA
  const companyName = activeCompany?.CompanyName || "Company Name";
  const address = activeCompany?.Address1 || "";

  return (

    <Box sx={{
      width: "210mm",
      minHeight: "297mm",
      bgcolor: "#fff",
      px: "18mm",
      py: "14mm",
      fontFamily: '"Times New Roman", serif'
    }}>

      {/* ✅ COMPANY NAME */}
      <Typography align="center" fontSize={18} fontWeight={700}>
        {companyName.toUpperCase()}
      </Typography>

      {/* ✅ ADDRESS */}
      <Typography align="center" fontSize={12}>
        {address}
      </Typography>

      {/* ✅ REPORT TITLE */}
      <Typography align="center" fontSize={14} mt={0.5} fontWeight={600}>
        Purchase Register Summary
      </Typography>

      {/* ✅ DATE RANGE */}
      <Typography align="center" fontSize={12} mt={0.5}>
        From {startDate} to {endDate}
      </Typography>

      <Divider sx={{ my: 2, borderColor: "#000" }}/>

      {/* ✅ TABLE */}
      <table width="100%" style={{
        borderCollapse: "collapse",
        fontSize: 12
      }}>

        <thead>
          <tr style={{ borderBottom: "1px solid #000" }}>
            <th align="left">Type Of Purchase</th>
            <th align="right">Basic</th>
            <th align="right">Sales Tax</th>
            <th align="right">Other Service Tax</th>
            <th align="right">Cess</th>
            <th align="right">Total</th>
          </tr>
        </thead>

        <tbody>

          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row["Type Of Purchase"]}</td>

              <td align="right">
                {toNumber(row.Basic).toLocaleString("en-IN")}
              </td>

              <td align="right">
                {toNumber(row["Sales Tax"]).toLocaleString("en-IN")}
              </td>

              <td align="right">
                {toNumber(row["Other Service Tax"]).toLocaleString("en-IN")}
              </td>

              <td align="right">
                {toNumber(row.Cess).toLocaleString("en-IN")}
              </td>

              <td align="right">
                {toNumber(row.Total).toLocaleString("en-IN")}
              </td>
            </tr>
          ))}

          {/* LINE */}
          <tr>
            <td colSpan={6}>
              <Divider sx={{ mt: 2, borderColor: "#000" }}/>
            </td>
          </tr>

          {/* GRAND TOTAL */}
          <tr>
            <td style={{ fontWeight: 700 }}>
              Grand Total
            </td>

            <td></td>
            <td></td>
            <td></td>
            <td></td>

            <td align="right" style={{ fontWeight: 700 }}>
              {grandTotal.toLocaleString("en-IN")}
            </td>
          </tr>

        </tbody>

      </table>

    </Box>
  );
}