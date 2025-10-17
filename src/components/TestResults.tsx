'use client'

import { useState } from 'react'
import { CheckCircle, Warning, Email, Share, Download, Refresh, TrendingUp, TrendingDown } from '@mui/icons-material'

interface TestResult {
  provider: string
  email: string
  status: 'pending' | 'checking' | 'found' | 'not_found' | 'error'
  folder?: 'inbox' | 'spam' | 'promotions'
  timestamp?: string
}

interface TestResultsProps {
  results: TestResult[]
  testCode: string
  onStartNewTest: () => void
}

export function TestResults({ results, testCode, onStartNewTest }: TestResultsProps) {
  const [reportShared, setReportShared] = useState(false)

  // Calculate deliverability metrics
  const totalInboxes = results.length
  const inboxDeliveries = results.filter(r => r.folder === 'inbox').length
  const spamDeliveries = results.filter(r => r.folder === 'spam').length
  const promotionsDeliveries = results.filter(r => r.folder === 'promotions').length
  const notFound = results.filter(r => r.status === 'not_found').length
  const errors = results.filter(r => r.status === 'error').length

  const deliverabilityScore = Math.round((inboxDeliveries / totalInboxes) * 100)
  const overallHealth = inboxDeliveries >= totalInboxes * 0.8 ? 'excellent' : 
                       inboxDeliveries >= totalInboxes * 0.6 ? 'good' : 
                       inboxDeliveries >= totalInboxes * 0.4 ? 'fair' : 'poor'

  const shareReport = async () => {
    const reportUrl = `${window.location.origin}/report/${testCode}`
    await navigator.clipboard.writeText(reportUrl)
    setReportShared(true)
    setTimeout(() => setReportShared(false), 2000)
  }

  const downloadPDF = () => {
    alert('PDF export is currently disabled.')
  }

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 bg-green-50'
      case 'good': return 'text-blue-600 bg-blue-50'
      case 'fair': return 'text-yellow-600 bg-yellow-50'
      case 'poor': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'excellent': return <TrendingUp className="h-5 w-5" />
      case 'good': return <TrendingUp className="h-5 w-5" />
      case 'fair': return <TrendingDown className="h-5 w-5" />
      case 'poor': return <TrendingDown className="h-5 w-5" />
      default: return <Warning className="h-5 w-5" />
    }
  }

  const getFolderIcon = (folder?: string) => {
    switch (folder) {
      case 'inbox': return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'spam': return <Warning className="h-5 w-5 text-red-500" />
      case 'promotions': return <Email className="h-5 w-5 text-yellow-500" />
      default: return <Warning className="h-5 w-5 text-gray-500" />
    }
  }

  const getFolderBadge = (folder?: string) => {
    switch (folder) {
      case 'inbox': return 'bg-green-100 text-green-800'
      case 'spam': return 'bg-red-100 text-red-800'
      case 'promotions': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Summary Card */}
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Test Results</h2>
          <p className="text-gray-600">
            Test completed for code: <code className="bg-gray-100 px-2 py-1 rounded">{testCode}</code>
          </p>
        </div>

        {/* Overall Score */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full ${getHealthColor(overallHealth)}`}>
            {getHealthIcon(overallHealth)}
            <span className="text-2xl font-bold">{deliverabilityScore}%</span>
            <span className="text-lg font-medium">Deliverability Score</span>
          </div>
          <p className="text-sm text-gray-600 mt-2 capitalize">
            Overall email health: <span className="font-semibold">{overallHealth}</span>
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-600">{inboxDeliveries}</div>
            <div className="text-sm text-green-800">Inbox</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-600">{promotionsDeliveries}</div>
            <div className="text-sm text-yellow-800">Promotions</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="text-2xl font-bold text-red-600">{spamDeliveries}</div>
            <div className="text-sm text-red-800">Spam</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-600">{notFound}</div>
            <div className="text-sm text-gray-800">Not Found</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-600">{errors}</div>
            <div className="text-sm text-gray-800">Errors</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={shareReport}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            {reportShared ? (
              <>
                <CheckCircle className="h-5 w-5 mr-2" />
                Report Link Copied!
              </>
            ) : (
              <>
                <Share className="h-5 w-5 mr-2" />
                Share Report
              </>
            )}
          </button>
          <button
            onClick={downloadPDF}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            <Download className="h-5 w-5 mr-2" />
            Download PDF
          </button>
          <button
            onClick={onStartNewTest}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            <Refresh className="h-5 w-5 mr-2" />
            New Test
          </button>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Detailed Results</h3>
        <div className="space-y-4">
          {results.map((result, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
              <div className="flex items-center">
                <span className="text-2xl mr-4">📧</span>
                <div>
                  <h4 className="font-semibold text-gray-900">{result.provider}</h4>
                  <p className="text-sm text-gray-600">{result.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {result.folder && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getFolderBadge(result.folder)}`}>
                    {result.folder}
                  </span>
                )}
                {getFolderIcon(result.folder)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recommendations</h3>
        <div className="space-y-4">
          {spamDeliveries > 0 && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold text-red-900 mb-2">Spam Issues Detected</h4>
              <ul className="text-sm text-red-800 space-y-1">
                <li>• Review your email content for spam triggers</li>
                <li>• Check your sender reputation</li>
                <li>• Consider using a dedicated IP address</li>
              </ul>
            </div>
          )}
          {promotionsDeliveries > 0 && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold text-yellow-900 mb-2">Promotions Folder</h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Emails landing in promotions may have lower engagement</li>
                <li>• Consider adjusting email content and subject lines</li>
                <li>• Build a stronger sender reputation</li>
              </ul>
            </div>
          )}
          {inboxDeliveries === totalInboxes && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Excellent Results!</h4>
              <p className="text-sm text-green-800">
                All emails delivered to the inbox. Keep up the good work!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

