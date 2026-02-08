import { NextRequest } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      email,
      phone,
      company,
      projectType,
      timeline,
      budget,
      description,
      communicationMethod,
    } = body

    // Validate required fields
    if (!name || !email || !phone || !company || !projectType || !timeline || !budget || !description) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Create transporter with improved configuration
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || process.env.SMTP_USER,
        pass: process.env.EMAIL_PASS || process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    })

    // Verify transporter configuration
    try {
      await transporter.verify()
    } catch (verifyError) {
      console.error('SMTP verification failed:', verifyError)
      return new Response(
        JSON.stringify({ 
          error: 'Email service is not configured. Please contact the administrator.',
          details: process.env.NODE_ENV === 'development' ? String(verifyError) : undefined
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Email to you (quote request notification)
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #2563eb; margin-bottom: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
            New Quote Request
          </h2>
          
          <div style="margin-bottom: 25px;">
            <h3 style="color: #374151; margin-bottom: 15px;">Client Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280; width: 140px;">Name:</td>
                <td style="padding: 8px 0; color: #111827;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Email:</td>
                <td style="padding: 8px 0; color: #111827;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Phone:</td>
                <td style="padding: 8px 0; color: #111827;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Company:</td>
                <td style="padding: 8px 0; color: #111827;">${company}</td>
              </tr>
            </table>
          </div>

          <div style="margin-bottom: 25px;">
            <h3 style="color: #374151; margin-bottom: 15px;">Project Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280; width: 140px;">Project Type:</td>
                <td style="padding: 8px 0; color: #111827;">${projectType}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Timeline:</td>
                <td style="padding: 8px 0; color: #111827;">${timeline}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Budget:</td>
                <td style="padding: 8px 0; color: #111827; font-weight: bold;">${budget}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Communication:</td>
                <td style="padding: 8px 0; color: #111827;">${communicationMethod}</td>
              </tr>
            </table>
          </div>

          <div style="margin-bottom: 25px;">
            <h3 style="color: #374151; margin-bottom: 15px;">Project Description</h3>
            <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; border-left: 4px solid #2563eb;">
              <p style="margin: 0; line-height: 1.6; color: #374151;">${description.replace(/\n/g, '<br>')}</p>
            </div>
          </div>

          <div style="background-color: #dbeafe; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <p style="margin: 0; color: #1e40af; font-weight: bold;">
              Response Time: Send detailed quote within 24-48 hours
            </p>
          </div>
        </div>
      </div>
    `

    // Email to client (confirmation)
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #2563eb; margin-bottom: 20px; text-align: center;">
            Thank You for Your Quote Request!
          </h2>
          
          <p style="color: #374151; line-height: 1.6; margin-bottom: 20px;">
            Hi ${name},
          </p>
          
          <p style="color: #374151; line-height: 1.6; margin-bottom: 20px;">
            Thank you for reaching out! I've received your quote request for <strong>${projectType}</strong> and I'm excited about the opportunity to work with ${company}.
          </p>

          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">What happens next?</h3>
            <ul style="color: #6b7280; line-height: 1.8; padding-left: 20px;">
              <li>I'll review your project requirements in detail</li>
              <li>Prepare a comprehensive proposal with timeline and pricing</li>
              <li>Send you a detailed quote within <strong>24-48 hours</strong></li>
              <li>Schedule a call to discuss the project further</li>
            </ul>
          </div>

          <div style="background-color: #dbeafe; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: #1e40af; margin-top: 0;">Your Project Summary:</h4>
            <p style="color: #1e40af; margin: 5px 0;"><strong>Type:</strong> ${projectType}</p>
            <p style="color: #1e40af; margin: 5px 0;"><strong>Timeline:</strong> ${timeline}</p>
            <p style="color: #1e40af; margin: 5px 0;"><strong>Budget Range:</strong> ${budget}</p>
          </div>

          <p style="color: #374151; line-height: 1.6; margin-bottom: 20px;">
            If you have any urgent questions or additional information to share, feel free to reach out via:
          </p>

          <div style="text-align: center; margin: 25px 0;">
            <a href="mailto:ali.raza@gmail.com" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 25px; text-decoration: none; border-radius: 6px; margin: 0 10px; font-weight: bold;">
              Email Me
            </a>
            <a href="https://wa.link/8soaqu" style="display: inline-block; background-color: #10b981; color: white; padding: 12px 25px; text-decoration: none; border-radius: 6px; margin: 0 10px; font-weight: bold;">
              WhatsApp
            </a>
          </div>

          <p style="color: #6b7280; line-height: 1.6; text-align: center; margin-top: 30px; font-size: 14px;">
            Best regards,<br>
            <strong>Ali Raza</strong><br>
            Full Stack Developer & Technical Consultant<br>
            <a href="https://ali-portfolio.vercel.app" style="color: #2563eb;">ali-portfolio.vercel.app</a>
          </p>
        </div>
      </div>
    `

    // Send email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || 'noreply@ali-portfolio.vercel.app',
      to: process.env.EMAIL_TO || process.env.EMAIL_USER || 'ali.raza@gmail.com',
      subject: `New Quote Request from ${name} - ${projectType}`,
      html: adminEmailHtml,
      replyTo: email,
    })

    // Send confirmation email to client
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || 'ali.raza@gmail.com',
      to: email,
      subject: `Quote Request Received - ${projectType} Project`,
      html: clientEmailHtml,
    })

    return new Response(
      JSON.stringify({ 
        message: 'Quote request submitted successfully',
        estimatedResponse: '24-48 hours'
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error processing quote request:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process quote request. Please try again or contact us directly.',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
} 