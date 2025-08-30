import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  consent: boolean
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    )

    // Parse request body
    const formData: ContactFormData = await req.json()

    // Validate required fields
    if (!formData.name || !formData.email || !formData.message || !formData.consent) {
      return new Response(
        JSON.stringify({ 
          error: 'Campos obrigatórios: name, email, message e consent' 
        }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      return new Response(
        JSON.stringify({ 
          error: 'Formato de email inválido' 
        }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Insert contact into database
    const { data: contact, error: dbError } = await supabaseClient
      .from('contacts')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          company: formData.company || null,
          message: formData.message,
          consent: formData.consent,
        }
      ])
      .select()
      .single()

    if (dbError) {
      console.error('Database error:', dbError)
      return new Response(
        JSON.stringify({ 
          error: 'Erro ao salvar contato no banco de dados' 
        }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Send email notification via Resend
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    if (resendApiKey) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'MAP Website <noreply@mapassessoria.com.br>',
            to: ['contato@mapassessoria.com.br'],
            subject: `Novo contato: ${formData.name}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #0A0A0A, #1F1235); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
                  <h1 style="color: #F5B400; margin: 0; font-size: 24px;">Novo Contato - MAP</h1>
                  <p style="color: #ffffff; margin: 10px 0 0 0;">Recebido em ${new Date().toLocaleString('pt-BR')}</p>
                </div>
                
                <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; border-left: 4px solid #F5B400;">
                  <h2 style="color: #333; margin-top: 0;">Informações do Contato</h2>
                  
                  <div style="margin-bottom: 15px;">
                    <strong style="color: #555;">Nome:</strong>
                    <span style="margin-left: 10px;">${formData.name}</span>
                  </div>
                  
                  <div style="margin-bottom: 15px;">
                    <strong style="color: #555;">Email:</strong>
                    <span style="margin-left: 10px;">
                      <a href="mailto:${formData.email}" style="color: #F5B400; text-decoration: none;">${formData.email}</a>
                    </span>
                  </div>
                  
                  ${formData.phone ? `
                    <div style="margin-bottom: 15px;">
                      <strong style="color: #555;">Telefone:</strong>
                      <span style="margin-left: 10px;">
                        <a href="tel:${formData.phone}" style="color: #33C46A; text-decoration: none;">${formData.phone}</a>
                      </span>
                    </div>
                  ` : ''}
                  
                  ${formData.company ? `
                    <div style="margin-bottom: 15px;">
                      <strong style="color: #555;">Empresa:</strong>
                      <span style="margin-left: 10px;">${formData.company}</span>
                    </div>
                  ` : ''}
                  
                  <div style="margin-bottom: 15px;">
                    <strong style="color: #555;">Consentimento LGPD:</strong>
                    <span style="margin-left: 10px; color: #33C46A;">✓ Autorizado</span>
                  </div>
                </div>
                
                <div style="background: #ffffff; padding: 25px; border-radius: 8px; border: 1px solid #e9ecef; margin-top: 20px;">
                  <h3 style="color: #333; margin-top: 0;">Mensagem:</h3>
                  <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; border-left: 3px solid #33C46A;">
                    ${formData.message.replace(/\n/g, '<br>')}
                  </div>
                </div>
                
                <div style="background: #0A0A0A; padding: 20px; border-radius: 8px; margin-top: 20px; text-align: center;">
                  <p style="color: #ffffff; margin: 0; font-size: 14px;">
                    Este contato foi enviado através do site da MAP Assessoria
                  </p>
                  <p style="color: #F5B400; margin: 5px 0 0 0; font-size: 12px;">
                    ID do contato: ${contact.id}
                  </p>
                </div>
              </div>
            `,
            text: `
Novo Contato - MAP

Nome: ${formData.name}
Email: ${formData.email}
${formData.phone ? `Telefone: ${formData.phone}` : ''}
${formData.company ? `Empresa: ${formData.company}` : ''}

Mensagem:
${formData.message}

Consentimento LGPD: Autorizado
ID do contato: ${contact.id}
Data: ${new Date().toLocaleString('pt-BR')}
            `.trim()
          }),
        })

        if (!emailResponse.ok) {
          const errorText = await emailResponse.text()
          console.error('Email sending failed:', errorText)
          // Don't fail the entire request if email fails
        } else {
          console.log('Email sent successfully')
        }
      } catch (emailError) {
        console.error('Email error:', emailError)
        // Don't fail the entire request if email fails
      }
    } else {
      console.warn('RESEND_API_KEY not configured, skipping email notification')
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Contato enviado com sucesso!',
        contact_id: contact.id
      }),
      { 
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error) {
    console.error('Function error:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Erro interno do servidor',
        details: error.message 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})