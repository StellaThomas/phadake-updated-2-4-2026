
import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import DateRangeIcon from "@mui/icons-material/DateRange";

import dayjs from "dayjs";
import axios from "axios";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PurchaseRegisterMonthlySummaryPrint from "./PurchaseregMonthSummaryPrint";

export default function PurchaseRegisterMonthlySummary() {

  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsed = JSON.parse(selected);
      setActiveCompany(parsed);

      toast.success(`🏢 ${parsed.CompanyName} selected`, {
        style: {
          borderRadius: "10px",
          background: "#2e7d32",
          color: "#fff"
        }
      });

    } catch (e) {
      console.error("Company parse error", e);
    }
  } else {
    toast.warning("⚠️ No company selected!");
  }
}, []);



  const reportRef = useRef(null);

  const [printing, setPrinting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeCompany, setActiveCompany] = useState(null);

  const [rows, setRows] = useState([]);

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

  const [startDate, setStartDate] =
    useState(fyStart.format("YYYY-MM-DD"));

  const [endDate, setEndDate] =
    useState(fyEnd.format("YYYY-MM-DD"));

const fetchSummary = async () => {

  setLoading(true);

  try {

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getPurchaseRegisterMonthlySummary.php",
      {
        params: {
          fromdate: startDate,
          todate: endDate
        }
      }
    );

    const data = res.data || [];

    setRows(data);

    return data;   // ✅ IMPORTANT

  } catch (err) {

    console.error(err);
    return [];

  } finally {
    setLoading(false);
  }
};
const handlePrint = async () => {

  // ✅ VALIDATION
  if (!activeCompany) {
    toast.error("🏢 Please select company first!");
    return;
  }

  const toastId = toast.loading("📄 Generating Monthly Summary...");

  const data = await fetchSummary();

  if (!data.length) {
    toast.update(toastId, {
      render: "📭 No data found!",
      type: "info",
      isLoading: false,
      autoClose: 3000
    });
    return;
  }

  setPrinting(true);

  setTimeout(async () => {

    try {

      const canvas = await html2canvas(reportRef.current, { scale: 2 });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

      window.open(pdf.output("bloburl"), "_blank");

      toast.update(toastId, {
        render: `✅ ${activeCompany.CompanyName} report generated!`,
        type: "success",
        isLoading: false,
        autoClose: 3000
      });

    } catch (error) {

      console.error(error);

      toast.update(toastId, {
        render: "❌ Failed to generate report!",
        type: "error",
        isLoading: false,
        autoClose: 4000
      });

    } finally {
      setPrinting(false);
    }

  }, 600);
};


  return (

    <Box sx={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#eef2f7,#e3e8f0)",
      display:"flex",
      justifyContent:"center",
      pt:4
    }}>

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Box width={520}>

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          Monthly Purchase Summary
        </Typography>

        <Paper elevation={5} sx={{p:2.5,borderRadius:2.5}}>

          <Box display="flex" alignItems="center" gap={1} mb={1.5}>
            <DateRangeIcon fontSize="small" color="primary"/>
            <Typography fontWeight={600}>Period</Typography>
          </Box>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                label="Start Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{shrink:true}}
                value={startDate}
                onChange={(e)=>setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="End Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{shrink:true}}
                value={endDate}
                onChange={(e)=>setEndDate(e.target.value)}
              />
            </Grid>

          </Grid>

        </Paper>

        <Box display="flex" justifyContent="center" gap={2.5} mt={3}>

          <Button
            variant="contained"
            startIcon={<PrintIcon/>}
            onClick={handlePrint}
            disabled={printing || loading}
          >
            {printing ? "Generating..." : "Print"}
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon/>}
            onClick={()=>window.history.back()}
          >
            Close
          </Button>

        </Box>

        {loading &&
          <Box textAlign="center" mt={2}>
            <CircularProgress size={24}/>
          </Box>
        }

      </Box>

      <Box sx={{position:"absolute",top:-10000,left:-10000}}>

        <div ref={reportRef}>

          <PurchaseRegisterMonthlySummaryPrint
  startDate={startDate}
  endDate={endDate}
  rows={rows}
  activeCompany={activeCompany}   // ✅ IMPORTANT
/>


        </div>

      </Box>

    </Box>
  );
}