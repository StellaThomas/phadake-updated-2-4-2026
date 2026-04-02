
// import React, { useState } from "react";
// import { Drawer, List, Toolbar } from "@mui/material";

// import MenuBookIcon from "@mui/icons-material/MenuBook";
// import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
// import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
// import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
// import StorefrontIcon from "@mui/icons-material/Storefront";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import AssessmentIcon from "@mui/icons-material/Assessment";
// import ListAltIcon from "@mui/icons-material/ListAlt";
// import AccountTreeIcon from "@mui/icons-material/AccountTree";
// import DescriptionIcon from "@mui/icons-material/Description";
// import InputIcon from "@mui/icons-material/Input";
// import FolderOpenIcon from "@mui/icons-material/FolderOpen";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import ReplayIcon from "@mui/icons-material/Replay";
// import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
// import LocalShippingIcon from "@mui/icons-material/LocalShipping";

// import SidebarItem from "./SidebarItem";
// import SidebarGroup from "./SidebarGroup";

// const drawerWidth = 280;

// function Sidebar() {

//   const [openBooks, setOpenBooks] = useState(true);
//   const [openSales, setOpenSales] = useState(false);
//   const [openPurchase, setOpenPurchase] = useState(false);
//   const [openTDS, setOpenTDS] = useState(false);

//   /* NEW STATE FOR ALL DOCUMENT */
//   const [openAllDocument, setOpenAllDocument] = useState(false);

//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: drawerWidth,
//         "& .MuiDrawer-paper": {
//           width: drawerWidth,
//           backgroundColor: "#1e2235",
//           color: "#fff",
//         },
//       }}
//     >
//       <Toolbar />

//       <List>
// {/* ================================= */}
// {/* ALL DOCUMENT MENU */}
// {/* ================================= */}

// <SidebarGroup
//   open={openAllDocument}
//   toggle={() => setOpenAllDocument(!openAllDocument)}
//   icon={<FolderOpenIcon />}
//   title="All Document"
// >
//   <SidebarItem 
//     to="/bank-letter" 
//     icon={<DescriptionIcon />} 
//     text="Bank Letter" 
//   />

//   <SidebarItem 
//     to="/credit-advice" 
//     icon={<AccountBalanceIcon />} 
//     text="Credit Advice" 
//   />

//   <SidebarItem 
//     to="/debit-note" 
//     icon={<ReceiptLongIcon />} 
//     text="Debit Note" 
//   />

//   <SidebarItem
//     to="/delivery-challan-other-than-pbh"
//     icon={<LocalShippingIcon />}
//     text="Delivery Challan"
//   />

//   <SidebarItem
//     to="/invoice-challan-other-than-pbh"
//     icon={<ReceiptIcon />}
//     text="Invoice Challan"
//   />

//   {/* ✅ SALES CHALLAN ADDED */}

//   <SidebarItem
//     to="/sales-challan"
//     icon={<LocalShippingIcon />}
//     text="Sales Challan"
//   />

//   <SidebarItem 
//     to="/purchase-bill" 
//     icon={<ShoppingCartIcon />} 
//     text="Purchase Bill" 
//   />

//   <SidebarItem 
//     to="/receipt" 
//     icon={<ReceiptLongIcon />} 
//     text="Receipt" 
//   />

//   <SidebarItem 
//     to="/sales-invoice" 
//     icon={<ReceiptIcon />} 
//     text="Sales Invoice" 
//   />

//   <SidebarItem
//     to="/sales-return-credit-note"
//     icon={<ReplayIcon />}
//     text="Sales Return Credit Note"
//   />

//   <SidebarItem 
//     to="/voucher" 
//     icon={<ConfirmationNumberIcon />} 
//     text="Voucher" 
//   />

// </SidebarGroup>


//         {/* ================================= */}
//         {/* BOOKS OF ACCOUNT */}
//         {/* ================================= */}

//         <SidebarGroup
//           open={openBooks}
//           toggle={() => setOpenBooks(!openBooks)}
//           icon={<MenuBookIcon />}
//           title="Books of Account"
//         >
//           <SidebarItem to="/cash-bank-book" icon={<AccountBalanceWalletIcon />} text="Cash / Bank Book" />
//           <SidebarItem to="/journal-register" icon={<LibraryBooksIcon />} text="Journal Register" />
//           <SidebarItem to="/day-book" icon={<MenuBookIcon />} text="Day Book" />
//           <SidebarItem to="/debit-note-register" icon={<ReceiptLongIcon />} text="Debit Note Register" />
//           <SidebarItem to="/credit-note-register" icon={<ReceiptLongIcon />} text="Credit Note Register" />

