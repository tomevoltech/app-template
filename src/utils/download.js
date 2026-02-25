import JSZip from 'jszip'
import { saveAs } from 'file-saver'

/**
 * Check if a tab has meaningful user data (not just empty/commented output).
 */
export function tabHasData(formDataForTab) {
  if (!formDataForTab) return false
  return Object.values(formDataForTab).some((val) => {
    if (val === undefined || val === null || val === '' || val === false) return false
    if (Array.isArray(val) && val.length === 0) return false
    return true
  })
}

/**
 * Download generated markdown files.
 * - Single file with data → download as .md directly
 * - Multiple files with data → bundle into a zip
 */
export async function downloadFiles(files) {
  const filesWithData = files.filter((f) => f.hasData)

  if (filesWithData.length === 0) {
    alert('No tabs have data. Please fill in at least one tab.')
    return
  }

  if (filesWithData.length === 1) {
    // Single MD file download
    const file = filesWithData[0]
    const blob = new Blob([file.content], { type: 'text/markdown;charset=utf-8' })
    saveAs(blob, file.name)
    return
  }

  // Multiple files → zip
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')

  const datetime = [
    now.getFullYear(),
    pad(now.getMonth() + 1),
    pad(now.getDate()),
    '_',
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join('')

  const folderName = `MDFiles_${datetime}`

  const zip = new JSZip()
  const folder = zip.folder(folderName)

  filesWithData.forEach((file) => {
    folder.file(file.name, file.content)
  })

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `${folderName}.zip`)
}
