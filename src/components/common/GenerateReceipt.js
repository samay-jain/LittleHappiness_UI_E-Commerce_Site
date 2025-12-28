
import html2pdf from 'html2pdf.js';
import Constants from '../utils/Constants';
import { formatDateTime } from '../utils/Validations';
import companyLogo from "../../images/logo.jpeg"

function generateAndDownloadReceipt(order) {
    const itemsHtml = order?.orderProducts.map(product => {
        const subtotal = product.productAgeColorImage.price * product.orderQuantity;
        const cgst = product.productAgeColorImage.price >= 1000 
            ? (product.productAgeColorImage.price * Constants.GST.CGST_ABOVE_1000) / 100 
            : (product.productAgeColorImage.price * Constants.GST.CGST_BELOW_1000) / 100;
        const sgst = product.productAgeColorImage.price >= 1000 
            ? (product.productAgeColorImage.price * Constants.GST.SGST_ABOVE_1000) / 100 
            : (product.productAgeColorImage.price * Constants.GST.SGST_BELOW_1000) / 100;

        return `
            <tr style="border: 1px solid #000;">
                <td style="padding: 4px; border: 1px solid #000;"><img style="max-width: 60px; border: none; border-radius: 4px;" src=${`data:image/png;base64,${product.productAgeColorImage.image.image}`}></td>
                <td style="padding: 4px; border: 1px solid #000;">${product.productAgeColorImage.product.name}</td>
                <td style="padding: 4px; border: 1px solid #000;">${product.productAgeColorImage.age.ageGroup}</td>
                <td style="padding: 4px; border: 1px solid #000;">${product.productAgeColorImage.colors.color}</td>
                <td style="padding: 4px; border: 1px solid #000;">₹${product.productAgeColorImage.price.toFixed(2)}</td>
                <td style="padding: 4px; border: 1px solid #000;">${product.orderQuantity}</td>
                <td style="padding: 4px; border: 1px solid #000;">₹${subtotal.toFixed(2)}</td>
                <td style="padding: 4px; border: 1px solid #000;">₹${(product.orderQuantity*(cgst + sgst)).toFixed(2)}</td>
            </tr>`;
    }).join('');

    const receiptContent = `
    <div style="font-family: Arial, sans-serif; width: 95%; max-width: 800px; margin: 0px 0px; background: #fff; padding: 10px; display: flex; flex-direction: column; align-items: left;">
        
        <div style="text-align: center; width: 100%; margin-bottom: 0px;">
            <img src="${companyLogo}" alt="Company Logo" style="max-width: 150px; height: auto; margin-bottom: 0px;">
        </div>

        <div style="text-align: center; margin-bottom: 5px; margin-top: 0px;">
            <p style="margin: 5px 0;"><strong>LittleHappiness</strong></p>
            <p style="margin: 5px 0;">WIT Boys Hostel, Solapur, Maharashtra, 765676</p>
            <p style="margin: 5px 0;"><strong>GST No: </strong>07ABCDE1234F2Z5</p>
        </div>

        <h3 style="width: 100%; text-align: center; color: #333; border-bottom: 2px solid #000; padding-bottom: 10px; margin: 0px;">Payment Invoice</h3>
        
        <p style="margin: 0px; text-align: left;"><strong>Customer Name: </strong> ${order.user.name}</p>
        <p style="margin: 0px; text-align: left;"><strong>Mobile: </strong> ${order.user.mobileNo}</p>
        <p style="margin: 0px; text-align: left;"><strong>Email: </strong> ${order.user.email}</p>
        <p style="margin: 0px; text-align: left;"><strong>Invoice ID:</strong> #${order.invoice.id}</p>
        <p style="margin: 0px; text-align: left;"><strong>Date and Time of purchase:</strong> ${formatDateTime(order.dateAndTime)}</p>

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px; text-align: center; border: 2px solid #000;">
            <thead>
                <tr style="background-color: #f2f2f2; font-weight: bold; border: 1px solid #000;">
                    <th style="padding: 4px; border: 1px solid #000;">Product Image</th>
                    <th style="padding: 4px; border: 1px solid #000;">Product</th>
                    <th style="padding: 4px; border: 1px solid #000;">Age Group</th>
                    <th style="padding: 4px; border: 1px solid #000;">Color</th>
                    <th style="padding: 4px; border: 1px solid #000;">Price</th>
                    <th style="padding: 4px; border: 1px solid #000;">Quantity</th>
                    <th style="padding: 4px; border: 1px solid #000;">Subtotal</th>
                    <th style="padding: 4px; border: 1px solid #000;">GST</th>
                </tr>
            </thead>
            <tbody>
                ${itemsHtml}
            </tbody>
        </table>

        <h3 style="text-align: center; margin-top: 10px;">Price Summary</h3>
        <table style="width: 60%; margin: 0 auto; border-collapse: collapse; text-align: center; border: 2px solid #000;">
            <thead>
                <tr style="background-color: #f2f2f2; font-weight: bold; border: 1px solid #000;">
                    <th style="padding: 4px; border: 1px solid #000;">Description</th>
                    <th style="padding: 4px; border: 1px solid #000;">Amount</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding: 4px; border: 1px solid #000;">Total Item Price</td><td style="border: 1px solid #000;">₹${order.invoice.totalItemPrice.toFixed(2)}</td></tr>
                <tr><td style="padding: 4px; border: 1px solid #000;">Item Discount</td><td style="border: 1px solid #000;">₹${order.invoice.itemDiscount.toFixed(2)}</td></tr>
                <tr><td style="padding: 4px; border: 1px solid #000;">Platform Fees</td><td style="border: 1px solid #000;">₹${order.invoice.platformFees.toFixed(2)}</td></tr>
                <tr><td style="padding: 4px; border: 1px solid #000;">GST (CGST+SGST)</td><td style="border: 1px solid #000;">₹${(order.invoice.cgst + order.invoice.sgst).toFixed(2)}</td></tr>
                <tr>
                    <td style="padding: 4px; border: 1px solid #000; font-weight: bold;">Grand Total</td>
                    <td style="border: 1px solid #000; font-weight: bold;">₹${order.invoice.totalAmountPaid.toFixed(2)}</td>
                </tr>
            </tbody>
        </table>

        <div style="margin-top: 40px; text-align: right;">
            <p style="font-weight: bold;">Authorized Signature:</p>
            <p style="font-weight: bold;">Digitally Signed</p>
            <p style="margin-top: 10px;">(Digital Signature)</p>
        </div>
    </div>`;




    const element = document.createElement('div');
    element.innerHTML = receiptContent;
    
    const opt = {
        margin: 10,
        filename: 'receipt.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
}

export default generateAndDownloadReceipt;