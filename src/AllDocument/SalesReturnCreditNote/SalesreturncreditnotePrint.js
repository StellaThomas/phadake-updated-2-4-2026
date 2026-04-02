

import React, { forwardRef } from "react";
import { Box, Paper, Typography } from "@mui/material";

const SalesReturnCreditNotePrint = forwardRef(({ rows = [] }, ref) => {

const party = rows[0]?.PartyDetails || "";
const invoiceNo = rows[0]?.InvoiceNo || "";
const date = new Date().toLocaleDateString("en-GB");

return(

<Paper
ref={ref}
elevation={0}
sx={{
width:"210mm",
minHeight:"297mm",
mx:"auto",
p:"20mm",
background:"white",
color:"#000",
fontFamily:"Courier New, monospace"
}}
>

{/* HEADER */}

<Box mt={8} ml={8}>

<Typography
sx={{
fontSize:"17px",
fontWeight:800,
letterSpacing:"0.5px",
color:"#000"
}}
>
PHADKE BOOK HOUSE, KOLHAPUR.
</Typography>

<Typography
sx={{
fontSize:"15px",
fontWeight:600,
color:"#000"
}}
>
Phadke Bhavan, Near Hari Mandir, Dudhali
</Typography>

<Typography
sx={{
fontSize:"15px",
fontWeight:700,
color:"#000"
}}
>
KOLHAPUR
</Typography>

<Typography
sx={{
fontSize:"15px",
fontWeight:600,
color:"#000"
}}
>
Dist. - KOLHAPUR
</Typography>

</Box>


{/* INVOICE */}

<Box position="absolute" top="110px" right="120px">

<Typography
sx={{
fontSize:"16px",
fontWeight:800,
color:"#000"
}}
>
{invoiceNo}
</Typography>

</Box>


{/* DATE */}

<Box position="absolute" top="150px" right="120px">

<Typography
sx={{
fontSize:"15px",
fontWeight:600,
color:"#000"
}}
>
{date}
</Typography>

</Box>


{/* PARTY */}

<Box position="absolute" top="250px" right="120px">

<Typography
sx={{
fontSize:"16px",
fontWeight:800,
color:"#000"
}}
>
{party}
</Typography>

</Box>


{/* TABLE */}

<Box mt={18}>

<table
width="100%"
style={{
borderCollapse:"collapse",
fontSize:"15px",
fontWeight:600,
color:"#000"
}}
>

<tbody>

{rows.map((r,i)=>(

<tr key={i}>

<td style={{width:"40px",paddingBottom:"8px"}}>
{r["SR.No."]}
</td>

<td style={{width:"80px"}}>
{r.BookCode}
</td>

<td style={{width:"320px"}}>
{r.Particulars}
</td>

<td style={{width:"80px",textAlign:"right"}}>
{r.Rate}
</td>

<td style={{width:"90px",textAlign:"right"}}>
{r.Amount}
</td>

<td style={{width:"60px",textAlign:"right"}}>
{r.DiscCode}
</td>

<td style={{
width:"100px",
textAlign:"right",
fontWeight:700
}}>
{r.NetAmount}
</td>

</tr>

))}

</tbody>

</table>

</Box>

</Paper>

)

});

export default SalesReturnCreditNotePrint;