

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
  Button,
  Stack,
  Autocomplete,
  Dialog,
  DialogTitle,
  DialogActions,
  Checkbox,
  Grid
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

export default function NetSale() {

  const reportRef = useRef();
  const [printing, setPrinting] = useState(false);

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

  const [startDate, setStartDate] = useState(fy.start);
  const [endDate, setEndDate] = useState(fy.end);

  const [accounts, setAccounts] = useState([]);
  const [standards, setStandards] = useState([]);
  const [groups, setGroups] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedParty, setSelectedParty] = useState(null);
  const [selectedStandard, setSelectedStandard] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const [bookCode, setBookCode] = useState("");
  const [bookList, setBookList] = useState([]);

  const [salesReturnDialog, setSalesReturnDialog] = useState(false);
  const [authorDialog, setAuthorDialog] = useState(false);
  const [royaltyDialog, setRoyaltyDialog] = useState(false);

  const [includeSalesReturn, setIncludeSalesReturn] = useState(false);
  const [printAuthorName, setPrintAuthorName] = useState(false);
  const [onlyRoyaltyBooks, setOnlyRoyaltyBooks] = useState(false);
  const [groupMode, setGroupMode] = useState("all");
const [standardMode, setStandardMode] = useState("all");
const [publicationMode, setPublicationMode] = useState("all");
 const [netSaleData, setNetSaleData] = useState([]);
 const [publications, setPublications] = useState([]);
const [activeCompany, setActiveCompany] = useState(null);

