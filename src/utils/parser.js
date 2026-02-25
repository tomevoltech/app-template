import JSZip from 'jszip'

/**
 * Parse a markdown file and extract field values from `- **Label:** value` patterns.
 * Returns a map of { fieldId: value } by matching labels to schema field definitions.
 */
export function parseMdToFormData(mdContent, schema) {
  const data = {}
  const fieldsByLabel = {}

  // Build a lookup: label → field definition
  for (const section of schema.sections) {
    for (const field of section.fields) {
      fieldsByLabel[field.label.toLowerCase()] = field
    }
  }

  const lines = mdContent.split('\n')

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim()

    // Skip HTML-commented lines (blank/unset fields)
    if (line.startsWith('<!--') && line.endsWith('-->')) continue

    // Match `- **Label:** value` patterns (with optional backtick wrapping)
    const match = line.match(/^-\s+\*\*(.+?):\*\*\s*(.*)$/)
    if (!match) continue

    const label = match[1].trim().toLowerCase()
    let value = match[2].trim()

    const field = fieldsByLabel[label]
    if (!field) continue

    // Strip surrounding backticks from values
    if (value.startsWith('`') && value.endsWith('`')) {
      value = value.slice(1, -1)
    }

    // Handle different field types
    switch (field.type) {
      case 'checkbox':
        if (value === 'true' || value === 'enabled' || value === 'yes' || value === '✅' || value === 'recommended') {
          data[field.id] = true
        } else if (value === 'false' || value === 'disabled' || value === 'no' || value === '⬜' || value === 'not configured' || value === 'not included' || value === 'not enabled' || value === 'optional' || value === 'not enforced') {
          data[field.id] = false
        }
        break

      case 'multiselect':
        // Values are separated by ; or |
        if (value && value !== '(none specified)') {
          data[field.id] = value.split(/[;|]/).map(v => v.trim()).filter(Boolean)
        }
        break

      case 'number':
        if (value) data[field.id] = value
        break

      case 'textarea': {
        // For textarea fields, collect subsequent indented lines as multi-line content
        const subLines = []
        let j = i + 1
        while (j < lines.length) {
          const nextLine = lines[j].trim()
          // Stop if we hit a new field, heading, or empty line followed by non-indented content
          if (nextLine.startsWith('- **') || nextLine.startsWith('## ') || nextLine.startsWith('### ')) break
          if (nextLine.startsWith('- `') || nextLine.startsWith('  - `')) {
            // Extract value from list items like `- \`path\`` or `  - \`path\``
            const listMatch = nextLine.match(/^-?\s*`(.+?)`$/)
            if (listMatch) subLines.push(listMatch[1])
          }
          j++
        }
        if (subLines.length > 0) {
          data[field.id] = subLines.join('\n')
        } else if (value) {
          data[field.id] = value
        }
        break
      }

      default:
        // text, select
        if (value) data[field.id] = value
        break
    }
  }

  return data
}

/**
 * Map an uploaded filename to a tab ID.
 */
const FILE_TO_TAB = {
  'git.md': 'git',
  'figma.md': 'figma',
  'frontend.md': 'frontend',
  'backend.md': 'backend',
  'cloud.md': 'cloud',
  'qa.md': 'qa',
}

/**
 * Parse a zip file containing MD files and return form data for each tab.
 * @param {File} zipFile - The uploaded zip file
 * @param {Object} tabConfigs - Map of tabId → { schema, generateMarkdown }
 * @returns {Object} Map of tabId → formData
 */
export async function parseZipToFormData(zipFile, tabConfigs) {
  const zip = await JSZip.loadAsync(zipFile)
  const result = {}

  // Process each file in the zip
  for (const [path, zipEntry] of Object.entries(zip.files)) {
    if (zipEntry.dir) continue

    // Get just the filename from the path (handles folders like MDFiles_xxx/git.md)
    const filename = path.split('/').pop().toLowerCase()
    const tabId = FILE_TO_TAB[filename]

    if (!tabId || !tabConfigs[tabId]) continue

    const content = await zipEntry.async('text')
    const formData = parseMdToFormData(content, tabConfigs[tabId].schema)
    result[tabId] = formData
  }

  return result
}

/**
 * Parse a single MD file and return form data for the matching tab.
 * @param {File} mdFile - The uploaded .md file
 * @param {string} tabId - The tab this file belongs to
 * @param {Object} schema - The tab's schema
 * @returns {Object} formData for this tab
 */
export async function parseMdFileToFormData(mdFile, tabId, schema) {
  const content = await mdFile.text()
  return parseMdToFormData(content, schema)
}
