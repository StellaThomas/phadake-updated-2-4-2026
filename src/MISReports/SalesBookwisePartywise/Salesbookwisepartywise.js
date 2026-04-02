import { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Stack,
  Card,
  CardContent,
  TextField,
  List,
  ListItemButton,
  ListItemText,
  Checkbox,
  ListItemIcon,
  CircularProgress,
  RadioGroup,
  FormControlLabel,
  Radio,
  Divider
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import EventIcon from "@mui/icons-material/Event";
import TagIcon from "@mui/icons-material/Tag";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import axios from "axios";
import dayjs from "dayjs";


import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function SalesBookwisePartywise() {

  const reportRef = useRef();

  const [printing, setPrinting] = useState(false);

  const [activePanel, setActivePanel] = useState("book");

const [showBooks, setShowBooks] = useState("yes");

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

  /* ================= PUBLICATIONS ================= */

  const [publications, setPublications] = useState([]);
  const [selectedPublications, setSelectedPublications] = useState([]);
  const [pubLoading, setPubLoading] = useState(false);

  useEffect(() => {
    loadPublications();
  }, []);

  const loadPublications = async () => {

    try {

      setPubLoading(true);

      const res =
        await axios.get(
          "https://publication.microtechsolutions.net.in/php/Publicationget.php"
        );

      const list =
        res.data.map(
          x =>
            x.PublicationName ||
            Object.values(x)[0]
        );

      setPublications(list);

    }
    catch {
      setPublications([]);
    }
    finally {
      setPubLoading(false);
    }

  };

  const togglePublication = (name) => {

    setSelectedPublications(prev =>
      prev.includes(name)
        ? prev.filter(x => x !== name)
        : [...prev, name]
    );

  };

  const selectAllPublications = () => {

    if (selectedPublications.length === publications.length)
      setSelectedPublications([]);
    else
      setSelectedPublications(publications);

  };
 const loadReport = async () => {
  try {
    setLoadingReport(true);

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getSalesBookwisePartywise.php",
      {
        params: {
          fromDate: startDate,
          toDate: endDate,
          showBooks: showBooks === "yes" ? "1" : "0"
        }
      }
    );

    console.log("API RESPONSE:", res.data);

    const apiData = res.data?.data || [];

    const mapped = apiData.map((item, index) => ({
      sr: index + 1,
      party: item.Particulars,
      sale: item.Sale,
      return: item["Sale Return"],
      net: item["Net Sale"]
    }));

    setReportData(mapped);

    return mapped.length > 0;

  } catch (error) {
    console.error("API ERROR:", error);
    alert("API Failed ❌");
    setReportData([]);
    return false;
  } finally {
    setLoadingReport(false);
  }
};
  /* ================= PARTY ================= */

  const [parties, setParties] = useState([]);
  const [selectedParties, setSelectedParties] = useState([]);
  const [partyLoading, setPartyLoading] = useState(false);

  useEffect(() => {
    loadParties();
  }, []);

  const loadParties = async () => {

    try {

      setPartyLoading(true);

      const res =
        await axios.get(
          "https://publication.microtechsolutions.net.in/php/Publicationget.php"
        );

      const list =
        res.data.map(
          x =>
            x.PublicationName ||
            Object.values(x)[0]
        );

      setParties(list);

    }
    catch {
      setParties([]);
    }
    finally {
      setPartyLoading(false);
    }

  };

  const toggleParty = (name) => {

    setSelectedParties(prev =>
      prev.includes(name)
        ? prev.filter(x => x !== name)
        : [...prev, name]
    );

  };

  const selectAllParties = () => {

    if (selectedParties.length === parties.length)
      setSelectedParties([]);
    else
      setSelectedParties(parties);

  };




  /* ================= BOOK ================= */

  const [bookCode, setBookCode] = useState("");
  const [bookInfo, setBookInfo] = useState(null);
  const [bookLoading, setBookLoading] = useState(false);

  const loadBook = async (code) => {

    if (!code) {
      setBookInfo(null);
      return;
    }

    try {

      setBookLoading(true);

      const res =
        await axios.get(
          `https://publication.microtechsolutions.net.in/php/Bookcodeget.php?BookCode=${code}`
        );

      if (res.data.length > 0)
        setBookInfo(res.data[0]);
      else
        setBookInfo(null);

    }
    catch {
      setBookInfo(null);
    }
    finally {
      setBookLoading(false);
    }

  };

  /* ================= PRINT FUNCTION ================= */
const handlePrint = () => {
  if (reportData.length === 0) {
    alert("No Data to print");
    return;
  }

  const doc = new jsPDF();

  // ✅ Title
  doc.setFontSize(14);
  doc.text("PHADKE BOOK HOUSE", 105, 10, { align: "center" });

  doc.setFontSize(10);
  doc.text("Sales Bookwise Partywise", 105, 16, { align: "center" });

  doc.text(
    `From ${startDate} To ${endDate}`,
    105,
    22,
    { align: "center" }
  );

  // ✅ Table
  autoTable(doc, {
    startY: 28,
    head: [
      [
        "Sr No",
        "Party Name",
        "Book Code",
        "Book Name",
        "Sale",
        "Return",
        "Net Sale"
      ]
    ],
    body: reportData.map((row) => [
      row.sr,
      row.party,
      "-",
      "-",
      row.sale,
      row.return,
      row.net
    ]),
    styles: {
      fontSize: 8
    },
    headStyles: {
      fillColor: [0, 0, 0]
    }
  });

  doc.save("Sales_Report.pdf");
};

  /* ================= LIST STYLE ================= */

  const listBoxStyle = {
    border: "1px solid #999",
 
    height: 220,
    overflowY: "auto",
    bgcolor: "#fff",
    fontSize: "12px",
    fontFamily: "monospace"
  };

  /* ================= UI ================= */

  return (

    <Box p={1} bgcolor="#f4f6f8">

      <Paper sx={{p:1,mb:1}}>
        <Typography variant="h5" fontWeight="bold">
          Sales Bookwise Partywise
        </Typography>
      </Paper>

      <Grid container spacing={1}>

        {/* LEFT MENU */}

        <Grid item xs={3}>

          <Stack spacing={1}>

            <Button
              startIcon={<MenuBookIcon/>}
              variant={activePanel==="publication"?"contained":"outlined"}
              onClick={()=>setActivePanel("publication")}
            >
              Publication
            </Button>

            <Button
              startIcon={<EventIcon/>}
              variant={activePanel==="period"?"contained":"outlined"}
              onClick={()=>setActivePanel("period")}
            >
              Period
            </Button>

            <Button
              startIcon={<TagIcon/>}
              variant={activePanel==="book"?"contained":"outlined"}
              onClick={()=>setActivePanel("book")}
            >
              Book Code
            </Button>

          </Stack>

        </Grid>

        {/* RIGHT */}

        <Grid item xs={9}>

          <Card sx={{mb:1}}>
            <CardContent>

              <Typography fontWeight="bold">
                Show Books ?
              </Typography>

              <RadioGroup
                row
                value={showBooks}
                onChange={(e)=>setShowBooks(e.target.value)}
              >
                <FormControlLabel value="yes" control={<Radio/>} label="Yes"/>
                <FormControlLabel value="no" control={<Radio/>} label="No"/>
              </RadioGroup>

            </CardContent>
          </Card>

          {/* PERIOD */}

          {activePanel==="period" && (

            <Card sx={{mb:2}}>

              <CardContent>

                <Typography fontWeight="bold">
                  Period
                </Typography>

                <Grid container spacing={2} mt={1}>

                  <Grid item xs={6}>
                    <TextField
                      label="Start Date"
                      type="date"
                      fullWidth
                      size="small"
                      value={startDate}
                      onChange={(e)=>setStartDate(e.target.value)}
                      InputLabelProps={{shrink:true}}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <TextField
                      label="End Date"
                      type="date"
                      fullWidth
                      size="small"
                      value={endDate}
                      onChange={(e)=>setEndDate(e.target.value)}
                      InputLabelProps={{shrink:true}}
                    />
                  </Grid>

                </Grid>

              </CardContent>

            </Card>

          )}

          {/* BOOK */}

          {activePanel==="book" && (

            <Card>

              <CardContent>

                <Typography fontWeight="bold">
                  Book Search
                </Typography>

                <TextField
                  
                  size="small"
                  value={bookCode}
                  onChange={(e)=>{
                    setBookCode(e.target.value);
                    loadBook(e.target.value);
                  }}
                  sx={{mt:1}}
                />

                {bookLoading && <CircularProgress sx={{mt:2}}/>}

                {bookInfo && (

               <Box mt={0.5}>
  <Typography variant="caption" display="block" noWrap>
    <strong>Code:</strong> {bookInfo.BookCode} | <strong>Name:</strong> {bookInfo.BookName}
  </Typography>
</Box>

                )}

              </CardContent>

            </Card>

          )}

          {/* PARTY */}

          <Card sx={{mt:0.5}}>

            <CardContent>

              <Typography fontWeight="bold">
                Party
              </Typography>

              <Button size="small" onClick={selectAllParties}>
                Select All
              </Button>

              <Box sx={listBoxStyle}>

                {partyLoading
                  ?
                  <CircularProgress/>
                  :
                  <List>

                    {parties.map(party=>(

                      <ListItemButton
                        key={party}
                        onClick={()=>toggleParty(party)}
                      >

                        <ListItemIcon>
                          <Checkbox
                            checked={
                              selectedParties.includes(party)
                            }
                          />
                        </ListItemIcon>

                        <ListItemText primary={party}/>

                      </ListItemButton>

                    ))}

                  </List>

                }

              </Box>

            </CardContent>

          </Card>

          {/* BUTTON */}

          <Box textAlign="center" mt={1}>
<Button
  variant="contained"
  startIcon={<PrintIcon />}
  onClick={async () => {
    const hasData = await loadReport();

    if (hasData) {
      handlePrint(); // ✅ direct call (no timeout needed)
    } else {
      alert("No Data Found!");
    }
  }}
>
  {loadingReport ? "Loading..." : "Print"}
</Button>


            <Button
              variant="contained"
              color="error"
              startIcon={<CloseIcon/>}
            >
              Close
            </Button>

          </Box>

        </Grid>

      </Grid>

      {/* PRINT AREA */}

      <Box
        ref={reportRef}
        sx={{
          width:"210mm",
          minHeight:"297mm",
          background:"#fff",
          padding:"20mm",
          position:"absolute",
          left:"-9999px"
        }}
      >

        <Typography align="center" fontWeight="bold" fontSize={18}>
          PHADKE BOOK HOUSE
        </Typography>

        <Typography align="center">
          Sales Bookwise Partywise
        </Typography>

        <Typography align="center">
          From {startDate} To {endDate}
        </Typography>

        <Divider sx={{my:2}}/>

        <table width="100%" border="1" cellPadding="5">

          <thead>

            <tr>
              <th>Sr No</th>
              <th>Party Name</th>
              <th>Book Code</th>
              <th>Book Name</th>
              <th>Sale</th>
              <th>Return</th>
              <th>Net Sale</th>
            </tr>

          </thead>

      <tbody>
  {reportData.length > 0 ? (
    reportData.map((row) => (
      <tr key={row.sr}>
        <td>{row.sr}</td>
        <td>{row.party}</td>
        <td>-</td>
        <td>-</td>
        <td>{row.sale}</td>
        <td>{row.return}</td>
        <td>{row.net}</td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7" align="center">
        No Data Found
      </td>
    </tr>
  )}
</tbody>

        </table>

      </Box>

    </Box>

  );

}






















