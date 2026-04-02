
import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import axios from "axios";
import dayjs from "dayjs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ReceiptRegister() {

  const [printing,setPrinting] = useState(false);

  const getFinancialYear = () => {

    const today = dayjs();
    const year = today.year();
    const month = today.month();

    if(month < 3){
      return {
        start:`${year-1}-04-01`,
        end:`${year}-03-31`
      };
    }else{
      return{
        start:`${year}-04-01`,
        end:`${year+1}-03-31`
      };
    }

  };

  const fy = getFinancialYear();

  const [startDate,setStartDate] = useState(fy.start);
  const [endDate,setEndDate] = useState(fy.end);

  const fetchData = async () => {

    try{

      const res = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getReceiptRegister.php",
        {
          params:{
            fromdate:startDate,
            todate:endDate
          }
        }
      );

      return res.data || [];

    }catch(err){

      console.error(err);
      return [];

    }

  };

  const handlePrint = async () => {

    setPrinting(true);

    const data = await fetchData();

    if(!data.length){
      alert("No Data Found");
      setPrinting(false);
      return;
    }

    const pdf = new jsPDF("p","mm","a4");

    /* TABLE DATA PROCESS */

    const tableBody = [];

    data.forEach(row=>{

      /* DATE HEADER ROW */

      if(row["Account Name"] === "DATE HEADER"){

        const formattedDate = dayjs(row.Date).format("DD-MM-YYYY");

        tableBody.push([
          {
            content:`Date : ${formattedDate}`,
            colSpan:6,
            styles:{
              halign:"left",
              fontStyle:"bold",
              fillColor:[230,230,230]
            }
          }
        ]);

      }else{

        tableBody.push([
          row["Rcpt No"],
          row["Account Name"],
          row["Particulars"],
          row["Cash"],
          row["Chq"],
          row["DD"]
        ]);

      }

    });

    autoTable(pdf,{

      startY:35,

      head:[[
        "Rcpt No",
        "Account Name",
        "Particulars",
        "Cash",
        "Chq",
        "DD"
      ]],

      body:tableBody,

      theme:"grid",

      styles:{
        fontSize:9,
        cellPadding:2
      },

      columnStyles:{
        0:{halign:"center",cellWidth:18},
        1:{cellWidth:55},
        2:{cellWidth:50},
        3:{halign:"right",cellWidth:20},
        4:{halign:"right",cellWidth:20},
        5:{halign:"right",cellWidth:20}
      },

      margin:{
        top:35,
        left:10,
        right:10
      },

      /* HEADER EVERY PAGE */

      didDrawPage:function(){

        pdf.setFontSize(14);
        pdf.text("Phadke Prakashan, Kolhapur",105,15,{align:"center"});

        pdf.setFontSize(12);
        pdf.text("Receipt Register",105,22,{align:"center"});

        pdf.setFontSize(10);
        pdf.text(`Period : ${startDate} to ${endDate}`,105,28,{align:"center"});

      }

    });

    window.open(pdf.output("bloburl"),"_blank");

    setPrinting(false);

  };

  const handleClose = () => window.history.back();

  return (

    <Box
      sx={{
        minHeight:"100vh",
        background:"linear-gradient(135deg,#eef2f7,#e3e8f0)",
        display:"flex",
        justifyContent:"center",
        pt:4
      }}
    >

      <Box width={520}>

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          Receipt Register
        </Typography>

        <Paper elevation={5} sx={{p:2.5}}>

          <Typography fontWeight={600} mb={2}>
            Period
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                label="Start Date"
                type="date"
                fullWidth
                size="small"
                value={startDate}
                InputLabelProps={{shrink:true}}
                onChange={(e)=>setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="End Date"
                type="date"
                fullWidth
                size="small"
                value={endDate}
                InputLabelProps={{shrink:true}}
                onChange={(e)=>setEndDate(e.target.value)}
              />
            </Grid>

          </Grid>

        </Paper>

        <Box display="flex" justifyContent="center" gap={2} mt={3}>

          <Button
            variant="contained"
            startIcon={
              printing
              ? <CircularProgress size={18} color="inherit"/>
              : <PrintIcon/>
            }
            onClick={handlePrint}
            disabled={printing}
          >
            {printing ? "Generating..." : "Print Report"}
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon/>}
            onClick={handleClose}
          >
            Close
          </Button>

        </Box>

      </Box>

    </Box>

  );

}