


import React, { forwardRef } from "react";
import { Box, Typography, Divider } from "@mui/material";

const DebitnotePrint = forwardRef(({ data }, ref) => {

  if (!data) return null;

  const {
    to = "",
    address = "",
    district = "",
    debitNoteNo = "",
    date = "",
    amountWords = "",
    particulars = [],
    totalAmount = "0.00"
  } = data;

  return (

    <Box
      ref={ref}
      sx={{
        width: "210mm",
        minHeight: "297mm",
        margin: "auto",
        padding: "20mm",
        background: "#fff",
        boxSizing: "border-box",
        fontFamily: "Times New Roman"
      }}
    >

      {/* ================= HEADER ================= */}

      <Box textAlign="center" mb={1}>

        <Typography fontWeight={700} fontSize={22}>
          PHADKE BOOK HOUSE
        </Typography>

        <Typography fontSize={12}>
          Phadke Bhavan, Near Hari Mandir, Dudhali Kolhapur 416012
        </Typography>

      </Box>

      <Divider sx={{ borderBottomWidth: 1.5, mb: 1, borderColor: "black" }} />

      {/* ================= TITLE ================= */}

      <Typography
        align="center"
        fontWeight={700}
        sx={{
          textDecoration: "underline",
          fontSize: 18,
          mb: 3
        }}
      >
        Debit Note
      </Typography>

      {/* ================= PARTY DETAILS ================= */}

      <Box display="flex" justifyContent="space-between" mb={4}>

        <Box sx={{ maxWidth: "60%" }}>

          <Typography fontSize={14}>To,</Typography>

          <Typography fontWeight={700} fontSize={15}>
            {to}
          </Typography>

          <Box sx={{ mt: 1, ml: 2 }}>
            <Typography fontSize={13}>{address}</Typography>
            <Typography fontSize={13}>{district}</Typography>
          </Box>

          <Typography fontWeight={700} fontSize={13} sx={{ mt: 2 }}>
            Dist. - {district}
          </Typography>

        </Box>

        <Box textAlign="right">

          <Typography fontSize={13} fontWeight={700}>
            Debit Note No : {debitNoteNo}
          </Typography>

          <Typography fontSize={13} fontWeight={700} sx={{ mt: 1 }}>
            Date : {date}
          </Typography>

        </Box>

      </Box>

      <Divider sx={{ borderBottomWidth: 1.5, mb: 3, borderColor: "black" }} />

      {/* ================= MESSAGE ================= */}

      <Box sx={{ px: 4 }}>

        <Typography fontSize={14}>
          We have debited your account with the sum of Rs.
          <span style={{ textDecoration: "underline", fontWeight: 700 }}>
            {" "} {amountWords}
          </span>{" "}
          Particulars are given below.
        </Typography>

        <Typography fontSize={14} sx={{ mt: 1 }}>
          Please do the needful in your Books of Accounts.
        </Typography>

        {/* ================= PARTICULARS ================= */}

        <Box sx={{ mt: 6, width: "100%" }}>

          <Box display="flex" justifyContent="flex-end" mb={1}>
            <Typography fontWeight={700} fontSize={13}>
              Rs.
            </Typography>
          </Box>

          {particulars.length === 0 ? (
            <Typography fontSize={14}>No debit note data available</Typography>
          ) : (
            particulars.map((item, index) => (
              <Box
                key={index}
                display="flex"
                justifyContent="space-between"
                sx={{ mb: 1 }}
              >
                <Typography fontSize={14}>
                  {item.desc}
                </Typography>

                <Typography fontSize={14}>
                  {item.amount}
                </Typography>
              </Box>
            ))
          )}

          {/* ================= TOTAL ================= */}

          <Box
            display="flex"
            justifyContent="space-between"
            sx={{
              mt: 4,
              pt: 1,
              borderTop: "1px solid black"
            }}
          >

            <Typography fontWeight={700} fontSize={14}>
              Total Rs.
            </Typography>

            <Box sx={{ borderBottom: "3px double black", px: 1 }}>
              <Typography fontWeight={700} fontSize={14}>
                {totalAmount}
              </Typography>
            </Box>

          </Box>

        </Box>

        <Typography sx={{ mt: 5, fontSize: 13, fontStyle: "italic" }}>
          Commission
        </Typography>

      </Box>

      <Divider sx={{ borderBottomWidth: 1.5, mt: 8, borderColor: "black" }} />

      {/* ================= SIGNATURE ================= */}

      <Box display="flex" justifyContent="flex-end" mt={6}>

        <Typography fontWeight={700} fontSize={14}>
          For PHADKE BOOK HOUSE
        </Typography>

      </Box>

    </Box>

  );

});

export default DebitnotePrint;