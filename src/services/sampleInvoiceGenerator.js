import jsPDF from 'jspdf';

/**
 * Generates sample PDF invoice File objects for testing
 */
export function generateSampleInvoicePdf(type = 'amazon') {
  const doc = new jsPDF();

  if (type === 'gst') {
    // GST Invoice Sample
    doc.setFontSize(22);
    doc.setTextColor(29, 78, 216); // Blue
    doc.text("TAX INVOICE", 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text("Apex Tech Solutions Pvt Ltd", 14, 30);
    doc.text("GSTIN: 27AABCU9603R1ZM", 14, 35);
    doc.text("Plot 42, Bandra Kurla Complex, Mumbai, India", 14, 40);

    doc.text("Billed To: Global Enterprises Corp", 120, 30);
    doc.text("GSTIN: 27AAACG8899A1Z1", 120, 35);
    doc.text("Invoice #: GST-2026-9041", 120, 42);
    doc.text("Date: 2026-07-21", 120, 47);
    doc.text("Due Date: 2026-08-20", 120, 52);

    // Line items table
    doc.setLineWidth(0.5);
    doc.line(14, 60, 196, 60);

    doc.setFont("Helvetica", "bold");
    doc.text("Item Description", 14, 67);
    doc.text("Qty", 110, 67);
    doc.text("Unit Price (INR)", 135, 67);
    doc.text("Total (INR)", 170, 67);
    doc.line(14, 72, 196, 72);

    doc.setFont("Helvetica", "normal");
    doc.text("Enterprise Cloud Server Node (c6i.xlarge)", 14, 80);
    doc.text("2", 110, 80);
    doc.text("25000.00", 135, 80);
    doc.text("50000.00", 170, 80);

    doc.text("Managed Cybersecurity Audit & Protection", 14, 90);
    doc.text("1", 110, 90);
    doc.text("35000.00", 135, 90);
    doc.text("35000.00", 170, 90);

    doc.line(14, 100, 196, 100);
    doc.text("Subtotal:", 135, 110);
    doc.text("85000.00", 170, 110);
    doc.text("CGST (9%):", 135, 117);
    doc.text("7650.00", 170, 117);
    doc.text("SGST (9%):", 135, 124);
    doc.text("7650.00", 170, 124);

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Grand Total (INR):", 120, 134);
    doc.text("INR 100300.00", 170, 134);

    const blob = doc.output('blob');
    return new File([blob], 'Tax_Invoice_GST_2026_9041.pdf', { type: 'application/pdf' });
  }

  if (type === 'amazon') {
    // Amazon style invoice
    doc.setFontSize(24);
    doc.setTextColor(30, 41, 59);
    doc.text("Amazon Web Services", 14, 22);

    doc.setFontSize(10);
    doc.text("Invoice Number: AMZ-AWS-991204", 14, 34);
    doc.text("Invoice Date: July 21, 2026", 14, 40);
    doc.text("PO Number: PO-AMZ-8812", 14, 46);

    doc.text("Vendor Name: Amazon Web Services, Inc.", 120, 34);
    doc.text("Customer: Acme Corporation", 120, 40);
    doc.text("Currency: USD", 120, 46);

    doc.line(14, 55, 196, 55);

    doc.setFont("Helvetica", "bold");
    doc.text("Service Description", 14, 62);
    doc.text("Qty", 120, 62);
    doc.text("Rate", 145, 62);
    doc.text("Line Total", 170, 62);
    doc.line(14, 67, 196, 67);

    doc.setFont("Helvetica", "normal");
    doc.text("Amazon Relational Database (RDS PostgreSQL)", 14, 75);
    doc.text("1", 120, 75);
    doc.text("480.00", 145, 75);
    doc.text("480.00", 170, 75);

    doc.text("Data Transfer Out - Direct Connect 10Gbps", 14, 85);
    doc.text("4", 120, 85);
    doc.text("125.00", 145, 85);
    doc.text("500.00", 170, 85);

    doc.line(14, 95, 196, 95);

    doc.setFont("Helvetica", "bold");
    doc.text("Subtotal:", 135, 105);
    doc.text("$980.00", 170, 105);
    doc.text("Tax (10%):", 135, 112);
    doc.text("$98.00", 170, 112);
    doc.text("Grand Total:", 135, 122);
    doc.text("$1078.00", 170, 122);

    const blob = doc.output('blob');
    return new File([blob], 'Amazon_AWS_Invoice_991204.pdf', { type: 'application/pdf' });
  }

  // Restaurant / Scanned Style Bill
  doc.setFontSize(18);
  doc.text("RESTAURANT RECEIPT", 14, 20);
  doc.setFontSize(10);
  doc.text("Invoice # REST-5510", 14, 30);
  doc.text("Date: 2026-07-21", 14, 36);
  doc.text("Vendor: Ocean View Fine Dining", 14, 42);
  doc.text("Currency: USD", 14, 48);

  doc.line(14, 55, 196, 55);
  doc.text("Grilled Salmon & Vegetables 2 $45.00 $90.00", 14, 65);
  doc.text("Classic Caesar Salad 1 $18.00 $18.00", 14, 75);
  doc.text("Artisan Wine Bottle 1 $65.00 $65.00", 14, 85);

  doc.line(14, 95, 196, 95);
  doc.text("Subtotal: $173.00", 135, 105);
  doc.text("Tax: $17.30", 135, 112);
  doc.text("Grand Total: $190.30", 135, 122);

  const blob = doc.output('blob');
  return new File([blob], 'Scanned_Restaurant_Bill_5510.pdf', { type: 'application/pdf' });
}
