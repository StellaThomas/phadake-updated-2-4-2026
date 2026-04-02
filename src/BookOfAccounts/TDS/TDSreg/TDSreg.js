

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Container,
  Grid,
  Autocomplete,
  Stack
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TDSPrintTemplate from "./TdsPrintTemplate";

export default function TDSRegister() {

  const reportRef = useRef();

  const [parties, setParties] = useState([]);
  const [selectedParty, setSelectedParty] = useState(null);
  const [summaryMode, setSummaryMode] = useState("no");

  const [rows, setRows] = useState([]);
  const [printing, setPrinting] = useState(false);

  const getFinancialYear = () => {

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    let startYear = year;
    let endYear = year + 1;

    if (month < 4) {
      startYear = year - 1;
      endYear = year;
    }

    return {
      start: `${startYear}-04-01`,
      end: `${endYear}-03-31`
    };
  };

  const [dates, setDates] = useState(getFinancialYear());
useEffect(() => {

  const loadParties = async () => {

    try {

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Accountget.php"
      );

      console.log("API Response:", res.data);

      // ✅ FIX: correct data extraction
      const data = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setParties(data.slice(0, 500)); // ✅ performance fix

      // ✅ ATTRACTIVE TOASTS
      if (data.length > 0) {

        toast.dismiss();

        toast.success(
          `✅ ${data.length} Parties Loaded Successfully 🎉`,
          {
            position: "top-right",
            autoClose: 2500,
            theme: "colored"
          }
        );

      } else {

        toast.info(
          "📭 No Party Records Found",
          {
            position: "top-right",
            autoClose: 2500,
            theme: "colored"
          }
        );

      }

    } catch (err) {

      console.error("Party API Error:", err);

      toast.error(
        "❌ Failed to load party list. Please try again!",
        {
          position: "top-right",
          autoClose: 3000,
          theme: "colored"
        }
      );

    }

  };

  loadParties();

}, []);

  const fetchTDS = async () => {

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getTDSRegister.php",
      {
        params: {
          fromdate: dates.start,
          todate: dates.end,
          showBooks: summaryMode,
          party: selectedParty?.AccountName || "ALL"
        }
      }
    );

    return res.data || [];
  };

  const handlePrint = async () => {

    setPrinting(true);

    const data = await fetchTDS();
    setRows(data);

    await new Promise(r => setTimeout(r, 1000));

    const element = reportRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = 210;
    const pageHeight = 297;

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    heightLeft -= pageHeight;

    while (heightLeft > 0) {

      position = heightLeft - imgHeight;

      pdf.addPage();

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

      heightLeft -= pageHeight;

    }

    window.open(pdf.output("bloburl"), "_blank");

    setPrinting(false);

  };

  return (

    <Container maxWidth="md" sx={{ py: 4 }}>

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Typography
        variant="h5"
        fontWeight={700}
        mb={3}
        color="primary"
        textAlign="center"
      >
        TDS Register
      </Typography>

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>

        <Grid container spacing={4}>

          <Grid item xs={12} md={6}>

            <Typography variant="subtitle2" fontWeight={700}>
              REPORT PERIOD
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 1, mb: 4 }}>

              <TextField
                label="From Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={dates.start}
                onChange={(e) =>
                  setDates({ ...dates, start: e.target.value })
                }
              />

              <TextField
                label="To Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={dates.end}
                onChange={(e) =>
                  setDates({ ...dates, end: e.target.value })
                }
              />

            </Stack>

            <RadioGroup
              row
              value={summaryMode}
              onChange={(e) => setSummaryMode(e.target.value)}
            >

              <FormControlLabel
                value="yes"
                control={<Radio />}
                label="Show Summary"
              />

              <FormControlLabel
                value="no"
                control={<Radio />}
                label="Detailed View"
              />

            </RadioGroup>

          </Grid>

          <Grid item xs={12} md={6}>

            <Typography variant="subtitle2" fontWeight={700}>
              SELECT PARTY
            </Typography>

            <Autocomplete
              options={parties}
              getOptionLabel={(option) => option.AccountName || ""}
              value={selectedParty}
              onChange={(e, v) => setSelectedParty(v)}
              renderInput={(params) => (
                <TextField {...params} size="small" />
              )}
              sx={{ mt: 1, mb: 4 }}
            />

            <Stack direction="row" spacing={2} sx={{ mt: 4 }}>

              <Button
                variant="contained"
                fullWidth
                startIcon={<PrintIcon />}
                onClick={handlePrint}
                disabled={printing}
                sx={{ bgcolor: "#1a237e", height: 45 }}
              >
                {printing ? "Generating..." : "GENERATE PRINT"}
              </Button>

              <Button
                variant="outlined"
                color="error"
                startIcon={<CloseIcon />}
                fullWidth
              >
                CLOSE
              </Button>

            </Stack>

          </Grid>

        </Grid>

      </Paper>

      <Box sx={{ position: "absolute", top: -10000, left: -10000 }}>

    

        <TDSPrintTemplate
          ref={reportRef}
          data={{
            dates,
            rows
          }}
        />

      </Box>

    </Container>

  );

}