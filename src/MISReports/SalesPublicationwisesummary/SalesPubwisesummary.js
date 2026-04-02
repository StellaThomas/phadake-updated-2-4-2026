import { useState, useEffect, useRef } from "react";

import {
  Box,
  Paper,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Grid,
  Stack,
  Checkbox,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Divider,
  CircularProgress,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EventIcon from "@mui/icons-material/Event";

import { useNavigate } from "react-router-dom";

import axios from "axios";
import dayjs from "dayjs";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
export default function SalesPublicationSummary() {

  const navigate = useNavigate();
  const reportRef = useRef();

  // ✅ ADD THIS FUNCTION HERE
  const formatNumber = (value) => {
    const num = parseFloat(value);
    return isNaN(num) ? "0.00" : num.toFixed(2);
  };

  const [printing, setPrinting] = useState(false);

  const [mode, setMode] = useState("month");

  const [showPub, setShowPub] = useState(true);
  const [showPeriod, setShowPeriod] = useState(false);

  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedPubs, setSelectedPubs] = useState([]);
  const [activeTab, setActiveTab] = useState("publication");

  const [reportData, setReportData] = useState([]);
  const [loadingReport, setLoadingReport] = useState(false);
  
  /* ================= FINANCIAL YEAR ================= */

  const today = dayjs();

  const fyYear =
    today.month() >= 3
      ? today.year()
      : today.year() - 1;

  const [startDate, setStartDate] =
    useState(`${fyYear}-04-01`);

  const [endDate, setEndDate] =
    useState(`${fyYear + 1}-03-31`);

  /* ================= FETCH PUBLICATIONS ================= */

  useEffect(() => {
    fetchPublications();
  }, []);


const fetchPublications = async () => {
  try {
    setLoading(true);

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/Publicationget.php"
    );

    if (Array.isArray(res.data)) {
      setPublications(res.data); // store full object
    }

  } catch {
    setPublications([]);
  } finally {
    setLoading(false);
  }
};

const fetchReport = async () => {
  try {
    setLoadingReport(true);

    const pubIdString =
      selectedPubs.length > 0
        ? selectedPubs.map(p => p.PublicationId).join(",")
        : publications.map(p => p.PublicationId).join(",");

    const params = new URLSearchParams({
      startDate: startDate,
      endDate: endDate,
      publicationId: pubIdString,
    });

    const response = await fetch(
      `https://publication.microtechsolutions.net.in/php/get/getSalesPublicationwiseSummary.php?${params}`
    );

    // ✅ FIXED ERROR HERE
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (result.success && result.data) {
      setReportData(result.data);
    } else {
      setReportData([]);
    }

  } catch (err) {
    console.error("Report API error:", err);
    setReportData([]);
  } finally {
    setLoadingReport(false);
  }
};

  /* ================= SELECT ================= */

