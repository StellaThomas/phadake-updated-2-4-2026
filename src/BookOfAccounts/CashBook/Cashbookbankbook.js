


import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Stack,
  Grid,
  Autocomplete,
  TextField,
  CircularProgress
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import autoTable from "jspdf-autotable";
import jsPDF from "jspdf";

import dayjs from "dayjs";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function BankBookCashBook() {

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

  const [printDaily, setPrintDaily] = useState(false);

  const [selectedBook, setSelectedBook] = useState(null);
  const [accountOptions, setAccountOptions] = useState([]);
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ===============================
     LOAD ACCOUNTS
  =============================== */
  
useEffect(() => {
  axios
    .get("https://publication.microtechsolutions.net.in/php/Accountget.php")
    .then((res) => {

      console.log("API RESPONSE:", res.data); // 🔍 debug

      // ✅ FIX HERE
      const accounts = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setAccountOptions(accounts);
      setLoadingAccounts(false);

    })
    .catch((error) => {
      console.error("API ERROR:", error);
      setLoadingAccounts(false);
    });

}, []);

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

  /* ===============================
     HANDLE PRINT
  =============================== */

  const handlePrint = async () => {

    try {
if (!selectedBook) {
  toast.error("⚠️ Please select Cash / Bank Account!", {
    position: "top-right",
    autoClose: 3000,
    theme: "colored"
  });
  return;
}

      const accountId = selectedBook?.Id;

      const fromdate = startDate.format("YYYY-MM-DD");
      const todate = endDate.format("YYYY-MM-DD");

      const response = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getCashBookBankBook.php",
        {
          params: {
            fromdate,
            todate,
            AccountId: accountId,
            printDailyTotals: printDaily ? 1 : 0
          }
        }
      );

      const rows = response.data?.data || [];
      const totals = response.data?.dailyTotals || [];

      if (!rows.length) {
    toast.info("📭 No data found for selected account!", {
  position: "top-right",
  autoClose: 3000,
  theme: "colored"
});
        return;
      }

      /* ===============================
         SORT DATE
      =============================== */

      const sortedRows = [...rows].sort((a, b) => {

        const [da, ma, ya] = a.Date.split("-");
        const [db, mb, yb] = b.Date.split("-");

        return new Date(`${ya}-${ma}-${da}`) - new Date(`${yb}-${mb}-${db}`);

      });

      /* ===============================
         GROUP DATE
      =============================== */

      const grouped = {};

      sortedRows.forEach(row => {

        const date = row.Date;

        if (!grouped[date]) grouped[date] = [];

        grouped[date].push(row);

      });

      /* ===============================
         PREPARE TABLE
      =============================== */

      const tableRows = [];

      Object.keys(grouped).forEach(date => {

        const [d, m, y] = date.split("-");

        const formattedDate = new Date(`${y}-${m}-${d}`)
          .toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          });

        /* DATE HEADER */

        tableRows.push([
          {
            content: formattedDate,
            colSpan: 7,
            styles: { halign: "center", fontStyle: "bold" }
          }
        ]);

        /* TRANSACTIONS */

        grouped[date].forEach(r => {

          tableRows.push([
            r["Entry No."],
            r["Account"],
            r["Particulars"],
            r["Chq.No."],
            r["Debit"],
            r["Credit"],
            r["Balance"]
          ]);

        });

        /* DAILY TOTAL */

        const dayTotal = totals.find(t => t.Date === date);

        if (dayTotal) {

          tableRows.push([
            "",
            {
              content: "Daily Total",
              colSpan: 3,
              styles: { halign: "right", fontStyle: "bold" }
            },
            dayTotal.Debit,
            dayTotal.Credit,
            dayTotal.Balance
          ]);

        }

      });

      /* ===============================
         GENERATE PDF
      =============================== */

      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
 autoTable(pdf, {

  margin: {
    top: 40   // reserve space for header on every page
  },

  head: [[
    "Entry No",
    "Account",
    "Particulars",
    "Chq No",
    "Debit",
    "Credit",
    "Balance"
  ]],

  body: tableRows,

  styles: {
    fontSize: 9,
    textColor: [0, 0, 0]
  },

  headStyles: {
    fillColor: [230, 230, 230],
    textColor: [0, 0, 0],
    fontStyle: "bold"
  },

  columnStyles: {
    4: { halign: "right" },
    5: { halign: "right" },
    6: { halign: "right" }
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

  /* 🔥 ADDRESS (ADD THIS) */
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  pdf.text(
    activeCompany?.Address1 || "",
    pageWidth / 2,
    16,
    { align: "center" }
  );

  /* TITLE */
  pdf.setFontSize(13);

  pdf.text(
    "CASH / BANK BOOK",
    pageWidth / 2,
    22,
    { align: "center" }
  );

  /* DATE */
  pdf.setFontSize(11);

  pdf.text(
    `From ${startDate.format("DD-MM-YYYY")} To ${endDate.format("DD-MM-YYYY")}`,
    pageWidth / 2,
    28,
    { align: "center" }
  );

  /* ACCOUNT */
  pdf.text(
    selectedBook?.AccountName || "",
    14,
    34
  );

}

});

      window.open(pdf.output("bloburl"), "_blank");

    } catch (error) {

      console.error("PRINT ERROR:", error);
    toast.error("❌ Error generating report!", {
  position: "top-right",
  autoClose: 3000,
  theme: "colored"
});
    }

  };

  /* ===============================
     UI
  =============================== */

  return (

    <LocalizationProvider dateAdapter={AdapterDayjs}>

      <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6f9", p: 4 }}>

        <ToastContainer 
  position="top-right"
  autoClose={3000}
  theme="colored"
/>

        <Box maxWidth={600} mx="auto">

          <Typography variant="h5" fontWeight={700} textAlign="center" mb={3}>
            Cash / Bank Book
          </Typography>

          <Paper sx={{ p: 3, mb: 3 }}>

            <Typography fontWeight={600} mb={2}>Period</Typography>

            <Grid container spacing={2}>

              <Grid item xs={6}>

                <DatePicker
                  label="Start Date"
                  value={startDate}
                  onChange={(value) => setStartDate(value)}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />

              </Grid>

              <Grid item xs={6}>

                <DatePicker
                  label="End Date"
                  value={endDate}
                  onChange={(value) => setEndDate(value)}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />

              </Grid>

            </Grid>

          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>

            <Typography fontWeight={600} mb={2}>
              Cash / Bank Book
            </Typography>

            <Autocomplete
              options={accountOptions}
              loading={loadingAccounts}
              getOptionLabel={(option) => option?.AccountName || ""}
              isOptionEqualToValue={(option, value) => option.Id === value.Id}
              value={selectedBook}
              onChange={(e, v) => setSelectedBook(v)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search Account..."
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {loadingAccounts && <CircularProgress size={20} />}
                        {params.InputProps.endAdornment}
                      </>
                    )
                  }}
                />
              )}
            />

            <Box mt={2}>

              <FormControlLabel
                control={
                  <Checkbox
                    checked={printDaily}
                    onChange={(e) => setPrintDaily(e.target.checked)}
                  />
                }
                label="Print Daily Totals?"
              />

            </Box>

          </Paper>

          <Stack direction="row" spacing={2} justifyContent="center">

            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
            >
              Print Report
            </Button>

            <Button
              variant="contained"
              color="error"
              startIcon={<CloseIcon />}
              onClick={() => navigate(-1)}
            >
              Close
            </Button>

          </Stack>

        </Box>

      </Box>

    </LocalizationProvider>

  );

}