import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { type, data, timestamp } = await request.json()
    
    // Color codes for terminal output
    const colors = {
      ERROR: '\x1b[31m',      // Red
      WARNING: '\x1b[33m',    // Yellow
      INFO: '\x1b[36m',       // Cyan
      NETWORK_ERROR: '\x1b[35m', // Magenta
      CONSOLE_ERROR: '\x1b[91m', // Bright Red
      RESET: '\x1b[0m'        // Reset
    }

    const color = colors[type as keyof typeof colors] || colors.INFO
    const reset = colors.RESET

    // Format the log message
    const timeStr = new Date(timestamp).toLocaleTimeString()
    console.log(`${color}[${type}] ${timeStr}${reset}`)
    
    if (data.message) {
      console.log(`${color}Message: ${data.message}${reset}`)
    }
    
    if (data.url) {
      console.log(`${color}URL: ${data.url}${reset}`)
    }
    
    if (data.context) {
      console.log(`${color}Context: ${data.context}${reset}`)
    }
    
    if (data.stack) {
      console.log(`${color}Stack:${reset}`)
      console.log(data.stack)
    }
    
    if (data.args) {
      console.log(`${color}Console Args:${reset}`, data.args)
    }
    
    console.log(`${color}${'='.repeat(50)}${reset}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to log' }, { status: 500 })
  }
}