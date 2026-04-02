

import React from "react";
import { Box, Typography } from "@mui/material";
function ChallanRegisterPrint({ 
  data = [], 
  startDate, 
  endDate, 
  showBooks,
  activeCompany   // ✅ ADD THIS
}){

  const rows = Array.isArray(data) ? data : [];

  const dayTotal = rows.length > 0 ? rows[0]["Day Total"] : "";
  const grandTotal = rows.length > 0 ? rows[0]["Grand Total"] : "";

  return (
    <Box
      sx={{
        width: "210mm",
        minHeight: "297mm",
        bgcolor: "#fff",
        p: "10mm 15mm",
        fontFamily: "Times New Roman",
      }}
    >

      {/* HEADER */}
      <Box textAlign="center" mb={2}>
  <Typography fontWeight="bold" fontSize="18px">
    {activeCompany?.CompanyName || "Company Name"}
  </Typography>

  <Typography fontSize="12px">
    {activeCompany?.Address1 || ""}
  </Typography>

  <Typography fontWeight="bold" fontSize="14px">
    Challan Register
  </Typography>

  <Typography fontSize="12px">
    From {startDate} to {endDate}
  </Typography>
</Box>

      {/* TABLE */}
      <table
        width="100%"
        style={{
          borderCollapse: "collapse",
          fontSize: "12px",
        }}
      >
        <thead>
          <tr
            style={{
              borderTop: "1.5px solid black",
              borderBottom: "1px solid black",
            }}
          >
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Chln No</th>
            <th style={thStyle}>Name of Party</th>

            {showBooks === "Yes" && (
              <th style={thStyle}>Book Name</th>
            )}

            <th style={{ ...thStyle, textAlign: "right" }}>No. of Books</th>
            <th style={thStyle}>Inv No & Dt</th>
            <th style={thStyle}>Parcel</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Bundles</th>
          </tr>
        </thead>

        <tbody>

          {rows.length > 0 ? (

            rows.map((row, index) => (

              <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>

                <td style={tdStyle}>{row["Date"]}</td>

                <td style={tdStyle}>
                  {row["Chln. No"]}
                </td>

                <td style={tdStyle}>
                  {row["Name of Party"]}
                </td>

                {showBooks === "Yes" && (
                  <td style={tdStyle}>
                    {row["BookName"]}
                  </td>
                )}

                <td style={{ ...tdStyle, textAlign: "right" }}>
                  {row["No. of Books"]}
                </td>

                <td style={tdStyle}>
                  {row["Inv. No. & Dt."]}
                </td>

                <td style={tdStyle}>
                  {row["Parcel"]}
                </td>

                <td style={{ ...tdStyle, textAlign: "center" }}>
                  {row["Bundles"]}
                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "80px 0" }}>
                No Records Found
              </td>
            </tr>

          )}

          {/* DAY TOTAL */}
          {rows.length > 0 && (
            <tr style={{ borderTop: "1px solid black" }}>
              <td colSpan={showBooks === "Yes" ? 4 : 3}
                style={{ textAlign: "right", padding: "8px 4px", fontWeight: "bold" }}>
                Day Total
              </td>

              <td style={{ textAlign: "right", padding: "8px 4px", fontWeight: "bold" }}>
                {dayTotal}
              </td>

              <td colSpan="3"></td>
            </tr>
          )}

          {/* GRAND TOTAL */}
          {rows.length > 0 && (
            <tr style={{ borderTop: "1.5px solid black", borderBottom: "1.5px solid black" }}>
              <td colSpan={showBooks === "Yes" ? 4 : 3}
                style={{ textAlign: "right", padding: "8px 4px", fontWeight: "bold" }}>
                Grand Total
              </td>

              <td style={{ textAlign: "right", padding: "8px 4px", fontWeight: "bold" }}>
                {grandTotal}
              </td>

              <td colSpan="3"></td>
            </tr>
          )}

        </tbody>
      </table>

    </Box>
  );
}

const thStyle = {
  padding: "6px 4px",
  textAlign: "left",
  fontWeight: "bold",
};

const tdStyle = {
  padding: "6px 4px",
};

export default ChallanRegisterPrint;