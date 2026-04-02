

import React, { useState, useEffect } from "react";
import {
  Box, Paper, Typography, TextField,
  Checkbox, FormControlLabel, Button,
  Radio, RadioGroup, Stack, Grid
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import dayjs from "dayjs";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function DayBook() {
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

  const [startDate, setStartDate] = useState(fyStart.format("YYYY-MM-DD"));
  const [endDate, setEndDate] = useState(fyEnd.format("YYYY-MM-DD"));
  const [mode, setMode] = useState("selected");
  const [activeCompany, setActiveCompany] = useState(null);

  const [options, setOptions] = useState([
    { id: 1, label: "Credit Note", key: "creditNote", checked: false },
    { id: 2, label: "Debit Note", key: "debitNote", checked: false },
    { id: 3, label: "JV", key: "jv", checked: false },
    { id: 4, label: "Payments", key: "payments", checked: false },
    { id: 5, label: "Purchase", key: "purchase", checked: false },
    { id: 6, label: "Purchase Return - Debit Note", key: "purchaseReturnDebitNote", checked: false },
    { id: 7, label: "Receipts", key: "receipts", checked: false },
    { id: 8, label: "Sales Invoice", key: "salesInvoice", checked: false }
  ]);

  const toggleOption = (id) => {
    setOptions(prev =>
      prev.map(o =>
        o.id === id ? { ...o, checked: !o.checked } : o
      )
    );
  };

  const handleModeChange = (val) => {
    setMode(val);
    setOptions(prev =>
      prev.map(o => ({ ...o, checked: val === "all" }))
    );
  };

  /* ===============================
     PRINT FUNCTION
  =============================== */

  const handlePrint = async () => {

    // ✅ CHECK IF ANY OPTION SELECTED
const isAnySelected = options.some(opt => opt.checked);

if (!isAnySelected && mode !== "all") {
  toast.error("⚠️ Please select at least one transaction type!", {
    style: {
      fontSize: "14px"
    }
  });

  

  return;
}

    try {

      const params = {
        fromdate: startDate,
        todate: endDate,
        selectALL: mode === "all" ? 1 : 0
      };

      options.forEach(opt => {
        params[opt.key] = opt.checked ? 1 : 0;
      });

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getDayBook.php",
        { params }
      );

      const rows = res.data || [];

      if (!rows.length) {
      toast.info("📭 No data found for selected filters!");
        return;
      }

      /* SORT BY DATE */

      const sortedRows = [...rows].sort(
        (a, b) => new Date(a.Date) - new Date(b.Date)
      );

      /* GROUP BY DATE */

      const grouped = {};

      sortedRows.forEach((row) => {

      const dateKey = dayjs(row.Date).format("ddd, DD/MM/YY");

        if (!grouped[dateKey]) grouped[dateKey] = [];

        grouped[dateKey].push(row);

      });

      const body = [];

      let grandDebit = 0;
      let grandCredit = 0;

      Object.keys(grouped).forEach(date => {

        const list = grouped[date];

        let dayDebit = 0;
        let dayCredit = 0;

        body.push([
          {
            content: date,
            colSpan: 9,
            styles: { halign: "center", fontStyle: "bold" }
          }
        ]);

        list.forEach(row => {

          const debit = Number((row["Debit"] || "0").replace(/,/g, ""));
          const credit = Number((row["Credit"] || "0").replace(/,/g, ""));

          dayDebit += debit;
          dayCredit += credit;
// 🔹 FIRST ROW → ACCOUNT NAME
// 🔹 FIRST ROW → ACCOUNT NAME
body.push([
  row["User Id"],
  row["EntryNo."],
  row["RefNo."],
  row["Tr.Type"],
  row["Account Name"],
  "",
  row["Cheq No"] || "",

  debit > 0
    ? debit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
    : "-",   // 🔥 better than ""

  credit > 0
    ? credit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
    : "-"    // 🔥 better than ""
]);

// 🔹 SECOND ROW → PARTICULARS
body.push([
  "",
  "",
  "",
  "",
  "",
  row["Particulars"] || "-",
  "",
  "",
  ""
]);

// 🔹 SMALL GAP (optional UI)
body.push([
  { content: "", colSpan: 9, styles: { minCellHeight: 1 } }
]);

        });

        grandDebit += dayDebit;
        grandCredit += dayCredit;

        body.push([
          "",
          "",
          "",
          "",
          "",
          "",
          {
            content: "Day Total",
            styles: { halign: "right", fontStyle: "bold" }
          },
          dayDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
          dayCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
        ]);

      });

      body.push([
        "",
        "",
        "",
        "",
        "",
        "",
        {
          content: "Grand Total",
          styles: { halign: "right", fontStyle: "bold" }
        },
        grandDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
        grandCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })
      ]);

      /* CREATE PDF */

      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();

      autoTable(pdf, {

        margin: { top: 50 },

        head: [[
          "User Id",
          "Entry",
          "Ref",
          "Trans Type",
          "Account Name",
          "Particulars",
          "Cheque No",
          "Debit",
          "Credit"
        ]],

        body,

        styles: {
          fontSize: 8,
          textColor: [0, 0, 0]
        },

        columnStyles: {
          7: { halign: "right" },
          8: { halign: "right" }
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
    18,   // spacing fixed
    { align: "center" }
  );

  /* TITLE */
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(13);

  pdf.text(
    "DAY BOOK", // or JOURNAL REGISTER
    pageWidth / 2,
    26,
    { align: "center" }
  );

  /* DATE */
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  pdf.text(
    `From ${dayjs(startDate).format("DD-MM-YYYY")} To ${dayjs(endDate).format("DD-MM-YYYY")}`,
    pageWidth / 2,
    32,
    { align: "center" }
  );

}

      });

      window.open(pdf.output("bloburl"), "_blank");

    } catch (err) {
      console.error("API ERROR", err);
    }

  };

  return (

    <Box sx={{
      minHeight: "100vh",
      background: "#eef2f6",
      display: "flex",
      justifyContent: "center",
      pt: 6
    }}>
      
<ToastContainer 
  position="top-right"   // ✅ RIGHT SIDE
  autoClose={3000} 
  theme="colored" 
/>

      <Box width={540}>

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={3}
        >
          Day Book
        </Typography>

        <Paper sx={{ p: 2.5, borderRadius: 3, mb: 3 }}>
          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                label="Start Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="End Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </Grid>

          </Grid>
        </Paper>

        <Paper sx={{ p: 2.5, borderRadius: 3, mb: 3 }}>

          <Typography fontWeight={600} mb={1}>
            Transactions
          </Typography>

          <RadioGroup
            row
            value={mode}
            onChange={(e) => handleModeChange(e.target.value)}
          >
            <FormControlLabel value="all" control={<Radio size="small" />} label="Select All"/>
            <FormControlLabel value="selected" control={<Radio size="small" />} label="Selected"/>
          </RadioGroup>

          <Box sx={{
            border: "1px solid #ccc",
            borderRadius: 2,
            p: 1,
            maxHeight: 150,
            overflow: "auto",
            mt: 1
          }}>
            {options.map(opt => (
              <FormControlLabel
                key={opt.id}
                control={
                  <Checkbox
                    size="small"
                    checked={opt.checked}
                    onChange={() => toggleOption(opt.id)}
                  />
                }
                label={opt.label}
              />
            ))}
          </Box>

        </Paper>

        <Stack direction="row" spacing={2} justifyContent="center">

          <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint}>
            Print
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
            onClick={() => window.history.back()}
          >
            Close
          </Button>

        </Stack>

      </Box>

    </Box>

  );

}