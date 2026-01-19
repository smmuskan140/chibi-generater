import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get('image') as File
    const customizationJson = formData.get('customization') as string

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      )
    }

    const customization = JSON.parse(customizationJson || '{}')

    // Convert image to base64
    const arrayBuffer = await image.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const imageBase64 = buffer.toString('base64')
    const imageDataUrl = `data:${image.type};base64,${imageBase64}`

    // Option 1: Hugging Face Inference API (FREE - requires API token)
    // Get free token from: https://huggingface.co/settings/tokens
    const HUGGINGFACE_API_TOKEN = process.env.HUGGINGFACE_API_TOKEN

    if (HUGGINGFACE_API_TOKEN) {
      try {
        // Try using anime style transfer model
        // Model: tstramer/anime-style-transfer or similar
        const hfResponse = await fetch(
          'https://api-inference.huggingface.co/models/cagliostrolab/animagine-xl-3.1',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${HUGGINGFACE_API_TOKEN}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              inputs: `chibi style, cute anime character, ${imageDataUrl}`,
              parameters: {
                num_inference_steps: 20,
                guidance_scale: 7.5,
              },
            }),
          }
        )

        if (hfResponse.ok) {
          const resultBlob = await hfResponse.blob()
          return new NextResponse(resultBlob, {
            headers: {
              'Content-Type': 'image/png',
            },
          })
        }
      } catch (hfError) {
        console.log('Hugging Face API error, trying fallback:', hfError)
      }
    }

    // Option 2: Try DeepAI CartoonGAN (FREE - no token needed for basic use)
    try {
      const deepAIResponse = await fetch('https://api.deepai.org/api/cartoon-generator', {
        method: 'POST',
        headers: {
          'Api-Key': process.env.DEEPAI_API_KEY || 'quickstart-QUdJIGlzIGNvbWluZy4uLi4K', // Free starter key
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: imageDataUrl,
        }),
      })

      if (deepAIResponse.ok) {
        const deepAIResult = await deepAIResponse.json()
        if (deepAIResult.output_url) {
          const cartoonImage = await fetch(deepAIResult.output_url)
          const cartoonBlob = await cartoonImage.blob()
          return new NextResponse(cartoonBlob, {
            headers: {
              'Content-Type': 'image/png',
            },
          })
        }
      }
    } catch (deepAIError) {
      console.log('DeepAI API error, using fallback:', deepAIError)
    }

    // If APIs fail, return error so client-side fallback handles it properly
    // Don't return original image - let the client create the chibi drawing
    return NextResponse.json(
      { error: 'API conversion unavailable, using enhanced drawing generator' },
      { status: 200 } // Return 200 so client can use fallback
    )

  } catch (error: any) {
    console.error('Error generating chibi:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate chibi' },
      { status: 500 }
    )
  }
}
