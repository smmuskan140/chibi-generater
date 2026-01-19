import { ChibiCustomization } from '@/components/ChibiCustomizer'

/**
 * Generate chibi using AI API - converts photo to chibi drawing style
 * The photo is converted to a drawing/cartoon, not just overlaid
 */
export async function generateChibi(
  imageUrl: string,
  customization: ChibiCustomization
): Promise<string> {
  try {
    // Convert data URL to File for API upload
    const response = await fetch(imageUrl)
    const blob = await response.blob()
    const file = new File([blob], 'photo.jpg', { type: blob.type })

    // Prepare form data for API
    const formData = new FormData()
    formData.append('image', file)
    formData.append('customization', JSON.stringify(customization))

    // Call the API to generate chibi using AI
    const apiResponse = await fetch('/api/generate-chibi', {
      method: 'POST',
      body: formData,
    })

    // Check if response is an image or JSON error
    const contentType = apiResponse.headers.get('content-type')
    
    if (contentType && contentType.startsWith('image/')) {
      // Got an image from API
      console.log('Got image from API')
      const chibiBlob = await apiResponse.blob()
      const chibiDataUrl = URL.createObjectURL(chibiBlob)
      return chibiDataUrl
    } else {
      // API returned JSON (error or fallback message) - use client-side fallback
      const result = await apiResponse.json().catch(() => ({}))
      console.log('API returned JSON, using fallback generator:', result.message || result.error)
      // Continue to fallback below
    }
  } catch (error: any) {
    console.error('Error in API call, using fallback:', error)
    // Continue to fallback below
  }
  
  // Fallback: Always use client-side chibi generator
  console.log('Using client-side chibi generator')
  return createFallbackChibi(imageUrl, customization)
}

/**
 * Fallback function: Creates a basic chibi drawing using canvas filters
 * This simulates a drawing/cartoon effect
 */
