'use client'

import { useState, useEffect } from 'react'
import { Email, AccessTime, CheckCircle, Warning, Refresh } from '@mui/icons-material'

interface TestInbox {
  provider: string
  email: string
  icon: string
}

interface EmailTestProps {
  testCode: string
  inboxes: TestInbox[]
  onTestComplete: (results: any[]) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

interface TestResult {
  provider: string
  email: string
  status: 'pending' | 'checking' | 'found' | 'not_found' | 'error'
  folder?: 'inbox' | 'spam' | 'promotions'
  timestamp?: string
}

export function EmailTest({ testCode, inboxes, onTestComplete, isLoading, setIsLoading }: EmailTestProps) {
  const [results, setResults] = useState<TestResult[]>([])
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [allChecked, setAllChecked] = useState(false)

  useEffect(() => {
    // Initialize results
    const initialResults = inboxes.map(inbox => ({
      provider: inbox.provider,
      email: inbox.email,
      status: 'pending' as const
    }))
    setResults(initialResults)
  }, [inboxes])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isLoading && !allChecked) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isLoading, allChecked])

  const startChecking = async () => {
    setIsLoading(true)
    setTimeElapsed(0)
    
    // Work on a local accumulator to avoid stale state when completing
    let localResults: TestResult[] = inboxes.map(inbox => ({
      provider: inbox.provider,
      email: inbox.email,
      status: 'pending',
    }))
    setResults(localResults)

    // Simulate checking each inbox
    for (let i = 0; i < inboxes.length; i++) {
      // Update status to checking
      localResults = localResults.map((r, idx) => (
        idx === i ? { ...r, status: 'checking' } : r
      ))
      setResults(localResults)

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000))

      // Simulate random results
      const randomResult = Math.random()
      let folder: 'inbox' | 'spam' | 'promotions' | undefined
      let status: 'found' | 'not_found' | 'error'

      if (randomResult < 0.6) {
        status = 'found'
        const folderRandom = Math.random()
        if (folderRandom < 0.7) folder = 'inbox'
        else if (folderRandom < 0.9) folder = 'spam'
        else folder = 'promotions'
      } else if (randomResult < 0.85) {
        status = 'not_found'
      } else {
        status = 'error'
      }

      localResults = localResults.map((r, idx) => (
        idx === i
          ? { ...r, status, folder, timestamp: new Date().toISOString() }
          : r
      ))
      setResults(localResults)
    }

    setAllChecked(true)
    setIsLoading(false)

    // Complete the test with the freshest results
    onTestComplete(localResults)
  }

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'pending':
        return <AccessTime className="h-5 w-5 text-gray-400" />
      case 'checking':
        return <Refresh className="h-5 w-5 text-blue-500 animate-spin" />
      case 'found':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'not_found':
        return <Warning className="h-5 w-5 text-yellow-500" />
      case 'error':
        return <Warning className="h-5 w-5 text-red-500" />
    }
  }

  const getStatusText = (status: TestResult['status'], folder?: string) => {
    switch (status) {
      case 'pending':
        return 'Waiting...'
      case 'checking':
        return 'Checking...'
      case 'found':
        return `Found in ${folder}`
      case 'not_found':
        return 'Not found'
      case 'error':
        return 'Error checking'
    }
  }

  const getFolderColor = (folder?: string) => {
    switch (folder) {
      case 'inbox':
        return 'text-green-600 bg-green-50'
      case 'spam':
        return 'text-red-600 bg-red-50'
      case 'promotions':
        return 'text-yellow-600 bg-yellow-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Email className="h-8 w-8 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">Email Test in Progress</h2>
        </div>
        <p className="text-gray-600 mb-4">
          We're checking each test inbox for your email with code: <code className="bg-gray-100 px-2 py-1 rounded">{testCode}</code>
        </p>
        {isLoading && (
          <div className="text-lg font-semibold text-blue-600">
            Time elapsed: {formatTime(timeElapsed)}
          </div>
        )}
      </div>

      <div className="space-y-4 mb-8">
        {results.map((result, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
            <div className="flex items-center">
              <span className="text-2xl mr-4">{inboxes[index].icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900">{result.provider}</h3>
                <p className="text-sm text-gray-600">{result.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getFolderColor(result.folder)}`}>
                {getStatusText(result.status, result.folder)}
              </div>
              {getStatusIcon(result.status)}
            </div>
          </div>
        ))}
      </div>

      {!isLoading && !allChecked && (
        <div className="text-center">
          <button
            onClick={startChecking}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center mx-auto"
          >
            <Email className="h-5 w-5 mr-2" />
            Start Checking Inboxes
          </button>
        </div>
      )}

      {isLoading && (
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-blue-600">
            <Refresh className="h-5 w-5 animate-spin" />
            <span>Checking inboxes for your test email...</span>
          </div>
        </div>
      )}

      {allChecked && (
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            <span>Test complete! Generating report...</span>
          </div>
        </div>
      )}
    </div>
  )
}

