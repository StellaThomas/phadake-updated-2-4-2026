// import React, { useState, useRef } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Button,
//   Stack
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";

// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import dayjs from "dayjs";
// import axios from "axios";
// import autoTable from "jspdf-autotable";

// export default function FbtStmt() {

//   const navigate = useNavigate();
//   const reportRef = useRef();

//   const [printing, setPrinting] = useState(false);
//   const [tableData, setTableData] = useState([]);
//   const [activeCompany, setActiveCompany] = useState(null);

//   /* ================= FINANCIAL YEAR DEFAULT ================= */

//   useEffect(() => {
//   const selected = localStorage.getItem("SelectedCompany");

//   if (selected) {
//     try {
//       const parsedCompany = JSON.parse(selected);
//       setActiveCompany(parsedCompany);
//     } catch (e) {
//       console.error("Error parsing company data", e);
//     }
//   }
// }, []);

//   const today = dayjs();
//   const currentYear = today.month() >= 3 ? today.year() : today.year() - 1;

//   const [startDate, setStartDate] = useState(
//     dayjs(`${currentYear}-04-01`)
//   );

//   const [endDate, setEndDate] = useState(
//     dayjs(`${currentYear + 1}-03-31`)
//   );

//   /* ================= PRINT FUNCTION ================= */
// const handlePrint = async () => {
//   try {
//     setPrinting(true);

//     const res = await axios.get(
//       "https://publication.microtechsolutions.net.in/php/get/getFBTListing.php",
//       {
//         params: {
//           fromDate: startDate.format("YYYY-MM-DD"),
//           toDate: endDate.format("YYYY-MM-DD")
//         }
//       }
//     );

//     if (!res.data.data) {
//       alert("No Data Found");
//       return;
//     }

//     const data = res.data.data;

//     // ✅ CREATE PDF
//     const pdf = new jsPDF("p", "mm", "a4");

//     // ✅ HEADER
//     pdf.setFontSize(14);
//     pdf.text("PHADKE BOOK HOUSE", 105, 10, { align: "center" });

//     pdf.setFontSize(11);
//     pdf.text("F.B.T. Payable Statement", 105, 16, { align: "center" });

//     pdf.setFontSize(10);
//     pdf.text(
//       `From ${startDate.format("YYYY-MM-DD")} To ${endDate.format("YYYY-MM-DD")}`,
//       105,
//       22,
//       { align: "center" }
//     );

//     // ✅ TABLE HEAD
//     const tableColumn = [
//       "Sr No",
//       "Month",
//       "Mobile Expenses",
//       "Travelling Expenses",
//       "Total"
//     ];

//     // ✅ TABLE BODY
//     const tableRows = data.map((row, index) => [
//       index + 1,
//       row.Month,
//       row["MOBILE EXPENSES"],
//       row["TRAVELLING EXPENSES"],
//       row.Total
//     ]);

//     // ✅ AUTO TABLE
//     autoTable(pdf, {
//       head: [tableColumn],
//       body: tableRows,
//       startY: 28,
//       styles: { fontSize: 9 },
//       headStyles: { fillColor: [220, 220, 220] }
//     });

//     // ✅ OPEN PDF
//     window.open(pdf.output("bloburl"), "_blank");

//   } catch (error) {
//     console.error("API Error:", error);
//   } finally {
//     setPrinting(false);
//   }
// };

//   /* ================= UI ================= */

//   return (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f6", pt: 4 }}>

//         <Box width={520} mx="auto">

//           <Typography variant="h5" fontWeight={600} textAlign="center" mb={2}>
//             Period
//           </Typography>

//           <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
//             <Stack spacing={2}>

//               {/* START DATE */}
//               <Box display="grid" gridTemplateColumns="120px 1fr" gap={2}>
//                 <Typography fontWeight={600}>Start Date :</Typography>
//                 <DatePicker
//                   value={startDate}
//                   onChange={setStartDate}
//                   slotProps={{
//                     textField: { size: "small", fullWidth: true }
//                   }}
//                 />
//               </Box>

//               {/* END DATE */}
//               <Box display="grid" gridTemplateColumns="120px 1fr" gap={2}>
//                 <Typography fontWeight={600}>End Date :</Typography>
//                 <DatePicker
//                   value={endDate}
//                   onChange={setEndDate}
//                   slotProps={{
//                     textField: { size: "small", fullWidth: true }
//                   }}
//                 />
//               </Box>

//             </Stack>
//           </Paper>

//           {/* BUTTONS */}
//           <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
//             <Button
//               variant="contained"
//               startIcon={<PrintIcon />}
//               onClick={handlePrint}
//               disabled={printing}
//               sx={{ px: 4, fontWeight: 600 }}
//             >
//               Print
//             </Button>

//             <Button
//               variant="contained"
//               color="error"
//               startIcon={<CloseIcon />}
//               onClick={() => navigate(-1)}
//               sx={{ px: 4, fontWeight: 600 }}
//             >
//               Close
//             </Button>
//           </Stack>

//         </Box>

//         {/* ================= PRINT STRUCTURE ================= */}

//         <Box
//           ref={reportRef}
//           sx={{
//             position: "absolute",
//             left: "-9999px",
//             width: "210mm",
//             minHeight: "297mm",
//             p: "20mm",
//             bgcolor: "#fff",
//             fontFamily: "serif"
//           }}
//         >

//           <Typography align="center" fontWeight="bold" fontSize={18}>
//             PHADKE BOOK HOUSE
//           </Typography>

//           <Typography align="center" mb={2}>
//             FBT Statement
//           </Typography>

//           <Typography>
//             Period : {startDate?.format("DD-MM-YYYY")} To{" "}
//             {endDate?.format("DD-MM-YYYY")}
//           </Typography>

