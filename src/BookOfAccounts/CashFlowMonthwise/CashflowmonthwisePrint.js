

import React from "react";
import { Box, Typography } from "@mui/material";

function CashFlowMonthwisePrint({ startDate, endDate, rows=[] }) {

  const data = Array.isArray(rows) ? rows : [];

  return (

    <Box sx={{bgcolor:"#e9edf3",minHeight:"100vh",py:3}}>

      <Box id="print-area" sx={{
        width:"210mm",
        minHeight:"297mm",
        mx:"auto",
        bgcolor:"#fff",
        px:"18mm",
        py:"14mm",
        fontFamily:"Times New Roman",
        fontSize:13
      }}>

        <Typography align="center" fontWeight={700}>
          Phadke Prakashan, Kolhapur.
        </Typography>

        <Typography align="center">
          Cash Flow Monthwise
        </Typography>

        <Typography align="center" fontSize={12}>
          From {startDate} to {endDate}
        </Typography>

        <Box mt={2} borderTop="1px dashed #000"/>

        <Box display="grid"
          gridTemplateColumns="140px 1fr 1fr 1fr 1fr"
          fontWeight={700}
          mt={1}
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
              gridTemplateColumns="140px 1fr 1fr 1fr 1fr"
              mt={0.5}
              fontWeight={isTotal ? 700 : 400}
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

export default CashFlowMonthwisePrint;