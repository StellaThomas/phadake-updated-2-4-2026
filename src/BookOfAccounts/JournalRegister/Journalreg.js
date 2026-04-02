
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Grid
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState, useEffect } from "react";

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import dayjs from "dayjs";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function JournalRegister() {

  const navigate = useNavigate();

  const today = dayjs();
  const year = today.year();
  const month = today.month();

  let fyStart, fyEnd;

  if (month < 3) {
    fyStart = dayjs(`${year - 1}-04-01`);
    fyEnd = dayjs(`${year}-03-31`);
  } else {
    fyStart = dayjs(`${year}-04-01`);
    fyEnd = dayjs(`${year + 1}-03-31`);
  }

  const [startDate, setStartDate] = useState(fyStart);
  const [endDate, setEndDate] = useState(fyEnd);
  const [activeCompany, setActiveCompany] = useState(null);
 
  

  /* ===============================
     PRINT REPORT
  =============================== */

  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsedCompany = JSON.parse(selected);
      setActiveCompany(parsedCompany);
    } catch (e) {
      console.error("Error parsing company data", e);
    }
  }
}, []);

  const handlePrint = async () => {

    try {

      const fromdate = startDate.format("YYYY-MM-DD");
      const todate = endDate.format("YYYY-MM-DD");
const response = await axios.get(
  "https://publication.microtechsolutions.net.in/php/get/getJournalRegister.php",
  {
    params: { fromdate, todate }
  }
);

console.log("API FULL RESPONSE:", response.data);

const rows = Array.isArray(response.data)
  ? response.data
  : response.data.data || [];

console.log("ROWS:", rows);
if (!rows.length) {
  toast.info("📭 No data found for selected date!", {
    position: "top-right",
    autoClose: 3000,
    theme: "colored"
  });
  return;
}

  // SORT DATA
rows.sort((a, b) => new Date(a.Date) - new Date(b.Date));

// GROUP BY DATE
const groupedRows = rows.reduce((acc, row) => {
  const key = row["Date"] || "Unknown";

  if (!acc[key]) acc[key] = [];
  acc[key].push(row);

  return acc;
}, {});

// FORMAT AMOUNT
const formatAmount = (val) => {
  const num = Number((val || "0").toString().replace(/,/g, ""));
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

// FORMAT DATE
const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

// PREPARE TABLE
const tableRows = [];

Object.keys(groupedRows).forEach((date) => {

  const group = groupedRows[date];

  let debitTotal = 0;
  let creditTotal = 0;

  // ✅ DATE HEADER
  tableRows.push([
    {
      content: formatDate(date),
      colSpan: 5,
      styles: {
        halign: "center",
        fontStyle: "bold"
      }
    }
  ]);

  group.forEach((row, index) => {

    const debit = Number((row["Debit"] || "0").replace(/,/g, ""));
    const credit = Number((row["Credit"] || "0").replace(/,/g, ""));

    debitTotal += debit;
    creditTotal += credit;

    tableRows.push([
      row["Entry No. / Ref"] ?? index + 1, // fallback serial no
      row["Account Name"] || "",
      row["Particulars"] || "",
      formatAmount(debit),
      formatAmount(credit)
    ]);

  });

  // ✅ DAY TOTAL
  tableRows.push([
    "",
    {
      content: "Day Total",
      colSpan: 2,
      styles: { halign: "right", fontStyle: "bold" }
    },
    formatAmount(debitTotal),
    formatAmount(creditTotal)
  ]);

});

      /* CREATE PDF */

      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();

      autoTable(pdf, {

        margin: { top: 50 },

        head: [[
          "Entry No / Ref",
          "Account Name",
          "Particulars",
          "Debit",
          "Credit"
        ]],

        body: tableRows,

        styles: {
          fontSize: 9,
          textColor: [0,0,0]
        },

        headStyles: {
          fillColor: [230,230,230],
          textColor: [0,0,0],
          fontStyle: "bold"
        },

        columnStyles: {
          3: { halign: "right" },
          4: { halign: "right" }
        },

      didDrawPage: () => {

  const pageWidth = pdf.internal.pageSize.getWidth();

  /* COMPANY NAME */
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);

  pdf.text(
    activeCompany?.CompanyName || "PHADKE PRAKASHAN",
    pageWidth / 2,
    10,
    { align: "center" }
  );

  /* ADDRESS */
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  pdf.text(
    activeCompany?.Address1 || "",
    pageWidth / 2,
    18,   // ⬅️ increased from 16
    { align: "center" }
  );

  /* TITLE */
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(13);

  pdf.text(
    "JOURNAL REGISTER",
    pageWidth / 2,
    26,   // ⬅️ increased from 22
    { align: "center" }
  );

  /* DATE */
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  pdf.text(
    `From ${startDate.format("DD-MM-YYYY")} To ${endDate.format("DD-MM-YYYY")}`,
    pageWidth / 2,
    32,   // ⬅️ increased from 24
    { align: "center" }
  );

}
      });

      window.open(pdf.output("bloburl"), "_blank");

    } catch (error) {
     console.error("API ERROR:", error);

toast.error("❌ Error fetching data!", {
  position: "top-right",
  autoClose: 3000,
  theme: "colored"
});
    }

  };

  const handleClose = () => navigate(-1);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>

      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#eef2f7,#dbe6f1)",
          display: "flex",
          justifyContent: "center",
          pt: 6
        }}
      >


        <ToastContainer 
  position="top-right"
  autoClose={3000}
  theme="colored"
/>

        <Box width={520}>

          <Typography
            variant="h5"
            fontWeight={700}
            textAlign="center"
            mb={3}
          >
            Journal Register
          </Typography>

          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              mb: 4
            }}
          >

            <Typography fontWeight={600} mb={2}>
              Period
            </Typography>

            <Grid container spacing={2}>

              <Grid item xs={6}>
                <DatePicker
                  label="Start Date"
                  value={startDate}
                  onChange={setStartDate}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />
              </Grid>

              <Grid item xs={6}>
                <DatePicker
                  label="End Date"
                  value={endDate}
                  onChange={setEndDate}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />
              </Grid>

            </Grid>

          </Paper>

          <Stack direction="row" spacing={3} justifyContent="center">

            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
              sx={{
                px: 5,
                fontWeight: 600,
                borderRadius: 2,
                background: "linear-gradient(90deg,#1565c0,#1976d2)"
              }}
            >
              Print Report
            </Button>

            <Button
              variant="contained"
              color="error"
              startIcon={<CloseIcon />}
              onClick={handleClose}
              sx={{ px: 5, fontWeight: 600, borderRadius: 2 }}
            >
              Close
            </Button>

          </Stack>

        </Box>

      </Box>

    </LocalizationProvider>
  );
}