//           <hr />

//           {/* Table Structure Only */}
//           <table width="100%" style={{ borderCollapse: "collapse" }}>
//             <thead>
//   <tr>
//     <th style={thStyle}>Sr No</th>
//     <th style={thStyle}>Month</th>
//     <th style={thStyle}>Expenses</th>
//     <th style={thStyle}>Total</th>
//   </tr>
// </thead>
//             <tbody>
//   {tableData.length > 0 ? (
//     tableData.map((row, index) => (
//       <tr key={index}>
//         <td style={tdStyle}>{index + 1}</td>
//         <td style={tdStyle}>{row.Month}</td>
//         <td style={tdStyle}>
//           Mobile: {row["MOBILE EXPENSES"]} <br />
//           Travel: {row["TRAVELLING EXPENSES"]}
//         </td>
//         <td style={tdStyle}>{row.Total}</td>
//       </tr>
//     ))
//   ) : (
//     <tr>
//       <td colSpan="4" style={{ textAlign: "center" }}>
//         No Data Found
//       </td>
//     </tr>
//   )}
// </tbody>
//           </table>

//         </Box>

//       </Box>
//     </LocalizationProvider>
//   );
// }

// /* ================= TABLE STYLE ================= */

// const thStyle = {
//   border: "1px solid black",
//   padding: "6px",
//   textAlign: "left"
// };
// const tdStyle = {
//   border: "1px solid black",
//   padding: "6px",
//   textAlign: "left"
// };











import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import jsPDF from "jspdf";
import dayjs from "dayjs";
import axios from "axios";
import autoTable from "jspdf-autotable";

export default function FbtStmt() {

  const navigate = useNavigate();
  const reportRef = useRef();

  const [printing, setPrinting] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  /* ✅ LOAD COMPANY FROM LOCALSTORAGE */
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
  }, []);

  /* ================= FINANCIAL YEAR DEFAULT ================= */

  const today = dayjs();
  const currentYear = today.month() >= 3 ? today.year() : today.year() - 1;

  const [startDate, setStartDate] = useState(
    dayjs(`${currentYear}-04-01`)
  );

  const [endDate, setEndDate] = useState(
    dayjs(`${currentYear + 1}-03-31`)
  );

  /* ================= PRINT FUNCTION ================= */

  const handlePrint = async () => {
    try {
      setPrinting(true);

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getFBTListing.php",
        {
          params: {
            fromDate: startDate.format("YYYY-MM-DD"),
            toDate: endDate.format("YYYY-MM-DD")
          }
        }
      );

      if (!res.data.data) {
        alert("No Data Found");
        return;
      }

      const data = res.data.data;

      const pdf = new jsPDF("p", "mm", "a4");

      /* ================= HEADER ================= */

      pdf.setFont("times", "bold");

      // ✅ COMPANY NAME (DYNAMIC)
      pdf.setFontSize(14);
      pdf.text(
        activeCompany?.CompanyName || "PHADKE BOOK HOUSE",
        105,
        10,
        { align: "center" }
      );

      // ✅ ADDRESS (DYNAMIC)
      pdf.setFont("times", "normal");
      pdf.setFontSize(10);
      pdf.text(
        activeCompany?.Address1 || "",
        105,
        16,
        { align: "center" }
      );

      // ✅ TITLE
      pdf.setFont("times", "bold");
      pdf.setFontSize(11);
      pdf.text("F.B.T. Payable Statement", 105, 22, { align: "center" });

      // ✅ DATE RANGE
      pdf.setFont("times", "normal");
      pdf.setFontSize(10);
      pdf.text(
        `From ${startDate.format("YYYY-MM-DD")} To ${endDate.format("YYYY-MM-DD")}`,
        105,
        28,
        { align: "center" }
      );

      /* ================= TABLE ================= */

      const tableColumn = [
        "Sr No",
        "Month",
        "Mobile Expenses",
        "Travelling Expenses",
        "Total"
      ];

      const tableRows = data.map((row, index) => [
        index + 1,
        row.Month,
        row["MOBILE EXPENSES"],
        row["TRAVELLING EXPENSES"],
        row.Total
      ]);

      autoTable(pdf, {
        head: [tableColumn],
        body: tableRows,
        startY: 34, // 🔥 important (below header)
        styles: { fontSize: 9 },
        headStyles: { fillColor: [220, 220, 220] }
      });

      window.open(pdf.output("bloburl"), "_blank");

    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setPrinting(false);
    }
  };

  /* ================= UI ================= */

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f6", pt: 4 }}>

        <Box width={520} mx="auto">

          <Typography variant="h5" fontWeight={600} textAlign="center" mb={2}>
            Period
          </Typography>

          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Stack spacing={2}>

              <Box display="grid" gridTemplateColumns="120px 1fr" gap={2}>
                <Typography fontWeight={600}>Start Date :</Typography>
                <DatePicker
                  value={startDate}
                  onChange={setStartDate}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />
              </Box>

              <Box display="grid" gridTemplateColumns="120px 1fr" gap={2}>
                <Typography fontWeight={600}>End Date :</Typography>
                <DatePicker
                  value={endDate}
                  onChange={setEndDate}
                  slotProps={{
                    textField: { size: "small", fullWidth: true }
                  }}
                />
              </Box>

            </Stack>
          </Paper>

          <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
              disabled={printing}
              sx={{ px: 4, fontWeight: 600 }}
            >
              Print
            </Button>

            <Button
              variant="contained"
              color="error"
              startIcon={<CloseIcon />}
              onClick={() => navigate(-1)}
              sx={{ px: 4, fontWeight: 600 }}
            >
              Close
            </Button>
          </Stack>

        </Box>

      </Box>
    </LocalizationProvider>
  );
}




