useEffect(() => {

  // 🔥 ACCOUNT / PUBLICATION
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

  // 🔥 STANDARD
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

  // 🔥 CITY
  axios.get("https://publication.microtechsolutions.net.in/php/Cityget.php")
    .then(res => {
      console.log("CITY API:", res.data);

      setCities(
        Array.isArray(res.data)
          ? res.data
          : res.data?.data || []
      );
    })
    .catch(err => {
      console.error("City API Error:", err);
      setCities([]);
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

  const handleBookSearch = async () => {
    if (!bookCode) return;
    const res = await axios.get(
      `https://publication.microtechsolutions.net.in/php/Bookcodeget.php?BookCode=${bookCode}`
    );
    setBookList(res.data || []);
  };
 const handlePrint = async () => {

  const data = await fetchNetSale();

  if (!data || data.length === 0) {
    alert("No Data Found");
    setNetSaleData([]);
    return;
  }

  // 🔥 APPLY FRONTEND FILTER (FINAL FIX)
  let filtered = data;

  // ✅ Publication filter
  if (publicationMode === "selected" && selectedParty) {
    filtered = filtered.filter(item =>
      item.PublicationId === selectedParty.PublicationId
    );
  }

  // ✅ Group filter
  if (groupMode === "selected" && selectedGroup) {
    filtered = filtered.filter(item =>
      item.BookGroupId === selectedGroup.BookGroupId
    );
  }

  // ✅ Standard filter
  if (standardMode === "selected" && selectedStandard) {
    filtered = filtered.filter(item =>
      item.StandardId === selectedStandard.StandardId
    );
  }

  // ✅ BookCode filter (MOST IMPORTANT 🔥)
  if (bookCode) {
    filtered = filtered.filter(item =>
      item.BookCode?.toString() === bookCode.toString()
    );
  }

  console.log("✅ FINAL FILTERED:", filtered);

  setNetSaleData(filtered);

  setTimeout(() => {
    setSalesReturnDialog(true);
  }, 300);
};


  const proceedPrint = async () => {
    setPrinting(true);
    setTimeout(async () => {
      const canvas = await html2canvas(reportRef.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
      window.open(pdf.output("bloburl"), "_blank");
      setPrinting(false);
    }, 500);
  };
 const fetchNetSale = async () => {
  try {
    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getNetsale.php",
      {
        params: {
          startDate,
          endDate,

          allPublications: publicationMode === "all",
          selectedPublications:
            publicationMode === "selected"
              ? selectedParty?.PublicationId
              : "",

          allBookStandard: standardMode === "all",
          selectedBookStandard:
            standardMode === "selected"
              ? selectedStandard?.StandardId
              : "",

          allBookGroup: groupMode === "all",
          selectedBookGroup:
            groupMode === "selected"
              ? selectedGroup?.BookGroupId
              : "",

          area: selectedCity?.CityName || "",
          bookCode: bookCode || "",
          bookName: ""
        }
      }
    );

    const data = Array.isArray(res.data?.data) ? res.data.data : [];

    return data; // ✅ IMPORTANT

  } catch (err) {
    console.error(err);
    return [];
  }
};

  const boxStyle = {
    border: "1px solid #cfcfcf",
    p: 1,
    background: "#fff"
  };

  return (
    <Box sx={{ p: 1, bgcolor: "#efefef", minHeight: "100vh" }}>

      <Typography variant="h6" fontWeight={600}  >
        Net Sale
      </Typography>

      {/* PERIOD */}
      <Paper sx={{ ...boxStyle, mb: 1 }}>
        <Typography fontWeight={600} mb={1}>Period</Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField type="date" size="small"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)} />
          <TextField type="date" size="small"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)} />
          <FormControlLabel
            control={<Checkbox />}
            label="print only closing stock"
          />
        </Stack>
      </Paper>

      {/* MAIN GRID */}
      <Grid container spacing={3}>

        {/* LEFT COLUMN */}
        <Grid item xs={12} md={6}>
          <Stack spacing={2}>

            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Publication</Typography>
             <RadioGroup
  row
  value={publicationMode}
  onChange={(e) => setPublicationMode(e.target.value)}
>
  <FormControlLabel value="all" control={<Radio />} label="All Publication" />
  <FormControlLabel value="selected" control={<Radio />} label="Select Publication" />
</RadioGroup>
<Autocomplete
  options={Array.isArray(publications) ? publications : []}
  getOptionLabel={(o) =>
    typeof o === "string" ? o : o?.PublicationName || ""
  }
  value={selectedParty}
  onChange={(e, v) => setSelectedParty(v)}
  isOptionEqualToValue={(o, v) =>
    o?.PublicationId === v?.PublicationId
  }
  renderInput={(params) => (
    <TextField {...params} size="small" placeholder="Select Publication" />
  )}
/>
 
            </Paper>

            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Boook Standard</Typography>
             <RadioGroup
  row
  value={standardMode}
  onChange={(e) => setStandardMode(e.target.value)}
>
  <FormControlLabel value="all" control={<Radio />} label="All Standard" />
  <FormControlLabel value="selected" control={<Radio />} label="Select Standard" />
</RadioGroup>

             <Autocomplete
  options={Array.isArray(standards) ? standards : []}
  getOptionLabel={(o) =>
    typeof o === "string" ? o : o?.StandardName || ""
  }
  value={selectedStandard}
  onChange={(e, v) => setSelectedStandard(v)}
  isOptionEqualToValue={(o, v) =>
    o?.StandardId === v?.StandardId
  }
  renderInput={(params) => <TextField {...params} size="small" />}
/>
            </Paper>
 <Paper sx={boxStyle}>
              <Typography fontWeight={600}>District</Typography>
             <Autocomplete
  options={Array.isArray(cities) ? cities : []}
  getOptionLabel={(o) =>
    typeof o === "string" ? o : o?.CityName || ""
  }
  value={selectedCity}
  onChange={(e, v) => setSelectedCity(v)}
  isOptionEqualToValue={(o, v) =>
    o?.CityName === v?.CityName
  }
  renderInput={(params) => <TextField {...params} size="small" />}
/>
            </Paper>
          </Stack>
        </Grid>

        {/* RIGHT COLUMN */}
        <Grid item xs={12} md={6}>
          <Stack spacing={3}>

            <Paper sx={boxStyle}>
              <Typography fontWeight={600}>Book Group</Typography>
             <RadioGroup
  row
  value={groupMode}
  onChange={(e) => setGroupMode(e.target.value)}
>
  <FormControlLabel value="all" control={<Radio />} label="All Book Group" />
  <FormControlLabel value="selected" control={<Radio />} label="Select Book Group" />
</RadioGroup>
              <Autocomplete
  options={Array.isArray(groups) ? groups : []}
  getOptionLabel={(o) =>
    typeof o === "string" ? o : o?.BookGroupName || ""
  }
  value={selectedGroup}
  onChange={(e, v) => setSelectedGroup(v)}
  isOptionEqualToValue={(o, v) =>
    o?.BookGroupId === v?.BookGroupId
  }
  renderInput={(params) => <TextField {...params} size="small" />}
/>
            </Paper>

           

            <Paper sx={boxStyle}  >
              <Typography fontWeight={600}>Book Selection</Typography>
              <TextField
                size="small"
                fullWidth
                placeholder="Enter Book Code"
                value={bookCode}
                onChange={(e) => setBookCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleBookSearch()}
              />
              <Box mt={1} sx={{ border: "1px solid #999", height: 100, overflowY: "auto" }}>
                <table width="100%" border="1" style={{ borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{fontSize:'14px'}}>Book Code</th>
                      <th>Book Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookList.map((book, index) => (
                      <tr key={index}>
                        <td>{book.BookCode}</td>
                        <td>{book.BookName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            </Paper>

          </Stack>
        </Grid>
      </Grid>

      {/* BUTTONS */}
      <Stack direction="row" spacing={4} justifyContent="center" padding={1}>
        <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint}>
          Print
        </Button>
        <Button variant="contained" color="error" startIcon={<CloseIcon />}>
          Close
        </Button>
      </Stack>



{/* ================= UPDATED PRINT STRUCTURE ================= */}
<div style={{ position: "absolute", left: "-9999px", top: 0 }}>
  <div
    ref={reportRef}
    style={{
      width: "794px",
      minHeight: "1123px",
      padding: "40px",
      fontFamily: "serif",
      fontSize: "12px",
      background: "#fff",
      color: "#000"
    }}
  >

    {/* Company Header */}
   <div style={{ textAlign: "center", fontWeight: "bold", fontSize: "18px" }}>
  {activeCompany?.CompanyName || " "}
</div>

<div style={{ textAlign: "center", fontSize: "12px" }}>
  {activeCompany?.Address1 || ""}
</div>

    <div style={{ textAlign: "center", marginTop: "5px", fontSize: "14px" }}>
      Net Sale
    </div>

    <div style={{ textAlign: "center", marginTop: "5px", marginBottom: "10px" }}>
      From {startDate} To {endDate}
      {includeSalesReturn
        ? " (including Sales Return)"
        : " (Sales Only)"}
    </div>

    <hr style={{ border: "1px solid black" }} />

    {/* Table */}
    <table
      width="100%"
      border="1"
      cellPadding="5"
      cellSpacing="0"
      style={{
        borderCollapse: "collapse",
        textAlign: "center",
        marginTop: "10px"
      }}
    >
      <thead style={{ fontWeight: "bold" }}>
        <tr>
          <th>Sr. No.</th>
          <th>Book Code</th>
          <th style={{ textAlign: "left" }}>Name of the Book</th>
          <th>Edition</th>
          <th>Price</th>

          {printAuthorName && (
            <th style={{ textAlign: "left" }}>
              Name of the Author(s)
            </th>
          )}

          <th>Roylt Perc.</th>
          <th>Copies Sold</th>
          <th>Copies Return</th>
          <th>Net Copies</th>
        </tr>
      </thead>

      <tbody>
        
  {netSaleData
   .filter(item => item.BookName !== "Total" && item.NetSale !== null)
    .map((item, index) => {

      const price = Number(item.Price) || 0;
      const sales = Number(item.Sales) || 0;
      const salesReturn = Number(item.SalesReturn) || 0;
      const net = Number(item.NetSale) || 0;

      return (
        <tr key={index}>
          <td>{index + 1}</td>

          {/* Book Code not available in API */}
          <td>-</td>

          {/* Book Name */}
          <td style={{ textAlign: "left" }}>
            {item.BookName || item.BookNameMarathi || "-"}
          </td>

          {/* Edition not available */}
          <td>-</td>

          {/* Price */}
          <td>{price}</td>

          {/* Optional Author */}
          {printAuthorName && (
            <td style={{ textAlign: "left" }}>
              {item.AccountName || "-"}
            </td>
          )}

          {/* Royalty not available */}
          <td>0.00</td>

          {/* Sales */}
          <td>{sales}</td>

          {/* Sales Return */}
          <td>{includeSalesReturn ? salesReturn : 0}</td>

          {/* Net */}
          <td>{includeSalesReturn ? net : sales}</td>
        </tr>
      );
    })}

  {/* ✅ TOTAL ROW */}
  <tr style={{ fontWeight: "bold", background: "#f1f1f1" }}>
    <td colSpan={printAuthorName ? 9 : 8}>TOTAL</td>
    <td>
     {netSaleData
  .filter(item => item.BookName !== "Total")
  .reduce((sum, item) => sum + (Number(item.NetSale) || 0), 0)}

    </td>
  </tr>
</tbody>
    </table>

  </div>
</div>


      {/* POPUPS */}
      <Dialog open={salesReturnDialog}>
        <DialogTitle>Include Sales Return?</DialogTitle>
        <DialogActions>
          <Button onClick={() => {
            setIncludeSalesReturn(true);
            setSalesReturnDialog(false);
            setAuthorDialog(true);
          }}>Yes</Button>
          <Button onClick={() => {
            setIncludeSalesReturn(false);
            setSalesReturnDialog(false);
            setAuthorDialog(true);
          }}>No</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={authorDialog}>
        <DialogTitle>Print Authors Name?</DialogTitle>
        <DialogActions>
          <Button onClick={() => {
            setPrintAuthorName(true);
            setAuthorDialog(false);
            setRoyaltyDialog(true);
          }}>Yes</Button>
          <Button onClick={() => {
            setPrintAuthorName(false);
            setAuthorDialog(false);
            setRoyaltyDialog(true);
          }}>No</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={royaltyDialog}>
        <DialogTitle>Print Only Royalty Applicable Books?</DialogTitle>
        <DialogActions>
          <Button onClick={() => {
            setOnlyRoyaltyBooks(true);
            setRoyaltyDialog(false);
            proceedPrint();
          }}>Yes</Button>
          <Button onClick={() => {
            setOnlyRoyaltyBooks(false);
            setRoyaltyDialog(false);
            proceedPrint();
          }}>No</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}



