import type { SpecificityScore, CSSConflict, ConflictResolution } from '../types'

/**
 * CSS Specificity Calculator
 * Calculates specificity scores according to CSS specification
 */
export class SpecificityCalculator {
  /**
   * Calculate specificity score for a CSS selector
   */
  static calculateSpecificity(selector: string): SpecificityScore {
    // Clean the selector
    const cleanSelector = this.cleanSelector(selector)

    // Check for !important
    const important = selector.includes('!important')

    // Initialize counters
    let inline = 0
    let ids = 0
    let classes = 0
    let elements = 0

    // Count inline styles (style attribute)
    if (selector.includes('style=') || selector === 'inline') {
      inline = 1
    }

    // Count IDs (#id) - improved regex to handle edge cases
    const idMatches = cleanSelector.match(/#(?![\d])[\w-]+/g)
    ids = idMatches ? idMatches.length : 0

    // Count classes (.class), attributes ([attr]), and pseudo-classes (:hover)
    const classMatches = cleanSelector.match(/\.(?![\d])[\w-]+/g)
    const attrMatches = cleanSelector.match(/\[[^\]]*\]/g)
    // Improved pseudo-class matching to exclude pseudo-elements
    const pseudoClassMatches = cleanSelector.match(/:(?!:)(?:hover|focus|active|visited|link|first-child|last-child|nth-child|nth-of-type|not|is|where|has)(?:\([^)]*\))?/g)

    classes = (classMatches ? classMatches.length : 0) +
      (attrMatches ? attrMatches.length : 0) +
      (pseudoClassMatches ? pseudoClassMatches.length : 0)

    // Count elements and pseudo-elements - improved parsing
    const elementMatches = this.parseElementSelectors(cleanSelector)
    const pseudoElementMatches = cleanSelector.match(/::[\w-]+/g)

    elements = elementMatches.length + (pseudoElementMatches ? pseudoElementMatches.length : 0)

    // Calculate total specificity
    const total = (inline * 1000) + (ids * 100) + (classes * 10) + elements

