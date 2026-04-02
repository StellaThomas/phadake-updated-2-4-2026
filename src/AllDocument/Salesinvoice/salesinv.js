

import React, { useState, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SalesInvoicePrint from "./SalesinvPrint";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";

function SalesInvoice() {
  const navigate = useNavigate();

  const [startNo, setStartNo] = useState("");
  const [endNo, setEndNo] = useState("");

  const [allchallansreqd, setAllchallansreqd] = useState(false);
  const [printcanvassorsbill, setPrintcanvassorsbill] = useState(false);

  const [printing, setPrinting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [apiData, setApiData] = useState([]);

  const reportRef = useRef();

  const handleShowPreview = async () => {
    setPrinting(true);

    try {
      const response = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getSalesInvoice.php",
        {
          params: {
            startNumber: startNo,
            endNumber: endNo,
            allChallansRequired: allchallansreqd,
            printCanvassorsBill: printcanvassorsbill,
          },
        }
      );

      const rows = response.data?.data || [];

      const mappedData = rows.map((item) => {
        const amount = Number(item.Amount.replace(/,/g, ""));
        const rate = Number(item.Rate.replace(/,/g, ""));

        return {
          BookCode: `P ${item.Code}`,
          StandardName: item.Class,
          BookName: item.Description,
          Copies: Number(item.Qty),
          Price: rate,
          Amount: amount,
          Discount: 30,
          DiscountAmount: amount - amount * 0.3,
        };
      });

      setApiData(mappedData);

      setTimeout(() => {
        setShowPreview(true);
        setPrinting(false);
      }, 400);
    } catch (error) {
      console.error("API Error:", error);
      setPrinting(false);
    }
  };

  const handlePrint = async () => {
    setPrinting(true);
    try {
      const element = reportRef.current;

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

      window.open(pdf.output("bloburl"), "_blank");
    } catch (error) {
      console.error("Print Error:", error);
    } finally {
      setPrinting(false);
    }
  };

  if (showPreview) {
    return (
      <Box
        sx={{
          bgcolor: "white",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{
            py: 2,
            width: "100%",
            borderBottom: "1px solid #ddd",
          }}
        >
          <Button
            variant="contained"
            onClick={handlePrint}
            disabled={printing}
          >
            {printing ? "Generating..." : "Print Report"}
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={() => setShowPreview(false)}
          >
            Back
          </Button>
        </Stack>

        <Box sx={{ mt: 4, width: "210mm", bgcolor: "white" }}>
          <SalesInvoicePrint ref={reportRef} data={apiData} />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        p: 2,
      }}
    >
      <Paper sx={{ width: "100%", maxWidth: 450 }}>
        <Box
          sx={{
            bgcolor: "#1e293b",
            p: 2,
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h6">Sales Invoice</Typography>
        </Box>

        <Box sx={{ p: 4 }}>
          <Box display="flex" flexDirection="column" gap={3}>
            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">Start Number:</Typography>

              <TextField
                size="small"
                value={startNo}
                onChange={(e) => setStartNo(e.target.value)}
                sx={{ width: 150 }}
                inputProps={{ style: { textAlign: "right" } }}
              />
            </Box>

            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">End Number:</Typography>

              <TextField
                size="small"
                value={endNo}
                onChange={(e) => setEndNo(e.target.value)}
                sx={{ width: 150 }}
                inputProps={{ style: { textAlign: "right" } }}
              />
            </Box>

            <FormControlLabel
              control={
                <Checkbox
                  checked={allchallansreqd}
                  onChange={(e) =>
                    setAllchallansreqd(e.target.checked)
                  }
                />
              }
              label="All Challans Required"
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={printcanvassorsbill}
                  onChange={(e) =>
                    setPrintcanvassorsbill(e.target.checked)
                  }
                />
              }
              label="Print Canvassor's Bill"
            />

            <Box display="flex" gap={2} mt={3}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleShowPreview}
              >
                {printing ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Preview / Print"
                )}
              </Button>

              <Button
                fullWidth
                variant="outlined"
                color="error"
                onClick={() => navigate(-1)}
              >
                Close
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default SalesInvoice;