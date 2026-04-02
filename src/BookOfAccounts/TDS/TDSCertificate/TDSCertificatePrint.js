

import React from "react";
import { Box, Typography } from "@mui/material";

export default function TDSCertificatePrint({
  startDate = "",
  endDate = "",
  party = "",
  rows = []
}) {

  const safeRows = Array.isArray(rows) ? rows : [];
  const header = safeRows.length > 0 ? safeRows[0] : {};

  const nature = header["Nature of Payment"] || "";
  const section = header["Section"] || "";
  const payeePAN = header["PAN/GIR No. of Payee"] || "";
  const deductorPAN = header["Deductor PAN/GIR"] || "";
  const period = header["Financial Period"] || `${startDate} To ${endDate}`;

  return (

    <Box
      sx={{
        width: "210mm",
        minHeight: "297mm",
        margin: "auto",
        padding: "10mm",
        background: "#fff",
        fontFamily: "Times New Roman",
        fontSize: "10px"
      }}
    >

      {/* HEADER */}

      <Typography align="right" fontSize={11}>
        Cert. No. :
      </Typography>

      <Typography align="center" fontWeight="bold" fontSize={16}>
        FORM NO. 16A
      </Typography>

      <Typography align="center" fontStyle="italic">
        [See rule 31(1)(b)]
      </Typography>

      <Typography align="center" fontWeight="bold" mt={1}>
        Certificate of deduction of tax at source under section 203 of the Income-tax Act, 1961
      </Typography>

      {/* DETAILS TABLE */}

      <table width="100%" style={{ borderCollapse: "collapse", marginTop: 10 }} border="1">

        <tbody>

          <tr>
            <td width="33%">
              <b>Name & address of the person deducting tax</b>
              <br/><br/>
              <b>Phadke Prakashan, Kolhapur.</b>
              <br/>
              Phadke Bhavan, Near Hari Mandir,
              <br/>
              Dudhali Kolhapur 416012
            </td>

            <td width="33%">
              <b>Acknowledgement Nos. of statements</b>

              <table width="100%" border="1" style={{ borderCollapse:"collapse", marginTop:5 }}>
                <thead>
                  <tr>
                    <th>Quarter</th>
                    <th>Acknowledgement No.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td></td></tr>
                  <tr><td>2</td><td></td></tr>
                  <tr><td>3</td><td></td></tr>
                  <tr><td>4</td><td></td></tr>
                </tbody>
              </table>

            </td>

            <td width="33%">
              <b>Name & address of the person to whom payment made</b>
              <br/><br/>
              <b>{party}</b>
            </td>

          </tr>

          <tr>

            <td>
              <b>TAX DEDUCTION A/C OF THE DEDUCTOR</b>
              <br/>
              KLPMO 1647 C
            </td>

            <td>
              <b>NATURE OF PAYMENT</b>
              <br/>
              {section} {nature}
            </td>

            <td>
              <b>PAN / GIR NO. OF THE PAYEE</b>
              <br/>
              {payeePAN}
            </td>

          </tr>

          <tr>

            <td>
              <b>PAN / GIR NO. OF THE DEDUCTOR</b>
              <br/>
              {deductorPAN}
            </td>

            <td></td>

            <td>
              <b>FOR THE PERIOD</b>
              <br/>
              {period}
            </td>

          </tr>

        </tbody>

      </table>

      {/* PAYMENT TABLE */}

      <Typography align="center" fontWeight="bold" mt={2}>
        DETAILS PAYMENT, TAX DEDUCTION AND DEPOSIT OF TAX INTO CENTRAL GOVERNMENT ACCOUNT
      </Typography>

      <table width="100%" border="1" style={{ borderCollapse:"collapse", marginTop:5 }}>

        <thead>

          <tr>
            <th>Sr No</th>
            <th>Amount Paid/Credited</th>
            <th>Date of Payment</th>
            <th>TDS</th>
            <th>Surcharge</th>
            <th>Edu</th>
            <th>SHE</th>
            <th>Total</th>
            <th>Cheque</th>
            <th>BSR</th>
            <th>Date Deposited</th>
            <th>Voucher</th>
          </tr>

        </thead>

        <tbody>

          {safeRows.map((r,i)=>{

            const isTotal = r["Date of Payment/Credited"] === "**TOTAL**";

            return(
              <tr key={i} style={isTotal ? {fontWeight:"bold"} : {}}>

                <td>{r["Sr. No."]}</td>
                <td>{r["Amount Paid/Credited"]}</td>
                <td>{r["Date of Payment/Credited"]}</td>
                <td>{r["TDS Rs."]}</td>
                <td>{r["TDS Surcharge"]}</td>
                <td>{r["Edu. Cess"]}</td>
                <td>{r["S&HEdu Cess"]}</td>
                <td>{r["Total Tax Deposited"]}</td>
                <td>{r["Cheque/DD No."]}</td>
                <td>{r["BSR Code"]}</td>
                <td>{r["Date Tax Deposited"]}</td>
                <td>{r["Transfer Voucher"]}</td>

              </tr>
            )

          })}

        </tbody>

      </table>

      {/* FOOTER */}

      <Typography mt={2}>
        Certified that a sum of Rs. (in words) has been deducted at source and paid to the credit of the Central Government as per details given above.
      </Typography>

      <Box display="flex" justifyContent="space-between" mt={4}>

        <div>
          Place : KOLHAPUR
          <br/>
          Date :
        </div>

        <div style={{ textAlign:"right" }}>
          Signature of person responsible for deduction of tax
          <br/>
          For Phadke Prakashan, Kolhapur
          <br/><br/>
          Designation : Partner
        </div>

      </Box>

    </Box>

  );

}

















