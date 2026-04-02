


import { Box, Paper, Typography } from "@mui/material";

export default function StockStatementPrint({ state }) {
  const rows = state?.stockData || [];
  const startDate = state?.startDate;
  const endDate = state?.endDate;

  // ✅ COMPANY FROM PROPS
  const company = state?.company || {};

  const generatedOn = new Date().toLocaleString();

  // 🔥 Closing Stock Formula
  const calculateClosing = (r) => {
    return (
      (r.OpeningStock || 0) +
      (r.inwardtotal || 0) +
      (r.purchasetotal || 0) -
      (r.purchasereturntotal || 0) -
      (r.invoicetotal || 0) +
      (r.salesreturntotal || 0) -
      (r.radditotal || 0) -
      (r.missprinttotal || 0)
    );
  };

  // ✅ GROUPING
  const groupedData = rows.reduce((acc, item) => {
    const group =
      item.GroupName ||
      item.BookGroupName ||
      item.BookGroup ||
      "OTHER";

    if (!acc[group]) acc[group] = [];
    acc[group].push(item);

    return acc;
  }, {});

  return (
    <Box sx={{ background: "#bdbdbd", p: 3 }}>
      <Paper
        sx={{
          width: "210mm",
          minHeight: "297mm",
          mx: "auto",
          p: 4,
          background: "#fff",
          fontFamily: "serif"
        }}
      >
        {/* ===== HEADER ===== */}

        {/* ✅ COMPANY NAME */}
        <Typography align="center" fontWeight="bold" fontSize={18}>
          {company.CompanyName || "M. V. Phadke & Co. Kolhapur"}
        </Typography>

        {/* ✅ ADDRESS */}
        <Typography align="center" fontSize={12}>
          {company.Address1 || ""}
        </Typography>

        <Typography align="center" fontSize={14} mt={0.5}>
          Stock Statement
        </Typography>

        <Typography align="center" fontSize={12} mt={0.5}>
          From {startDate} To {endDate}
        </Typography>

        <Typography align="right" fontSize={12}>
          Page 1
        </Typography>

        <Box borderTop="1px solid #000" mt={1} mb={1} />

        {/* ===== COLUMN HEADER ===== */}
        <Box
          display="grid"
          gridTemplateColumns="100px 1fr 120px"
          fontWeight="bold"
          fontSize={13}
          borderBottom="1px solid #000"
          pb={0.5}
        >
          <div>Book Code</div>
          <div>Particulars</div>
          <div style={{ textAlign: "right" }}>Closing Stock</div>
        </Box>

        {/* ===== COMPANY NAME AGAIN ===== */}
        <Typography mt={1} fontWeight="bold">
          {company.CompanyName || "M.V.Phadke & Co."}
        </Typography>

        {/* ===== NO DATA ===== */}
        {rows.length === 0 && (
          <Typography mt={2} align="center">
            No data found
          </Typography>
        )}

        {/* ===== GROUP LOOP ===== */}
        {Object.keys(groupedData).map((group, index) => (
          <Box key={group + "_" + index} mt={2}>
            <Typography align="center" fontWeight="bold">
              {group}
            </Typography>

            {groupedData[group].map((r, i) => {
              const closing = calculateClosing(r);

              return (
                <Box key={i} mt={1}>
                  <Box
                    display="grid"
                    gridTemplateColumns="100px 1fr 120px"
                    fontSize={12}
                  >
                    <div>{r.BookCode}</div>
                    <div>{r.BookName || r.BookNameMarathi || "-"}</div>
                    <div style={{ textAlign: "right" }}>
                      {closing}
                    </div>
                  </Box>

                  <Box
                    sx={{
                      borderBottom: "1px dashed #999",
                      mt: 0.5
                    }}
                  />
                </Box>
              );
            })}
          </Box>
        ))}

        {/* ===== FOOTER ===== */}
        <Box mt={4} fontSize={11}>
          Generated on: {generatedOn}
        </Box>
      </Paper>
    </Box>
  );
}