import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, interest, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'your-personal-email@gmail.com';

    // Send the enquiry to the admin
    const { data, error } = await resend.emails.send({
      from: 'THE MAHASHA Enquiries <onboarding@resend.dev>',
      to: [adminEmail],
      replyTo: email,
      subject: `New Enquiry: ${interest} from ${name}`,
      html: `
        <h2>New Business Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Interest Area:</strong> ${interest}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });

    if (error) {
      console.error("Resend API Error (Contact):", error);
      return new Response(JSON.stringify({ error: "Failed to send enquiry" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Optional: Send a confirmation to the sender
    await resend.emails.send({
      from: 'THE MAHASHA <onboarding@resend.dev>',
      to: [email],
      subject: 'We received your message!',
      html: `<p>Hi ${name},</p><p>Thanks for reaching out! We've received your message and will get back to you shortly regarding <strong>${interest}</strong>.</p>`,
    });

    return new Response(JSON.stringify({ success: true, message: "Enquiry sent." }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
