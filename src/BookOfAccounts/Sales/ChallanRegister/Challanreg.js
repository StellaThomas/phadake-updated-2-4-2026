
import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Grid,
  Autocomplete,
  CircularProgress,
  Stack
} from "@mui/material";

import axios from "axios";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ChallanRegisterPrint from "./ChallanregisterPrint";

export default function ChallanRegister() {

  const getFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    if (month >= 4) {
      return {
        start: `${year}-04-01`,
        end: `${year + 1}-03-31`
      };
    } else {
      return {
        start: `${year - 1}-04-01`,
        end: `${year}-03-31`
      };
    }
  };

  // ✅ STEP 2: CALL FUNCTION
  const fy = getFinancialYear();

  // ✅ STEP 3: STATES
  const [startDate, setStartDate] = useState(fy.start);
  const [endDate, setEndDate] = useState(fy.end);
  const [showBooks, setShowBooks] = useState("No");
  
 
  const [parties, setParties] = useState([]);
  const [party, setParty] = useState(null);
  const [loadingParties, setLoadingParties] = useState(false);

  const [reportData, setReportData] = useState([]);
  const [printing, setPrinting] = useState(false);
  const [activeCompany, setActiveCompany] = useState(null);

  const reportRef = useRef(null);

  /* Fetch Party List */
  useEffect(() => {

  const fetchAccounts = async () => {

    setLoadingParties(true);

    try {

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Accountget.php"
      );

      console.log("API RESPONSE:", res.data); // DEBUG

      const accounts = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setParties(accounts);

    } catch (err) {

      console.error("Error fetching accounts:", err);

    } finally {

      setLoadingParties(false);

    }

  };

  fetchAccounts();

}, []);

  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsed = JSON.parse(selected);
      setActiveCompany(parsed);
    } catch (e) {
      console.error("Company parse error", e);
    }
  }
}, []);




  /* PRINT BUTTON */
  const handlePrint = async () => {

  // ✅ VALIDATION FIRST
  if (!activeCompany) {
    toast.error("🏢 Please select company first!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored"
    });
    return;
  }

  if (!party) {
    toast.warning("👤 Please select Party!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored"
    });
    return;
  }

  try {
    setPrinting(true);

    const newTab = window.open("", "_blank");

    const showBooksValue = showBooks === "Yes" ? "yes" : "no";

    const response = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getChallanRegister.php",
      {
        params: {
          fromdate: startDate,
          todate: endDate,
          showBooks: showBooksValue,
          party: party?.Id || "",
          companyId: activeCompany?.Id || ""   // ✅ IMPORTANT
        }
      }
    );

    const data = Array.isArray(response.data) ? response.data : [];

    // ✅ NO DATA TOAST
    if (!data.length) {
      toast.info("📭 No data found!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored"
      });
      setPrinting(false);
      return;
    }

    setReportData(data);

    setTimeout(async () => {

      const element = reportRef.current;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= 297;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;

        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

        heightLeft -= 297;
      }

      const blob = pdf.output("blob");
      const url = URL.createObjectURL(blob);

      newTab.location.href = url;

      toast.success("✅ Challan Report Generated!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored"
      });

      setPrinting(false);

    }, 600);

  } catch (error) {

    console.error("API Error:", error);

    toast.error("❌ Failed to generate report!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored"
    });

    setPrinting(false);
  }
};

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 6,
        px: 2
      }}
    >

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Paper
        elevation={5}
        sx={{
          width: "100%",
          maxWidth: 1000,
          p: 4,
          borderRadius: 3
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          mb={4}
        >
          Challan Register
        </Typography>

        <Grid container spacing={3}>

          {/* PERIOD */}
          <Grid item xs={12} md={8}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography fontWeight="bold" mb={2}>
                Period
              </Typography>

              <Stack direction="row" spacing={2}>

                <TextField
                  label="Start Date"
                  type="date"
                  fullWidth
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />

                <TextField
                  label="End Date"
                  type="date"
                  fullWidth
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />

              </Stack>
            </Paper>
          </Grid>

          {/* SHOW BOOKS */}
          <Grid item xs={12} md={4}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography fontWeight="bold" mb={2}>
                Show Books ?
              </Typography>

              <RadioGroup
                row
                value={showBooks}
                onChange={(e) => setShowBooks(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>

            </Paper>
          </Grid>

          {/* PARTY */}
          <Grid item xs={12}>
           <Autocomplete
  options={parties}
  loading={loadingParties}
  getOptionLabel={(option) => option.AccountName || ""}
  isOptionEqualToValue={(option, value) => option.Id === value.Id}
  value={party}
  onChange={(e, newValue) => setParty(newValue)}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Party"
      fullWidth
      InputProps={{
        ...params.InputProps,
        endAdornment: (
          <>
            {loadingParties && <CircularProgress size={20} />}
            {params.InputProps.endAdornment}
          </>
        )
      }}
    />
  )}
/>
          </Grid>

          {/* BUTTONS */}
          <Grid item xs={12}>
            <Stack direction="row" spacing={2}>

              <Button
                variant="contained"
                size="large"
                startIcon={<PrintIcon />}
                onClick={handlePrint}
                disabled={printing}
                sx={{ px: 4 }}
              >
              {printing ? (
  <>
    <CircularProgress size={20} sx={{ color: "#fff", mr: 1 }} />
    Generating...
  </>
) : (
  "Print"
)}
              </Button>

              <Button
                variant="contained"
                color="error"
                size="large"
                startIcon={<CloseIcon />}
                onClick={() => window.history.back()}
                sx={{ px: 4 }}
              >
                Close
              </Button>

            </Stack>
          </Grid>

        </Grid>

      </Paper>

      {/* Hidden Print Area */}
      <Box sx={{ position: "absolute", top: "-10000px", left: "-10000px" }}>
        <div ref={reportRef}>
        <ChallanRegisterPrint
  data={reportData}
  startDate={startDate}
  endDate={endDate}
  showBooks={showBooks}
  activeCompany={activeCompany}   // ✅ ADD THIS
/>
        </div>
      </Box>

    </Box>
  );
}