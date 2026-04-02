import React from "react";
import { Box, Typography } from "@mui/material";

export default function TDSMasterListingPrint({
  startDate,
  endDate,
  rows = [],
  activeCompany   // ✅ ADD THIS
}) {

  // ✅ COMPANY DATA
  const companyName = activeCompany?.CompanyName || "Company Name";
  const address = activeCompany?.Address1 || "";

  return (

    <Box
      sx={{
        width: "210mm",
        minHeight: "297mm",
        bgcolor: "#fff",
        px: "18mm",
        py: "14mm",
        fontFamily: '"Times New Roman", serif'
      }}
    >

      {/* ================= HEADER ================= */}

      {/* COMPANY NAME */}
      <Typography align="center" fontSize={18} fontWeight={700}>
        {companyName.toUpperCase()}
      </Typography>

      {/* ADDRESS */}
      <Typography align="center" fontSize={12}>
        {address}
      </Typography>

      {/* TITLE */}
      <Typography align="center" fontSize={14} mt={1} fontWeight={600}>
        TDS Master Listing
      </Typography>

      {/* DATE */}
      <Typography align="center" fontSize={12} mt={0.5} mb={2}>
        Period : {startDate} to {endDate}
      </Typography>

      {/* ================= TABLE ================= */}

      <table
        width="100%"
        style={{
          borderCollapse: "collapse",
          fontSize: 12
        }}
      >

        <thead>
          <tr>
            <th style={th}>Sr</th>
            <th style={th}>TDS Head</th>
            <th style={th}>Section</th>
            <th style={th}>Surcharge %</th>
            <th style={th}>Net %</th>
            <th style={th}>Account Head</th>
          </tr>
        </thead>

        <tbody>

          {rows.length > 0 ? (
            rows.map((row, index) => (
              <tr key={index}>
                <td style={td}>{row["Sr"]}</td>
                <td style={td}>{row["TDS Head"]}</td>
                <td style={td}>{row["Section"]}</td>
                <td style={{ ...td, textAlign: "right" }}>
                  {row["Surcharge %"]}
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  {row["Net %"]}
                </td>
                <td style={td}>{row["Account Head"]}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} style={{ textAlign: "center", padding: 20 }}>
                No Records Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

      {/* ================= FOOTER ================= */}

      <Typography mt={3} fontSize={11}>
        Generated on : {new Date().toLocaleString()}
      </Typography>

    </Box>
  );
}

/* ================= STYLES ================= */

const th = {
  border: "1px solid #000",
  padding: "6px",
  fontWeight: "bold",
  textAlign: "left",
  backgroundColor: "#f5f5f5"
};

const td = {
  border: "1px solid #000",
  padding: "6px"
};