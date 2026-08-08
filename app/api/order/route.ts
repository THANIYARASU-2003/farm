import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, address, variety, quantity, unit, message, cart, totalPrice, pdfBase64 } = body;

    // Validate
    if (!name || !phone || !address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const isCartOrder = cart && cart.length > 0;
    const itemsList = isCartOrder 
      ? cart.map((item: any) => `<li>${item.emoji} ${item.name} - ${item.quantity} x ₹${item.price} = ₹${item.price * item.quantity}</li>`).join('')
      : `<li>${variety} - ${quantity} ${unit}</li>`;

    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
        <h2 style="color: #16a34a; text-align: center;">Order Confirmation - Golden Harvest Farm</h2>
        <p>Dear ${name},</p>
        <p>Thank you for your order! We have received your request and will contact you shortly on <strong>${phone}</strong> to confirm delivery details.</p>
        <div style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; font-size: 14px; text-transform: uppercase; color: #6b7280;">Order Summary</h3>
          <ul style="padding-left: 20px;">${itemsList}</ul>
          <p style="font-size: 18px; font-weight: bold; border-top: 1px solid #e5e7eb; pt: 10px;">Total: ₹${totalPrice || 'TBD'}</p>
        </div>
        <p><strong>Delivery Address:</strong><br/>${address}</p>
        <p style="font-size: 12px; color: #9ca3af; text-align: center; margin-top: 30px;">
          This is an automated confirmation. Please find your invoice attached as a PDF.
        </p>
      </div>
    `;

    // Check if SMTP is configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.warn("SMTP credentials missing. Order will not be sent, but returning success for demo purposes.");
      return NextResponse.json({ success: true, demo: true });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const recipients = ["singleking666@gmail.com"];
    if (email) recipients.push(email);

    // Prepare attachments
    const attachments = [];
    if (pdfBase64 && pdfBase64.includes("base64,")) {
      attachments.push({
        filename: `GoldenHarvest_Invoice_${Date.now()}.pdf`,
        content: pdfBase64.split("base64,")[1],
        encoding: 'base64'
      });
    }

    await transporter.sendMail({
      from: `"Golden Harvest Farm" <${process.env.SMTP_USER}>`,
      to: recipients.join(", "),
      subject: `🥭 Order Confirmed: ${name} — Golden Harvest`,
      html: htmlContent,
      attachments: attachments
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("ORDER API ERROR:", err.message);
    // If the error is likely a timeout or body size, suggest alternatives
    const isLargePayload = err.message?.includes("too large") || false;
    return NextResponse.json({ 
      success: false, 
      error: isLargePayload ? "Order too large for processing. Please reduce items or contact us." : err.message 
    }, { status: 500 });
  }
}
