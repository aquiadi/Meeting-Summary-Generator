'use client'

import { useState } from 'react'

export default function Home() {
  const [transcript, setTranscript] = useState('')
  const [prompt, setPrompt] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      setTranscript(text)
      setFileName(file.name)
    } catch (error) {
      console.error('Error reading file:', error)
      alert('Error reading file. Please make sure it\'s a valid text document.')
    }
  }

  const removeFile = () => {
    setTranscript('')
    setFileName('')
    const fileInput = document.getElementById('file-upload') as HTMLInputElement
    if (fileInput) fileInput.value = ''
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      generateSummary()
    }
  }

  const generateSummary = async () => {
    if (!transcript.trim() || !prompt.trim()) {
      alert('Please fill in both transcript and prompt fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript, prompt })
      })

      if (!response.ok) throw new Error('Failed to generate summary')
      
      const data = await response.json()
      setSummary(data.summary)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate summary. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const sendViaEmail = () => {
    if (!summary.trim()) {
      alert('No summary to send')
      return
    }

    const subject = 'Meeting Summary'
    // Strip HTML tags for email body
    const plainTextSummary = summary.replace(/<[^>]*>/g, '')
    const body = encodeURIComponent(plainTextSummary)
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${body}`
    window.location.href = mailtoLink
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Meeting Summary Generator</h1>
        
        {/* File Upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Meeting Notes
          </label>
          
          {!transcript ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                accept=".txt,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label 
                htmlFor="file-upload" 
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <div className="text-gray-400 text-4xl">📁</div>
                <div className="text-sm text-gray-600">
                  Click to upload a text document (.txt, .doc, .docx)
                </div>
              </label>
            </div>
          ) : (
            <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-green-500 text-2xl">📄</div>
                  <div>
                    <div className="font-medium text-gray-900">{fileName}</div>
                    <div className="text-sm text-gray-500">
                      {transcript.length} characters loaded
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowPreview(true)}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    View
                  </button>
                  <button
                    onClick={removeFile}
                    className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Prompt Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Summary Prompt
          </label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., Create a brief summary with action items and key decisions"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={generateSummary}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-md font-medium mb-6"
        >
          {loading ? 'Generating Summary...' : 'Generate Summary'}
        </button>

        {/* Summary Output */}
        {summary && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Generated Summary (Editable)
            </label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full min-h-48 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium resize-y"
              style={{ fontFamily: 'inherit', lineHeight: '1.6' }}
            />
            
            {/* Send Email Button */}
            <button
              onClick={sendViaEmail}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium"
            >
              Send via Email
            </button>
          </div>
        )}

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Document Preview: {fileName}
                </h3>
                <button
                  onClick={() => setShowPreview(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="p-4 overflow-y-auto max-h-[60vh]">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">
                  {transcript}
                </pre>
              </div>
              <div className="p-4 border-t bg-gray-50 flex justify-end space-x-2">
                <button
                  onClick={removeFile}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Remove File
                </button>
                <button
                  onClick={() => setShowPreview(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}