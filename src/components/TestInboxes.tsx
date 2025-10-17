'use client'

import { ContentCopy, Check, Email } from '@mui/icons-material'
import { useState } from 'react'

interface TestInbox {
  provider: string
  email: string
  icon: string
}

interface TestInboxesProps {
  inboxes: TestInbox[]
}

export function TestInboxes({ inboxes }: TestInboxesProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyEmail = async (email: string, index: number) => {
    await navigator.clipboard.writeText(email)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Test Inboxes</h2>
        <p className="text-gray-600">
          Send your test email to these addresses. We'll monitor each inbox to detect where your email lands.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {inboxes.map((inbox, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{inbox.icon}</span>
                <h3 className="font-semibold text-gray-900">{inbox.provider}</h3>
              </div>
              <button
                onClick={() => copyEmail(inbox.email, index)}
                className="p-2 hover:bg-blue-100 rounded transition-colors"
                title="Copy email address"
              >
                {copiedIndex === index ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <ContentCopy className="h-4 w-4 text-gray-600" />
                )}
              </button>
            </div>
            
            <div className="bg-white rounded border border-gray-200 p-3">
              <code className="text-sm font-mono text-gray-800 break-all">
                {inbox.email}
              </code>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <Email className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-2">Important Notes:</h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Send your email to ALL inboxes for comprehensive testing</li>
              <li>• Include your test code in the subject or body</li>
              <li>• Use your own email account to send the test</li>
              <li>• Results typically appear within 2-5 minutes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


