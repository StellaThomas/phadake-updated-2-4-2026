
import React, { forwardRef } from "react";
import { Box, Typography } from "@mui/material";

const ReceiptPrint = forwardRef(({ data = [] }, ref) => {

  return (

    <Box ref={ref} sx={{ width: "210mm", bgcolor: "white" }}>

      {data.map((item, index) => (

        <Box
          key={index}
          sx={{
            width: "210mm",
            height: "297mm",
            p: "25mm",
            boxSizing: "border-box",
            pageBreakAfter: "always",
            fontFamily: "Courier New",
            position: "relative"
          }}
        >

          {/* ===== TOP RIGHT RECEIPT DETAILS ===== */}

          <Box
            sx={{
              position: "absolute",
              top: "40mm",
              right: "35mm",
              textAlign: "right"
            }}
          >
            <Typography fontWeight="bold" fontSize="20px">
              {item.serialNo}
            </Typography>

            <Typography fontSize="16px">
              {item.date}
            </Typography>

            <Typography fontWeight="bold" fontSize="18px">
              {item.amount}
            </Typography>
          </Box>


          {/* ===== BANK DETAILS ===== */}

          <Box
            sx={{
              position: "absolute",
              top: "120mm",
              left: "30mm",
              width: "140mm"
            }}
          >
            <Typography sx={{ whiteSpace: "pre-line", fontSize: "16px" }}>
              {item.bankDetails}
            </Typography>
          </Box>


          {/* ===== GRAND TOTAL ===== */}

          <Box
            sx={{
              position: "absolute",
              top: "170mm",
              width: "100%",
              textAlign: "center"
            }}
          >
            <Typography fontSize="18px">
              {item.amountInWords}
            </Typography>
          </Box>


          {/* ===== PARTICULARS ===== */}

          <Box
            sx={{
              position: "absolute",
              top: "200mm",
              width: "100%",
              textAlign: "center"
            }}
          >
            <Typography fontSize="16px">
              {item.particulars}
            </Typography>
          </Box>


          {/* ===== COPY TYPE ===== */}

          <Box
            sx={{
              position: "absolute",
              top: "240mm",
              left: "30mm"
            }}
          >
            <Typography fontWeight="bold" fontSize="18px">
              {item.paymentMode}
            </Typography>
          </Box>

        </Box>

      ))}

    </Box>

  );

});

export default ReceiptPrint;