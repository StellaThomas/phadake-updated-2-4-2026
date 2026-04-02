

import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Button,
  Grid,
  CircularProgress
} from "@mui/material";

import { Autocomplete } from "@mui/material";
import axios from "axios";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import DateRangeIcon from "@mui/icons-material/DateRange";
import PeopleIcon from "@mui/icons-material/People";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useNavigate } from "react-router-dom";

export default function SalesSummaryDatewise() {

  const navigate = useNavigate();


  const [excelOutput, setExcelOutput] = useState(false);
  const [showSummary, setShowSummary] = useState("no");

  const [partyList, setPartyList] = useState([]);
  const [party, setParty] = useState(null);
  const [activeCompany, setActiveCompany] = useState(null);

  const [loading, setLoading] = useState(true);

  // ✅ FUNCTION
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

// ✅ USE IT
const fy = getFinancialYear();

const [startDate, setStartDate] = useState(fy.start);
const [endDate, setEndDate] = useState(fy.end);
useEffect(() => {
  const fetchAccounts = async () => {
    try {
      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Accountget.php"
      );

      console.log("Accounts API:", res.data);

      const accounts = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setPartyList(accounts);

      // ✅ SUCCESS TOAST
      toast.success(`✅ ${accounts.length} parties loaded`);
      
    } catch (err) {
      console.error(err);

      toast.error("❌ Failed to load parties!", {
        style: {
          background: "#d32f2f",
          color: "#fff"
        }
      });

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
      const parsedCompany = JSON.parse(selected);
      setActiveCompany(parsedCompany);

      console.log("Active Company:", parsedCompany); // debug

    } catch (e) {
      console.error("Error parsing company data", e);
    }
  }
}, []);


  /* ================= PRINT REPORT ================= */


  const handlePrint = async () => {

    
  if (!activeCompany) {
  toast.error("🏢 Please select company first!", {
    style: {
      borderRadius: "10px",
      background: "#d32f2f",
      color: "#fff"
    }
  });
  return;
}

if (!party) {
  toast.warning("👤 Please select party!", {
    style: {
      borderRadius: "10px",
      background: "#f57c00",
      color: "#fff"
    }
  });
  return;
}

    try {

      const response = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getSalesSummaryDatewise.php",
        {
          params: {
            fromdate: startDate,
            todate: endDate,
            excelOutput: excelOutput ? "yes" : "no",
            showSummary: showSummary,
            party: party?.Id || ""
          }
        }
      );

      const rows = Array.isArray(response.data) ? response.data : [];

      if (!rows.length) {
  toast.info("📭 No data found!", {
    style: {
      borderRadius: "10px",
      background: "#0288d1",
      color: "#fff"
    }
  });
  return;
}

      /* ===== TOTALS ===== */

      const totalNet = rows.reduce((a,b)=>a+Number(b["Net Amount"]||0),0);
      const totalRound = rows.reduce((a,b)=>a+Number(b["Other Charges / Round Off"]||0),0);
      const totalCash = rows.reduce((a,b)=>a+Number(b["Cash"]||0),0);
      const totalCredit = rows.reduce((a,b)=>a+Number(b["Credit"]||0),0);

      /* ===== TABLE BODY ===== */

      const body = rows.map(r=>[
        r["Date"],
        r["Particulars"],
        Number(r["Net Amount"]||0).toLocaleString("en-IN",{minimumFractionDigits:2}),
        Number(r["Other Charges / Round Off"]||0).toLocaleString("en-IN",{minimumFractionDigits:2}),
        Number(r["Cash"]||0).toLocaleString("en-IN",{minimumFractionDigits:2}),
        Number(r["Credit"]||0).toLocaleString("en-IN",{minimumFractionDigits:2})
      ]);

      body.push([
        "",
        "Total",
        totalNet.toLocaleString("en-IN",{minimumFractionDigits:2}),
        totalRound.toLocaleString("en-IN",{minimumFractionDigits:2}),
        totalCash.toLocaleString("en-IN",{minimumFractionDigits:2}),
        totalCredit.toLocaleString("en-IN",{minimumFractionDigits:2})
      ]);

      const pdf = new jsPDF("p","mm","a4");

      const pageWidth = pdf.internal.pageSize.getWidth();

      autoTable(pdf,{
        startY:40,

        head:[[
          "Date",
          "Particulars",
          "Net Amount",
          "Other Charges / Round Off",
          "Cash",
          "Credit"
        ]],

        body,

        styles:{
          fontSize:9
        },

        columnStyles:{
          2:{halign:"right"},
          3:{halign:"right"},
          4:{halign:"right"},
          5:{halign:"right"}
        },
        
didDrawPage: () => {

  const pageWidth = pdf.internal.pageSize.getWidth();

  // ✅ COMPANY NAME
  pdf.setFontSize(14);
  pdf.setFont("times", "bold");

  pdf.text(
    activeCompany?.CompanyName || "Company Name",
    pageWidth / 2,
    10,
    { align: "center" }
  );

  // ✅ ADDRESS
  pdf.setFontSize(10);

  pdf.text(
    activeCompany?.Address1 || "",
    pageWidth / 2,
    16,
    { align: "center" }
  );

  // ✅ REPORT TITLE
  pdf.setFontSize(12);

  pdf.text(
    "Sales Register Summary",
    pageWidth / 2,
    22,
    { align: "center" }
  );

  // ✅ DATE RANGE
  pdf.setFontSize(10);

  pdf.text(
    `From ${startDate} to ${endDate}`,
    pageWidth / 2,
    28,
    { align: "center" }
  );

}

      });

      window.open(pdf.output("bloburl"),"_blank");

      toast.success(`✅ ${activeCompany?.CompanyName} report generated!`, {
  style: {
    borderRadius: "10px",
    background: "#2e7d32",
    color: "#fff"
  }
});

    } catch(err){

    console.error("API Error:", err);

toast.error("❌ Failed to generate report!", {
  style: {
    borderRadius: "10px",
    background: "#d32f2f",
    color: "#fff"
  }
});
    }

  };

  const handleClose = () => navigate(-1);

  return (

    <Box sx={{
      minHeight:"100vh",
      background:"#eef2f7",
      display:"flex",
      justifyContent:"center",
      pt:1
    }}>

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Box width={680}>

        <Typography variant="h5" textAlign="center" fontWeight={600}>
          Sales Summary Datewise
        </Typography>

        {/* PERIOD */}

        <Paper sx={{p:2,mb:1}}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <DateRangeIcon color="primary"/>
            <Typography fontWeight={600}>Period</Typography>
          </Box>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                type="date"
                label="Start Date"
                fullWidth
                size="small"
                InputLabelProps={{shrink:true}}
                value={startDate}
                onChange={(e)=>setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                type="date"
                label="End Date"
                fullWidth
                size="small"
                InputLabelProps={{shrink:true}}
                value={endDate}
                onChange={(e)=>setEndDate(e.target.value)}
              />
            </Grid>

          </Grid>

          <FormControlLabel
            control={<Checkbox checked={excelOutput} onChange={(e)=>setExcelOutput(e.target.checked)}/>}
            label="Excel Output?"
          />

        </Paper>

        {/* SUMMARY */}

        <Paper sx={{p:2,mb:2}}>

          <Typography fontWeight={600}>Show Summary ?</Typography>

          <RadioGroup row value={showSummary} onChange={(e)=>setShowSummary(e.target.value)}>
            <FormControlLabel value="yes" control={<Radio/>} label="Yes"/>
            <FormControlLabel value="no" control={<Radio/>} label="No"/>
          </RadioGroup>

        </Paper>

        {/* PARTY */}

        <Paper sx={{p:2}}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <PeopleIcon color="primary"/>
            <Typography fontWeight={600}>Party</Typography>
          </Box>

          <Autocomplete
            size="small"
            options={partyList}
            loading={loading}
            getOptionLabel={(option)=>option.AccountName||""}
            value={party}
            onChange={(e,val)=>setParty(val)}
            renderInput={(params)=>(
              <TextField
                {...params}
                placeholder="Type to search..."
                InputProps={{
                  ...params.InputProps,
                  endAdornment:(
                    <>
                      {loading && <CircularProgress size={20}/>}
                      {params.InputProps.endAdornment}
                    </>
                  )
                }}
              />
            )}
          />

        </Paper>

        {/* BUTTONS */}

        <Box display="flex" justifyContent="center" gap={3} mt={3}>

          <Button variant="contained" startIcon={<PrintIcon/>} onClick={handlePrint}>
            Print Report
          </Button>

          <Button variant="contained" color="error" startIcon={<CloseIcon/>} onClick={handleClose}>
            Close
          </Button>

        </Box>

      </Box>

    </Box>

  );

}