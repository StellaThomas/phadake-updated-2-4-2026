




































import React from "react";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";

/* Sidebar */
import Sidebar from "./components/Sidebar/Sidebar";

/* Main Page */
import Booksofaccounts from "./BookOfAccounts/Booksofaccounts";

/* Cash Book */
import Cashbookbankbook from "./BookOfAccounts/CashBook/Cashbookbankbook";
import CashBookPrint from "./BookOfAccounts/CashBook/CashBookPrint";

/* Cash Flow */
import CashFlowDaywise from "./BookOfAccounts/CashFlowDaywise/Cashflowdaywise";
import CashFlowDaywisePrint from "./BookOfAccounts/CashFlowDaywise/CashflowdaywisePrint";

import CashFlowMonthwise from "./BookOfAccounts/CashFlowMonthwise/Cashflowmonthwise";
import CashFlowMonthwisePrint from "./BookOfAccounts/CashFlowMonthwise/CashflowmonthwisePrint";

/* Credit Note */
import CreditNoteRegister from "./BookOfAccounts/CreditNoteRegister/Creditnotereg";
import CreditNoteRegisterPrint from "./BookOfAccounts/CreditNoteRegister/CreditnoteregisterPrint";

/* Day Book */
import DayBook from "./BookOfAccounts/DayBook/Daybook";
import DayBookPrint from "./BookOfAccounts/DayBook/DaybookPrint";

/* Debit Note */
import DebitNoteRegister from "./BookOfAccounts/DebitNoteRegister/Debitnoteregister";
import DebitNoteRegisterPrint from "./BookOfAccounts/DebitNoteRegister/DebitnoteregisterPrint";

/* Inward */
import Inwardreg from "./BookOfAccounts/InwardRegister/Inwardreg";
import InwardregPrint from "./BookOfAccounts/InwardRegister/InwardregPrint";

/* Journal */
import JournalRegister from "./BookOfAccounts/JournalRegister/Journalreg";
import JournalRegisterPrint from "./BookOfAccounts/JournalRegister/JournalregPrint";

/* Purchase */
import PurchaseRegister from "./BookOfAccounts/Purchase/Purchasereg/Purchasereg";
import PurchaseregPrint from "./BookOfAccounts/Purchase/Purchasereg/PurchaseregPrint";

import PurchaseregMonthsummary from "./BookOfAccounts/Purchase/PurchaseregMonthsummary/PurchaseregMonthsummary";
import PurchaseRegisterMonthlySummaryPrint from "./BookOfAccounts/Purchase/PurchaseregMonthsummary/PurchaseregMonthSummaryPrint";

import PurchaseRegisterSummary from "./BookOfAccounts/Purchase/Purchaseregsummary/Purchaseregsummary";
import PurchaseRegisterSummaryPrint from "./BookOfAccounts/Purchase/Purchaseregsummary/PurchaseregsummaryPrint";

/* Purchase Return */
import PurchaseReturnDebitNoteRegister from "./BookOfAccounts/PurchaseReturnDebitNote/Purchasereturndebnote";

/* Receipt */
import ReceiptRegister from "./BookOfAccounts/ReceiptRegister/Receiptreg";
import ReceiptRegisterPrint from "./BookOfAccounts/ReceiptRegister/ReceiptregisterPrint";

/* Sales */
import Sales from "./BookOfAccounts/Sales/Sales";

import ChallanRegister from "./BookOfAccounts/Sales/ChallanRegister/Challanreg";
import ChallanRegisterPrint from "./BookOfAccounts/Sales/ChallanRegister/ChallanregisterPrint";

import SalesRegister from "./BookOfAccounts/Sales/SalesRegister/Salesreg";
import SalesRegisterPrint from "./BookOfAccounts/Sales/SalesRegister/SalesregPrint";

import SalesSummaryDatewise from "./BookOfAccounts/Sales/SalesSummaryDatewise/Salessummarydatewise";
import SalesSummaryDatewisePrint from "./BookOfAccounts/Sales/SalesSummaryDatewise/SalessummarydatewisePrint";