const togglePub = (pub) => {
  setSelectedPubs(prev =>
    prev.some(x => x.PublicationId === pub.PublicationId)
      ? prev.filter(x => x.PublicationId !== pub.PublicationId)
      : [...prev, pub]
  );
};


  const handleSelectAll = () => {

    if (selectedPubs.length === publications.length)
      setSelectedPubs([]);
    else
      setSelectedPubs(publications);

  };

  /* ================= PRINT FUNCTION ================= */

  const handlePrint = async () => {

    if (!reportRef.current) return;

    setPrinting(true);

    setTimeout(async () => {

      try {

        const canvas =
          await html2canvas(reportRef.current, {
            scale: 2,
            useCORS: true
          });

        const imgData =
          canvas.toDataURL("image/png");

        const pdf =
          new jsPDF("p", "mm", "a4");

        const width = 190;
        const height =
          (canvas.height * width) /
          canvas.width;

        pdf.addImage(
          imgData,
          "PNG",
          10,
          10,
          width,
          height
        );

        window.open(
          pdf.output("bloburl"),
          "_blank"
        );

      }
      catch (err) {

        console.error(err);

      }
      finally {

        setPrinting(false);

      }

    }, 500);

  };

  /* ================= UI ================= */

  return (

   <Box>
      {/* 1. Header Section */}
      <Box sx={{ mb: 3, pb: 1, borderBottom: "2px solid #e0e0e0" }}>
        <Typography variant="h5" fontWeight={700} color="primary.main">
          Sales Publicationwise Summary
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Configure your report parameters below
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* 2. Configuration Options */}
        <Grid item xs={12} md={5}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            REPORT MODE
          </Typography>
          <RadioGroup row value={mode} onChange={(e) => setMode(e.target.value)}>
            <FormControlLabel value="date" control={<Radio size="small" />} label="Datewise" />
            <FormControlLabel value="month" control={<Radio size="small" />} label="Monthwise" />
          </RadioGroup>

          <Divider sx={{ my: 3 }} />

          {/* Conditional Filter View */}
          {activeTab === "publication" ? (
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="subtitle2" fontWeight={700}>SELECT PUBLICATIONS</Typography>
                <Button size="small" onClick={handleSelectAll} sx={{ textTransform: 'none' }}>
                  {selectedPubs.length === publications.length ? "Deselect All" : "Select All"}
                </Button>
              </Stack>
              <Paper variant="outlined" sx={{ height: 300, overflow: 'auto', bgcolor: '#fff' }}>
                {loading ? <Box p={2} textAlign="center"><CircularProgress size={24}/></Box> : (
                  <List dense>
                  {publications.map((pub, i) => (
  <ListItemButton key={i} onClick={() => togglePub(pub)}>
    <ListItemIcon>
      <Checkbox
       checked={selectedPubs.some(x => x.PublicationId === pub.PublicationId)}
        size="small"
      />
    </ListItemIcon>
    <ListItemText
      primary={pub.PublicationName}
    />
  </ListItemButton>
))}
                  </List>
                )}
              </Paper>
            </Box>
          ) : (
            <Box>
              <Typography variant="subtitle2" fontWeight={700} mb={2}>SELECT PERIOD</Typography>
              <Stack spacing={2}>
                <TextField label="Start Date" type="date" fullWidth size="small" value={startDate} onChange={(e) => setStartDate(e.target.value)} InputLabelProps={{ shrink: true }} />
                <TextField label="End Date" type="date" fullWidth size="small" value={endDate} onChange={(e) => setEndDate(e.target.value)} InputLabelProps={{ shrink: true }} />
              </Stack>
            </Box>
          )}
        </Grid>

        {/* 3. Summary/Preview Info Area */}
        <Grid item xs={12} md={7}>
          <Paper variant="outlined" sx={{ p: 2, bgcolor: "#fafafa", height: '100%', borderStyle: 'dashed' }}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight={700} gutterBottom>
              SELECTION SUMMARY
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2"><strong>Mode:</strong> {mode === 'date' ? 'Datewise' : 'Monthwise'}</Typography>
              <Typography variant="body2"><strong>Period:</strong> {startDate} to {endDate}</Typography>
              <Typography variant="body2"><strong>Selected:</strong> {selectedPubs.length} Publications</Typography>
            </Stack>
            
            <Box mt={4}>
               <Typography variant="caption" color="warning.main" display="block" sx={{ mb: 2 }}>
                 * Ensure all publications are selected for a complete summary.
               </Typography>
               <Stack direction="row" spacing={2}>
                  <Button
  variant="contained"
  startIcon={<PrintIcon />}
  fullWidth
  
 onClick={async () => {
  await fetchReport();

  setTimeout(() => {
    handlePrint();
  }, 500); // wait for render
}}
>
                  </Button>
                  <Button variant="outlined" color="error" startIcon={<CloseIcon />} fullWidth>
                    Close
                  </Button>
               </Stack>
            </Box>
          </Paper>
        </Grid>
      </Grid>
   


      {/* ================= PRINT AREA ================= */}

      <Box
        ref={reportRef}
        sx={{
          position:"absolute",
          left:"-9999px",
          width:"210mm",
          minHeight:"297mm",
          background:"#fff",
          padding:"15mm",
          fontSize:"11px",
          fontFamily:"serif"
        }}
      >

        {/* HEADER */}

        <Typography align="center" fontWeight="bold" fontSize={16}>
          PHADKE BOOK HOUSE
        </Typography>

        <Typography align="center" fontSize={13}>
          Sales Publicationwise Summary
        </Typography>

        <Typography align="center" fontSize={11}>
          From {startDate} To {endDate}
        </Typography>

        <Divider sx={{ my:1 }}/>


        {/* TABLE STRUCTURE */}

        <Table size="small">

          <TableHead>

            <TableRow>

              <TableCell sx={headerCell}>
                Particulars
              </TableCell>

              <TableCell align="right" sx={headerCell}>
                Sale
              </TableCell>

              <TableCell align="right" sx={headerCell}>
                Sale Return
              </TableCell>

              <TableCell align="right" sx={headerCell}>
                Net Sale
              </TableCell>

            </TableRow>

          </TableHead>
<TableBody>

{loadingReport ? (
  <TableRow>
    <TableCell colSpan={4} align="center">
      <CircularProgress size={20} />
    </TableCell>
  </TableRow>

) : reportData?.length > 0 ? (

  reportData.map((row, index) => (
    <TableRow
      key={index}
      sx={{
        fontWeight: row.Particulars === "TOTAL" ? "bold" : "normal",
        backgroundColor:
          row.Particulars === "TOTAL" ? "#f5f5f5" : "inherit"
      }}
    >
      <TableCell>
        {row.Particulars || "-"}
      </TableCell>

      <TableCell align="right">
        {formatNumber(row["Sale"])}
      </TableCell>

      <TableCell align="right">
        {formatNumber(row["Sale Return"])}
      </TableCell>

      <TableCell align="right">
        {formatNumber(row["Net Sale"])}
      </TableCell>
    </TableRow>
  ))

) : (
  <TableRow>
    <TableCell colSpan={4} align="center">
      No Data Found
    </TableCell>
  </TableRow>
)}

</TableBody>

        </Table>

      </Box>

    </Box>

  );

}

/* ================= STYLES ================= */

const listBoxStyle = {

  border:"1px solid #bbb",
  padding:"6px",
  height:"240px",
  overflowY:"auto",
  background:"#fff"

};

const headerCell = {

  fontWeight:"bold",
  borderBottom:"1px solid black"

};
























