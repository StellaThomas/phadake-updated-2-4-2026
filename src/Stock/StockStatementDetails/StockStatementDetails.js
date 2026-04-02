
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import {
  Box,
  Paper,
  Typography,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  Grid,
  Autocomplete,
  Container,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import autoTable from "jspdf-autotable";

export default function Stockstmtdetails() {

const [printing, setPrinting] = useState(false);
const [stockData, setStockData] = useState([]);


  /* ================= FINANCIAL YEAR ================= */

  const getFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    let startYear = month >= 4 ? year : year - 1;
    let endYear = startYear + 1;

    return {
      start: `${startYear}-04-01`,
      end: `${endYear}-03-31`
    };
  };

  const fy = getFinancialYear();

  /* ================= STATE ================= */

  const [startDate, setStartDate] = useState(fy.start);
  const [endDate, setEndDate] = useState(fy.end);
  const [closingOnly, setClosingOnly] = useState(false);

  const [publicationMode, setPublicationMode] = useState("all");
  const [groupMode, setGroupMode] = useState("all");
  const [standardMode, setStandardMode] = useState("all");

  const [publications, setPublications] = useState([]);
  const [groups, setGroups] = useState([]);
  const [standards, setStandards] = useState([]);

  const [selectedPublication, setSelectedPublication] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedStandard, setSelectedStandard] = useState(null);

  const [bookCode, setBookCode] = useState("");
  const [bookDetails, setBookDetails] = useState(null);
  const [activeCompany, setActiveCompany] = useState(null);
  const reportRef = useRef();

  /* ================= FETCH ================= */