/* Sales Summary */
import SalesRegisterSummary from "./BookOfAccounts/SalesRegisterSummary/Salesregsummary";
import SalesRegisterSummaryPrint from "./BookOfAccounts/SalesRegisterSummary/SalesregSummaryPrint";

/* Sales Return */
import SalesReturnCreditNoteRegister from "./BookOfAccounts/SalesReturnCreditNoteRegister/Salesreturncrednotereg";

/* TDS */
import TDSCertificate from "./BookOfAccounts/TDS/TDSCertificate/TDSCertificate";
import TDSCertificatePrint from "./BookOfAccounts/TDS/TDSCertificate/TDSCertificatePrint";

import TDSMasterListing from "./BookOfAccounts/TDS/TDSmasterlisting/Tdsmasterlisting";
import TDSMasterListingPrint from "./BookOfAccounts/TDS/TDSmasterlisting/TDSmasterlistingPrint";

import TDSreg from "./BookOfAccounts/TDS/TDSreg/TDSreg";
import TDSPrintTemplate from "./BookOfAccounts/TDS/TDSreg/TdsPrintTemplate";

import Yearlytdsreg from "./BookOfAccounts/TDS/Yearlytdsreg/Yearlytdsreg";
import YearlytdsregPrint from "./BookOfAccounts/TDS/Yearlytdsreg/YearlytdsregPrint";

import Tds from "./BookOfAccounts/TDS/Tds";

/* TDS Party */
import Tdsandparty from "./BookOfAccounts/TDSandParty/TDSandParty";

/* Transaction */
import Transactionsummary from "./BookOfAccounts/TransactionSummary/TransactionSummary";
import TransactionSummaryPrint from "./BookOfAccounts/TransactionSummary/TransactionsummaryPrint";




// All Document //

import BankLetter from "./AllDocument/BankLetter/BankLetter";
import BankLetterPrint from "./AllDocument/BankLetter/BankletterPrint";


import CreditAdvice from "./AllDocument/CreditAdvice/Creditadvice";
import CreditadvicePrint from "./AllDocument/CreditAdvice/CreditadvicePrint";


import DebitNote from "./AllDocument/DebitNote/Debitnote";
import DebitnotePrint from "./AllDocument/DebitNote/DebitnotePrint";


import DeliveryChallanOtherThanPBH from "./AllDocument/DeliveryChallanOtherthanPBH/Deliverychallanotherthanpbh";
import DeliverychallanOtherThanPBHprint from "./AllDocument/DeliveryChallanOtherthanPBH/DeliverychallanPrint"


import InvoiceOtherThanPBH from "./AllDocument/InvoiceOtherthanPBH/Invoiceotherthanpbh";
import InvoiceotherthanPBHPrint from "./AllDocument/InvoiceOtherthanPBH/InvoiceotherthanPBHPrint";


import PurchaseBill from "./AllDocument/PurchaseBill/Purchasebill";
import PurchaseBillPrint from "./AllDocument/PurchaseBill/PurchasebillPrint";


import Receipt from "./AllDocument/Receipt/Receipt";
import ReceiptPrint from "./AllDocument/Receipt/ReceiptPrint";


import Saleschallan from "./AllDocument/Saleschallan/Saleschallan"
import SaleschallanPrint  from "./AllDocument/Saleschallan/SaleschallanPrint"

import SalesInvoice from "./AllDocument/Salesinvoice/salesinv";
import SalesInvoicePrint from "./AllDocument/Salesinvoice/SalesinvPrint";

import SalesReturnCreditNote from "./AllDocument/SalesReturnCreditNote/Salesreturncrednote";
import SalesReturnCreditNotePrint from "./AllDocument/SalesReturnCreditNote/SalesreturncreditnotePrint";


import Voucher from "./AllDocument/Voucher/Voucher";
import Voucherprint from "./AllDocument/Voucher/Voucherprint";

import Alldocument from "./AllDocument/Alldocuments"





// Stock //

