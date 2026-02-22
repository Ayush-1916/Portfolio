import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req: Request) {
    try {
        // Initialize Resend inside the handler to prevent build-time errors
        // when Next.js collects page data and the API key is not in the environment.
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            console.error('RESEND_API_KEY environment variable is not set');
            return NextResponse.json(
                { error: 'Server configuration error' },
                { status: 500 }
            );
        }

        const resend = new Resend(apiKey);

        const body = await req.json();
        const { name, email, subject, message } = body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Ensure CONTACT_EMAIL is set
        const contactEmail = process.env.CONTACT_EMAIL;
        if (!contactEmail) {
            console.error('CONTACT_EMAIL environment variable is not set');
            return NextResponse.json(
                { error: 'Server configuration error' },
                { status: 500 }
            );
        }

        // Send email using Resend
        const data = await resend.emails.send({
            from: 'Contact Form <onboarding@resend.dev>', // Using Resend's default onboarding email for testing. Modify if domain verified.
            to: [contactEmail],
            subject: `Portfolio Contact - ${subject} `,
            text: `Name: ${name} \nEmail: ${email} \nSubject: ${subject} \n\nMessage: \n${message} `,
        });

        if (data.error) {
            console.error('Error sending email via Resend:', data.error);
            return NextResponse.json(
                { error: data.error.message || 'Failed to send email' },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { success: true, message: 'Email sent successfully', id: data.data?.id },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error in contact API route:', error);
        return NextResponse.json(
            { error: 'Internal server error while sending email' },
            { status: 500 }
        );
    }
}
