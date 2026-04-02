




import React from "react";
import { Box, Button } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

export default function ReceiptRegisterPrint() {

  const { state } = useLocation();

  const startDate = state?.startDate || "";
  const endDate = state?.endDate || "";
  const rows = state?.rows || [];

  return (

    <Box sx={{ bgcolor:"#edf1f5", minHeight:"100vh", py:2 }}>

      <Box
        id="print-area"
        sx={{
          width:"190mm",
          margin:"auto",
          background:"#fff",
          padding:"8mm",
          fontFamily:"Times New Roman",
          fontSize:"11px"
        }}
      >

        <div style={{textAlign:"center",fontWeight:"bold",fontSize:"14px"}}>
          Phadke Prakashan, Kolhapur
        </div>

        <div style={{textAlign:"center",fontWeight:"bold"}}>
          Receipt Register
        </div>

        <div style={{textAlign:"center",marginBottom:"10px"}}>
          Period : {startDate} to {endDate}
        </div>

        <table width="100%" style={{borderCollapse:"collapse"}}>

          <thead>

            <tr>
              <th style={th}>Rcpt No</th>
              <th style={th}>Account Name</th>
              <th style={th}>Particulars</th>
              <th style={thRight}>Cash</th>
              <th style={thRight}>Chq</th>
              <th style={thRight}>DD</th>
            </tr>

          </thead>

          <tbody>

            {rows.map((row,index)=>(

              <tr key={index}>

                <td style={td}>{row["Rcpt No"]}</td>

                <td style={td}>{row["Account Name"]}</td>

                <td style={td}>{row["Particulars"]}</td>

                <td style={tdRight}>{row["Cash"]}</td>

                <td style={tdRight}>{row["Chq"]}</td>

                <td style={tdRight}>{row["DD"]}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </Box>

      <Box textAlign="center" mt={2}>

        <Button
          variant="contained"
          startIcon={<PrintIcon/>}
          onClick={()=>window.print()}
        >
          Print
        </Button>

      </Box>

    </Box>

  );

}

const th={
  border:"1px solid black",
  padding:"4px",
  textAlign:"left"
};

const thRight={
  border:"1px solid black",
  padding:"4px",
  textAlign:"right"
};

const td={
  border:"1px solid black",
  padding:"4px"
};

const tdRight={
  border:"1px solid black",
  padding:"4px",
  textAlign:"right"
};


