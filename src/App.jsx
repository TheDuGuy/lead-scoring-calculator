import { useState } from 'react'
import './App.css'

function App() {
  // Behavioral data
  const [emailOpens, setEmailOpens] = useState(0)
  const [emailClicks, setEmailClicks] = useState(0)
  const [websiteVisits, setWebsiteVisits] = useState(0)
  const [formSubmissions, setFormSubmissions] = useState(0)

  // Demographic data
  const [jobTitle, setJobTitle] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [industry, setIndustry] = useState('')

  // Scoring weights
  const behavioralWeights = {
    emailOpen: 5,
    emailClick: 10,
    websiteVisit: 8,
    formSubmission: 15
  }

  const demographicWeights = {
    jobTitle: {
      'C-Level': 20,
      'VP/Director': 15,
      'Manager': 10,
      'Individual Contributor': 5,
      'Other': 0
    },
    companySize: {
      'Enterprise (1000+)': 20,
      'Mid-Market (250-999)': 15,
      'Small Business (50-249)': 10,
      'Startup (1-49)': 5,
      'Unknown': 0
    },
    industry: {
      'Technology': 15,
      'Financial Services': 15,
      'Healthcare': 12,
      'Retail/E-commerce': 12,
      'Manufacturing': 10,
      'Other': 5
    }
  }

  // Calculate scores
  const behavioralScore =
    (emailOpens * behavioralWeights.emailOpen) +
    (emailClicks * behavioralWeights.emailClick) +
    (websiteVisits * behavioralWeights.websiteVisit) +
    (formSubmissions * behavioralWeights.formSubmission)

  const demographicScore =
    (demographicWeights.jobTitle[jobTitle] || 0) +
    (demographicWeights.companySize[companySize] || 0) +
    (demographicWeights.industry[industry] || 0)

  const totalScore = behavioralScore + demographicScore

  // Determine lead quality
  const getLeadQuality = (score) => {
    if (score >= 80) return { label: 'Hot Lead', color: 'text-red-500', bgColor: 'bg-red-500/10', borderColor: 'border-red-500' }
    if (score >= 50) return { label: 'Warm Lead', color: 'text-orange-500', bgColor: 'bg-orange-500/10', borderColor: 'border-orange-500' }
    if (score >= 25) return { label: 'Cold Lead', color: 'text-blue-500', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500' }
    return { label: 'Unqualified', color: 'text-gray-500', bgColor: 'bg-gray-500/10', borderColor: 'border-gray-500' }
  }

  const leadQuality = getLeadQuality(totalScore)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Lead Scoring Calculator
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Calculate lead quality scores based on behavioural engagement and demographic fit.
            Built for Marketing Automation & CRM professionals.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            {/* Behavioural Scoring */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Behavioural Scoring
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2 flex justify-between">
                    <span>Email Opens</span>
                    <span className="text-purple-400 text-sm">{behavioralWeights.emailOpen} pts each</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={emailOpens}
                    onChange={(e) => setEmailOpens(parseInt(e.target.value) || 0)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 flex justify-between">
                    <span>Email Clicks</span>
                    <span className="text-purple-400 text-sm">{behavioralWeights.emailClick} pts each</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={emailClicks}
                    onChange={(e) => setEmailClicks(parseInt(e.target.value) || 0)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 flex justify-between">
                    <span>Website Visits</span>
                    <span className="text-purple-400 text-sm">{behavioralWeights.websiteVisit} pts each</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={websiteVisits}
                    onChange={(e) => setWebsiteVisits(parseInt(e.target.value) || 0)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 flex justify-between">
                    <span>Form Submissions</span>
                    <span className="text-purple-400 text-sm">{behavioralWeights.formSubmission} pts each</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formSubmissions}
                    onChange={(e) => setFormSubmissions(parseInt(e.target.value) || 0)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Demographic Scoring */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-2xl">👤</span>
                Demographic Scoring
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2">Job Title</label>
                  <select
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="C-Level">C-Level (20 pts)</option>
                    <option value="VP/Director">VP/Director (15 pts)</option>
                    <option value="Manager">Manager (10 pts)</option>
                    <option value="Individual Contributor">Individual Contributor (5 pts)</option>
                    <option value="Other">Other (0 pts)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Company Size</label>
                  <select
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="Enterprise (1000+)">Enterprise (1000+) - 20 pts</option>
                    <option value="Mid-Market (250-999)">Mid-Market (250-999) - 15 pts</option>
                    <option value="Small Business (50-249)">Small Business (50-249) - 10 pts</option>
                    <option value="Startup (1-49)">Startup (1-49) - 5 pts</option>
                    <option value="Unknown">Unknown (0 pts)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Industry</label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="Technology">Technology (15 pts)</option>
                    <option value="Financial Services">Financial Services (15 pts)</option>
                    <option value="Healthcare">Healthcare (12 pts)</option>
                    <option value="Retail/E-commerce">Retail/E-commerce (12 pts)</option>
                    <option value="Manufacturing">Manufacturing (10 pts)</option>
                    <option value="Other">Other (5 pts)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {/* Total Score Display */}
            <div className={`${leadQuality.bgColor} backdrop-blur-sm rounded-xl p-8 border-2 ${leadQuality.borderColor}`}>
              <div className="text-center">
                <p className="text-gray-300 text-sm uppercase tracking-wide mb-2">Total Score</p>
                <p className={`text-7xl font-bold ${leadQuality.color} mb-4`}>{totalScore}</p>
                <p className={`text-2xl font-semibold ${leadQuality.color}`}>{leadQuality.label}</p>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4">Score Breakdown</h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-gray-300">Behavioural Score</span>
                  <span className="text-2xl font-bold text-purple-400">{behavioralScore}</span>
                </div>

                {emailOpens > 0 && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Email Opens ({emailOpens})</span>
                    <span className="text-gray-300">+{emailOpens * behavioralWeights.emailOpen}</span>
                  </div>
                )}

                {emailClicks > 0 && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Email Clicks ({emailClicks})</span>
                    <span className="text-gray-300">+{emailClicks * behavioralWeights.emailClick}</span>
                  </div>
                )}

                {websiteVisits > 0 && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Website Visits ({websiteVisits})</span>
                    <span className="text-gray-300">+{websiteVisits * behavioralWeights.websiteVisit}</span>
                  </div>
                )}

                {formSubmissions > 0 && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Form Submissions ({formSubmissions})</span>
                    <span className="text-gray-300">+{formSubmissions * behavioralWeights.formSubmission}</span>
                  </div>
                )}

                <div className="flex justify-between items-center pt-3 pb-3 border-b border-white/10">
                  <span className="text-gray-300">Demographic Score</span>
                  <span className="text-2xl font-bold text-blue-400">{demographicScore}</span>
                </div>

                {jobTitle && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Job Title</span>
                    <span className="text-gray-300">+{demographicWeights.jobTitle[jobTitle]}</span>
                  </div>
                )}

                {companySize && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Company Size</span>
                    <span className="text-gray-300">+{demographicWeights.companySize[companySize]}</span>
                  </div>
                )}

                {industry && (
                  <div className="flex justify-between items-center text-sm pl-4">
                    <span className="text-gray-400">Industry</span>
                    <span className="text-gray-300">+{demographicWeights.industry[industry]}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Scoring Thresholds */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4">Scoring Thresholds</h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="text-gray-300">Hot Lead: 80+ points</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                  <span className="text-gray-300">Warm Lead: 50-79 points</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  <span className="text-gray-300">Cold Lead: 25-49 points</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gray-500"></div>
                  <span className="text-gray-300">Unqualified: &lt;25 points</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            Built by <a href="https://github.com/TheDuGuy" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">Edou Mota</a>
          </p>
          <p className="text-gray-500 text-xs mt-1">
            RevOps & Marketing Automation Specialist
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
