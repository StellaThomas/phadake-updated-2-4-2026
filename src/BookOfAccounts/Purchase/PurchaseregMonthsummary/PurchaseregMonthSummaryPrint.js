import React from "react";
import { Box, Typography, Divider } from "@mui/material";

export default function PurchaseRegisterMonthlySummaryPrint({
  startDate,
  endDate,
  rows = [],
  activeCompany   // ✅ ADD THIS
}) {

  // ✅ SAFE NUMBER
  const toNumber = (v) =>
    Number(String(v || "").replace(/,/g, "")) || 0;

  // ✅ COMPANY DATA
  const companyName = activeCompany?.CompanyName || "Company Name";
  const address = activeCompany?.Address1 || "";

  /* ===============================
     GROUP DATA BY MONTH
  =============================== */

  const grouped = {};

  rows.forEach(row => {
    const key = row.MonthYear || "Unknown";

    if (!grouped[key]) {
      grouped[key] = [];
    }

    grouped[key].push(row);
  });

  // ✅ GRAND TOTAL
  const grandTotal = rows.reduce(
    (sum, r) => sum + toNumber(r.Total),
    0
  );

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

      {/* ✅ TITLE */}
      <Typography align="center" fontSize={14} mt={0.5} fontWeight={600}>
        Purchase Register Monthly Summary
      </Typography>

      {/* ✅ DATE */}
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
            <th align="right">Other</th>
            <th align="right">Total</th>
          </tr>
        </thead>

        <tbody>

          {Object.keys(grouped).map((month, index) => {

            const monthRows = grouped[month];

            const monthTotal = monthRows.reduce(
              (sum, r) => sum + toNumber(r.Total),
              0
            );

            return (
              <React.Fragment key={index}>

                {/* MONTH TITLE */}
                <tr>
                  <td colSpan={5}
                    style={{
                      textAlign: "center",
                      fontWeight: 700,
                      paddingTop: 10
                    }}>
                    {month}
                  </td>
                </tr>

                {/* DATA ROWS */}
                {monthRows.map((row, i) => (
                  <tr key={i}>
                    <td>{row["Type Of Purchase"]}</td>

                    <td align="right">
                      {toNumber(row.Basic).toLocaleString("en-IN")}
                    </td>

                    <td align="right">
                      {toNumber(row["Sales Tax"]).toLocaleString("en-IN")}
                    </td>

                    <td align="right">
                      {toNumber(row.Other).toLocaleString("en-IN")}
                    </td>

                    <td align="right">
                      {toNumber(row.Total).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}

                {/* MONTH TOTAL */}
                <tr style={{
                  borderTop: "1px solid #000",
                  borderBottom: "1px solid #000"
                }}>
                  <td style={{ fontWeight: 700 }}>
                    Total - {month}
                  </td>

                  <td></td>
                  <td></td>
                  <td></td>

                  <td align="right" style={{ fontWeight: 700 }}>
                    {monthTotal.toLocaleString("en-IN")}
                  </td>
                </tr>

              </React.Fragment>
            );

          })}

          {/* LINE */}
          <tr>
            <td colSpan={5}>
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

            <td align="right" style={{ fontWeight: 700 }}>
              {grandTotal.toLocaleString("en-IN")}
            </td>
          </tr>

        </tbody>

      </table>

    </Box>
  );
}