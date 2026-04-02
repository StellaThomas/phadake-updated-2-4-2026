

import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Radio,
  RadioGroup,
  Grid,
  CircularProgress,
  Autocomplete
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import DateRangeIcon from "@mui/icons-material/DateRange";
import PeopleIcon from "@mui/icons-material/People";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SalesRegister() {

  const navigate = useNavigate();
;

  const [excelOutput, setExcelOutput] = useState(false);
  const [summary, setSummary] = useState("no");
  const [salesToCanvassor, setSalesToCanvassor] = useState(false);

  const [partyList, setPartyList] = useState([]);
  const [party, setParty] = useState(null);

  const [loading, setLoading] = useState(true);
  const [rowsData, setRowsData] = useState([]);
const reportRef = React.useRef(null);
const [printing, setPrinting] = useState(false);
  const [activeCompany, setActiveCompany] = useState(null);
// ✅ FIRST DEFINE FUNCTION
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

// ✅ THEN USE IT
const fy = getFinancialYear();

const [startDate, setStartDate] = useState(fy.start);
const [endDate, setEndDate] = useState(fy.end);


  useEffect(() => {
  const fetchAccounts = async () => {
    try {
      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Accountget.php"
      );

      console.log("API RESPONSE:", res.data); // 🔍 DEBUG

      // ✅ CORRECT EXTRACTION
      const accounts = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setPartyList(accounts);

    } catch (error) {
      console.error("API ERROR:", error);
    } finally {
      setLoading(false);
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

  /* ================= PRINT REPORT ================= */
 const handlePrint = async () => {

  // ✅ VALIDATION
  if (!activeCompany) {
    toast.error("🏢 Please select company first!");
    return;
  }

  if (!party) {
    toast.warning("👤 Please select party!");
    return;
  }

  try {
    const response = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getSalesRegister.php",
      {
        params: {
          fromdate: startDate,
          todate: endDate,
          excelOutput: excelOutput ? "yes" : "no",
          showSummary: summary,
          salesToCanvassors: salesToCanvassor ? "yes" : "no",
          party: party
        }
      }
    );

    console.log("API:", response.data);

    // ✅ HANDLE BOTH API FORMATS
    const rows = Array.isArray(response.data)
      ? response.data
      : Array.isArray(response.data?.data)
      ? response.data.data
      : [];

    if (!rows.length) {
      toast.info("📭 No data found!");
      return;
    }

    // ✅ CREATE PDF
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();

    // ✅ HEADER
    doc.setFont("times", "bold");
    doc.setFontSize(14);

    doc.text(
      activeCompany?.CompanyName || "Company Name",
      pageWidth / 2,
      10,
      { align: "center" }
    );

    doc.setFontSize(10);

    doc.text(
      activeCompany?.Address1 || "",
      pageWidth / 2,
      16,
      { align: "center" }
    );

    doc.setFontSize(12);

    doc.text(
      "SALES REGISTER",
      pageWidth / 2,
      22,
      { align: "center" }
    );

    doc.setFontSize(10);

    doc.text(
      `From ${startDate} To ${endDate}`,
      pageWidth / 2,
      28,
      { align: "center" }
    );

    // ✅ TABLE HEAD
    const tableColumn = [
      "Sr No",
      "Party Name",
      "P.S",
      "Bill No",
      "Books",
      "Cash",
      "Credit",
      "Dispatch"
    ];

    // ✅ TABLE BODY
    const tableRows = rows.map((row) => {

      const amount = Number(row["Invoice Amount"] || 0);

      const cash =
        row["Cash Credit"] === "Cash"
          ? amount.toLocaleString("en-IN")
          : "";

      const credit =
        row["Cash Credit"] === "Credit"
          ? amount.toLocaleString("en-IN")
          : "";

      return [
        row["Sr No"],
        row["Party Name & Place"],
        row["P.S"],
        row["Bill No"],
        row["No Books"],
        cash,
        credit,
        row["Dispatch Mode"]
      ];
    });

    // ✅ GENERATE TABLE
    autoTable(doc, {
      startY: 32,
      head: [tableColumn],
      body: tableRows,
      styles: {
        fontSize: 8
      },
      headStyles: {
        fillColor: [41, 128, 185]
      },

      // ✅ FOOTER (PAGE NUMBER)
      didDrawPage: function () {
        doc.setFontSize(9);
        doc.text(
          "Page " + doc.internal.getNumberOfPages(),
          pageWidth - 20,
          290
        );
      }
    });

    // ✅ OPEN PDF IN NEW TAB
    window.open(doc.output("bloburl"), "_blank");

    toast.success("✅ Report Generated Successfully!");

  } catch (error) {
    console.error("API ERROR:", error);
    toast.error("❌ Failed to generate report!");
  }
};

const formatDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

  const handleClose = () => navigate(-1);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#eef2f7,#e3e8f0)",
        display: "flex",
        justifyContent: "center",
        pt: 1
      }}
    >

<ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Box width={700}>

        <Typography variant="h5" fontWeight={600} textAlign="center" mb={1}>
          Sales Register
        </Typography>

        <Paper elevation={4} sx={{ p: 2, mb: 1 }}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <DateRangeIcon fontSize="small" color="primary" />
            <Typography fontWeight={600}>Period</Typography>
          </Box>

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

          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={excelOutput}
                onChange={(e) => setExcelOutput(e.target.checked)}
              />
            }
            label="Excel Output?"
          />

        </Paper>

        <Paper elevation={4} sx={{ p: 2, mb: 2 }}>

          <Typography fontWeight={600}>Show Summary ?</Typography>

          <RadioGroup row value={summary} onChange={(e) => setSummary(e.target.value)}>
            <FormControlLabel value="yes" control={<Radio size="small" />} label="Yes" />
            <FormControlLabel value="no" control={<Radio size="small" />} label="No" />
          </RadioGroup>

        </Paper>

        <Paper elevation={4} sx={{ p: 1, mb: 1 }}>

          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={salesToCanvassor}
                onChange={(e) => setSalesToCanvassor(e.target.checked)}
              />
            }
            label="Sales To Canvassors?"
          />

        </Paper>

        <Paper elevation={4} sx={{ p: 1 }}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <PeopleIcon fontSize="small" color="primary" />
            <Typography fontWeight={600}>Party</Typography>
          </Box>

         <Autocomplete
  size="small"
  fullWidth
  options={partyList}
  loading={loading}
  getOptionLabel={(option) => option.AccountName || ""}
  isOptionEqualToValue={(option, value) => option.Id === value.Id}
  value={partyList.find((item) => item.Id === party) || null}
  onChange={(event, newValue) => {
    console.log("Selected Party:", newValue); // 🔍 DEBUG
    setParty(newValue ? newValue.Id : null);
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      placeholder="Type to search..."
      InputProps={{
        ...params.InputProps,
        endAdornment: (
          <>
            {loading && <CircularProgress size={20} />}
            {params.InputProps.endAdornment}
          </>
        )
      }}
    />
  )}
/>

        </Paper>

        <Box display="flex" justifyContent="center" gap={3} mt={3}>
  <Button
  variant="contained"
  startIcon={<PrintIcon />}
  onClick={handlePrint}
  disabled={printing}
  sx={{
    px: 3,
    py: 1,
    fontWeight: 600,
    borderRadius: "8px"
  }}
>
  {printing ? "Generating..." : "Print Report"}
</Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
            onClick={handleClose}
          >
            Close
          </Button>

        </Box>

      </Box>

    </Box>
  );
}