//           {/* SALES */}
//           <SidebarGroup
//             open={openSales}
//             toggle={() => setOpenSales(!openSales)}
//             icon={<StorefrontIcon />}
//             title="Sales"
//           >
//             <SidebarItem to="/sales-challan-register" icon={<PointOfSaleIcon />} text="Challan Register" pl={8} />
//             <SidebarItem to="/sales-register" icon={<ReceiptIcon />} text="Sales Register" pl={8} />
//             <SidebarItem to="/sales-summary-datewise" icon={<AssessmentIcon />} text="Sales Summary Datewise" pl={8} />
//           </SidebarGroup>

//           {/* PURCHASE */}
//           <SidebarGroup
//             open={openPurchase}
//             toggle={() => setOpenPurchase(!openPurchase)}
//             icon={<ShoppingCartIcon />}
//             title="Purchase"
//           >
//             <SidebarItem to="/purchase-register" icon={<ListAltIcon />} text="Purchase Register" pl={8} />
//             <SidebarItem to="/purchase-register-summary" icon={<AssessmentIcon />} text="Purchase Register Summary" pl={8} />
//             <SidebarItem to="/purchase-register-monthly-summary" icon={<ListAltIcon />} text="Purchase Register Monthly Summary" pl={8} />
//           </SidebarGroup>

//           {/* TDS */}
//           <SidebarGroup
//             open={openTDS}
//             toggle={() => setOpenTDS(!openTDS)}
//             icon={<AccountTreeIcon />}
//             title="TDS"
//           >
//             <SidebarItem to="/tds-master-listing" icon={<LibraryBooksIcon />} text="TDS Master Listing" pl={8} />
//             <SidebarItem to="/yearly-tds-register" icon={<AssessmentIcon />} text="Yearly TDS Register" pl={8} />
//             <SidebarItem to="/tds-certificate" icon={<DescriptionIcon />} text="TDS Certificate" pl={8} />
//             <SidebarItem to="/tds/register" icon={<DescriptionIcon />} text="TDS Register" pl={8} />
//           </SidebarGroup>

//           {/* EXTRA REPORTS */}
//           <SidebarItem to="/cash-flow-daywise" icon={<AssessmentIcon />} text="Cash Flow Daywise" />
//           <SidebarItem to="/cash-flow-monthwise" icon={<AssessmentIcon />} text="Cash Flow Monthwise" />
//           <SidebarItem to="/receipt-register" icon={<ReceiptLongIcon />} text="Receipt Register" />
//           <SidebarItem to="/sales-return-credit-note-register" icon={<ReceiptLongIcon />} text="Sales Return Credit Note Register" />
//           <SidebarItem to="/purchase-return-debit-note-register" icon={<ReceiptLongIcon />} text="Purchase Return Debit Note Register" />
//           <SidebarItem to="/sales-register-summary" icon={<AssessmentIcon />} text="Sales Register Summary" />
//           <SidebarItem to="/inward-register" icon={<InputIcon />} text="Inward Register" />
//           <SidebarItem to="/transaction-summary" icon={<AssessmentIcon />} text="Transaction Summary" />
//           <SidebarItem to="/tds-party" icon={<AssessmentIcon />} text="TDS & Party" />

//         </SidebarGroup>

//       </List>
//     </Drawer>
//   );
// }

// export default Sidebar;


























































import React, { useState } from "react";
import { Drawer, List, Toolbar } from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ReceiptIcon from "@mui/icons-material/Receipt";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import DescriptionIcon from "@mui/icons-material/Description";
import InputIcon from "@mui/icons-material/Input";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReplayIcon from "@mui/icons-material/Replay";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import SidebarItem from "./SidebarItem";
import SidebarGroup from "./SidebarGroup";

const drawerWidth = 280;

