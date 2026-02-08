import { NextRequest } from 'next/server'
import nodemailer from 'nodemailer'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    // Create transporter (you'll need to configure this with your email service)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || 'ali.raza@gmail.com',
        pass: process.env.EMAIL_PASS || process.env.SMTP_PASS,
      },
    })

    // Verify transporter configuration
    try {
      await transporter.verify()
    } catch (verifyError) {
      console.error('SMTP verification failed:', verifyError)
      return new Response(
        JSON.stringify({ error: 'Email service configuration error' }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    // Email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">New Portfolio Contact</h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong style="color: #007bff;">Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong style="color: #007bff;">Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong style="color: #007bff;">Subject:</strong> ${subject}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong style="color: #007bff;">Message:</strong></p>
            <div style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #007bff; margin: 10px 0;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px;">
            <p>This message was sent from your portfolio website contact form.</p>
            <p>Timestamp: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    `

    // Send email notification
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER || 'ali.raza@gmail.com'}>`,
      to: 'ali.raza@gmail.com',
      subject: `New Contact Form Submission from ${name}`,
      html: emailContent,
    })

    // Send auto-reply to the sender
    const autoReplyContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #007bff; text-align: center;">Thank You for Reaching Out!</h2>
          
          <p style="font-size: 16px; line-height: 1.6;">Hi ${name},</p>
          
          <p style="font-size: 16px; line-height: 1.6;">
            Thank you for your message! I've received your inquiry about "<strong>${subject}</strong>" and will get back to you within 24 hours.
          </p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #007bff; margin-top: 0;">Your Message Summary:</h3>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
            <p style="margin: 5px 0;"><strong>Message:</strong> ${message.substring(0, 100)}${message.length > 100 ? '...' : ''}</p>
          </div>
          
          <p style="font-size: 16px; line-height: 1.6;">
            In the meantime, feel free to:
          </p>
          
          <ul style="font-size: 16px; line-height: 1.6;">
            <li>Check out my <a href="https://github.com/ali-raza" style="color: #007bff;">GitHub</a> for latest projects</li>
            <li>Connect with me on <a href="https://www.linkedin.com/in/usman-ghias" style="color: #007bff;">LinkedIn</a></li>
            <li>View my portfolio at <a href="https://ali-portfolio.vercel.app" style="color: #007bff;">Portfolio</a></li>
          </ul>
          
          <div style="margin-top: 30px; text-align: center; padding: 20px; background-color: #007bff; color: white; border-radius: 8px;">
            <p style="margin: 0; font-size: 18px; font-weight: bold;">Best regards,</p>
            <p style="margin: 5px 0 0 0; font-size: 16px;">Ali Raza</p>
            <p style="margin: 5px 0 0 0; font-size: 14px;">Senior Full Stack Developer | CEO @ Portfolio</p>
          </div>
          
          <div style="margin-top: 20px; text-align: center; color: #666; font-size: 12px;">
            <p>This is an automated response. Please do not reply to this email.</p>
          </div>
        </div>
      </div>
    `

    // Send confirmation email to the user
    await transporter.sendMail({
      from: `"Ali Raza" <${process.env.EMAIL_USER || 'ali.raza@gmail.com'}>`,
      to: email,
      subject: 'Thank you for contacting me!',
      html: autoReplyContent,
    })

    return new Response(
      JSON.stringify({ 
        message: 'Message sent successfully! You should receive a confirmation email shortly.' 
      }),
      { 
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  } catch (error) {
    console.error('Error sending message:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to send message. Please try again later.',
        details: process.env.NODE_ENV === 'development' ? (error instanceof Error ? error.message : 'Unknown error') : undefined
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
} 