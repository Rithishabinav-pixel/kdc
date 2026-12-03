
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

export async function POST(request) {

  try {
    const { name, designation, email, phone, service, location, message } =
      await request.json();

    if (!name || !String(name).trim() || !email || !String(email).trim() || !phone || !String(phone).trim()) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: "New Website Enquiry",
      html: `
        <h2>New Contact Enquiry</h2>
        <p>Name: ${escapeHtml(name)}</p>
        <p>Designation: ${escapeHtml(designation)}</p>
        <p>Email: ${escapeHtml(email)}</p>
        <p>Phone: ${escapeHtml(phone)}</p>
        <p>Service: ${escapeHtml(service)}</p>
        <p>Location: ${escapeHtml(location)}</p>
        <p>Message: ${escapeHtml(message)}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (error) {
    console.error("Mail Error:", error);

    return NextResponse.json(
      { success: false, message: "Email sending failed" },
      { status: 500 }
    );
  }
}
