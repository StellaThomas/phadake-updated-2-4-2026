
import React from "react";
import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";

function DebitNoteRegisterPrint({ startDate, endDate, rows = [] }) {

  /* EXTRACT DATE FROM PARTICULARS */

  const getDate = (text = "") => {
    const match = text.match(/\d{2}-\d{2}-\d{4}/);
    return match ? match[0] : "Unknown";
  };

  /* GROUP DATA BY DATE */

  const grouped = {};

  rows.forEach((row) => {
    const date = getDate(row["Particulars"]);
    if (!grouped[date]) grouped[date] = [];
    grouped[date].push(row);
  });

  let grandDebit = 0;
  let grandCredit = 0;

  return (

    <Box
      sx={{
        width: "210mm",
        minHeight: "297mm",
        background: "#fff",
        padding: "12mm",
        fontFamily: "Times New Roman"
      }}
    >

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse"
        }}
      >

        {/* REPORT HEADER (REPEATS ON EVERY PAGE) */}

        <thead style={{ display: "table-header-group" }}>

          <tr>
            <th colSpan={5} style={{ border: "none", paddingBottom: "5px" }}>
              <Typography align="center" fontWeight="bold" fontSize={18}>
                Phadke Prakashan, Kolhapur.
              </Typography>
            </th>
          </tr>

          <tr>
            <th colSpan={5} style={{ border: "none", paddingBottom: "5px" }}>
              <Typography align="center" fontWeight="bold" fontSize={16}>
                Debit Note Register
              </Typography>
            </th>
          </tr>

          <tr>
            <th colSpan={5} style={{ border: "none", paddingBottom: "10px" }}>
              <Typography align="center" fontSize={12}>
                From {dayjs(startDate).format("DD-MM-YYYY")} to {dayjs(endDate).format("DD-MM-YYYY")}
              </Typography>
            </th>
          </tr>

          {/* COLUMN HEADER */}

          <tr>
            <th style={cell}>Entry No./Ref.No.</th>
            <th style={cell}>Account Name</th>
            <th style={cell}>Particulars</th>
            <th style={{ ...cell, textAlign: "right" }}>Debit</th>
            <th style={{ ...cell, textAlign: "right" }}>Credit</th>
          </tr>

        </thead>

        {/* TABLE BODY */}

        {Object.keys(grouped).map((date, index) => {

          const list = grouped[date];

          let dayDebit = 0;
          let dayCredit = 0;

          list.forEach((r) => {

            const debit = Number((r["Debit"] || "0").replace(/,/g, ""));
            const credit = Number((r["Credit"] || "0").replace(/,/g, ""));

            dayDebit += debit;
            dayCredit += credit;

          });

          grandDebit += dayDebit;
          grandCredit += dayCredit;

          return (

            <tbody key={index} style={{ pageBreakInside: "avoid" }}>

              {/* DATE ROW */}

              <tr>
                <td
                  colSpan={5}
                  style={{
                    ...cell,
                    fontWeight: "bold",
                    background: "#f3f3f3",
                    textAlign: "center"
                  }}
                >
                  {date}
                </td>
              </tr>

              {/* DATA ROWS */}

              {list.map((row, i) => (

                <tr key={i}>

                  <td style={cell}>
                    {row["Entry No./Ref.No."]}
                  </td>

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

              <tr>

                <td
                  colSpan={3}
                  style={{
                    ...cell,
                    fontWeight: "bold",
                    textAlign: "right"
                  }}
                >
                  Day Total
                </td>

                <td style={{ ...cell, textAlign: "right", fontWeight: "bold" }}>
                  {dayDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>

                <td style={{ ...cell, textAlign: "right", fontWeight: "bold" }}>
                  {dayCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>

              </tr>

            </tbody>

          );

        })}

        {/* GRAND TOTAL */}

        <tfoot style={{ display: "table-footer-group" }}>

          <tr>

            <td
              colSpan={3}
              style={{
                ...cell,
                fontWeight: "bold",
                textAlign: "right"
              }}
            >
              Grand Total
            </td>

            <td style={{ ...cell, textAlign: "right", fontWeight: "bold" }}>
              {grandDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </td>

            <td style={{ ...cell, textAlign: "right", fontWeight: "bold" }}>
              {grandCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </td>

          </tr>

        </tfoot>

      </table>

      {/* PRINT CSS */}

      <style>
        {`
          table{
            page-break-inside:auto;
          }

          tr{
            page-break-inside:avoid;
            page-break-after:auto;
          }

          thead{
            display:table-header-group;
          }

          tfoot{
            display:table-footer-group;
          }
        `}
      </style>

    </Box>

  );

}

const cell = {
  border: "1px solid black",
  padding: "6px",
  fontSize: "12px",
  textAlign: "center"
};

export default DebitNoteRegisterPrint;