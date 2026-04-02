




























import React from "react";
import { Box, Typography } from "@mui/material";

function CashFlowDaywisePrint({ startDate, endDate, rows=[] }) {

  const data = Array.isArray(rows) ? rows : [];

  return (

    <Box sx={{ bgcolor:"#e9edf3", minHeight:"100vh", py:3 }}>

      <Box id="print-area" sx={{
        width:"210mm",
        minHeight:"297mm",
        mx:"auto",
        bgcolor:"#fff",
        px:"18mm",
        py:"15mm",
        fontFamily:"Times New Roman"
      }}>

        <Typography align="center" fontWeight={700}>
          Phadke Prakashan, Kolhapur.
        </Typography>

        <Typography align="center">
          Cash Flow Daywise
        </Typography>

        <Typography align="center">
          From {startDate} to {endDate}
        </Typography>

        <Box mt={2} borderTop="1px dashed #000"/>

        <Box display="grid"
          gridTemplateColumns="120px 1fr 1fr 1fr 1fr"
          mt={1}
          fontWeight={700}
        >
          <div>Date</div>
          <div>Opening Balance</div>
          <div>Debit</div>
          <div>Credit</div>
          <div>Closing Balance</div>
        </Box>

        <Box borderTop="1px dashed #000" mt={0.5}/>

        {data.map((r,i)=>{

          const isTotal = r.Date === "**TOTAL**";

          return(

            <Box
              key={i}
              display="grid"
              gridTemplateColumns="120px 1fr 1fr 1fr 1fr"
              fontWeight={isTotal ? 700 : 400}
              mt={0.5}
            >

              <div>{r.Date}</div>
              <div>{r.Opening_Balance}</div>
              <div>{r.Debit}</div>
              <div>{r.Credit}</div>
              <div>{r.Closing_Balance}</div>

            </Box>

          )

        })}

      </Box>

    </Box>

  );

}

export default CashFlowDaywisePrint;