function Sidebar() {

  const [openBooks, setOpenBooks] = useState(true);
  const [openSales, setOpenSales] = useState(false);
  const [openPurchase, setOpenPurchase] = useState(false);
  const [openTDS, setOpenTDS] = useState(false);
  const [openAllDocument, setOpenAllDocument] = useState(false);
  const [openListing, setOpenListing] = useState(false);
  const [openMiscReport, setOpenMiscReport] = useState(false);

  /* ✅ NEW STOCK STATE */
  const [openStock, setOpenStock] = useState(false);
  const [openMIS, setOpenMIS] = useState(false);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          backgroundColor: "#1e2235",
          color: "#fff",
        },
      }}
    >
      <Toolbar />

      <List>

        {/* ============================= */}
        {/* ALL DOCUMENT */}
        {/* ============================= */}
        <SidebarGroup
          open={openAllDocument}
          toggle={() => setOpenAllDocument(!openAllDocument)}
          icon={<FolderOpenIcon />}
          title="All Document"
        >
          <SidebarItem to="/bank-letter" icon={<DescriptionIcon />} text="Bank Letter" />
          <SidebarItem to="/credit-advice" icon={<AccountBalanceIcon />} text="Credit Advice" />
          <SidebarItem to="/debit-note" icon={<ReceiptLongIcon />} text="Debit Note" />
          <SidebarItem to="/delivery-challan-other-than-pbh" icon={<LocalShippingIcon />} text="Delivery Challan" />
          <SidebarItem to="/invoice-challan-other-than-pbh" icon={<ReceiptIcon />} text="Invoice Challan" />
          <SidebarItem to="/sales-challan" icon={<LocalShippingIcon />} text="Sales Challan" />
          <SidebarItem to="/purchase-bill" icon={<ShoppingCartIcon />} text="Purchase Bill" />
          <SidebarItem to="/receipt" icon={<ReceiptLongIcon />} text="Receipt" />
          <SidebarItem to="/sales-invoice" icon={<ReceiptIcon />} text="Sales Invoice" />
          <SidebarItem to="/sales-return-credit-note" icon={<ReplayIcon />} text="Sales Return Credit Note" />
          <SidebarItem to="/voucher" icon={<ConfirmationNumberIcon />} text="Voucher" />
        </SidebarGroup>

        {/* ============================= */}
        {/* BOOKS OF ACCOUNT */}
        {/* ============================= */}
        <SidebarGroup
          open={openBooks}
          toggle={() => setOpenBooks(!openBooks)}
          icon={<MenuBookIcon />}
          title="Books of Account"
        >
          <SidebarItem to="/cash-bank-book" icon={<AccountBalanceWalletIcon />} text="Cash / Bank Book" />
          <SidebarItem to="/journal-register" icon={<LibraryBooksIcon />} text="Journal Register" />
          <SidebarItem to="/day-book" icon={<MenuBookIcon />} text="Day Book" />
          <SidebarItem to="/debit-note-register" icon={<ReceiptLongIcon />} text="Debit Note Register" />
          <SidebarItem to="/credit-note-register" icon={<ReceiptLongIcon />} text="Credit Note Register" />

          {/* SALES */}
          <SidebarGroup
            open={openSales}
            toggle={() => setOpenSales(!openSales)}
            icon={<StorefrontIcon />}
            title="Sales"
          >
            <SidebarItem to="/sales-challan-register" icon={<PointOfSaleIcon />} text="Challan Register" pl={8} />
            <SidebarItem to="/sales-register" icon={<ReceiptIcon />} text="Sales Register" pl={8} />
            <SidebarItem to="/sales-summary-datewise" icon={<AssessmentIcon />} text="Sales Summary Datewise" pl={8} />
          </SidebarGroup>

          {/* PURCHASE */}
          <SidebarGroup
            open={openPurchase}
            toggle={() => setOpenPurchase(!openPurchase)}
            icon={<ShoppingCartIcon />}
            title="Purchase"
          >
            <SidebarItem to="/purchase-register" icon={<ListAltIcon />} text="Purchase Register" pl={8} />
            <SidebarItem to="/purchase-register-summary" icon={<AssessmentIcon />} text="Purchase Register Summary" pl={8} />
            <SidebarItem to="/purchase-register-monthly-summary" icon={<ListAltIcon />} text="Purchase Register Monthly Summary" pl={8} />
          </SidebarGroup>

          {/* TDS */}
          <SidebarGroup
            open={openTDS}
            toggle={() => setOpenTDS(!openTDS)}
            icon={<AccountTreeIcon />}
            title="TDS"
          >
            <SidebarItem to="/tds-master-listing" icon={<LibraryBooksIcon />} text="TDS Master Listing" pl={8} />
            <SidebarItem to="/yearly-tds-register" icon={<AssessmentIcon />} text="Yearly TDS Register" pl={8} />
            <SidebarItem to="/tds-certificate" icon={<DescriptionIcon />} text="TDS Certificate" pl={8} />
            <SidebarItem to="/tds/register" icon={<DescriptionIcon />} text="TDS Register" pl={8} />
          </SidebarGroup>

          {/* EXTRA */}
          <SidebarItem to="/cash-flow-daywise" icon={<AssessmentIcon />} text="Cash Flow Daywise" />
          <SidebarItem to="/cash-flow-monthwise" icon={<AssessmentIcon />} text="Cash Flow Monthwise" />
          <SidebarItem to="/receipt-register" icon={<ReceiptLongIcon />} text="Receipt Register" />
          <SidebarItem to="/sales-return-credit-note-register" icon={<ReceiptLongIcon />} text="Sales Return Credit Note Register" />
          <SidebarItem to="/purchase-return-debit-note-register" icon={<ReceiptLongIcon />} text="Purchase Return Debit Note Register" />
          <SidebarItem to="/sales-register-summary" icon={<AssessmentIcon />} text="Sales Register Summary" />
          <SidebarItem to="/inward-register" icon={<InputIcon />} text="Inward Register" />
          <SidebarItem to="/transaction-summary" icon={<AssessmentIcon />} text="Transaction Summary" />
          <SidebarItem to="/tds-party" icon={<AssessmentIcon />} text="TDS & Party" />
        </SidebarGroup>

        {/* ============================= */}
        {/* ✅ STOCK MENU (NEW ADDED) */}
        {/* ============================= */}
        <SidebarGroup
          open={openStock}
          toggle={() => setOpenStock(!openStock)}
          icon={<MenuBookIcon />}
          title="Stock"
        >
          <SidebarItem to="/stock-book" icon={<MenuBookIcon />} text="Stock Book" pl={8} />
          <SidebarItem to="/stock-daybook" icon={<DescriptionIcon />} text="Stock Day Book" pl={8} />
          <SidebarItem to="/stock-statement" icon={<AssessmentIcon />} text="Stock Statement" pl={8} />
          <SidebarItem to="/stock-stmt-details" icon={<AssessmentIcon />} text="Stock Stmt Details" pl={8} />
          <SidebarItem to="/net-sale" icon={<AssessmentIcon />} text="Net Sale" pl={8} />
          <SidebarItem to="/net-sale-summary" icon={<AssessmentIcon />} text="Net Sale Summary" pl={8} />
          <SidebarItem to="/book-purchase-report" icon={<MenuBookIcon />} text="Book Purchase Report" pl={8} />
        </SidebarGroup>


        {/* ============================= */}
{/* LISTING MENU (NEW ADDED) */}
{/* ============================= */}
<SidebarGroup
  open={openListing}
  toggle={() => setOpenListing(!openListing)}
  icon={<ListAltIcon />}
  title="Listing"
