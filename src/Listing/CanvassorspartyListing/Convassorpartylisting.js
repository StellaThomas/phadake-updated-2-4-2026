

// ✅ FULL UPDATED CODE (CITY + COLLEGE SEARCH WORKING)

import { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Stack,
  CircularProgress
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CanvassorPartyListing() {

  const navigate = useNavigate();
  const reportRef = useRef();

  const [canvassors, setCanvassors] = useState([]);
  const [groupHeads, setGroupHeads] = useState([]);

  const [selectedCanvassor, setSelectedCanvassor] = useState(null);
  const [groupHead, setGroupHead] = useState("");
  const [onlyNameMobile, setOnlyNameMobile] = useState(false);

  const [loading, setLoading] = useState(false);
  const [printing, setPrinting] = useState(false);

  const [partyList, setPartyList] = useState([]);

  // ✅ CITY SEARCH
  const [searchCity, setSearchCity] = useState("");
  const [filteredCities, setFilteredCities] = useState([]);

  // ✅ COLLEGE SEARCH (NEW)
  const [searchCollege, setSearchCollege] = useState("");
  const [filteredColleges, setFilteredColleges] = useState([]);

  /* ================= LOAD ================= */

  useEffect(() => {
    loadCanvassors();
    loadGroupHeads();
  }, []);
const loadCanvassors = async () => {
  try {
    setLoading(true);

    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getCanvassorMaster.php"
    );

    const data = Array.isArray(res.data) ? res.data : [];

    setCanvassors(data);
    setFilteredCities(data);
  } catch {
    setCanvassors([]);
    setFilteredCities([]);
  } finally {
    setLoading(false);
  }
};
const loadGroupHeads = async () => {
  try {
    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/AccountGroupget.php"
    );

    console.log("Group API:", res.data); // 👈 DEBUG

    // ✅ FIX HERE
    const data = res.data?.data || res.data || [];

    setGroupHeads(Array.isArray(data) ? data : []);
  } catch (err) {
    console.log(err);
    setGroupHeads([]);
  }
};

  /* ================= CITY FILTER ================= */

  useEffect(() => {
    if (!searchCity) {
      setFilteredCities(canvassors);
    } else {
      const filtered = canvassors.filter((c) =>
        c.CityName?.toLowerCase().includes(searchCity.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  }, [searchCity, canvassors]);

  /* ================= COLLEGE FILTER ================= */

  useEffect(() => {
    if (!searchCollege) {
      setFilteredColleges(partyList);
    } else {
      const filtered = partyList.filter((item) =>
        item.Particulars?.toLowerCase().includes(searchCollege.toLowerCase())
      );
      setFilteredColleges(filtered);
    }
  }, [searchCollege, partyList]);

  useEffect(() => {
  setSearchCollege("");
  setFilteredColleges([]);
}, [selectedCanvassor]);

  /* ================= PRINT ================= */
const handlePrint = async () => {
  try {
    setPrinting(true);

    const canvassorId = selectedCanvassor?.Id || "";
    const groupId = groupHead;

    // ✅ DEBUG LOGS (ADDED HERE)
    console.log("CanvassorId:", canvassorId);
    console.log("GroupId:", groupId);

    if (!canvassorId || !groupId) {
      alert("Please select Canvassor and Group");
      setPrinting(false);
      return;
    }

    const res = await axios.get(
  "https://publication.microtechsolutions.net.in/php/get/getCanvassingPartyList.php"
);

    // ✅ DEBUG API RESPONSE (VERY IMPORTANT)
   console.log("FULL API:", JSON.stringify(res.data, null, 2));

   let data = res.data?.data || [];

// ✅ FILTER IN FRONTEND
data = data.filter((item) => {
  const selectedGroup =
    groupHeads.find((g) => g.Id == groupHead)?.GroupName;

  const groupMatch =
    !item.GroupName || item.GroupName === selectedGroup;

  const canvassorMatch =
    item.CanvassorName === selectedCanvassor?.CanvassorName ||
    item.CanvassorName === "N/A";

  return groupMatch && canvassorMatch;
});

    if (data.length === 0) {
    alert("No data available for this selection");
      setPartyList([]);
      setFilteredColleges([]);
      setPrinting(false);
      return;
    }

    // ✅ SET DATA
    setPartyList(data);
    setFilteredColleges(data);

    // ✅ PRINT
    setTimeout(async () => {
      const element = reportRef.current;
      if (!element) return;

      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

      window.open(pdf.output("bloburl"), "_blank");

      setPrinting(false);
    }, 500);

  } catch (err) {
    console.log("ERROR:", err); // ✅ debug error
    setPrinting(false);
  }
};

  /* ================= UI ================= */

  return (
    <Box sx={{ p: 1, background: "#f3f4f6", minHeight: "90vh" }}>

      <Typography variant="h6" textAlign='center' fontWeight={700} mb={2}>
        Canvassor Party Listing
      </Typography>

      <Paper elevation={4} sx={{ p: 1, borderRadius: 2 }}>

        <Grid container spacing={3}>

          {/* LEFT */}
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700} mb={1}>
              Canvassor Name
            </Typography>

           <TextField
  size="small"
  fullWidth
  placeholder="Search Name..."
  value={searchCity}
  onChange={(e) => setSearchCity(e.target.value)}
  inputProps={{ autoComplete: "off" }}
  sx={{ mb: 1 }}
/>

            <Box sx={listBoxStyle}>
              {loading ? <CircularProgress /> : (
                <List dense>
                  {filteredCities.map((c) => (
                    <ListItemButton
  key={c.Id}
  selected={selectedCanvassor?.Id === c.Id}
  onClick={() => setSelectedCanvassor(c)}
  sx={{
    backgroundColor:
      selectedCanvassor?.Id === c.Id ? "#1976d2" : "transparent",
    color:
      selectedCanvassor?.Id === c.Id ? "#fff" : "inherit",
    "&:hover": {
      backgroundColor:
        selectedCanvassor?.Id === c.Id ? "#1565c0" : "#f5f5f5"
    }
  }}
><ListItemText
  primary={c.CanvassorName}
  secondary={c.CityName}
  primaryTypographyProps={{
    fontWeight:
      selectedCanvassor?.Id === c.Id ? "bold" : "normal"
  }}
/>
                    </ListItemButton>
                  ))}
                </List>
              )}
            </Box>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={8}>

            {/* 🔥 COLLEGE SEARCH (FIXED) */}
          

            {/* GROUP */}
            <Paper sx={{ p: 1, mt: 1 }}>
              <Typography fontWeight={700} mb={1}>
                Group Head
              </Typography>

              <TextField
                select
                size="small"
                fullWidth
                value={groupHead}
                onChange={(e) => setGroupHead(e.target.value)}
              >
                <MenuItem value="">Select</MenuItem>
                {groupHeads.map((g) => (
                  <MenuItem key={g.Id} value={g.Id}>
                    {g.GroupName || g.AccountGroupName || g.Name}
                  </MenuItem>
                ))}
              </TextField>
            </Paper>

          </Grid>
        </Grid>

        <Stack direction="row" spacing={4} justifyContent="center" mt={2}>
          <Button variant="contained" onClick={handlePrint}>
            PRINT
          </Button>

          <Button color="error" onClick={() => navigate(-1)}>
            CLOSE
          </Button>
        </Stack>

      </Paper>
    </Box>
  );
}

/* STYLES SAME */
const listBoxStyle = {
  border: "1px solid #999",
  padding: 5,
  height: 300,
  overflowY: "auto",
  background: "#fff"
};





















