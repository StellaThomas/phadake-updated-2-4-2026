

import React, { useState, useEffect } from "react";
import axios from "axios";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress
} from "@mui/material";

import DateRangeIcon from "@mui/icons-material/DateRange";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import dayjs from "dayjs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function YearlyTDSRegister() {

  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsedCompany = JSON.parse(selected);

      console.log("Company:", parsedCompany); // debug

      setActiveCompany(parsedCompany);

    } catch (e) {
      console.error("Error parsing company", e);
    }
  }
}, []);

  const [printing, setPrinting] = useState(false);
  const [rows, setRows] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ===============================
     FINANCIAL YEAR
  =============================== */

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

  /* ===============================
     FETCH API
  =============================== */

  const fetchData = async () => {

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getYearlyTDSRegister.php",
      {
        params: {
          fromdate: startDate,
          todate: endDate
        }
      }
    );

    const data = res.data || [];
    setRows(data);

    return data;
  };

  /* ===============================
     PRINT USING AUTOTABLE
  =============================== */

  const handlePrint = async () => {

    try {

      setPrinting(true);

      const data = await fetchData();

      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();

      const body = data.map((row, index) => [

        row.Sr || index + 1,
        row.PAN || "",
        row["Account Name"] || "",
        row.Address || "",
        row.Type || ""

      ]);

      autoTable(pdf, {

        startY: 40,

        head: [[
          "Sr",
          "PAN",
          "Account Name",
          "Address",
          "Type"
        ]],

        body,

        styles: {
          font: "times",
          fontSize: 9
        },

        columnStyles: {
          0: { cellWidth: 15 },
          1: { cellWidth: 40 },
          2: { cellWidth: 50 },
          3: { cellWidth: 60 },
          4: { cellWidth: 25 }
        },

        margin: { left: 10, right: 10 },

      didDrawPage: function () {

  // ✅ Get company from localStorage
  const selected = localStorage.getItem("SelectedCompany");

  let companyName = "PHADKE PRAKASHAN";
  let address = "Kolhapur";

  if (selected) {
    try {
      const parsed = JSON.parse(selected);
      companyName = parsed.CompanyName || companyName;
      address = parsed.Address1 || address;
    } catch (e) {
      console.error("Company parse error", e);
    }
  }

  // ✅ HEADER
  pdf.setFont("times", "bold");
  pdf.setFontSize(16);

  pdf.text(
    companyName,
    pageWidth / 2,
    10,
    { align: "center" }
  );

  // ✅ ADDRESS
  pdf.setFontSize(11);

  pdf.text(
    address,
    pageWidth / 2,
    15,
    { align: "center" }
  );

  // ✅ TITLE
  pdf.setFontSize(12);

  pdf.text(
    "Yearly TDS Register",
    pageWidth / 2,
    21,
    { align: "center" }
  );

  // ✅ PERIOD
  pdf.setFontSize(10);

  pdf.text(
    `From ${startDate} to ${endDate}`,
    pageWidth / 2,
    27,
    { align: "center" }
  );

}
      });

      window.open(pdf.output("bloburl"), "_blank");

    } catch (error) {

      console.error(error);

    } finally {

      setPrinting(false);

    }

  };

  const handleClose = () => {
    window.history.back();
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        background: "#eef2f7",
        display: "flex",
        justifyContent: "center",
        pt: 5
      }}
    >

      <Box width={520}>

        <Typography
          variant="h6"
          fontWeight={600}
          textAlign="center"
          mb={3}
        >
          Yearly TDS Register
        </Typography>

        <Paper sx={{ p: 3 }}>

          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <DateRangeIcon color="primary"/>
            <Typography fontWeight={600}>
              Period
            </Typography>
          </Box>

          <Grid container spacing={2}>

            <Grid item xs={6}>

              <TextField
                label="Start Date"
                type="date"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e)=>setStartDate(e.target.value)}
              />

            </Grid>

            <Grid item xs={6}>

              <TextField
                label="End Date"
                type="date"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={(e)=>setEndDate(e.target.value)}
              />

            </Grid>

          </Grid>

        </Paper>

        <Box textAlign="center" mt={3}>

          <Button
            variant="contained"
            startIcon={
              printing
              ? <CircularProgress size={18}/>
              : <PrintIcon/>
            }
            onClick={handlePrint}
          >
            {printing ? "Generating PDF..." : "Print Report"}
          </Button>

          <Button
            variant="contained"
            color="error"
            sx={{ ml: 2 }}
            startIcon={<CloseIcon/>}
            onClick={handleClose}
          >
            Close
          </Button>

        </Box>

      </Box>

    </Box>

  );

}