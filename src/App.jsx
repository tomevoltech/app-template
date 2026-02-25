import { useState, useRef } from 'react'
import FormRenderer from './components/FormRenderer'
import { backendTab } from './tabs/backendTab'
import { cloudTab } from './tabs/cloudTab'
import { figmaTab } from './tabs/figmaTab'
import { frontendTab } from './tabs/frontendTab'
import { gitTab } from './tabs/gitTab'
import { qaTab } from './tabs/qaTab'
import { downloadFiles, tabHasData } from './utils/download'
import { parseZipToFormData, parseMdFileToFormData } from './utils/parser'
import './App.css'

const tabs = [
  { id: 'git', label: 'Git', icon: '🔀', config: gitTab, helpText: 'Repository structure, branching strategy, PR rules, AI agent access, and CODEOWNERS configuration.' },
  { id: 'figma', label: 'Figma', icon: '🎨', config: figmaTab, helpText: 'Figma project metadata, MCO conversion inputs, page/component mapping, and design-to-code rules.' },
  { id: 'frontend', label: 'Frontend', icon: '🖥️', config: frontendTab, helpText: 'Frontend tech stack, environment variables, scaffolding preferences, and development commands.' },
  { id: 'backend', label: 'Backend', icon: '⚙️', config: backendTab, helpText: 'Backend tech stack, microservices architecture, environment variables, and containerization.' },
  { id: 'cloud', label: 'Cloud', icon: '☁️', config: cloudTab, helpText: 'Cloud provider config, infrastructure as code, CI/CD, networking, security, and cost management.' },
  { id: 'qa', label: 'QA', icon: '🧪', config: qaTab, helpText: 'Testing strategy for frontend and backend, coverage targets, CI integration, and release checklists.' },
]

