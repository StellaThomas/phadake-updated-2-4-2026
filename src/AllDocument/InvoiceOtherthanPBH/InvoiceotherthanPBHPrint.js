

import React, { forwardRef, useState } from "react";
import { Box, Paper, Typography, TextField } from "@mui/material";

const InvoiceotherthanPBHPrint = forwardRef(({ data }, ref) => {

const [memoNo,setMemoNo] = useState(data?.startNo || "00001");
const [memoDate,setMemoDate] = useState("01-04-2025");

const rows = data?.rows || [];

return(

<Box ref={ref} sx={{bgcolor:"white"}}>

<Paper sx={{width:"210mm",minHeight:"297mm",mx:"auto",p:"15mm"}}>

{/* HEADER */}

<Box display="flex" justifyContent="space-between" mb={5}>

<Box mt={8}>

<Typography fontWeight={700}>
PHADKE BOOK HOUSE, KOLHAPUR.
</Typography>

<Typography>
Phadke Bhavan, Near Hari Mandir, Dudhali
</Typography>

<Typography fontWeight={700}>
KOLHAPUR
</Typography>

<Typography>
Dist. - KOLHAPUR
</Typography>

</Box>

<Box textAlign="right">

<Typography fontWeight={700}>
Credit Memo No: {memoNo}
</Typography>

<Typography fontWeight={700}>
{memoDate}
</Typography>

</Box>

</Box>


{/* SUBTITLE */}

<Box textAlign="center" mb={5}>

<Typography fontWeight={700}>
Opening Stock as
</Typography>

<Typography fontWeight={700}>
on {memoDate}
</Typography>

</Box>


{/* ROWS */}

<Box>

{rows.map((row,index)=>{

const total = (row.qty * row.rate).toFixed(2);

return(

<Box
key={index}
display="flex"
sx={{fontSize:"13px",mb:1}}
>

<Typography sx={{width:25}}>
{index+1}
</Typography>

<Typography sx={{width:60}}>
{row.code}
</Typography>

<Typography sx={{width:80}}>
{row.cls}
</Typography>

<Typography sx={{flex:1}}>
{row.name}
</Typography>

<Typography sx={{width:40,textAlign:"right"}}>
{row.qty}
</Typography>

<Typography sx={{width:70,textAlign:"right"}}>
{row.rate.toFixed(2)}
</Typography>

<Typography sx={{width:80,textAlign:"right"}}>
{total}
</Typography>

<Typography sx={{width:40,textAlign:"right"}}>
{row.disc}
</Typography>

</Box>

)

})}

</Box>

</Paper>

</Box>

)

});

export default InvoiceotherthanPBHPrint;