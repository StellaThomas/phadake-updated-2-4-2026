
import { useState, useEffect, useRef } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  List,
  ListItemButton,
  ListItemText,
  CircularProgress
} from "@mui/material";

import { Grid } from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import axios from "axios";
import CanvassingCollegeListPrint from "./CanvassingCollegelistPrint";

export default function CanvassingCollegeList() {

  const reportRef = useRef();

  const [city, setCity] = useState({ id: 0, name: "" });
  const [college, setCollege] = useState({ id: 0, name: "" });

  const [cities, setCities] = useState([]);
  const [colleges, setColleges] = useState([]);

  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingColleges, setLoadingColleges] = useState(false);

  const [printing, setPrinting] = useState(false);
  const [printData, setPrintData] = useState([]);

  /* ================= LOAD CITY ================= */

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      setLoadingCities(true);

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Cityget.php"
      );

      const list =
        res.data?.data || res.data?.result || res.data || [];

      setCities(list);

    } catch (err) {
      console.error(err);
      setCities([]);
    } finally {
      setLoadingCities(false);
    }
  };

  /* ================= LOAD COLLEGE ================= */

  useEffect(() => {
    loadColleges();
  }, []);

  const loadColleges = async () => {
    try {
      setLoadingColleges(true);

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/Collegeget.php"
      );

      const list =
        res.data?.data || res.data?.result || res.data || [];

      setColleges(list);

    } catch (err) {
      console.error(err);
      setColleges([]);
    } finally {
      setLoadingColleges(false);
    }
  };

  /* ================= PRINT ================= */
 const handlePrint = async () => {
  try {
    if (!city.id) {
      alert("Please select a city first");
      return;
    }

    setPrinting(true);

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getCanvassingCollegeList.php",
      {
        params: {
          CityId: Number(city.id) || 0,
          CollegeId: college,
          PrintOnly: 1
        }
      }
    );

    const data = res.data?.data || [];

    if (!data.length) {
      alert(`No data found for ${city.name}`);
      return;
    }

    // ✅ STEP 1: set data
    setPrintData(data);

    // ✅ STEP 2: wait for DOM update properly
    setTimeout(async () => {
      try {
        const element = reportRef.current;

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true
        });

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

        window.open(pdf.output("bloburl"), "_blank");

      } catch (err) {
        console.error("PDF ERROR:", err);
      } finally {
        setPrinting(false);
      }
    }, 800); // 🔥 IMPORTANT delay

  } catch (error) {
    console.error(error);
    alert("Error while printing");
    setPrinting(false);
  }
};

  return (
    <Box sx={rootStyle}>
      <Paper sx={cardStyle}>
        <Typography variant="h6" textAlign="center" fontWeight="bold" mb={2}>
          Canvassing College List
        </Typography>

        <Grid container spacing={2}>

          {/* CITY */}
          <Grid size={6}>
            <TextField
              label="City / District"
              size="small"
              fullWidth
              value={city.name || ""}
            />

            <Box sx={listStyle}>
              {loadingCities ? (
                <CircularProgress />
              ) : (
                <List dense>
                  {cities.map((c) => (
                    <ListItemButton
                      key={c.CityId || c.Id}
                      onClick={() =>
                        setCity({
                          id: Number(c.CityId || c.Id || 0),
                          name: c.CityName || c.City || ""
                        })
                      }
                    >
                      <ListItemText primary={c.CityName || c.City} />
                    </ListItemButton>
                  ))}
                </List>
              )}
            </Box>
          </Grid>

          {/* COLLEGE */}
          <Grid size={6}>
            <TextField
              label="College / School"
              size="small"
              fullWidth
              value={college.name || ""}
            />

            <Box sx={listStyle}>
              {loadingColleges ? (
                <CircularProgress />
              ) : (
                <List dense>
                  {colleges.map((c) => (
                    <ListItemButton
                      key={c.CollegeId || c.Id}
                      onClick={() =>
                        setCollege({
                          id: Number(c.CollegeId || c.Id || 0),
                          name: c.CollegeName || c.Name || ""
                        })
                      }
                    >
                      <ListItemText primary={c.CollegeName || c.Name} />
                    </ListItemButton>
                  ))}
                </List>
              )}
            </Box>
          </Grid>

        </Grid>

        <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            disabled={printing}
          >
            Print
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
          >
            Close
          </Button>
        </Stack>
      </Paper>

      {/* PRINT AREA */}
      <Box sx={{ position: "absolute", top: "-10000px", left: "-10000px" }}>
        <div ref={reportRef} style={{ width: "210mm" }}>
          <CanvassingCollegeListPrint
  state={{ city: city.name, college: college.name }}
  data={printData}
/>
        </div>
      </Box>
    </Box>
  );
}

/* STYLES */

const rootStyle = {
  minHeight: "100vh",
  background: "#eef2f6",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const cardStyle = {
  width: 700,
  padding: 3,
  borderRadius: 3
};

const listStyle = {
  border: "1px solid #999",
  height: 220,
  overflow: "auto",
  marginTop: 1
};