useEffect(() => {

  // 🔥 PUBLICATIONS
  axios.get("https://publication.microtechsolutions.net.in/php/Publicationget.php")
    .then(res => {
      console.log("PUBLICATION API:", res.data);

      setPublications(
        Array.isArray(res.data)
          ? res.data
          : res.data?.data || []
      );
    })
    .catch(err => {
      console.error("Publication API Error:", err);
      setPublications([]);
    });


  // 🔥 BOOK GROUP
  axios.get("https://publication.microtechsolutions.net.in/php/BookGroupget.php")
    .then(res => {
      console.log("GROUP API:", res.data);

      setGroups(
        Array.isArray(res.data)
          ? res.data
          : res.data?.data || []
      );
    })
    .catch(err => {
      console.error("Group API Error:", err);
      setGroups([]);
    });


  // 🔥 STANDARDS
  axios.get("https://publication.microtechsolutions.net.in/php/Standardget.php")
    .then(res => {
      console.log("STANDARD API:", res.data);

      setStandards(
        Array.isArray(res.data)
          ? res.data
          : res.data?.data || []
      );
    })
    .catch(err => {
      console.error("Standard API Error:", err);
      setStandards([]);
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
}, []);   // ✅ MUST BE EMPTY

console.log("Active Company 👉", activeCompany);

  /* ================= BOOK SEARCH ================= */

  const handleBookSearch = async () => {
    if (!bookCode) return;

    try {
      const res = await axios.get(
        `https://publication.microtechsolutions.net.in/php/Bookcodeget.php?BookCode=${bookCode}`
      );
      setBookDetails(res.data?.[0] || null);
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (date) => {
  const d = new Date(date);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

const fetchStockData = async () => {
  try {
    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getStockStatementDetails.php",
      {
        params: {
          fromdate: formatDate(startDate),
          todate: formatDate(endDate)
        }
      }
    );

  
    console.log("API DATA:", res.data);

    return res.data.data || [];   // ✅ RETURN DATA
  } catch (err) {
    console.error("API ERROR:", err);
    return [];
  }
};

  const handleEnter = (e) => {
    if (e.key === "Enter") handleBookSearch();
  };

const handlePrint = async () => {
  try {
    // 🔥 1. Fetch latest data
    const data = await fetchStockData();

    // 🔥 2. Apply filters
    let filteredData = data;

    // ✅ Publication filter
    if (publicationMode === "selected" && selectedPublication) {
      filteredData = filteredData.filter(item =>
        item.PublicationName === selectedPublication.PublicationName
      );
    }

    // ✅ Book Group filter
    if (groupMode === "selected" && selectedGroup) {
      filteredData = filteredData.filter(item =>
        item.GroupName === selectedGroup.BookGroupName ||
        item.BookGroupName === selectedGroup.BookGroupName
      );
    }

    // ✅ Standard filter
    if (standardMode === "selected" && selectedStandard) {
      filteredData = filteredData.filter(item =>
        item.StandardName === selectedStandard.StandardName
      );
    }

    // ✅ Book Code filter
    if (bookCode) {
      filteredData = filteredData.filter(item =>
        item.BookCode?.toString() === bookCode.toString()
      );
    }

    // 🔥 3. Set ONLY filtered data
    setStockData(filteredData);

    // ✅ Optional: No data check
    if (filteredData.length === 0) {
      alert("No data found for selected filters");
    }

    const doc = new jsPDF("p", "mm", "a4");

    const from = formatDate(startDate);
    const to = formatDate(endDate);

    // 🔥 4. Use FILTERED DATA in PDF
    const tableRows = filteredData.map((item, index) => {
      const opening = Number(item.OpeningStock) || 0;
      const inward = Number(item.inwardtotal) || 0;
      const purchase = Number(item.purcahsetotal) || 0;
      const sales = Number(item.invoicetotal) || 0;

      const purchaseReturn = Number(item.purcahsereturntotal) || 0;
      const salesReturn = Number(item.salesreturntotal) || 0;
      const missprint = Number(item.missprinttotal) || 0;
      const raddi = Number(item.radditotal) || 0;

      const netPurchase = purchase - purchaseReturn;
      const netSales = sales - salesReturn;

      const closing =
        opening +
        inward +
        purchase +
        salesReturn -
        sales -
        purchaseReturn -
        missprint -
        raddi;

      return [
        index + 1,
        `${item.BookCode || ""} - ${item.BookName || item.BookNameMarathi || ""}`,
        opening,
        inward,
        netPurchase,
        netSales,
        missprint,
        raddi,
        closing
      ];
    });

    // 🔥 5. Generate PDF
    autoTable(doc, {
      margin: { top: 30 },
      head: [[
        "Sr No",
        "Particulars",
        "Op Stock",
        "Inward",
        "Purchase (-) Pur Ret",
        "Sales (-) Sales Ret",
        "Missprint",
        "Raddi",
        "Closing"
      ]],
      body: tableRows,
      styles: {
        fontSize: 7,
        cellPadding: 2,
        halign: "center"
      },
      columnStyles: {
        0: { cellWidth: 10 },
        1: { cellWidth: 45, halign: "left" }
      },
      didDrawPage: () => {
        doc.setFontSize(12);
       doc.text(
  activeCompany?.CompanyName || "PHADKE BOOK HOUSE",
  105,
  10,
  { align: "center" }
);

        doc.setFontSize(10);
        doc.text("Stock Statement", 105, 16, { align: "center" });

        doc.setFontSize(8);
        doc.text(`From ${from} To ${to}`, 105, 22, { align: "center" });

        const pageNumber = doc.internal.getCurrentPageInfo().pageNumber;
        doc.text(`Page ${pageNumber}`, 180, 10);
      }
    });

    // 🔥 6. Open PDF
    window.open(doc.output("bloburl"), "_blank");

  } catch (error) {
    console.error("PRINT ERROR:", error);
  }
};

  const boxStyle = {
    border: "1px solid #ccc",
    borderRadius: 1,
    p: 1,
    background: "#fff"
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ p: 1, bgcolor: "#f4f6f9", minHeight: "90vh" }}>

        <Typography variant="h6"  fontWeight={600}>
          Stock Statement Details
        </Typography>


        <Paper sx={boxStyle}>
          <Typography fontWeight={600} >Period</Typography>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={3}>
              <TextField type="date" fullWidth value={startDate}
                onChange={(e) => setStartDate(e.target.value)} />
            </Grid>

            <Grid item xs={3}>
              <TextField type="date" fullWidth value={endDate}
                onChange={(e) => setEndDate(e.target.value)} />
            </Grid>

            <Grid item xs={6}>
              <FormControlLabel
                control={<Checkbox checked={closingOnly}
                  onChange={(e) => setClosingOnly(e.target.checked)} />}
                label="Print Only Closing Stock"
              />
            </Grid>
          </Grid>
        </Paper>

        <Box mt={1} />

 
        <Grid container spacing={3}>

          {/* Publication */}
          <Grid item xs={6}>
            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Publication</Typography>

              <RadioGroup row value={publicationMode}
                onChange={(e) => setPublicationMode(e.target.value)}>
                <FormControlLabel value="all" control={<Radio />} label="All Publication" />
                <FormControlLabel value="selected" control={<Radio />} label="Selecting Publication" />
              </RadioGroup>

              {publicationMode === "selected" && (
                <Autocomplete
  fullWidth
  options={Array.isArray(publications) ? publications : []}
  getOptionLabel={(option) =>
    typeof option === "string"
      ? option
      : option?.PublicationName || ""
  }
  value={selectedPublication}
  onChange={(e, val) => setSelectedPublication(val)}
  isOptionEqualToValue={(option, value) =>
    option?.PublicationName === value?.PublicationName
  }
  renderInput={(params) => (
    <TextField {...params} placeholder="Select Publication" />
  )}
/>
              )}
            </Paper>
          </Grid>

          {/* Book Group */}
          <Grid item xs={6}>
            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Book Group</Typography>

              <RadioGroup row value={groupMode}
                onChange={(e) => setGroupMode(e.target.value)}>
              <FormControlLabel value="all" control={<Radio />} label="All Book Group" />
              <FormControlLabel value="selected" control={<Radio />} label="Select Book Group" />
              </RadioGroup>

              {groupMode === "selected" && (
               <Autocomplete
  fullWidth
  options={Array.isArray(groups) ? groups : []}
  getOptionLabel={(option) =>
    typeof option === "string"
      ? option
      : option?.BookGroupName || ""
  }
  value={selectedGroup}
  onChange={(e, val) => setSelectedGroup(val)}
  isOptionEqualToValue={(option, value) =>
    option?.BookGroupName === value?.BookGroupName
  }
  renderInput={(params) => (
    <TextField {...params} placeholder="Select Book Group" />
  )}
/>
              )}
            </Paper>
          </Grid>

           <Grid item xs={6}  >
            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Book Standard</Typography>

              <RadioGroup row value={standardMode}
                onChange={(e) => setStandardMode(e.target.value)}>
            <FormControlLabel value="all" control={<Radio />} label="All Standard" />
<FormControlLabel value="selected" control={<Radio />} label="Selecting Standard" />
              </RadioGroup>

              {standardMode === "selected" && (
                <Autocomplete
  fullWidth
  options={Array.isArray(standards) ? standards : []}
  getOptionLabel={(option) =>
    typeof option === "string"
      ? option
      : option?.StandardName || ""
  }
  value={selectedStandard}
  onChange={(e, val) => setSelectedStandard(val)}
  isOptionEqualToValue={(option, value) =>
    option?.StandardName === value?.StandardName
  }
  renderInput={(params) => (
    <TextField {...params} placeholder="Select Standard" />
  )}
/>
              )}
            </Paper>
          </Grid>


{/* Book Selection */}
<Grid item xs={6}>
  <Paper
    sx={{
      border: "1px solid #bdbdbd",
      borderRadius: 1,
      background: "#fff",
      p: 0
    }}
  >
    <Typography
      sx={{
        p: 1,
        borderBottom: "1px solid #bdbdbd",
        fontWeight: 600
      }}
    >
      Book Selection
    </Typography>

    <Box sx={{ p: 1 }}>

      {/* BOOK CODE INPUT */}
      <TextField
        fullWidth
        placeholder="Enter Book Code"
        value={bookCode}
        onChange={(e) => setBookCode(e.target.value)}
        onKeyDown={handleEnter}
        sx={{ mb: 1 }}
      />

      {/* SMALL HEIGHT TABLE */}
      <Box
        sx={{
          border: "1px solid #bdbdbd",
          height: 100,   // 🔥 reduced height
          overflowY: "auto"
        }}
      >
        <table width="100%" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th
                style={{
                  border: "1px solid #bdbdbd",
                  padding: "4px",
                  textAlign: "left"
                }}
              >
                Book Code
              </th>
              <th
                style={{
                  border: "1px solid #bdbdbd",
                  padding: "4px",
                  textAlign: "left"
                }}
              >
                Book Name
              </th>
            </tr>
          </thead>
          <tbody>
            {bookDetails && (
              <tr>
                <td
                  style={{
                    border: "1px solid #bdbdbd",
                    padding: "4px"
                  }}
                >
                  {bookCode}
                </td>
                <td
                  style={{
                    border: "1px solid #bdbdbd",
                    padding: "4px"
                  }}
                >
                  {bookDetails.BookName}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Box>

    </Box>
  </Paper>
</Grid>

        </Grid>

        {/* ================= BUTTONS ================= */}
<Box mt={2} textAlign="center">

  <Button
    variant="contained"
    startIcon={<PrintIcon />}
    onClick={handlePrint}
    sx={{
      backgroundColor: "#1976d2",
      px: 5,
      py: 1.5,
      mr: 3,
      borderRadius: 2,
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      "&:hover": {
        backgroundColor: "#1565c0"
      }
    }}
  >
    PRINT
  </Button>

  <Button
    variant="contained"
    startIcon={<CloseIcon />}
    sx={{
      backgroundColor: "#d32f2f",
      px: 5,
      py: 1.5,
      borderRadius: 2,
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      "&:hover": {
        backgroundColor: "#b71c1c"
      }
    }}
  >
    CLOSE
  </Button>

</Box>


{/* ================= PRINT STRUCTURE ================= */}
{/* ================= PRINT STRUCTURE ================= */}
<div style={{ position: "absolute", left: "-9999px", top: 0 }}>
  <div
    ref={reportRef}
    style={{
      width: "794px",
      minHeight: "1123px",
      padding: "30px 40px",
      fontFamily: "Times New Roman",
      fontSize: "12px",
      background: "#ffffff",
      color: "#000"
    }}
  >

    {/* HEADER */}
  <div style={{ textAlign: "center", fontWeight: "bold", fontSize: "18px" }}>
  {activeCompany?.CompanyName || "PHADKE BOOK HOUSE"}
</div>

<div style={{ textAlign: "center", fontSize: "12px" }}>
  {activeCompany?.Address1 || ""}
</div>

    <div style={{ textAlign: "center", marginTop: "3px" }}>
      Stock Statement
    </div>

    <div style={{ textAlign: "center", marginTop: "3px" }}>
      From {startDate} To {endDate}
    </div>

    <div style={{ position: "absolute", right: "40px", top: "35px" }}>
      Page 1 of 1
    </div>

    <hr style={{ marginTop: "15px" }} />

    {/* TABLE HEADER */}
    <table
      width="100%"
      style={{
        borderCollapse: "collapse",
        marginTop: "10px",
        textAlign: "center"
      }}
    >
      <thead>
  <tr style={{ borderBottom: "1px solid #000" }}>
    <th>Sr No</th>
    <th>Particulars</th>
    <th>Op Stock</th>
    <th>Inward</th>
    <th>Purchase</th>
    <th>Purchase Return</th>
    <th>Sales</th>
    <th>Sales Return</th>
    <th>Missprint</th>
    <th>Raddi</th>
    <th>Closing</th>
  </tr>
</thead>

   <tbody>
  {stockData.map((item, index) => {

    const opening = Number(item.OpeningStock) || 0;
    const inward = Number(item.inwardtotal) || 0;
    const purchase = Number(item.purcahsetotal) || 0;
    const sales = Number(item.invoicetotal) || 0;

    const purchaseReturn = Number(item.purcahsereturntotal) || 0;
    const salesReturn = Number(item.salesreturntotal) || 0;
    const missprint = Number(item.missprinttotal) || 0;
    const raddi = Number(item.radditotal) || 0;

    const closing =
      opening +
      inward +
      purchase +
      salesReturn -
      sales -
      purchaseReturn -
      missprint -
      raddi;

    return (
      <tr key={index} style={{ borderBottom: "1px solid #000" }}>
        <td>{index + 1}</td>

        <td style={{ textAlign: "left" }}>
          {item.BookCode} - {item.BookName || item.BookNameMarathi || ""}
        </td>

        <td>{opening}</td>
        <td>{inward}</td>
        <td>{purchase}</td>
        <td>{purchaseReturn}</td>
        <td>{sales}</td>
        <td>{salesReturn}</td>
        <td>{missprint}</td>
        <td>{raddi}</td>
        <td>{closing}</td>
      </tr>
    );
  })}
</tbody>
    </table>

  </div>
</div>

</Box>
</Container>
  );
}































