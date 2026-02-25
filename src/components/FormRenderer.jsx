import { useState } from 'react'
import './FormRenderer.css'

function FormRenderer({ schema, values, onChange }) {
  const [expandedAdvanced, setExpandedAdvanced] = useState({})
  const advancedSet = new Set(schema.advancedFields || [])

  const toggleAdvanced = (sectionIdx) => {
    setExpandedAdvanced((prev) => ({ ...prev, [sectionIdx]: !prev[sectionIdx] }))
  }

  const getValue = (fieldId, defaultValue = '') => {
    return values[fieldId] !== undefined ? values[fieldId] : defaultValue
  }

  const renderField = (field) => {
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            id={field.id}
            value={getValue(field.id)}
            placeholder={field.placeholder || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            className="field-input"
          />
        )

      case 'textarea':
        return (
          <textarea
            id={field.id}
            value={getValue(field.id)}
            placeholder={field.placeholder || ''}
            rows={field.rows || 4}
            onChange={(e) => onChange(field.id, e.target.value)}
            className="field-textarea"
          />
        )

      case 'select':
        return (
          <select
            id={field.id}
            value={getValue(field.id)}
            onChange={(e) => onChange(field.id, e.target.value)}
            className="field-select"
          >
            <option value="">— Select —</option>
            {(field.options || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )

      case 'multiselect': {
        const selected = getValue(field.id, [])
        return (
          <div className="multiselect-group">
            {(field.options || []).map((opt) => (
              <label key={opt} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={Array.isArray(selected) && selected.includes(opt)}
                  onChange={(e) => {
                    const arr = Array.isArray(selected) ? selected : []
                    const next = e.target.checked
                      ? [...arr, opt]
                      : arr.filter((v) => v !== opt)
                    onChange(field.id, next)
                  }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        )
      }

      case 'checkbox':
        return (
          <label className="checkbox-label single-checkbox">
            <input
              type="checkbox"
              checked={!!getValue(field.id, false)}
              onChange={(e) => onChange(field.id, e.target.checked)}
            />
            <span>{field.checkboxLabel || 'Yes'}</span>
          </label>
        )

      case 'number':
        return (
          <input
            type="number"
            id={field.id}
            value={getValue(field.id)}
            placeholder={field.placeholder || ''}
            min={field.min}
            max={field.max}
            onChange={(e) => onChange(field.id, e.target.value)}
            className="field-input"
          />
        )

      default:
        return null
    }
  }

  /* Evaluate section/field conditions */
  const evalCondition = (cond) => {
    if (!cond) return true
    const fieldVal = getValue(cond.field, '')
    if (Array.isArray(cond.values)) {
      return cond.values.includes(fieldVal)
    }
    if (cond.value !== undefined) {
      return fieldVal === cond.value
    }
    if (cond.notEmpty) {
      return !!fieldVal && fieldVal !== ''
    }
    return true
  }

  const HelpTip = ({ text }) => {
    if (!text) return null
    return (
      <span className="help-icon-wrapper">
        <span className="help-icon" aria-label="Help">?</span>
        <span className="help-tooltip">{text}</span>
      </span>
    )
  }

  const renderFieldItem = (field) => (
    <div
      key={field.id}
      className={`form-field ${
        field.type === 'textarea' || field.type === 'multiselect'
          ? 'full-width'
          : ''
      } ${field.wide ? 'full-width' : ''}`}
    >
      <label htmlFor={field.id}>
        {field.label}
        {field.required && (
          <span className="required-mark">*</span>
        )}
        <HelpTip text={field.helpText} />
      </label>
      {field.hint && (
        <span className="field-hint">{field.hint}</span>
      )}
      {renderField(field)}
    </div>
  )

  return (
    <div className="form-renderer">
      {schema.sections
        .filter((section) => evalCondition(section.condition))
        .map((section, idx) => {
          const visibleFields = section.fields.filter((f) => evalCondition(f.condition))
          const basicFields = visibleFields.filter((f) => !advancedSet.has(f.id))
          const advancedFields = visibleFields.filter((f) => advancedSet.has(f.id))
          const isAdvOpen = !!expandedAdvanced[idx]

          return (
            <fieldset key={idx} className="form-section">
              <legend>
                <span className="section-legend-wrapper">
                  {section.title}
                  <HelpTip text={section.helpText} />
                </span>
              </legend>
              {section.description && (
                <p className="section-desc">{section.description}</p>
              )}

              {/* ── Basic Fields ─────────────── */}
              {basicFields.length > 0 && (
                <div className="fields-grid">
                  {basicFields.map(renderFieldItem)}
                </div>
              )}

              {/* ── Advanced Fields ──────────── */}
              {advancedFields.length > 0 && (
                <div className="advanced-section">
                  <button
                    type="button"
                    className={`advanced-toggle ${isAdvOpen ? 'open' : ''}`}
                    onClick={() => toggleAdvanced(idx)}
                  >
                    <span className="advanced-toggle-icon">{isAdvOpen ? '▾' : '▸'}</span>
                    <span>Advanced</span>
                    <span className="advanced-count">{advancedFields.length}</span>
                  </button>
                  {isAdvOpen && (
                    <div className="fields-grid advanced-grid">
                      {advancedFields.map(renderFieldItem)}
                    </div>
                  )}
                </div>
              )}
            </fieldset>
          )
        })}
    </div>
  )
}

export default FormRenderer
