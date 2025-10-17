'use client'

import { useState } from 'react'
import { Email, ContentCopy, Check, AutoAwesome } from '@mui/icons-material'
import { v4 as uuidv4 } from 'uuid'

interface TestCodeGeneratorProps {
  onTestStart: (code: string) => void
}

export function TestCodeGenerator({ onTestStart }: TestCodeGeneratorProps) {
  const [generatedCode, setGeneratedCode] = useState<string>('')
  const [copied, setCopied] = useState(false)

  const generateTestCode = () => {
    const code = `SPAMTEST-${uuidv4().slice(0, 8).toUpperCase()}`
    setGeneratedCode(code)
  }

  const copyToClipboard = async () => {
    if (generatedCode) {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const startTest = () => {
    if (generatedCode) {
      onTestStart(generatedCode)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <AutoAwesome className="h-8 w-8 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">Generate Your Test Code</h2>
        </div>
        <p className="text-gray-600">
          We'll create a unique code that you'll include in your test email to help us identify it.
        </p>
      </div>

      <div className="max-w-md mx-auto">
        {!generatedCode ? (
          <button
            onClick={generateTestCode}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            <AutoAwesome className="h-5 w-5 mr-2" />
            Generate Test Code
          </button>
        ) : (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Your Test Code:</p>
                <div className="flex items-center justify-center space-x-2">
                  <code className="text-lg font-mono font-bold text-blue-600 bg-blue-50 px-3 py-2 rounded">
                    {generatedCode}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <ContentCopy className="h-4 w-4 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <Email className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">How to use this code:</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Include this code in your email's subject line</li>
                    <li>• Or include it anywhere in the email body</li>
                    <li>• Send the email to the test inboxes below</li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
            >
              <Email className="h-5 w-5 mr-2" />
              Start Email Test
            </button>
          </div>
        )}
      </div>
    </div>
  )
}


