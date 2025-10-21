'use client'

// Terminal error logging system
class TerminalLogger {
  private static instance: TerminalLogger
  private isEnabled = process.env.NODE_ENV === 'development'

  static getInstance() {
    if (!TerminalLogger.instance) {
      TerminalLogger.instance = new TerminalLogger()
    }
    return TerminalLogger.instance
  }

  private async sendToTerminal(type: string, data: any) {
    if (!this.isEnabled) return

    try {
      await fetch('/api/terminal-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data, timestamp: new Date().toISOString() })
      })
    } catch (error) {
      // Silently fail to avoid infinite loops
    }
  }

  logError(error: any, context?: string) {
    this.sendToTerminal('ERROR', {
      message: error?.message || 'Unknown error',
      stack: error?.stack,
      context,
      url: window.location.href
    })
  }

  logWarning(message: string, data?: any) {
    this.sendToTerminal('WARNING', { message, data })
  }

  logInfo(message: string, data?: any) {
    this.sendToTerminal('INFO', { message, data })
  }

  logNetworkError(url: string, status: number, response?: any) {
    this.sendToTerminal('NETWORK_ERROR', { url, status, response })
  }

  logConsoleError(args: any[]) {
    this.sendToTerminal('CONSOLE_ERROR', { args })
  }
}

// Initialize terminal logger
const terminalLogger = TerminalLogger.getInstance()

// Only capture critical errors, not console overrides
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Only capture unhandled errors
  window.addEventListener('error', (event) => {
    terminalLogger.logError(event.error, 'Unhandled Error')
  })

  // Only capture unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    terminalLogger.logError(event.reason, 'Unhandled Promise Rejection')
  })
}

export { terminalLogger }