>
  <SidebarItem
    to="/area-listing"
    icon={<LocationOnIcon />}
    text="Area"
    pl={8}
  />

  <SidebarItem
    to="/canvassing-college-list"
    icon={<StorefrontIcon />}
    text="Canvassing College List"
    pl={8}
  />

  <SidebarItem
    to="/canvassor-party-listing"
    icon={<AccountTreeIcon />}
    text="Canvassor Party Listing"
    pl={8}
  />

  <SidebarItem
    to="/party-listing"
    icon={<ListAltIcon />}
    text="Party Listing"
    pl={8}
  />
</SidebarGroup>


{/* ============================= */}
{/* ✅ MISC REPORT MENU */}
{/* ============================= */}
<SidebarGroup
  open={openMiscReport}
  toggle={() => setOpenMiscReport(!openMiscReport)}
  icon={<AssessmentIcon />}
  title="Misc Report"
>
  <SidebarItem
    to="/account-group-listing"
    icon={<AccountTreeIcon />}
    text="Account Group"
    pl={8}
  />

  <SidebarItem
    to="/mis-book-listing"
    icon={<MenuBookIcon />}
    text="Book Listing"
    pl={8}
  />

  <SidebarItem
    to="/mis-fbt-statement"
    icon={<AssessmentIcon />}
    text="FBT Statement"
    pl={8}
  />
</SidebarGroup>

{/* ============================= */}
{/* ✅ MIS REPORT MENU (NEW) */}
{/* ============================= */}
<SidebarGroup
  open={openMIS}
  toggle={() => setOpenMIS(!openMIS)}
  icon={<AssessmentIcon />}
  title="MIS Report"
>
  <SidebarItem
    to="/mis-report"
    icon={<AssessmentIcon />}
    text="MIS Report Panel"
    pl={8}
  />
</SidebarGroup>




      </List>
    </Drawer>
  );
}

export default Sidebar;