    return {
      inline,
      ids,
      classes,
      elements,
      total,
      important
    }
  }

  /**
   * Parse element selectors more accurately
   */
  private static parseElementSelectors(selector: string): string[] {
    const elements: string[] = []

    // Remove classes, IDs, attributes, and pseudo-classes to isolate elements
    const cleanedSelector = selector
      .replace(/#[\w-]+/g, '') // Remove IDs
      .replace(/\.[\w-]+/g, '') // Remove classes
      .replace(/\[[^\]]*\]/g, '') // Remove attributes
      .replace(/:(?!:)[\w-]+(?:\([^)]*\))?/g, '') // Remove pseudo-classes
      .replace(/::[\w-]+/g, '') // Remove pseudo-elements

    // Split by combinators and filter out empty strings
    const parts = cleanedSelector.split(/[\s>+~]+/).filter(part => part.trim())

    // Match valid element names
    for (const part of parts) {
      const elementMatch = part.match(/^([a-zA-Z][\w-]*)/)
      if (elementMatch) {
        elements.push(elementMatch[1])
      }
    }

    return elements
  }

  /**
   * Detect specificity conflicts between multiple selectors
   */
  static detectSpecificityConflicts(
    element: HTMLElement,
    appliedRules: CSSRule[]
  ): CSSConflict[] {
    const conflicts: CSSConflict[] = []
    const ruleScores: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }> = []

    // Calculate specificity for each rule
    for (const rule of appliedRules) {
      if (rule instanceof CSSStyleRule) {
        const selectors = rule.selectorText.split(',').map(s => s.trim())

        for (const selector of selectors) {
          const score = this.calculateSpecificity(selector)
          ruleScores.push({ rule, score, selector })
        }
      }
    }

    // Group rules by property to find conflicts
    const propertyGroups = this.groupRulesByProperty(ruleScores)

    propertyGroups.forEach((rules, property) => {
      if (rules.length > 1) {
        const conflict = this.analyzePropertyConflict(element, property, rules)
        if (conflict) {
          conflicts.push(conflict)
        }
      }
    })

    return conflicts
  }

  /**
   * Group rules by CSS property
   */
  private static groupRulesByProperty(
    ruleScores: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>
  ): Map<string, Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>> {
    const groups = new Map()

    for (const ruleScore of ruleScores) {
      if (ruleScore.rule instanceof CSSStyleRule) {
        const style = ruleScore.rule.style

        for (let i = 0; i < style.length; i++) {
          const property = style.item(i)

          if (!groups.has(property)) {
            groups.set(property, [])
          }
          groups.get(property).push(ruleScore)
        }
      }
    }

    return groups
  }

  /**
   * Analyze conflicts for a specific property
   */
  private static analyzePropertyConflict(
    element: HTMLElement,
    property: string,
    rules: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>
  ): CSSConflict | null {
    // Sort by specificity (highest first)
    const sortedRules = rules.sort((a, b) => this.compareSpecificity(b.score, a.score))

    // Check for specificity wars
    const hasSpecificityWar = sortedRules.some(r => this.hasSpecificityWar(r.score))

    // Check for !important overuse
    const importantCount = sortedRules.filter(r => r.score.important).length
    const hasImportantOveruse = importantCount > 1

    if (hasSpecificityWar || hasImportantOveruse) {
      const conflictType = hasImportantOveruse ? 'important' : 'specificity'

      return {
        type: conflictType,
        severity: this.calculateConflictSeverity(sortedRules),
        element,
        conflictingRules: sortedRules.map(r => r.rule),
        resolution: this.generateConflictResolution(property, sortedRules),
        impact: this.describeConflictImpact(property, conflictType, sortedRules)
      }
    }

    return null
  }

  /**
   * Calculate conflict severity
   */
  private static calculateConflictSeverity(
    rules: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>
  ): 'low' | 'medium' | 'high' | 'critical' {
    const maxSpecificity = Math.max(...rules.map(r => r.score.total))
    const importantCount = rules.filter(r => r.score.important).length

    if (importantCount > 2 || maxSpecificity > 300) return 'critical'
    if (importantCount > 1 || maxSpecificity > 200) return 'high'
    if (maxSpecificity > 100) return 'medium'
    return 'low'
  }

  /**
   * Generate conflict resolution suggestions
   */
  private static generateConflictResolution(
    property: string,
    rules: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>
  ): ConflictResolution[] {
    const resolutions: ConflictResolution[] = []

    // Suggest removing !important
    const importantRules = rules.filter(r => r.score.important)
    if (importantRules.length > 0) {
      resolutions.push({
        id: `remove_important_${Date.now()}`,
        type: 'css_change',
        description: 'Remove !important declarations and restructure CSS cascade',
        changes: importantRules.map(rule => ({
          type: 'modify',
          target: 'css_property',
          path: `${rule.selector} { ${property} }`,
          oldValue: 'with !important',
          newValue: 'without !important',
          reason: 'Reduce specificity conflicts'
        })),
        confidence: 0.8,
        riskLevel: 'medium',
        autoApplicable: false,
        rollbackable: true
      })
    }

    // Suggest specificity reduction
    const highSpecificityRules = rules.filter(r => r.score.total > 100)
    if (highSpecificityRules.length > 0) {
      resolutions.push({
        id: `reduce_specificity_${Date.now()}`,
        type: 'css_change',
        description: 'Reduce selector specificity by using classes instead of IDs',
        changes: highSpecificityRules.map(rule => ({
          type: 'modify',
          target: 'css_class',
          path: rule.selector,
          oldValue: 'high specificity selector',
          newValue: 'lower specificity selector',
          reason: 'Improve maintainability and reduce conflicts'
        })),
        confidence: 0.7,
        riskLevel: 'low',
        autoApplicable: false,
        rollbackable: true
      })
    }

    return resolutions
  }

  /**
   * Describe the impact of a conflict
   */
  private static describeConflictImpact(
    property: string,
    conflictType: string,
    rules: Array<{ rule: CSSRule; score: SpecificityScore; selector: string }>
  ): string {
    const ruleCount = rules.length
    const maxSpecificity = Math.max(...rules.map(r => r.score.total))

    if (conflictType === 'important') {
      return `Multiple !important declarations for ${property} make styles unpredictable and hard to override`
    }

    return `${ruleCount} rules compete for ${property} with max specificity ${maxSpecificity}, making maintenance difficult`
  }

  /**
   * Compare two specificity scores
   * Returns: 1 if a > b, -1 if a < b, 0 if equal
   */
  static compareSpecificity(a: SpecificityScore, b: SpecificityScore): number {
    // !important always wins
    if (a.important && !b.important) return 1
    if (!a.important && b.important) return -1

    // Compare by specificity components
    if (a.inline !== b.inline) return a.inline - b.inline
    if (a.ids !== b.ids) return a.ids - b.ids
    if (a.classes !== b.classes) return a.classes - b.classes
    if (a.elements !== b.elements) return a.elements - b.elements

    return 0 // Equal specificity
  }

  /**
   * Check if selector has specificity war (overly high specificity)
   */
  static hasSpecificityWar(score: SpecificityScore): boolean {
    // Consider it a specificity war if:
    // - Multiple IDs are used
    // - Very high class count with IDs
    // - Excessive use of !important
    return score.ids > 1 ||
      (score.ids > 0 && score.classes > 5) ||
      (score.important && score.total > 100)
  }

  /**
   * Suggest specificity optimization
   */
  static suggestOptimization(selector: string, score: SpecificityScore): string[] {
    const suggestions: string[] = []

    if (score.important) {
      suggestions.push('Avoid using !important - restructure CSS cascade instead')
    }

    if (score.ids > 1) {
      suggestions.push('Reduce ID selectors - use classes for styling')
    }

    if (score.classes > 5) {
      suggestions.push('Simplify selector - too many classes increase specificity')
    }

    if (score.total > 200) {
      suggestions.push('Overly specific selector - consider using CSS custom properties or utility classes')
    }

    return suggestions
  }

  /**
   * Clean selector for parsing (remove pseudo-elements, etc.)
   */
  private static cleanSelector(selector: string): string {
    return selector
      .replace(/!important/g, '') // Remove !important
      .replace(/\/\*.*?\*\//g, '') // Remove comments
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim()
  }

  /**
   * Get specificity as readable string
   */
  static formatSpecificity(score: SpecificityScore): string {
    const parts = [score.inline, score.ids, score.classes, score.elements]
    const formatted = parts.join(',')
    return score.important ? `${formatted} !important` : formatted
  }
}