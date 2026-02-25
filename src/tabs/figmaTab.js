/* ──────────────────────────────────────────────────────
   figma.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const figmaTab = {
  schema: {
    contentMarkers: ['## Figma Project Metadata', '## Figma MCO Conversion Inputs', '## Pages and Frames Mapping', '## Component Library and Variants'],
    advancedFields: [
      'figmaAccessToken',
      'componentNaming', 'tokensExportPath', 'assetsExportPath', 'svgOptimization',
      'frameMapping', 'componentMapping', 'autoLayoutMapping', 'textStyleMapping', 'colorStyleMapping',
      'modalHandling', 'breakpointMobile', 'breakpointTablet', 'breakpointDesktop',
      'variantHandling', 'tokenizationRules', 'iconHandling',
      'supportedInteractions', 'animationMapping', 'microInteractions',
      'altText',
      'tokenExportFormat', 'cssStrategy', 'propMappingRules', 'routeMappingTable',
    ],
    sections: [
      {
        title: 'Figma Project Metadata',
        helpText: 'Core metadata identifying the Figma project and team ownership.',
        fields: [
          { id: 'figmaFileUrl', label: 'Figma File URL', type: 'text', placeholder: 'https://www.figma.com/file/...', helpText: 'Full URL to the Figma design file. Format: https://www.figma.com/file/FILE_ID/...' },
          { id: 'figmaFileId', label: 'Figma File ID', type: 'text', placeholder: 'file-id', helpText: 'Unique file identifier from the Figma URL, found between /file/ and the next /.' },
          { id: 'figmaTeam', label: 'Figma Team / Project', type: 'text', placeholder: 'team-name / project-name', helpText: 'Name of the Figma team and project. Format: team-name / project-name.' },
          { id: 'designerContact', label: 'Primary Designer Contact', type: 'text', placeholder: 'name, email', helpText: 'Primary designer responsible for the design. Format: name, email.' },
          { id: 'figmaAccessToken', label: 'Figma Access Token', type: 'text', default: 'TODO (store in secrets manager)', hint: 'Never commit real tokens', helpText: 'API token for Figma access. Store securely in a secrets manager, never commit.' },
        ],
      },
      {
        title: 'MCO Conversion Inputs',
        helpText: 'Configure how Figma designs are converted to code components.',
        fields: [
          { id: 'mcoEnabled', label: 'MCO Conversion Enabled', type: 'checkbox', default: true, checkboxLabel: 'Enable MCO conversion', helpText: 'Enable or disable the MCO (Model-Code-Output) conversion pipeline.' },
          { id: 'mcoMode', label: 'MCO Conversion Mode', type: 'select', options: ['pages-only', 'components-only', 'full-site'], helpText: 'Scope of conversion: pages only, components only, or the full site.' },
          { id: 'targetOutputFormat', label: 'Target Output Format', type: 'select', options: ['React + TypeScript', 'Vue + TypeScript', 'HTML/CSS'], helpText: 'The frontend framework and language for generated code output.' },
          { id: 'componentNaming', label: 'Component Naming Convention', type: 'select', options: ['PascalCase', 'kebab-case'], helpText: 'Naming convention applied to generated component files and exports.' },
          { id: 'tokensExportPath', label: 'Design Tokens Export Path', type: 'text', default: '/apps/frontend/design-tokens/tokens.json', helpText: 'File path where extracted design tokens (colors, typography) are saved.' },
          { id: 'assetsExportPath', label: 'Assets Export Path', type: 'text', default: '/apps/frontend/public/assets/figma', helpText: 'Directory where exported assets (images, icons) are placed.' },
          { id: 'svgOptimization', label: 'SVG Optimization', type: 'checkbox', default: true, checkboxLabel: 'Optimize SVGs', helpText: 'Optimize SVG files by removing metadata and minifying during export.' },
        ],
      },
      {
        title: 'Atomic Mapping Rules',
        helpText: 'Define how Figma design elements map to code-level constructs.',
        description: 'How Figma elements map to code constructs.',
        fields: [
          { id: 'frameMapping', label: 'Frame Mapping', type: 'text', default: 'Frame -> Page', helpText: 'How Figma frames translate to code. Format: FigmaElement -> CodeConstruct.' },
          { id: 'componentMapping', label: 'Component Mapping', type: 'text', default: 'Component -> Reusable Component', helpText: 'How Figma components translate to reusable code components.' },
          { id: 'autoLayoutMapping', label: 'Auto Layout Mapping', type: 'text', default: 'Auto Layout -> Flexbox / CSS Grid', helpText: 'How Figma auto layout maps to CSS layout. Format: AutoLayout -> CSSLayout.' },
          { id: 'textStyleMapping', label: 'Text Styles Mapping', type: 'text', default: 'Text Styles -> Design Tokens (typography)', helpText: 'How Figma text styles map to typography design tokens.' },
          { id: 'colorStyleMapping', label: 'Color Styles Mapping', type: 'text', default: 'Color Styles -> Design Tokens (colors)', helpText: 'How Figma color styles map to color design tokens.' },
        ],
      },
      {
        title: 'Pages and Frames Mapping',
        helpText: 'Map Figma pages and frames to application routes and breakpoints.',
        fields: [
          { id: 'rootPage', label: 'Root Page to Scaffold', type: 'text', placeholder: 'root-page-name', helpText: 'Name of the top-level Figma page used as the scaffold entry point.' },
          { id: 'framesToPages', label: 'Frames to Pages Mapping', type: 'textarea', placeholder: 'frame-id-or-name -> /route-path\nHome Frame -> /\nDashboard Frame -> /dashboard', rows: 5, helpText: 'Map each Figma frame to a route. Format: one "frame-name -> /route" per line.' },
          { id: 'modalHandling', label: 'Modal / Overlay Handling', type: 'select', options: ['convert to components', 'static markup'], helpText: 'How modals and overlays in Figma are handled during code generation.' },
          { id: 'breakpointMobile', label: 'Breakpoint – Mobile (px)', type: 'number', default: '375', helpText: 'Mobile breakpoint width in pixels for responsive layout generation.' },
          { id: 'breakpointTablet', label: 'Breakpoint – Tablet (px)', type: 'number', default: '768', helpText: 'Tablet breakpoint width in pixels for responsive layout generation.' },
          { id: 'breakpointDesktop', label: 'Breakpoint – Desktop (px)', type: 'number', default: '1280', helpText: 'Desktop breakpoint width in pixels for responsive layout generation.' },
        ],
      },
      {
        title: 'Component Library and Variants',
        helpText: 'Settings for the generated component library, variants, and icon handling.',
        fields: [
          { id: 'componentFolder', label: 'Primary Component Folder', type: 'text', default: '/apps/frontend/src/components/figma', helpText: 'Directory path where generated Figma components are saved.' },
          { id: 'variantHandling', label: 'Variant Handling', type: 'text', default: 'map Figma variants to component props', helpText: 'Strategy for converting Figma component variants to code props.' },
          { id: 'tokenizationRules', label: 'Tokenization Rules', type: 'text', default: 'map Figma text styles and color styles to tokens', helpText: 'Rules for extracting design tokens from Figma text and color styles.' },
          { id: 'iconHandling', label: 'Icon Handling', type: 'text', default: 'export icons as optimized SVGs; place in /apps/frontend/src/icons', helpText: 'How icons are exported and where they are stored in the project.' },
        ],
      },
      {
        title: 'Interaction and Animation Mapping',
        helpText: 'Define how Figma interactions and animations translate to frontend code.',
        fields: [
          { id: 'supportedInteractions', label: 'Supported Interactions', type: 'multiselect', options: ['click', 'hover', 'focus', 'input'], default: ['click', 'hover', 'focus', 'input'], helpText: 'User interaction types to support in generated components.' },
          { id: 'animationMapping', label: 'Animation Mapping', type: 'text', default: 'simple transitions -> CSS transitions; complex -> Framer Motion (optional)', helpText: 'How Figma animations map to CSS transitions or JS animation libraries.' },
          { id: 'microInteractions', label: 'Micro-interactions', type: 'text', default: 'specify for buttons, inputs, toasts', helpText: 'Subtle UI feedback animations for interactive elements like buttons and inputs.' },
        ],
      },
      {
        title: 'Accessibility Mapping',
        helpText: 'Accessibility rules applied during design-to-code conversion.',
        fields: [
          { id: 'contrastChecks', label: 'Text Contrast Checks', type: 'checkbox', default: true, checkboxLabel: 'Enforce WCAG AA', helpText: 'Enforce WCAG AA contrast ratio checks on text and background colors.' },
          { id: 'semanticElements', label: 'Semantic Elements', type: 'checkbox', default: true, checkboxLabel: 'Map headings, buttons, links to semantic HTML', helpText: 'Map Figma layers to semantic HTML elements (headings, buttons, links).' },
          { id: 'altText', label: 'Alt Text for Images', type: 'text', default: 'TODO (designer to provide or auto-generate placeholders)', helpText: 'Alt text strategy for images. Provide manually or auto-generate placeholders.' },
        ],
      },
      {
        title: 'Required Inputs for MCO',
        helpText: 'Essential inputs needed to run the MCO conversion pipeline.',
        fields: [
          { id: 'mcoFileUrl', label: 'Figma File URL (MCO)', type: 'text', placeholder: 'figma-file-url', helpText: 'Figma file URL to use specifically for MCO conversion.' },
          { id: 'mcoPageNames', label: 'Figma Page Names to Convert', type: 'text', placeholder: 'page1; page2', helpText: 'Semicolon-separated list of Figma page names to include in conversion.' },
          { id: 'tokenExportFormat', label: 'Design Tokens Export Format', type: 'select', options: ['JSON', 'SCSS', 'JS'], helpText: 'Output format for exported design tokens (JSON, SCSS, or JS).' },
          { id: 'cssStrategy', label: 'Preferred CSS Strategy', type: 'select', options: ['Tailwind', 'CSS Modules', 'Styled Components'], helpText: 'CSS methodology used in generated components.' },
          { id: 'propMappingRules', label: 'Component Prop Mapping Rules', type: 'text', default: 'variant, size, disabled', helpText: 'Comma-separated list of component props to map from Figma variants.' },
          { id: 'routeMappingTable', label: 'Route Mapping Table', type: 'textarea', placeholder: 'Home Frame -> /\nDashboard Frame -> /dashboard', rows: 4, helpText: 'Map frames to routes for MCO. Format: one "Frame Name -> /route" per line.' },
        ],
      },
    ],
  },

  generateMarkdown(v) {
    const BLANK = '\x00BLANK\x00'
    const or = (val) => (val !== undefined && val !== null && val !== '') ? val : BLANK
    const bool = (val) => val === undefined ? BLANK : (val ? 'true' : 'false')
    const boolText = (val, t, f) => val === undefined ? BLANK : (val ? t : f)
    const arr = (val, sep = '; ') => (!val || !Array.isArray(val) || val.length === 0) ? BLANK : val.join(sep)
    const commentLines = (raw) => raw.split('\n').map(l => l.includes(BLANK) ? `<!-- ${l.replaceAll(BLANK, '')} -->` : l).join('\n')
    const toList = (text, prefix = '  - ') => {
      if (!text) return `${prefix}(none specified)`
      const lines = text.split('\n').filter(l => l.trim())
      return lines.length === 0 ? `${prefix}(none specified)` : lines.map((l) => prefix + '`' + l.trim() + '`').join('\n')
    }

    const framesToPagesList = toList(v.framesToPages)
    const routeMappingList = toList(v.routeMappingTable)

    const raw = `# Figma Specification Template for Figma MCO Conversion

## Figma Project Metadata
- **Figma File URL:** ${or(v.figmaFileUrl)}
- **Figma File ID:** ${or(v.figmaFileId)}
- **Figma Team / Project:** ${or(v.figmaTeam)}
- **Primary Designer Contact:** ${or(v.designerContact)}
- **Figma Access Token:** ${or(v.figmaAccessToken)}

## Figma MCO Conversion Inputs
- **MCO Conversion Enabled:** ${bool(v.mcoEnabled)}
- **MCO Conversion Mode:** ${or(v.mcoMode)}
- **Target Output Format:** ${or(v.targetOutputFormat)}
- **Component Naming Convention:** ${or(v.componentNaming)}
- **Atomic Mapping Rules:**
  - **${or(v.frameMapping)}**
  - **${or(v.componentMapping)}**
  - **${or(v.autoLayoutMapping)}**
  - **${or(v.textStyleMapping)}**
  - **${or(v.colorStyleMapping)}**
- **Design Tokens Export Path:** \`${or(v.tokensExportPath)}\`
- **Assets Export Path:** \`${or(v.assetsExportPath)}\`
- **SVG Optimization:** ${bool(v.svgOptimization)}

## Pages and Frames Mapping
- **Root Page to Scaffold:** ${or(v.rootPage)}
- **Frames to Pages Mapping:**
${framesToPagesList}
- **Modal / Overlay Handling:** ${or(v.modalHandling)}
- **Responsive Breakpoints:** mobile: ${or(v.breakpointMobile)}px; tablet: ${or(v.breakpointTablet)}px; desktop: ${or(v.breakpointDesktop)}px

## Component Library and Variants
- **Primary Component Folder:** \`${or(v.componentFolder)}\`
- **Variant Handling:** ${or(v.variantHandling)}
- **Tokenization Rules:** ${or(v.tokenizationRules)}
- **Icon Handling:** ${or(v.iconHandling)}

## Interaction and Animation Mapping
- **Supported Interactions:** ${arr(v.supportedInteractions)}
- **Animation Mapping:** ${or(v.animationMapping)}
- **Micro-interactions:** ${or(v.microInteractions)}

## Accessibility Mapping
- **Text Contrast Checks:** ${boolText(v.contrastChecks, 'enforce WCAG AA', 'not enforced')}
- **Semantic Elements:** ${boolText(v.semanticElements, 'map headings, buttons, links to semantic HTML', 'not configured')}
- **Alt Text for Images:** ${or(v.altText)}

## Figma MCO Conversion Workflow
1. **Authenticate:** use Figma Access Token from secrets manager.
2. **Export Tokens:** export color and typography tokens to \`design-tokens\` path.
3. **Export Components:** export components and variants as JSON + SVG assets.
4. **Map Pages:** convert frames to route templates and scaffold pages.
5. **Generate Components:** create reusable components with props for variants.
6. **Wire API Placeholders:** insert \`VITE_API_BASE_URL\` placeholders for dynamic data.
7. **Create Storybook Stories:** auto-generate stories for each component if Storybook enabled.
8. **Run Lint and Format:** ensure generated code follows project lint rules.

## Required Inputs for MCO
- **Figma File URL:** ${or(v.mcoFileUrl)}
- **Figma Page Names to Convert:** \`${or(v.mcoPageNames)}\`
- **Design Tokens Export Format:** ${or(v.tokenExportFormat)}
- **Preferred CSS Strategy:** ${or(v.cssStrategy)}
- **Component Prop Mapping Rules:** ${or(v.propMappingRules)}
- **Route Mapping Table:**
${routeMappingList}

## Post-Conversion Tasks
- **Manual QA Checklist:** visual diff; accessibility checks; responsive checks
- **Refactor Plan:** convert generated components into shared UI library if needed
- **Performance Optimization:** tree-shake icons; lazy-load heavy components
- **Commit Strategy:** generated code in feature branch; open PR for review
`
    return commentLines(raw)
  },
}
