


import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";

const AccountGroupListing = () => {
  const reportRef = useRef();
  const [data, setData] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ================= API ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getAccountGroups.php"
      );

      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (error) {
      console.error("API ERROR:", error);
    }
  };

  /* ================= GET COMPANY ================= */
  useEffect(() => {
    const selected = localStorage.getItem("SelectedCompany");

    if (selected) {
      try {
        setActiveCompany(JSON.parse(selected));
      } catch (e) {
        console.error("Error parsing company data", e);
      }
    }
  }, []); // ✅ FIXED

  /* ================= PRINT ================= */
  const handlePrint = async () => {
    const element = reportRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

    window.open(pdf.output("bloburl"), "_blank");
  };

  return (
    <>
      {/* BUTTON */}
      <Box textAlign="center" mb={2}>
        <Button variant="contained" onClick={handlePrint}>
          Print
        </Button>
      </Box>

      {/* PRINT AREA */}
      <Box
        ref={reportRef}
        sx={{
          width: "210mm",
          minHeight: "297mm",
          p: "10mm 15mm",
          bgcolor: "#fff",
          fontFamily: "'Times New Roman', serif",
          color: "#000",
        }}
      >
        {/* ===== HEADER ===== */}
        <Box textAlign="center" mb={1}>
          {/* ✅ DYNAMIC COMPANY */}
          <Typography sx={{ fontWeight: "bold", fontSize: "18px" }}>
            {activeCompany?.CompanyName || "No Company Selected"}
          </Typography>

          {/* ✅ ADDRESS */}
          <Typography sx={{ fontSize: "12px" }}>
            {activeCompany?.Address1 || ""}
          </Typography>

          {/* TITLE */}
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
            Account Groups
          </Typography>
        </Box>

        {/* LINE */}
        <Box
          sx={{
            borderTop: "1px solid black",
            borderBottom: "1px solid black",
            height: "2px",
            mb: 1,
          }}
        />

        {/* TABLE */}
        <table
          width="100%"
          style={{ borderCollapse: "collapse", fontSize: "12px" }}
        >
          <thead>
            <tr>
              <th style={headerStyle} rowSpan={2}>Sr No</th>
              <th style={headerStyle} rowSpan={2}>Group Name</th>
              <th style={{ ...headerStyle, textAlign: "center" }} colSpan={2}>
                Print Details In
              </th>
              <th style={headerStyle} rowSpan={2}>Account Type</th>
            </tr>
            <tr>
              <th style={headerStyle}>B Sheet / P & L</th>
              <th style={headerStyle}>Trial Balance</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr key={index}>
                  <td style={cellStyle}>{item.SrNo}</td>
                  <td style={cellStyle}>{item.GroupName}</td>
                  <td style={cellStyle}>{item.B_Sheet_P_L}</td>
                  <td style={cellStyle}>{item.Trial_Balance}</td>
                  <td style={cellStyle}>{item.AccountType}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Loading...
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <Box sx={{ borderTop: "1px solid black", mt: 1 }} />
      </Box>
    </>
  );
};

/* STYLES */
const headerStyle = {
  borderBottom: "1px solid black",
  padding: "4px 8px",
  textAlign: "left",
  fontWeight: "bold",
  fontSize: "12px",
};

const cellStyle = {
  padding: "4px 8px",
  textAlign: "left",
};

export default AccountGroupListing;