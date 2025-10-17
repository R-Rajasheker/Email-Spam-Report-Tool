'use client'

import { useState } from 'react'
import { Email, Security, CheckCircle, Warning, AccessTime, ContentCopy } from '@mui/icons-material'
import { TestCodeGenerator } from '@/components/TestCodeGenerator'
import { TestInboxes } from '@/components/TestInboxes'
import { EmailTest } from '@/components/EmailTest'
import { TestResults } from '@/components/TestResults'

export default function Home() {
  const [currentStep, setCurrentStep] = useState<'setup' | 'testing' | 'results'>('setup')
  const [testCode, setTestCode] = useState<string>('')
  const [testResults, setTestResults] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const testInboxes = [
    { provider: 'Gmail', email: 'test.gmail@example.com', icon: '📧' },
    { provider: 'Outlook', email: 'test.outlook@example.com', icon: '📧' },
    { provider: 'Yahoo', email: 'test.yahoo@example.com', icon: '📧' },
    { provider: 'Apple iCloud', email: 'test.icloud@example.com', icon: '📧' },
    { provider: 'ProtonMail', email: 'test.proton@example.com', icon: '📧' },
  ]

  const handleTestStart = (code: string) => {
    setTestCode(code)
    setCurrentStep('testing')
  }

  const handleTestComplete = (results: any[]) => {
    setTestResults(results)
    setCurrentStep('results')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Security className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Email Spam Report Tool</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Test your email deliverability across multiple providers and get detailed reports on where your emails land.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-8">
            <div className={`flex items-center ${currentStep === 'setup' ? 'text-blue-600' : currentStep === 'testing' || currentStep === 'results' ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === 'setup' ? 'bg-blue-600 text-white' : currentStep === 'testing' || currentStep === 'results' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-500'}`}>
                {currentStep === 'testing' || currentStep === 'results' ? <CheckCircle className="h-5 w-5" /> : '1'}
              </div>
              <span className="ml-2 font-medium">Generate Test Code</span>
            </div>
            <div className={`w-16 h-0.5 ${currentStep === 'testing' || currentStep === 'results' ? 'bg-green-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${currentStep === 'testing' ? 'text-blue-600' : currentStep === 'results' ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === 'testing' ? 'bg-blue-600 text-white' : currentStep === 'results' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-500'}`}>
                {currentStep === 'results' ? <CheckCircle className="h-5 w-5" /> : currentStep === 'testing' ? <AccessTime className="h-5 w-5" /> : '2'}
              </div>
              <span className="ml-2 font-medium">Send & Test</span>
            </div>
            <div className={`w-16 h-0.5 ${currentStep === 'results' ? 'bg-green-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${currentStep === 'results' ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === 'results' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-500'}`}>
                {currentStep === 'results' ? <CheckCircle className="h-5 w-5" /> : '3'}
              </div>
              <span className="ml-2 font-medium">View Results</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 'setup' && (
            <div className="space-y-8">
              <TestCodeGenerator onTestStart={handleTestStart} />
              <TestInboxes inboxes={testInboxes} />
            </div>
          )}

          {currentStep === 'testing' && (
            <EmailTest 
              testCode={testCode} 
              inboxes={testInboxes}
              onTestComplete={handleTestComplete}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          )}

          {currentStep === 'results' && (
            <TestResults 
              results={testResults} 
              testCode={testCode}
              onStartNewTest={() => {
                setCurrentStep('setup')
                setTestCode('')
                setTestResults([])
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}


