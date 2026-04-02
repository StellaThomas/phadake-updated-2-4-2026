
import React, { forwardRef } from "react";
import { Box, Typography, Divider } from "@mui/material";

const BankletterPrint = forwardRef(({ data }, ref) => {

if (!data) return null;

return (

<Box ref={ref}>

{data.rows.map((row,index)=>(

<Box
key={index}
sx={{
width:"210mm",
minHeight:"297mm",
p:"25mm",
boxSizing:"border-box",
fontFamily:"Times New Roman",
bgcolor:"white",
lineHeight:1.8,
pageBreakAfter:"always"
}}
>

{/* HEADER */}

<Typography align="center" fontWeight={700} fontSize={20}>
{data.companyName}
</Typography>

<Typography align="center" fontSize={14}>
{data.companyAddress}
</Typography>

<Divider sx={{my:2}}/>

{/* SUBJECT */}

<Box display="flex" justifyContent="space-between">

<Typography sx={{textDecoration:"underline"}}>
Collection through Bank
</Typography>

<Box textAlign="right">
<Typography>{data.bankLocation}</Typography>
<Typography>Date :</Typography>
</Box>

</Box>

{/* MANAGER */}

<Typography mt={4}>
The Manager
</Typography>

{/* INVOICE */}

<Typography mt={3} fontWeight={600}>

Invoice No.: {row.invoiceNo} dated {row.date} for Rs. {row.amount}/-

</Typography>

<Typography mt={2}>
Dear Sir,
</Typography>

{/* DRAWN ON */}

<Typography mt={2}>
Drawn On <b>{data.partyName}</b>
</Typography>

<Typography>
Phadke Bhavan, Near Hari Mandir, Dudhali
</Typography>

<Typography>
KOLHAPUR
</Typography>

<Typography>
Dist: KOLHAPUR
</Typography>

{/* LETTER BODY */}

<Typography mt={3} textAlign="justify">

We are enclosing our Invoice for Rs. {data.grandTotal} and Ps. zero only together with
Opening Stock as on 01.04.2025 Receipt No. {row.receipt} for collection.

A Demand Draft on Kolhapur for Rs. {data.grandTotal} may be sent to us soon after
collection. Please deliver the documents on payment.

</Typography>

{/* CENTER NOTE */}

<Typography
align="center"
fontWeight={700}
mt={4}
letterSpacing={1}
>
YOUR CHARGES MAY BE RECOVERED FROM THE PARTY
</Typography>

{/* DRAFT VALUE */}

<Typography mt={4} fontWeight={600}>
Draft Value - Rs. {data.grandTotal}/-
</Typography>

{/* RECEIPT */}

<Box mt={4}>

<Typography>Encl.</Typography>

<Typography>
Receipt No : {row.receipt}
</Typography>

<Typography>
Dated :
</Typography>

</Box>

{/* SIGNATURE */}

<Box mt={8} textAlign="right">

{data.signature?.split("\n").map((line,i)=>(
<Typography key={i}>{line}</Typography>
))}

</Box>

</Box>

))}

</Box>

)

})

export default BankletterPrint