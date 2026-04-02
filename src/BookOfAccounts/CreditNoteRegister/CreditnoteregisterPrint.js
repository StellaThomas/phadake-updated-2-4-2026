
import React from "react";
import { Box } from "@mui/material";

function CreditNoteRegisterPrint({ rows = [] }) {

  /* Extract date from Particulars */
  const getDate = (text = "") => {
    const match = text.match(/\d{2}-\d{2}-\d{4}/);
    return match ? match[0] : "Unknown";
  };

  /* Group rows by date */
  const grouped = {};

  rows.forEach((row) => {
    const date = getDate(row["Particulars"]);

    if (!grouped[date]) grouped[date] = [];

    grouped[date].push(row);
  });

  let grandCredit = 0;

  return (

    <Box
      sx={{
        width: "210mm",
        background: "#fff",
        padding: "8mm",
        fontFamily: "Times New Roman"
      }}
    >

      <table
        width="100%"
        style={{
          borderCollapse: "collapse",
          pageBreakInside: "auto"
        }}
      >

        {/* TABLE HEADER */}

        <thead
          style={{
            borderTop: "2px solid black",
            borderBottom: "2px solid black",
            display: "table-header-group"
          }}
        >
          <tr>
            <th style={cell}>Entry No./Ref.No.</th>
            <th style={cell}>Account Name</th>
            <th style={cell}>Particulars</th>
            <th style={{ ...cell, textAlign: "right" }}>Debit</th>
            <th style={{ ...cell, textAlign: "right" }}>Credit</th>
          </tr>
        </thead>

        {Object.keys(grouped).map((date, index) => {

          const list = grouped[date];

          let dayTotal = 0;

          list.forEach((r) => {
            const credit = Number((r["Credit"] || "0").replace(/,/g, ""));
            dayTotal += credit;
          });

          grandCredit += dayTotal;

          return (

            <tbody key={index} style={{ pageBreakInside: "avoid" }}>

              {/* DATE ROW */}

              <tr style={{ pageBreakInside: "avoid" }}>
                <td
                  colSpan={5}
                  style={{
                    ...cell,
                    fontWeight: "bold",
                    background: "#f2f2f2"
                  }}
                >
                  {date}
                </td>
              </tr>

              {/* DATA ROWS */}

              {list.map((row, i) => (

                <tr key={i} style={{ pageBreakInside: "avoid" }}>
                  <td style={cell}>{row["Entry No./Ref.No."]}</td>

                  <td style={{ ...cell, textAlign: "left" }}>
                    {row["Account Name"]}
                  </td>

                  <td style={{ ...cell, textAlign: "left" }}>
                    {row["Particulars"]}
                  </td>

                  <td style={{ ...cell, textAlign: "right" }}>
                    {row["Debit"]}
                  </td>

                  <td style={{ ...cell, textAlign: "right" }}>
                    {row["Credit"]}
                  </td>
                </tr>

              ))}

              {/* DAY TOTAL */}

              <tr style={{ pageBreakInside: "avoid" }}>
                <td
                  colSpan={4}
                  style={{
                    ...cell,
                    fontWeight: "bold",
                    textAlign: "right"
                  }}
                >
                  Day Total
                </td>

                <td
                  style={{
                    ...cell,
                    textAlign: "right",
                    fontWeight: "bold"
                  }}
                >
                  {dayTotal.toLocaleString("en-IN", {
                    minimumFractionDigits: 2
                  })}
                </td>
              </tr>

            </tbody>

          );

        })}

        {/* GRAND TOTAL */}

        <tfoot>

          <tr style={{ borderTop: "2px solid black" }}>

            <td
              colSpan={4}
              style={{
                ...cell,
                fontWeight: "bold",
                textAlign: "right"
              }}
            >
              Grand Total
            </td>

            <td
              style={{
                ...cell,
                textAlign: "right",
                fontWeight: "bold"
              }}
            >
              {grandCredit.toLocaleString("en-IN", {
                minimumFractionDigits: 2
              })}
            </td>

          </tr>

        </tfoot>

      </table>

    </Box>

  );
}

const cell = {
  border: "1px solid black",
  padding: "6px",
  fontSize: "12px",
  textAlign: "center",
  verticalAlign: "middle"
};

export default CreditNoteRegisterPrint;