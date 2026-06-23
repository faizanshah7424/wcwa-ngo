import nodemailer from "nodemailer";

interface VolunteerEmailData {
  fullName: string;
  email: string;
  phone: string;
  city?: string;
  interest?: string;
}

export const sendEmail = async (data: VolunteerEmailData) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: "WCWA NGO <no-reply@wcwa.com>",
    to: process.env.EMAIL_USER,
    subject: "New Volunteer Application",
    html: `
      <h2>New Volunteer</h2>
      <p><b>Name:</b> ${data.fullName}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Phone:</b> ${data.phone}</p>
      <p><b>City:</b> ${data.city}</p>
      <p><b>Interest:</b> ${data.interest}</p>
    `,
  });
};