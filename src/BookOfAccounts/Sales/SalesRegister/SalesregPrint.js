



// import React from "react";
// import { Box, Typography, Divider } from "@mui/material";

// function SalesRegisterPrint({ data = [], startDate, endDate }) {

//   const rows = Array.isArray(data) ? data : [];

//   const format = (val) =>
//     val
//       ? Number(val).toLocaleString("en-IN", {
//           minimumFractionDigits: 2
//         })
//       : "";

//   return (
//     <Box sx={{ bgcolor:"#fff", width:"210mm", minHeight:"297mm", p:"18mm" }}>

//       <Typography align="center" fontWeight={700} fontSize={20}>
//         Phadke Prakashan, Kolhapur
//       </Typography>

//       <Typography align="center" fontWeight={700} fontSize={15} mt={1}>
//         SALES REGISTER
//       </Typography>

//       <Typography align="center" fontSize={13} mt={1}>
//         From {startDate} to {endDate}
//       </Typography>

//       <Divider sx={{ my:2 }}/>

//       {/* HEADER */}

//       <Box sx={{
//         display:"grid",
//         gridTemplateColumns:"50px 2fr 60px 80px 80px 100px 100px 120px",
//         fontWeight:700,
//         fontSize:12
//       }}>
//         <Box>Sr</Box>
//         <Box>Party Name</Box>
//         <Box>P.S</Box>
//         <Box>Bill</Box>
//         <Box>Books</Box>
//         <Box textAlign="right">Cash</Box>
//         <Box textAlign="right">Credit</Box>
//         <Box>Dispatch</Box>
//       </Box>

//       <Divider sx={{my:1}}/>

//       {/* ROWS */}

//       {rows.map((row,i)=>{

//         const cash = row["Cash Credit"]==="Cash" ? format(row["Invoice Amount"]) : "";
//         const credit = row["Cash Credit"]==="Credit" ? format(row["Invoice Amount"]) : "";

//         return(
//           <Box key={i} sx={{
//             display:"grid",
//             gridTemplateColumns:"50px 2fr 60px 80px 80px 100px 100px 120px",
//             fontSize:12,
//             py:0.5
//           }}>
//             <Box>{row["Sr No"]}</Box>
//             <Box>{row["Party Name & Place"]}</Box>
//             <Box>{row["P.S"]}</Box>
//             <Box>{row["Bill No"]}</Box>
//             <Box>{row["No Books"]}</Box>
//             <Box textAlign="right">{cash}</Box>
//             <Box textAlign="right">{credit}</Box>
//             <Box>{row["Dispatch Mode"]}</Box>
//           </Box>
//         );

//       })}

//     </Box>
//   );
// }

// export default SalesRegisterPrint;






















import React from "react";
import { Box, Typography, Divider } from "@mui/material";

function SalesRegisterPrint({ 
  data = [], 
  startDate, 
  endDate, 
  activeCompany   // ✅ ADD THIS
}) {

  const rows = Array.isArray(data) ? data : [];

  const format = (val) =>
    val
      ? Number(val).toLocaleString("en-IN", {
          minimumFractionDigits: 2
        })
      : "";

  // ✅ TOTAL CALCULATION
  let totalCash = 0;
  let totalCredit = 0;

  rows.forEach((row) => {
    const amt = Number(row["Invoice Amount"] || 0);

    if (row["Cash Credit"] === "Cash") totalCash += amt;
    if (row["Cash Credit"] === "Credit") totalCredit += amt;
  });

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        width: "210mm",
        minHeight: "297mm",
        p: "18mm",
        fontFamily: "Times New Roman"
      }}
    >

      {/* ✅ HEADER (DYNAMIC) */}
      <Typography align="center" fontWeight={700} fontSize={20}>
        {activeCompany?.CompanyName || "Company Name"}
      </Typography>

      <Typography align="center" fontSize={13}>
        {activeCompany?.Address1 || ""}
      </Typography>

      <Typography align="center" fontWeight={700} fontSize={15} mt={1}>
        SALES REGISTER
      </Typography>

      <Typography align="center" fontSize={13} mt={1}>
        From {startDate} to {endDate}
      </Typography>

      <Divider sx={{ my: 2 }} />

      {/* HEADER ROW */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "50px 2fr 60px 80px 80px 100px 100px 120px",
          fontWeight: 700,
          fontSize: 12,
          borderBottom: "1px solid black",
          pb: 1
        }}
      >
        <Box>Sr</Box>
        <Box>Party Name</Box>
        <Box>P.S</Box>
        <Box>Bill</Box>
        <Box>Books</Box>
        <Box textAlign="right">Cash</Box>
        <Box textAlign="right">Credit</Box>
        <Box>Dispatch</Box>
      </Box>

      {/* DATA */}
      {rows.length > 0 ? (
        rows.map((row, i) => {
          const cash =
            row["Cash Credit"] === "Cash"
              ? format(row["Invoice Amount"])
              : "";

          const credit =
            row["Cash Credit"] === "Credit"
              ? format(row["Invoice Amount"])
              : "";

          return (
            <Box
              key={i}
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "50px 2fr 60px 80px 80px 100px 100px 120px",
                fontSize: 12,
                py: 0.5,
                borderBottom: "1px solid #eee"
              }}
            >
              <Box>{row["Sr No"]}</Box>
              <Box>{row["Party Name & Place"]}</Box>
              <Box>{row["P.S"]}</Box>
              <Box>{row["Bill No"]}</Box>
              <Box>{row["No Books"]}</Box>
              <Box textAlign="right">{cash}</Box>
              <Box textAlign="right">{credit}</Box>
              <Box>{row["Dispatch Mode"]}</Box>
            </Box>
          );
        })
      ) : (
        <Typography align="center" mt={5}>
          No Records Found
        </Typography>
      )}

      {/* ✅ TOTAL */}
      {rows.length > 0 && (
        <>
          <Divider sx={{ my: 2 }} />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "50px 2fr 60px 80px 80px 100px 100px 120px",
              fontWeight: "bold",
              fontSize: 13
            }}
          >
            <Box></Box>
            <Box>Total</Box>
            <Box></Box>
            <Box></Box>
            <Box></Box>
            <Box textAlign="right">{format(totalCash)}</Box>
            <Box textAlign="right">{format(totalCredit)}</Box>
            <Box></Box>
          </Box>
        </>
      )}
    </Box>
  );
}

export default SalesRegisterPrint;