import BookPurchaseReport from "./Stock/BookPurchaseReport/BookPurchaseReport";

import NetSale from "./Stock/Netsale/Netsale";
import NetsalePrint from "./Stock/Netsale/NetsalePrint";

import NetSaleSummary from "./Stock/NetsaleSummary/NetsaleSummary";

import StockBook from "./Stock/StockBook/Stockbook";
import StockBookPrint from "./Stock/StockBook/StockBookPrint"; // ✅ only once

import StockDayBook from "./Stock/StockDayBook/Stockdaybook";

import StockStatement from "./Stock/StockStatement/Stockstmt";
import StockStatementPrint from "./Stock/StockStatement/StockstmtPrint";

import StockStatementDetails from "./Stock/StockStatementDetails/StockStatementDetails"; // ✅ fixed name

import Stock from "./Stock/Stock";


   //Listing //

   import Area from "./Listing/Area/Area"


   import CanvassingCollegeList from "./Listing/CanvassingCollegeList/Convassingcollegelist";
   import CanvassingCollegeListPrint from "./Listing/CanvassingCollegeList/CanvassingCollegelistPrint";


   import CanvassorPartyListing from "./Listing/CanvassorspartyListing/Convassorpartylisting";

   import PartyListing from "./Listing/PartyListing/Partylisting";

   import Listing from "./Listing/Listing";


   //Misc Report // 

   import AccountGroup from "./MISCReports/AccountGroups/Accountgroup"

   import BookListing from "./MISCReports/BookListing/Booklisting";

   import FBTStatement from "./MISCReports/FBTStatement/FBTstmt"



   // Mis Report // 

   import BooksDetails from "./MISReports/BooksDetails/Booksdetails";

   import PartywiseSalesReceipt from "./MISReports/PartywiseSalesandReceiptStmt/PartywisesalesandReceiptstmt";

   import SalesBookwisePartywise from "./MISReports/SalesBookwisePartywise/Salesbookwisepartywise";


   import SalesPublicationSummary from "./MISReports/SalesPublicationwisesummary/SalesPubwisesummary";

   import MISReport from "./MISReports/Misreports";