async function createFallbackChibi(
  imageUrl: string,
  customization: ChibiCustomization
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    
    if (!imageUrl.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }

    let timeout: NodeJS.Timeout
    timeout = setTimeout(() => {
      reject(new Error('Image loading timeout'))
    }, 10000)
    
    img.onload = () => {
      clearTimeout(timeout)
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        
        if (!ctx) {
          reject(new Error('Could not get canvas context'))
          return
        }

        const chibiWidth = 800
        const chibiHeight = 800
        
        canvas.width = chibiWidth
        canvas.height = chibiHeight

        // Soft beige background
        ctx.fillStyle = '#FFF8F0'
        ctx.fillRect(0, 0, chibiWidth, chibiHeight)

        // Calculate chibi proportions - just the head, no body shapes
        const headSize = chibiHeight * 0.85 // Larger head since no body
        const headX = (chibiWidth - headSize) / 2
        const headY = (chibiHeight - headSize) / 2 // Center the head

        // NO BODY SHAPES - Just show the chibi head/face

        // Draw large round head
        ctx.save()
        ctx.beginPath()
        const headCenterX = headX + headSize / 2
        const headCenterY = headY + headSize / 2
        ctx.arc(headCenterX, headCenterY, headSize / 2, 0, Math.PI * 2)
        ctx.clip()

        // Draw skin tone base
        ctx.fillStyle = customization.skin || '#FFD9B3'
        ctx.fillRect(headX, headY, headSize, headSize)

        // Convert photo to chibi drawing style - use photo as base and transform it
        const faceSize = headSize * 0.9 // Use more of the head for face
        const faceX = headX + (headSize - faceSize) / 2
        const faceY = headY + (headSize - faceSize) / 2 - headSize * 0.05

        const imgAspect = img.width / img.height
        let drawWidth = faceSize
        let drawHeight = faceSize
        let drawX = faceX
        let drawY = faceY

        if (imgAspect > 1) {
          drawHeight = faceSize
          drawWidth = faceSize * imgAspect
          drawX = faceX - (drawWidth - faceSize) / 2
        } else {
          drawWidth = faceSize
          drawHeight = faceSize / imgAspect
          drawY = faceY - (drawHeight - faceSize) / 2
        }

        // Convert photo to chibi drawing style - transform the entire image
        // Step 1: Draw photo with enhanced filters for drawing effect
        ctx.save()
        ctx.filter = 'contrast(2.0) saturate(1.4) brightness(1.2)'
        ctx.globalAlpha = 1.0
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)
        ctx.filter = 'none'
        ctx.restore()

        // Step 2: Get image data and convert to chibi drawing style
        const imageData = ctx.getImageData(headX, headY, headSize, headSize)
        const data = imageData.data
        
        // Apply heavy posterization and edge enhancement for chibi drawing effect
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          const a = data[i + 3]
          
          // Calculate brightness
          const brightness = (r + g + b) / 3
          
          // Heavy posterization - reduce to 5 color levels (very strong chibi drawing effect)
          const levels = 5
          const step = 255 / levels
          const newR = Math.floor(r / step) * step
          const newG = Math.floor(g / step) * step
          const newB = Math.floor(b / step) * step
          
          // Apply chibi drawing-style color reduction
          data[i] = newR
          data[i + 1] = newG
          data[i + 2] = newB
          
          // Extreme contrast boost for chibi drawing effect
          if (brightness > 180) {
            // Very light areas - make even lighter (strong highlights)
            data[i] = Math.min(255, newR + 90)
            data[i + 1] = Math.min(255, newG + 90)
            data[i + 2] = Math.min(255, newB + 90)
          } else if (brightness < 75) {
            // Very dark areas - make darker (strong shadows)
            data[i] = Math.max(0, newR - 80)
            data[i + 1] = Math.max(0, newG - 80)
            data[i + 2] = Math.max(0, newB - 80)
          } else {
            // Mid-tones - slightly enhance
            data[i] = Math.min(255, Math.max(0, newR + 20))
            data[i + 1] = Math.min(255, Math.max(0, newG + 20))
            data[i + 2] = Math.min(255, Math.max(0, newB + 20))
          }
          
          // Keep full opacity for clean chibi drawing
          data[i + 3] = a
        }
        
        ctx.putImageData(imageData, headX, headY)
        
        // Step 3: Very light blend with skin tone for chibi aesthetic (very subtle)
        ctx.globalCompositeOperation = 'overlay'
        ctx.globalAlpha = 0.15
        ctx.fillStyle = customization.skin || '#FFD9B3'
        ctx.fillRect(headX, headY, headSize, headSize)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1.0

        ctx.restore()

        // NO CARTOON OVERLAYS - Just the converted photo in chibi drawing style
        // The photo itself is converted to chibi style, no additional cartoon elements

        // Convert to data URL
        const dataUrl = canvas.toDataURL('image/png', 0.95)
        resolve(dataUrl)
      } catch (error: any) {
        reject(error)
      }
    }

    img.onerror = (error) => {
      clearTimeout(timeout)
      reject(new Error('Failed to load image'))
    }

    img.src = imageUrl
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function drawHair(
  ctx: CanvasRenderingContext2D,
  headX: number,
  headY: number,
  headSize: number,
  customization: ChibiCustomization
) {
  const centerX = headX + headSize / 2
  const topY = headY
  const hairColor = customization.hairColor || '#FFB3D9'

  ctx.fillStyle = hairColor
  ctx.strokeStyle = hairColor
  ctx.lineWidth = 2

  // Draw M-shaped hair piece
  ctx.save()
  ctx.beginPath()
  
  const mWidth = headSize * 0.8
  const mHeight = headSize * 0.3
  const mX = centerX - mWidth / 2
  const mY = topY - mHeight * 0.1

  ctx.moveTo(mX, mY + mHeight)
  ctx.lineTo(mX + mWidth * 0.25, mY)
  ctx.quadraticCurveTo(mX + mWidth * 0.3, mY - 5, mX + mWidth * 0.35, mY)
  ctx.lineTo(centerX - 5, mY + mHeight * 0.7)
  ctx.lineTo(centerX + 5, mY + mHeight * 0.7)
  ctx.lineTo(mX + mWidth * 0.65, mY)
  ctx.quadraticCurveTo(mX + mWidth * 0.7, mY - 5, mX + mWidth * 0.75, mY)
  ctx.lineTo(mX + mWidth, mY + mHeight)
  ctx.lineTo(mX, mY + mHeight)
  ctx.closePath()
  ctx.fill()

  // Additional hair styles
  switch (customization.hair) {
    case 'Long':
      ctx.beginPath()
      ctx.moveTo(headX, headY + headSize * 0.4)
      ctx.quadraticCurveTo(headX - headSize * 0.15, headY + headSize * 0.6, headX, headY + headSize * 0.8)
      ctx.quadraticCurveTo(headX + headSize * 0.1, headY + headSize * 0.75, headX, headY + headSize * 0.4)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(headX + headSize, headY + headSize * 0.4)
      ctx.quadraticCurveTo(headX + headSize * 1.15, headY + headSize * 0.6, headX + headSize, headY + headSize * 0.8)
      ctx.quadraticCurveTo(headX + headSize * 0.9, headY + headSize * 0.75, headX + headSize, headY + headSize * 0.4)
      ctx.fill()
      break
    case 'Ponytail':
      ctx.beginPath()
      ctx.arc(centerX, topY - headSize * 0.05, headSize * 0.12, 0, Math.PI * 2)
      ctx.fill()
      break
    case 'Twintails':
      ctx.beginPath()
      ctx.arc(centerX - headSize * 0.2, topY - headSize * 0.05, headSize * 0.1, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(centerX + headSize * 0.2, topY - headSize * 0.05, headSize * 0.1, 0, Math.PI * 2)
      ctx.fill()
      break
  }

  ctx.restore()
}

function drawCartoonEyes(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  eyeY: number,
  headSize: number,
  customization: ChibiCustomization
) {
  // Make eyes larger for chibi style (like reference)
  const eyeSize = customization.eyes === 'Big' ? headSize * 0.18 : headSize * 0.16
  const eyeSpacing = headSize * 0.22

  // Draw white eye base with thick black outline (like reference)
  ctx.fillStyle = '#FFFFFF'
  ctx.strokeStyle = '#000000'
  ctx.lineWidth = 5 // Thicker outline for chibi style

  if (customization.eyes === 'Round' || customization.eyes === 'Big') {
    // Left eye - large and round
    ctx.beginPath()
    ctx.arc(centerX - eyeSpacing, eyeY, eyeSize, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    
    // Pupil - large and dark (like reference)
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.arc(centerX - eyeSpacing, eyeY, eyeSize * 0.7, 0, Math.PI * 2)
    ctx.fill()
    
    // Small white reflection
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(centerX - eyeSpacing - eyeSize * 0.2, eyeY - eyeSize * 0.2, eyeSize * 0.15, 0, Math.PI * 2)
    ctx.fill()

    // Right eye
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(centerX + eyeSpacing, eyeY, eyeSize, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    
    // Pupil
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.arc(centerX + eyeSpacing, eyeY, eyeSize * 0.7, 0, Math.PI * 2)
    ctx.fill()
    
    // Small white reflection
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(centerX + eyeSpacing - eyeSize * 0.2, eyeY - eyeSize * 0.2, eyeSize * 0.15, 0, Math.PI * 2)
    ctx.fill()
  } else if (customization.eyes === 'Almond') {
    // Almond shaped eyes
    ctx.beginPath()
    ctx.ellipse(centerX - eyeSpacing, eyeY, eyeSize * 0.9, eyeSize * 0.6, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.ellipse(centerX - eyeSpacing, eyeY, eyeSize * 0.6, eyeSize * 0.4, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.ellipse(centerX + eyeSpacing, eyeY, eyeSize * 0.9, eyeSize * 0.6, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.ellipse(centerX + eyeSpacing, eyeY, eyeSize * 0.6, eyeSize * 0.4, 0, 0, Math.PI * 2)
    ctx.fill()
  } else if (customization.eyes === 'Narrow') {
    // Narrow eyes
    ctx.beginPath()
    ctx.ellipse(centerX - eyeSpacing, eyeY, eyeSize * 0.7, eyeSize * 0.35, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.ellipse(centerX - eyeSpacing, eyeY, eyeSize * 0.5, eyeSize * 0.25, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.ellipse(centerX + eyeSpacing, eyeY, eyeSize * 0.7, eyeSize * 0.35, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.ellipse(centerX + eyeSpacing, eyeY, eyeSize * 0.5, eyeSize * 0.25, 0, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawDecorativeHearts(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#FFB3D9'
  ctx.globalAlpha = 0.5

  const hearts = [
    { x: width * 0.15, y: height * 0.2, size: 20 },
    { x: width * 0.85, y: height * 0.25, size: 18 },
    { x: width * 0.12, y: height * 0.65, size: 22 },
    { x: width * 0.88, y: height * 0.7, size: 16 },
  ]

  hearts.forEach(heart => {
    drawHeart(ctx, heart.x, heart.y, heart.size)
  })

  ctx.globalAlpha = 1.0
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + size / 4)
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4)
  ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size)
  ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4)
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4)
  ctx.fill()
}