function App() {
  const [activeTab, setActiveTab] = useState('git')
  const [formData, setFormData] = useState({})
  const [generating, setGenerating] = useState(false)
  const zipInputRef = useRef(null)
  const mdInputRef = useRef(null)

  const tabConfigMap = Object.fromEntries(tabs.map((t) => [t.id, t.config]))

  const handleFieldChange = (tabId, fieldId, value) => {
    setFormData((prev) => ({
      ...prev,
      [tabId]: {
        ...(prev[tabId] || {}),
        [fieldId]: value,
      },
    }))
  }

  const handleSubmit = async () => {
    setGenerating(true)
    try {
      const files = tabs.map((tab) => ({
        name: `${tab.id}.md`,
        content: tab.config.generateMarkdown(formData[tab.id] || {}),
        hasData: tabHasData(formData[tab.id]),
      }))
      await downloadFiles(files)
    } catch (err) {
      console.error('Generation failed:', err)
      alert('Failed to generate files. Check the console for details.')
    } finally {
      setGenerating(false)
    }
  }

  const handleReset = () => {
    if (window.confirm('Reset all form data? This cannot be undone.')) {
      setFormData({})
    }
  }

  /* ── Zip Upload ────────────────────────────────── */
  const handleZipUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const parsed = await parseZipToFormData(file, tabConfigMap)
      setFormData((prev) => {
        const merged = { ...prev }
        for (const [tabId, data] of Object.entries(parsed)) {
          merged[tabId] = { ...(prev[tabId] || {}), ...data }
        }
        return merged
      })
      const count = Object.keys(parsed).length
      alert(`Imported data for ${count} tab${count !== 1 ? 's' : ''}: ${Object.keys(parsed).join(', ')}`)
    } catch (err) {
      console.error('Zip parse failed:', err)
      alert('Failed to parse zip file. Make sure it contains valid .md files.')
    }
    // Reset input so the same file can be uploaded again
    e.target.value = ''
  }

  /* ── Per-tab MD Upload ─────────────────────────── */
  const handleMdUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const currentTab = tabs.find((t) => t.id === activeTab)
    if (!currentTab) return
    try {
      const content = await file.text()
      // Validate content matches the current tab using contentMarkers
      const markers = currentTab.config.schema.contentMarkers || []
      const matchCount = markers.filter((m) => content.includes(m)).length
      if (markers.length > 0 && matchCount < Math.ceil(markers.length / 2)) {
        alert(
          `This file does not appear to be a valid ${currentTab.label} specification.\n` +
          `Expected content markers like: ${markers.slice(0, 2).join(', ')}\n\n` +
          `Please upload the correct .md file for the ${currentTab.label} tab.`
        )
        e.target.value = ''
        return
      }
      const parsed = await parseMdFileToFormData(file, activeTab, currentTab.config.schema)
      setFormData((prev) => ({
        ...prev,
        [activeTab]: { ...(prev[activeTab] || {}), ...parsed },
      }))
      alert(`Imported data into ${currentTab.label} tab.`)
    } catch (err) {
      console.error('MD parse failed:', err)
      alert('Failed to parse MD file.')
    }
    e.target.value = ''
  }

  const currentTabIndex = tabs.findIndex((t) => t.id === activeTab)

  /* ── Per-tab Reset ─────────────────────────────── */
  const handleResetTab = () => {
    const currentTab = tabs.find((t) => t.id === activeTab)
    if (!currentTab) return
    if (window.confirm(`Reset all data in the ${currentTab.label} tab?`)) {
      setFormData((prev) => {
        const next = { ...prev }
        delete next[activeTab]
        return next
      })
    }
  }

  const goNext = () => {
    if (currentTabIndex < tabs.length - 1) {
      setActiveTab(tabs[currentTabIndex + 1].id)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goPrev = () => {
    if (currentTabIndex > 0) {
      setActiveTab(tabs[currentTabIndex - 1].id)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Project Specification Generator</h1>
        <p>
          Fill in the specifications across all tabs. When ready, generate and
          download markdown files.
        </p>
        <div className="header-actions">
          <input
            type="file"
            accept=".zip"
            ref={zipInputRef}
            style={{ display: 'none' }}
            onChange={handleZipUpload}
          />
          <button
            className="upload-button"
            onClick={() => zipInputRef.current?.click()}
          >
            📁 Upload Zip
          </button>
          <input
            type="file"
            accept=".md"
            ref={mdInputRef}
            style={{ display: 'none' }}
            onChange={handleMdUpload}
          />
          <button
            className="upload-button"
            onClick={() => mdInputRef.current?.click()}
          >
            📄 Upload MD for {tabs.find((t) => t.id === activeTab)?.label} Tab
          </button>
        </div>
      </header>

      <nav className="tab-nav">
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
            {tab.helpText && (
              <span className="tab-help-wrapper" onClick={(e) => e.stopPropagation()}>
                <span className="tab-help-icon">?</span>
                <span className="tab-help-tooltip">{tab.helpText}</span>
              </span>
            )}
            {formData[tab.id] && Object.keys(formData[tab.id]).length > 0 && (
              <span className="tab-badge">●</span>
            )}
          </button>
        ))}
      </nav>

      <main className="tab-content">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-panel ${activeTab === tab.id ? 'visible' : 'hidden'}`}
          >
            <div className="tab-panel-header">
              <h2 className="tab-panel-title">{tab.icon} {tab.label}</h2>
              <button
                className="reset-tab-button"
                onClick={handleResetTab}
              >
                🗑 Reset {tab.label}
              </button>
            </div>
            <FormRenderer
              schema={tab.config.schema}
              values={formData[tab.id] || {}}
              onChange={(fieldId, value) =>
                handleFieldChange(tab.id, fieldId, value)
              }
            />
          </div>
        ))}
      </main>

      <footer className="app-footer">
        <div className="footer-nav">
          <button
            className="nav-button"
            onClick={goPrev}
            disabled={currentTabIndex === 0}
          >
            ← Previous
          </button>
          <span className="tab-indicator">
            {currentTabIndex + 1} / {tabs.length}
          </span>
          <button
            className="nav-button"
            onClick={goNext}
            disabled={currentTabIndex === tabs.length - 1}
          >
            Next →
          </button>
        </div>
        <div className="footer-actions">
          <button className="reset-button" onClick={handleReset}>
            Reset All
          </button>
          <button
            className="submit-button"
            onClick={handleSubmit}
            disabled={generating}
          >
            {generating ? 'Generating…' : '📦 Generate & Download MD Files'}
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App
