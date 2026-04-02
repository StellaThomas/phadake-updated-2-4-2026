import { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Stack
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";


import jsPDF from "jspdf";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import autoTable from "jspdf-autotable";

export default function PartyListing() {

  const navigate = useNavigate();
  const reportRef = useRef();

  const [groupHead, setGroupHead] = useState("");
  const [city, setCity] = useState("");

  const [mailingFormat, setMailingFormat] = useState(true);
  const [onlyNameMobile, setOnlyNameMobile] = useState(false);

  const [cities, setCities] = useState([]);
  const [groupHeads, setGroupHeads] = useState([]);

  const [printing, setPrinting] = useState(false);
 
  const [partyData, setPartyData] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    loadCities();
    loadGroupHeads();
  }, []);
const loadCities = async () => {
  try {
    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/Collegeget.php"
    );

    let list = [];

    if (Array.isArray(res.data)) {
      list = res.data;
    } else if (Array.isArray(res.data.data)) {
      list = res.data.data;
    } else if (Array.isArray(res.data.result)) {
      list = res.data.result;
    }

    // ✅ Remove duplicates using CityId
    const uniqueCities = [];
    const seen = new Set();

    list.forEach((item) => {
      if (!seen.has(item.CityId)) {
        seen.add(item.CityId);
        uniqueCities.push({
          CityId: item.CityId,
          CityName: item.CityName
        });
      }
    });

    setCities(uniqueCities);

  } catch (err) {
    console.error("City API Error:", err);
    setCities([]);
  }
};

useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      setActiveCompany(JSON.parse(selected));
    } catch (e) {
      console.error("Company parse error", e);
    }
  }
}, []); // ✅ IMPORTANT EMPTY ARRAY


  const loadGroupHeads = async () => {
    try {

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/AccountGroupget.php"
      );

      let list = [];

      if (Array.isArray(res.data)) {
        list = res.data;
      } else if (Array.isArray(res.data.data)) {
        list = res.data.data;
      } else if (Array.isArray(res.data.result)) {
        list = res.data.result;
      }

      setGroupHeads(list);

    } catch (err) {
      console.error("Group Head API Error:", err);
      setGroupHeads([]);
    }
  };

  /* ================= PRINT FUNCTION ================= */
  
const handlePrint = async () => {
  try {
    setPrinting(true);

    // ✅ API CALL
    const res = await axios.get(
      "https://publication.microtechsolutions.net.in/php/get/getPartyListing.php",
      {
        params: {
          groupId: groupHead || "",
          CanvassorId: "",
          areaId: city || "",
        },
      }
    );

    const data = res.data?.data || [];

    if (data.length === 0) {
      alert("No Data Found");
      setPrinting(false);
      return;
    }

    // ✅ CREATE PDF
    const doc = new jsPDF("p", "mm", "a4");


    // TABLE DATA
    const tableColumn = ["Area", "Particulars", "Account Group"];

    const tableRows = data.map((row) => [
      row.Area || "N/A",
      row.CanvassorName || "N/A",
      row.GroupName || "N/A",
    ]);

    // ✅ AUTOTABLE
autoTable(doc, {
  head: [tableColumn],
  body: tableRows,

  startY: 40,

  styles: {
    fontSize: 8,
    overflow: "linebreak",
    cellPadding: 2,
    cellWidth: "wrap"
  },

  columnStyles: {
    0: { cellWidth: 25 },
    1: { cellWidth: 65 },
    2: { cellWidth: 70 }
  },

  tableWidth: "auto",

  margin: { left: 10, right: 10, top: 35 },

  pageBreak: "auto",
  rowPageBreak: "auto",

  headStyles: {
    fillColor: [200, 200, 200],
  },

  didDrawPage: function () {
    doc.setFontSize(16);
    doc.text(
      `${activeCompany?.CompanyName || ""}, ${activeCompany?.Address1 || ""}`,
      105,
      12,
      { align: "center" }
    );

    doc.setFontSize(12);
    doc.text("Party Listing", 105, 20, { align: "center" });

    doc.setFontSize(10);
    doc.text("SUNDRY DEBTORS - COLL.", 105, 26, { align: "center" });
  }
});

    // OPEN PDF
    window.open(doc.output("bloburl"), "_blank");

    setPrinting(false);

  } catch (error) {
    console.error("PRINT ERROR:", error);
    setPrinting(false);
  }
};

  /* ================= UI ================= */

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f6", pt: 4 }}>
      <Box width={520} mx="auto">

        <Typography variant="h6"  textAlign='center' fontWeight={700} mb={3}>
          Party Listing
        </Typography>

        <Paper sx={{ p: 3, borderRadius: 3 }}>

          <Stack spacing={3}>

            {/* GROUP HEAD */}
            <TextField
              select
              size="small"
              label="Group Head"
              value={groupHead}
              onChange={(e) => setGroupHead(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Select</MenuItem>
              {groupHeads.map((g, index) => (
               <MenuItem
  key={index}
  value={g.GroupId || g.id}   // use ID
>
  {g.GroupName || g.AccountGroupName}
</MenuItem>
              ))}
            </TextField>

            {/* CITY */}
           <TextField
  select
  size="small"
  label="City / District"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  fullWidth
>
  <MenuItem value="">Select</MenuItem>

  {cities.map((c, index) => (
    <MenuItem key={index} value={c.CityId}>
      {c.CityName}
    </MenuItem>
  ))}

</TextField>

          </Stack>

          {/* OPTIONS */}
          <Grid container spacing={2} mt={3}>
            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={mailingFormat}
                    onChange={(e) =>
                      setMailingFormat(e.target.checked)
                    }
                  />
                }
                label="Mailing Format"
              />
            </Grid>

            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={onlyNameMobile}
                    onChange={(e) =>
                      setOnlyNameMobile(e.target.checked)
                    }
                  />
                }
                label="Only Name & Mobile"
              />
            </Grid>
          </Grid>

          {/* BUTTONS */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            mt={3}
          >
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
              onClick={() => navigate(-1)}
            >
              Close
            </Button>
          </Stack>

        </Paper>
      </Box>

      {/* ================= PRINT STRUCTURE ================= */}

      <Box
        ref={reportRef}
        sx={{
          position: "absolute",
          left: "-9999px",
          width: "210mm",
          minHeight: "297mm",
          p: "20mm",
          bgcolor: "#fff",
          fontFamily: "serif",
          fontSize: "13px"
        }}
      >

        <Typography align="center" fontWeight="bold" fontSize={18}>
          PHADKE BOOK HOUSE
        </Typography>




      <Typography variant="h6" textAlign='center'  mb={2}>
         Party Listing
      </Typography>

        <Typography align="center" mb={3}>
          SUNDRY DEBTORS - COLL.
        </Typography>

        <table width="100%" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Area</th>
              <th style={thStyle}>Particulars</th>
              <th style={thStyle}>Account Group</th>
            </tr>
          </thead>
          <tbody>
  {partyData.length > 0 ? (
    partyData.map((row, index) => (
      <tr key={index}>
        <td style={tdStyle}>{row.Area || "N/A"}</td>
        <td style={tdStyle}>{row.CanvassorName || "N/A"}</td>
        <td style={tdStyle}>{row.GroupName || "N/A"}</td>
      </tr>
    ))
  ) : (
    <tr>
      <td style={tdStyle} colSpan={3}>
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

const thStyle = {
  border: "1px solid black",
  padding: "6px",
  textAlign: "left"
};

const tdStyle = {
  border: "1px solid black",
  padding: "6px"
};