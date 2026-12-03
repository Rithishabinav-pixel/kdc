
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
      to: [process.env.EMAIL_USER, "marketing@kdconeclarion.com"],
      replyTo: email,
      subject: "New Website Enquiry",
      html: `

      <table align="center"
      style="font-weight: normal;border-collapse: collapse;border: 0;margin-left: auto;margin-right: auto;padding: 0;font-family: Arial, sans-serif;color: #555559;background-color: white;font-size: 16px;line-height: 26px;width:600px;">
      <tr>
         <td
            style="border-collapse: collapse;border: 1px solid #CCC;margin: 0;padding: 0;-webkit-text-size-adjust: none;color: #555559;font-family: Arial, sans-serif;font-size: 16px;line-height: 26px;">
            <table
               style="font-weight: normal;border-collapse: collapse;border: 0;margin: 0;padding: 0;font-family: Arial, sans-serif;"
               border="0">
               <tr>
                  <td colspan="4" valign="center" align="center"
                     style="background: rgba(255, 255, 255, 0.85);backdrop-filter: blur(5px);padding: 10px 0px;">
                     <a href="https://www.kdconeclarion.com/" target="_blank"><img  
                           src="https://www.kdconeclarion.com/assets/img/mail-logo.png" width="200" /></a>
                  </td>
               </tr>
               <tr> 
                  <td>
                     <h3 style="text-align:center;padding:10px;background-color:#2c20d1;color:#fff;margin:0px;">Website Enquiry</h3>
                     <table
                        style="margin-top:0px;padding:20px;width:600px;margin:0px; border-collapse: collapse;width:600px;">
                        <tr style="text-align:left;background-color:#FFF;">
                           <td width="220" style="border:1px solid #dedede;padding:10px;margin:0;">Full Name</td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(name)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#f4f5f7;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Designation</td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(designation)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#FFF;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Email Address</td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(email)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#f4f5f7;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Number </td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;"> +${escapeHtml(phone)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#FFF;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Service</td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(service)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#f4f5f7;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Location </td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(location)}</td>
                        </tr>
                        <tr style="text-align:left;background-color:#FFF;">
                           <td style="border:1px solid #dedede;padding:10px;margin:0;">Message</td>
                           <td style="border:1px solid #dedede;margin:0;padding:10px;">${escapeHtml(message)}</td>
                        </tr>
                     </table>
                  </td>
               </tr>
            </table>
         </td>
      </tr>
   </table>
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
