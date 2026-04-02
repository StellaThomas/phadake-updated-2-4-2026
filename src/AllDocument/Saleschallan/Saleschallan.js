



import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  CircularProgress,
  Paper,
  Divider
} from "@mui/material";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SalesChallanForm() {

  const [startNo, setStartNo] = useState("");
  const [endNo, setEndNo] = useState("");
  const [allRequired, setAllRequired] = useState(false);
  const [printing, setPrinting] = useState(false);

  const navigate = useNavigate();

  const handlePrint = async () => {

    setPrinting(true);

    try {

      const response = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getSalesChallan.php",
        {
          params: {
            startNumber: startNo,
            endNumber: endNo,
            includeAll: allRequired
          }
        }
      );

      const rows = response.data?.data || [];

      const doc = new jsPDF("p", "mm", "a4");

      /* HEADER */

      doc.setFont("Times","Bold");
      doc.setFontSize(14);
      doc.text("Phadke Prakashan, Kolhapur.", 14, 15);

      doc.setFontSize(10);
      doc.text("Phadke Bhavan, Near Hari Mandir, Dudhali", 14, 20);
      doc.text("Kolhapur - 416012", 14, 25);

      doc.setFontSize(14);
      doc.text("PHADKE BOOK HOUSE", 140, 15);

      doc.setFontSize(12);
      doc.text("Sales Challan", 140, 22);

      /* TABLE */

      const tableColumn = [
        "Sr",
        "Code",
        "Class",
        "Description",
        "Qty",
        "Rate"
      ];

      const tableRows = rows.map((item) => [
        item.Sr,
        item.Code,
        item.Class,
        item.Description,
        item.Qty,
        Number(item.Rate).toFixed(2)
      ]);

      autoTable(doc,{
        startY:35,
        head:[tableColumn],
        body:tableRows,
        theme:"grid",
        styles:{
          fontSize:9
        },
        headStyles:{
          fillColor:[240,240,240],
          textColor:0
        },
        columnStyles:{
          4:{halign:"right"},
          5:{halign:"right"}
        }
      });

      window.open(doc.output("bloburl"),"_blank");

      setPrinting(false);

    } catch (error) {

      console.error("API Error:", error);
      setPrinting(false);

    }

  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#eef2f7",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 6
      }}
    >

      {/* PAGE TITLE */}

      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          mb: 4
        }}
      >
        Sales Challan
      </Typography>

      {/* FORM CARD */}

      <Paper
        elevation={4}
        sx={{
          width: 650,
          p: 5,
          borderRadius: 3
        }}
      >

        {/* START NUMBER */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 4
          }}
        >

          <Typography
            sx={{
              width: 150,
              fontWeight: "bold"
            }}
          >
            Start No :
          </Typography>

          <TextField
            fullWidth
            size="small"
            value={startNo}
            onChange={(e)=>setStartNo(e.target.value)}
          />

        </Box>

        {/* END NUMBER */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 4
          }}
        >

          <Typography
            sx={{
              width: 150,
              fontWeight: "bold"
            }}
          >
            End No :
          </Typography>

          <TextField
            fullWidth
            size="small"
            value={endNo}
            onChange={(e)=>setEndNo(e.target.value)}
          />

        </Box>

        <Divider sx={{ mb:3 }}/>

        {/* CHECKBOX */}

        <FormControlLabel
          control={
            <Checkbox
              checked={allRequired}
              onChange={(e)=>setAllRequired(e.target.checked)}
            />
          }
          label={
            <Typography sx={{ fontWeight:"bold" }}>
              All Challans are Required
            </Typography>
          }
        />

      </Paper>

      {/* BUTTONS */}

      <Box
        sx={{
          display: "flex",
          gap: 3,
          mt: 4
        }}
      >

        <Button
          variant="contained"
          sx={{
            width: 180,
            height: 45,
            fontWeight: "bold",
            bgcolor:"#2d6fb7"
          }}
          disabled={printing}
          onClick={handlePrint}
        >
          {printing ? <CircularProgress size={22}/> : "PRINT REPORT"}
        </Button>

        <Button
          variant="contained"
          color="error"
          sx={{
            width: 140,
            height: 45,
            fontWeight: "bold"
          }}
          onClick={()=>navigate(-1)}
        >
          CLOSE
        </Button>

      </Box>

    </Box>

  );
}

export default SalesChallanForm;