function App() {
  return (
    <HashRouter>
      <div style={{ display: "flex" }}>

        {/* Sidebar */}
        <Sidebar />

        {/* Content */}
        <div style={{ flex: 1, padding: "20px" }}>

          <Routes>

            <Route path="/" element={<Booksofaccounts />} />

            <Route path="/cash-bank-book" element={<Cashbookbankbook />} />

            <Route path="/journal-register" element={<JournalRegister />} />

            <Route path="/day-book" element={<DayBook />} />

            <Route path="/debit-note-register" element={<DebitNoteRegister />} />

            <Route path="/credit-note-register" element={<CreditNoteRegister />} />

            <Route path="/sales-challan-register" element={<ChallanRegister />} />

            <Route path="/sales-register" element={<SalesRegister />} />

            <Route path="/sales-summary-datewise" element={<SalesSummaryDatewise />} />

            <Route path="/purchase-register" element={<PurchaseRegister />} />

            <Route path="/purchase-register-summary" element={<PurchaseRegisterSummary />} />

            <Route path="/purchase-register-monthly-summary" element={<PurchaseregMonthsummary />} />

            <Route path="/tds-master-listing" element={<TDSMasterListing />} />

            <Route path="/yearly-tds-register" element={<Yearlytdsreg />} />

            <Route path="/tds-certificate" element={<TDSCertificate />} />

            <Route path="/tds/register" element={<TDSreg />} />

            <Route path="/cash-flow-daywise" element={<CashFlowDaywise />} />

            <Route path="/cash-flow-monthwise" element={<CashFlowMonthwise />} />

            <Route path="/receipt-register" element={<ReceiptRegister />} />

            <Route path="/sales-return-credit-note-register" element={<SalesReturnCreditNoteRegister />} />

            <Route path="/purchase-return-debit-note-register" element={<PurchaseReturnDebitNoteRegister />} />

            <Route path="/sales-register-summary" element={<SalesRegisterSummary />} />

            <Route path="/inward-register" element={<Inwardreg />} />

            <Route path="/transaction-summary" element={<Transactionsummary />} />

            <Route path="/tds-party" element={<Tdsandparty />} />




           {/* =============================== */}
             {/* ALL DOCUMENT ROUTES */}
                {/* =============================== */}

            <Route path="/all-document" element={<Alldocument />} />

                 <Route path="/bank-letter" element={<BankLetter />} />
                 <Route path="/bank-letter-print" element={<BankLetterPrint />} />

         <Route path="/credit-advice" element={<CreditAdvice />} />
          <Route path="/credit-advice-print" element={<CreditadvicePrint />} />

               <Route path="/debit-note" element={<DebitNote />} />
                        <Route path="/debit-note-print" element={<DebitnotePrint />} />

           <Route
             path="/delivery-challan-other-than-pbh"
         element={<DeliveryChallanOtherThanPBH />}
             />

       <Route
       path="/delivery-challan-other-than-pbh-print"
               element={<DeliverychallanOtherThanPBHprint />}
                  />

              <Route
                    path="/invoice-challan-other-than-pbh"
                       element={<InvoiceOtherThanPBH />}
                             />


                   <Route
                      path="/invoice-challan-other-than-pbh-print"
                               element={<InvoiceotherthanPBHPrint />}
                                   />

                       <Route path="/purchase-bill" element={<PurchaseBill />} />
                             <Route path="/purchase-bill-print" element={<PurchaseBillPrint />} />

              <Route path="/receipt" element={<Receipt />} />
                    <Route path="/receipt-print" element={<ReceiptPrint />} />

                <Route path="/sales-challan" element={<Saleschallan />} />
             <Route path="/sales-challan-print" element={<SaleschallanPrint />} />

                 <Route path="/sales-invoice" element={<SalesInvoice />} />
               <Route path="/sales-invoice-print" element={<SalesInvoicePrint />} />

              <Route
                      path="/sales-return-credit-note"
                          element={<SalesReturnCreditNote />}
                               />

                <Route
            path="/sales-return-credit-note-print"
             element={<SalesReturnCreditNotePrint />}
                 />

<Route path="/voucher" element={<Voucher />} />
<Route path="/voucher-print" element={<Voucherprint />} />
          



// stock //



<Route path="/stock-book" element={<StockBook />} />
<Route path="/stock-daybook" element={<StockDayBook />} />
<Route path="/stock-statement" element={<StockStatement />} />
<Route path="/stock-stmt-details" element={<StockStatementDetails />} />
<Route path="/net-sale" element={<NetSale />} />
<Route path="/net-sale-summary" element={<NetSaleSummary />} />
<Route path="/book-purchase-report" element={<BookPurchaseReport />} />


{/* =============================== */}
{/* LISTING ROUTES */}
{/* =============================== */}

<Route path="/listing" element={<Listing />} />

<Route path="/area-listing" element={<Area />} />

<Route path="/canvassing-college-list" element={<CanvassingCollegeList />} />
<Route path="/canvassing-college-list-print" element={<CanvassingCollegeListPrint />} />

<Route path="/canvassor-party-listing" element={<CanvassorPartyListing />} />

<Route path="/party-listing" element={<PartyListing />} />



// Misc Report //

<Route path="/account-group-listing" element={<AccountGroup />} />
<Route path="/mis-book-listing" element={<BookListing />} />
<Route path="/mis-fbt-statement" element={<FBTStatement />} />




// Mis Report //



<Route path="/mis/books-details" element={<BooksDetails />} />

<Route path="/mis/partywise-sales-receipt" element={<PartywiseSalesReceipt />} />

<Route path="/mis/sales-bookwise-partywise" element={<SalesBookwisePartywise />} />

<Route path="/mis/sales-publication-summary" element={<SalesPublicationSummary />} />

<Route path="/mis-report" element={<MISReport />} />



          </Routes>

        </div>
      </div>
    </HashRouter>
  );
}

export default App;