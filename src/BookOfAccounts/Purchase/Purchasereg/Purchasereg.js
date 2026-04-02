

import React, { useState, useEffect } from "react";
import {
  Box, Paper, Typography, TextField, Radio, RadioGroup,
  FormControlLabel, Checkbox, Select, MenuItem, Button,
  Grid, Autocomplete, CircularProgress
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import DateRangeIcon from "@mui/icons-material/DateRange";

import { useNavigate } from "react-router-dom";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const salesTaxOptions = [
  { label: "C.S.T. 4%", taxId: 1 },
  { label: "CST 12.5%", taxId: 2 },
  { label: "Exempted", taxId: 3 },
  { label: "Expenses", taxId: 4 },
  { label: "GST 5%", taxId: 5 },
  { label: "GST 12%", taxId: 6 },
  { label: "GST 18%", taxId: 7 },
  { label: "GST 28%", taxId: 8 },
  { label: "IGST 5%", taxId: 9 },
  { label: "IGST 12%", taxId: 10 },
  { label: "IGST 18%", taxId: 11 },
  { label: "IGST 28%", taxId: 12 },
  { label: "Lbr Chgs.", taxId: 13 },
  { label: "R.D.", taxId: 14 }
];

export default function PurchaseRegister() {

  const navigate = useNavigate();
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

const fy = getFinancialYear();

const [startDate, setStartDate] = useState(fy.start);
const [endDate, setEndDate] = useState(fy.end);
  const [showListing, setShowListing] = useState("no");

  const [party, setParty] = useState(null);
  const [parties, setParties] = useState([]);
  const [loadingParties, setLoadingParties] = useState(true);
  const [activeCompany, setActiveCompany] = useState(null);
  const [selectedTaxIds, setSelectedTaxIds] = useState([]);

useEffect(() => {
  const fetchParties = async () => {
    try {
      const res = await fetch(
        "https://publication.microtechsolutions.net.in/php/Accountget.php"
      );

      const data = await res.json();

      console.log("Account API:", data);

      const partiesData = Array.isArray(data?.data)
        ? data.data
        : [];

      setParties(partiesData);

      // ✅ SUCCESS TOAST
      if (partiesData.length > 0) {
        toast.success(`✅ ${partiesData.length} parties loaded`);
      }

    } catch (err) {
      console.error(err);

      toast.error("❌ Failed to load parties!", {
        style: {
          borderRadius: "10px",
          background: "#d32f2f",
          color: "#fff"
        }
      });

    } finally {
      setLoadingParties(false);
    }
  };

  fetchParties();
}, []);

useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsed = JSON.parse(selected);
      setActiveCompany(parsed);

      console.log("Active Company:", parsed); // debug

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



  /* ================= PRINT REPORT ================= */
const handlePrint = async () => {

  // ✅ VALIDATION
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

  // ✅ LOADING TOAST
  const toastId = toast.loading("📄 Generating Purchase Report...");

  try {

    // ✅ API CALL
    const url =
      `https://publication.microtechsolutions.net.in/php/get/getPurchaseRegister.php` +
      `?fromdate=${startDate}` +
      `&todate=${endDate}` +
      `&showBillListing=${showListing}` +
      `&party=${party?.Id || ""}` +
      `&taxHead=${selectedTaxIds.join(",")}`;

    const response = await fetch(url);
    const data = await response.json();

    console.log("API RESPONSE:", data);

    // ✅ SAFE DATA MAPPING
    const rows = Array.isArray(data) ? data : [];

    // ❌ NO DATA
    if (!rows.length) {
      toast.update(toastId, {
        render: "📭 No data found!",
        type: "info",
        isLoading: false,
        autoClose: 3000
      });
      return;
    }

    // ✅ HELPER
    const toNumber = (v) => Number(String(v || 0).replace(/,/g, ""));

    // ✅ TOTALS
    const totalBill = rows.reduce((s,r)=>s+toNumber(r.Bill_Amt),0);
    const totalTax = rows.reduce((s,r)=>s+toNumber(r.Taxable_IGST_VAT),0);
    const totalCGST = rows.reduce((s,r)=>s+toNumber(r.CGST),0);
    const totalSGST = rows.reduce((s,r)=>s+toNumber(r.SGST),0);
    const totalAmount = rows.reduce((s,r)=>s+toNumber(r.Amount),0);

    // ✅ TABLE BODY
    const body = rows.map(r => [
      r.Date,
      r.PV_No,
      r.Supplier_Name,
      r.GSTIN,
      r.Bill_No,
      r.Bill_Date,
      r.Bill_Amt,
      r.Purchase_Type,
      r.Taxable_IGST_VAT,
      "",
      r.CGST,
      r.SGST,
      r.Account_Head,
      r.Amount
    ]);

    // ✅ TOTAL ROW
    body.push([
      "", "", "Total", "", "", "",
      totalBill.toFixed(2),
      "",
      totalTax.toFixed(2),
      "",
      totalCGST.toFixed(2),
      totalSGST.toFixed(2),
      "",
      totalAmount.toFixed(2)
    ]);

    // ✅ PDF
    const pdf = new jsPDF("landscape", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();

    autoTable(pdf, {
      startY: 35,
      head: [[
        "Date","PV No","Supplier Name","GSTIN",
        "Bill No","Bill Date","Bill Amt","Purchase Type",
        "Taxable","IGST/VAT","CGST","SGST","Account Head","Amount"
      ]],
      body,
      styles: { fontSize: 7, cellPadding: 2 },
didDrawPage: () => {

  const pageWidth = pdf.internal.pageSize.getWidth();

  const companyName = activeCompany?.CompanyName || "Company Name";
  const address = activeCompany?.Address1 || "";

  // ✅ COMPANY NAME (BIG + BOLD)
  pdf.setFont("times", "bold");
  pdf.setFontSize(14);

  pdf.text(
    companyName.toUpperCase(),
    pageWidth / 2,
    10,
    { align: "center" }
  );

  // ✅ ADDRESS (SECOND LINE)
  pdf.setFont("times", "normal");
  pdf.setFontSize(10);

  pdf.text(
    address,
    pageWidth / 2,
    16,
    { align: "center" }
  );

  // ✅ REPORT TITLE
  pdf.setFont("times", "bold");
  pdf.setFontSize(12);

  pdf.text(
    "Purchase Register",
    pageWidth / 2,
    22,
    { align: "center" }
  );

  // ✅ PARTY + DATE RANGE
  pdf.setFont("times", "normal");
  pdf.setFontSize(10);

  pdf.text(
    `Party: ${party?.AccountName || "All"} | ${startDate} to ${endDate}`,
    pageWidth / 2,
    28,
    { align: "center" }
  );

}
    });

    // ✅ OPEN PDF
    window.open(pdf.output("bloburl"), "_blank");

    // ✅ SUCCESS TOAST
    toast.update(toastId, {
      render: "✅ Purchase report generated successfully!",
      type: "success",
      isLoading: false,
      autoClose: 3000
    });

  } catch (err) {

    console.error("PRINT ERROR:", err);

    const errorMessage =
      err?.response?.data?.message ||
      err?.message ||
      "Something went wrong while generating report!";

    // ✅ ERROR TOAST
    toast.update(toastId, {
      render: `❌ ${errorMessage}`,
      type: "error",
      isLoading: false,
      autoClose: 4000
    });
  }

}; // ✅ VERY IMPORTANT (function closed properly)

  const handleClose = () => navigate(-1);

  return (

    <Box sx={{minHeight:"100vh",background:"#eef2f7",display:"flex",justifyContent:"center",pt:1}}>

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Box width={700}>

        <Typography variant="h5" fontWeight={600} textAlign="center">
          Purchase Register
        </Typography>

        {/* PERIOD */}

        <Paper sx={{p:1,mb:1}}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <DateRangeIcon color="primary"/>
            <Typography fontWeight={600}>Period</Typography>
          </Box>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                type="date"
                label="Start Date"
                size="small"
                fullWidth
                InputLabelProps={{shrink:true}}
                value={startDate}
                onChange={(e)=>setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                type="date"
                label="End Date"
                size="small"
                fullWidth
                InputLabelProps={{shrink:true}}
                value={endDate}
                onChange={(e)=>setEndDate(e.target.value)}
              />
            </Grid>

          </Grid>

        </Paper>

        {/* SHOW BILL LISTING */}

        <Paper sx={{p:2,mb:2}}>

          <Typography fontWeight={600}>Show Bill Listing ?</Typography>

          <RadioGroup row value={showListing}
            onChange={(e)=>setShowListing(e.target.value)}>

            <FormControlLabel value="yes" control={<Radio/>} label="Yes"/>
            <FormControlLabel value="no" control={<Radio/>} label="No"/>

          </RadioGroup>

        </Paper>

        {/* PARTY */}

        <Paper sx={{p:2,mb:2}}>

          <Typography fontWeight={700} mb={1}>Party</Typography>

          <Autocomplete
            options={parties}
            loading={loadingParties}
            getOptionLabel={(option)=>option.AccountName || ""}
            value={party}
            onChange={(e,val)=>setParty(val)}
            renderInput={(params)=>(
              <TextField {...params} placeholder="Search Party"
                InputProps={{
                  ...params.InputProps,
                  endAdornment:(
                    <>
                      {loadingParties && <CircularProgress size={20}/>}
                      {params.InputProps.endAdornment}
                    </>
                  )
                }}
              />
            )}
          />

        </Paper>

        {/* TAX HEAD */}

        <Paper sx={{p:2,mb:2}}>

          <Typography fontWeight={700} mb={1}>Tax Head</Typography>

          <Select
            multiple
            fullWidth
            size="small"
            value={selectedTaxIds}
            onChange={(e)=>setSelectedTaxIds(e.target.value)}
          >

            {salesTaxOptions.map((tax)=>(
              <MenuItem key={tax.taxId} value={tax.taxId}>
                <Checkbox checked={selectedTaxIds.includes(tax.taxId)}/>
                {tax.label}
              </MenuItem>
            ))}

          </Select>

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