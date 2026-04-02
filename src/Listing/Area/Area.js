

// src/pages/AreaListing.jsx

import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";

export default function AreaListing() {
  const [areaList, setAreaList] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ================= API ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getAreaListing.php"
      );

      if (res.data.success) {
        setAreaList(res.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      setActiveCompany(JSON.parse(selected));
    } catch (e) {
      console.error("Error parsing company data", e);
    }
  }
}, []); // ✅ IMPORTANT

  /* ================= PRINT ================= */
  const handlePrint = () => {
  const doc = new jsPDF("p", "mm", "a4");

  // HEADER
  const drawHeader = () => {
  doc.setFont("times", "bold");

  // ✅ COMPANY NAME
  doc.setFontSize(14);
  doc.text(
    activeCompany?.CompanyName || "Phadke Prakashan",
    105,
    10,
    { align: "center" }
  );

  // ✅ ADDRESS
  doc.setFontSize(10);
  doc.text(
    activeCompany?.Address1 || "",
    105,
    16,
    { align: "center" }
  );

  // ✅ TITLE
  doc.setFontSize(11);
  doc.text("Area Listing", 105, 22, {
    align: "center",
  });

  // ✅ DOUBLE LINE
  doc.setLineWidth(0.3);
  doc.line(10, 27, 200, 27);
  doc.line(10, 28, 200, 28);
};

  autoTable(doc, {
    head: [["City", "Area", "City Code", "Area Code"]],
    body: areaList.map((item) => [
      item.City || "-",
      item.Area || "-",
      item.City_Code || "-",
      item.Area_Code || "-",
    ]),

    // 🔥 MAIN FIX HERE
    startY: 32, // start AFTER header safely

    margin: { top: 35 }, // reserve header space

    styles: {
      font: "times",
      fontSize: 9,
      cellPadding: 2,
    },

    headStyles: {
      halign: "center",
      fontStyle: "bold",
      fillColor: [200, 200, 200], // light grey instead of blue (clean look)
      textColor: 0,
    },

    columnStyles: {
      0: { halign: "center", cellWidth: 40 },
      1: { halign: "left", cellWidth: 70 },
      2: { halign: "center", cellWidth: 35 },
      3: { halign: "center", cellWidth: 35 },
    },

    didDrawPage: (data) => {
      drawHeader();
    },
  });

  window.open(doc.output("bloburl"), "_blank");
};

  return (
    <Box sx={{ p: 4, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      
      {/* TITLE */}
      <Typography variant="h5" align="center" mb={2}>
        Area Listing Report
      </Typography>

      {/* BUTTON */}
      <Box textAlign="center" mb={3}>
        <Button variant="contained" onClick={handlePrint}>
          Print
        </Button>
      </Box>

      {/* TABLE UI */}
      <Paper sx={{ maxWidth: 900, margin: "auto", p: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell align="center"><b>City</b></TableCell>
              <TableCell align="center"><b>Area</b></TableCell>
              <TableCell align="center"><b>City Code</b></TableCell>
              <TableCell align="center"><b>Area Code</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {areaList.length > 0 ? (
              areaList.map((row, index) => (
                <TableRow key={index}>
                  <TableCell align="center">{row.City}</TableCell>
                  <TableCell align="left">{row.Area}</TableCell>
                  <TableCell align="center">{row.City_Code}</TableCell>
                  <TableCell align="center">{row.Area_Code}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  Loading...
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

    </Box>
  );
}