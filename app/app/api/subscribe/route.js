import { Resend } from "resend";
import { prisma } from "../../../lib/prisma";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { email, pathname } = await req.json();

    if (!email || !email.includes("@")) {
      return new Response(JSON.stringify({ error: "Valid email is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // --- STEP 1: Save to Prisma Database ---
    try {
      await prisma.subscriber.upsert({
        where: { email },
        update: { sourcePage: pathname || "General" },
        create: {
          email,
          sourcePage: pathname || "General",
        },
      });
    } catch (dbError) {
      console.error("Prisma Database Error:", dbError);
      // We continue even if DB fails, as Resend is the priority
    }

    // --- STEP 2: Send Emails via Resend ---
    
    // Important: replace 'onboarding@resend.dev' with your verified domain in production.
    // Also, make sure to set ADMIN_EMAIL in your .env.local file with your actual inbox.
    const adminEmail = process.env.ADMIN_EMAIL || 'your-personal-email@gmail.com';

    let subscriberBlogContext = "";
    let adminPageContext = pathname || "Homepage / General";
    
    if (pathname && pathname.startsWith("/blog/")) {
      const slugParts = pathname.split("/");
      const slug = slugParts[slugParts.length - 1];
      const niceTitle = slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
      subscriberBlogContext = `<p>We noticed you subscribed while reading our post about <strong>${niceTitle}</strong>. We'll make sure to send you more insights just like it.</p>`;
    }

    const [subscriberResponse, adminResponse] = await Promise.all([
      resend.emails.send({
        from: 'THE MAHASHA <onboarding@resend.dev>',
        to: [email],
        subject: 'Welcome to THE MAHASHA Letter! 🎉',
        html: `<p>Thank you for subscribing to <strong>THE MAHASHA Letter</strong>.</p>${subscriberBlogContext}<p>Get ready for career-defining insights.</p>`,
      }),
      resend.emails.send({
        from: 'THE MAHASHA Alerts <onboarding@resend.dev>',
        to: [adminEmail],
        subject: '🚀 New Newsletter Subscriber!',
        html: `<h3>Great news!</h3><p>You have a new subscriber to THE MAHASHA Letter:</p><p><strong>Email:</strong> ${email}</p><p><strong>Subscribed from:</strong> ${adminPageContext}</p>`,
      })
    ]);

    if (subscriberResponse.error || adminResponse.error) {
      console.error("Resend API Error (Subscriber):", subscriberResponse.error);
      console.error("Resend API Error (Admin):", adminResponse.error);
      return new Response(JSON.stringify({ error: "Failed to send one or more emails" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true, message: "Subscription successful, welcome email sent." }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Route Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
