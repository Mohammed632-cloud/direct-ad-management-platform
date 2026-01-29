import { logger } from '../../utils/logger'

import type { CascadeIssue, SpecificityScore, ConflictResolution } from '../types'
import { SpecificityCalculator } from './SpecificityCalculator'

/**
 * CSS Rule Source Information
 */
interface RuleSource {
  type: 'inline' | 'stylesheet' | 'computed'
  stylesheet?: CSSStyleSheet
  index?: number
  href?: string
  media?: string
}

/**
 * Enhanced CSS Rule with Source Tracking
 */
interface EnhancedCSSRule {
  rule: CSSStyleRule
  source: RuleSource
  specificity: SpecificityScore
  value: string
  important: boolean
  order: number
}

/**
 * CSS Cascade Analyzer
 * Analyzes CSS cascade order and identifies conflicts with enhanced source tracking
 */
export class CascadeAnalyzer {
  /**
   * Analyze cascade issues for an element
   */
  static analyzeCascade(element: HTMLElement): CascadeIssue[] {
    const issues: CascadeIssue[] = []
    const computedStyle = window.getComputedStyle(element)
    
    // Get all applicable CSS rules for this element
    const applicableRules = this.getApplicableRules(element)
    
    // Group rules by property
    const rulesByProperty = this.groupRulesByProperty(applicableRules)
    
    // Analyze each property for cascade issues
    for (const [property, rules] of rulesByProperty.entries()) {
      const propertyIssues = this.analyzePropertyCascade(property, rules, element)
      issues.push(...propertyIssues)
    }
    
    return issues
  }
  
  /**
   * Get all CSS rules that apply to an element with enhanced source tracking
   */
  private static getApplicableRules(element: HTMLElement): EnhancedCSSRule[] {
    const rules: EnhancedCSSRule[] = []
    let globalOrder = 0
    
    // Get all stylesheets with source tracking
    for (let sheetIndex = 0; sheetIndex < document.styleSheets.length; sheetIndex++) {
      const stylesheet = document.styleSheets[sheetIndex]
      if (!stylesheet) continue
      
      try {
        if (stylesheet.cssRules) {
          for (let ruleIndex = 0; ruleIndex < stylesheet.cssRules.length; ruleIndex++) {
            const rule = stylesheet.cssRules[ruleIndex]
            
            if (rule instanceof CSSStyleRule) {
              // Check if rule applies to element
              try {
                if (element.matches(rule.selectorText)) {
                  const source: RuleSource = {
                    type: 'stylesheet',
                    stylesheet,
                    index: ruleIndex,
                    href: stylesheet.href || 'inline-stylesheet',
                    media: stylesheet.media.mediaText || 'all'
                  }
                  
                  const specificity = SpecificityCalculator.calculateSpecificity(rule.selectorText)
                  
                  rules.push({
                    rule,
                    source,
                    specificity,
                    value: '', // Will be set per property
                    important: false, // Will be set per property
                    order: globalOrder++
                  })
                }
              } catch (selectorError) {
                // Invalid selector - skip
                logger.warn('Invalid selector:', rule.selectorText, selectorError)
              }
            }
          }
        }
      } catch (e) {
        // Cross-origin stylesheet - skip
        logger.warn('Cannot access stylesheet rules:', stylesheet.href, e)
      }
    }
    
    // Add inline styles with highest priority
    if (element.style.length > 0) {
      // Create a virtual rule for inline styles
      const inlineRule = {
        selectorText: '[style]',
        style: element.style,
        type: CSSRule.STYLE_RULE
      } as CSSStyleRule
      
      const source: RuleSource = {
        type: 'inline'
      }
      
      const specificity = SpecificityCalculator.calculateSpecificity('inline')
      
      rules.push({
        rule: inlineRule,
        source,
        specificity,
        value: '', // Will be set per property
        important: false, // Will be set per property
        order: globalOrder++
      })
    }
    
    return rules
  }
  
  /**
   * Group enhanced rules by CSS property
   */
  private static groupRulesByProperty(rules: EnhancedCSSRule[]): Map<string, EnhancedCSSRule[]> {
    const rulesByProperty = new Map<string, EnhancedCSSRule[]>()
    
    for (const enhancedRule of rules) {
      const rule = enhancedRule.rule
      
      // Get all properties in this rule
      for (let i = 0; i < rule.style.length; i++) {
        const property = rule.style.item(i)
        const value = rule.style.getPropertyValue(property)
        const important = rule.style.getPropertyPriority(property) === 'important'
        
        // Create a copy with property-specific values
        const propertyRule: EnhancedCSSRule = {
          ...enhancedRule,
          value,
          important
        }
        
        if (!rulesByProperty.has(property)) {
          rulesByProperty.set(property, [])
        }
        rulesByProperty.get(property)!.push(propertyRule)
      }
    }
    
    return rulesByProperty
  }
  
  /**
   * Analyze cascade for a specific property with enhanced conflict detection
   */
  private static analyzePropertyCascade(
    property: string, 
    rules: EnhancedCSSRule[], 
    element: HTMLElement
  ): CascadeIssue[] {
    const issues: CascadeIssue[] = []
    
    if (rules.length <= 1) return issues
    
    // Sort by cascade order (importance, specificity, then source order)
    const sortedRules = this.sortByCascadeOrder(rules)
    
    // Check for specificity wars
    const hasSpecificityWar = sortedRules.some(rule => 
      SpecificityCalculator.hasSpecificityWar(rule.specificity)
    )
    
    if (hasSpecificityWar) {
      issues.push({
        type: 'specificity_war',
        element,
        conflictingRules: sortedRules.map(r => r.rule),
        recommendation: this.generateSpecificityWarRecommendation(sortedRules, property)
      })
    }
    
    // Check for !important overuse
    const importantRules = sortedRules.filter(r => r.important)
    if (importantRules.length > 1) {
      issues.push({
        type: 'important_overuse',
        element,
        conflictingRules: importantRules.map(r => r.rule),
        recommendation: this.generateImportantOveruseRecommendation(importantRules, property)
      })
    }
    
    // Check for source order issues with proper tracking
    const sourceOrderIssue = this.detectSourceOrderIssue(sortedRules)
    if (sourceOrderIssue) {
      issues.push({
        type: 'source_order',
        element,
        conflictingRules: sourceOrderIssue.conflictingRules.map(r => r.rule),
        recommendation: this.generateSourceOrderRecommendation(sourceOrderIssue, property)
      })
    }
    
    return issues
  }
  
  /**
   * Sort rules by CSS cascade order
   */
  private static sortByCascadeOrder(rules: EnhancedCSSRule[]): EnhancedCSSRule[] {
    return rules.sort((a, b) => {
      // 1. !important declarations win
      if (a.important && !b.important) return -1
      if (!a.important && b.important) return 1
      
      // 2. Specificity comparison
      const specificityComparison = SpecificityCalculator.compareSpecificity(
        a.specificity, 
        b.specificity
      )
      if (specificityComparison !== 0) return -specificityComparison // Reverse for descending order
      
      // 3. Source order (later rules win)
      return b.order - a.order
    })
  }
  
  /**
   * Generate detailed recommendation for specificity wars
   */
  private static generateSpecificityWarRecommendation(
    rules: EnhancedCSSRule[], 
    property: string
  ): string {
    const maxSpecificity = Math.max(...rules.map(r => r.specificity.total))
    const highSpecificityRules = rules.filter(r => r.specificity.total > 100)
    
    let recommendation = `High specificity conflict detected for ${property} (max: ${maxSpecificity}). `
    
    if (highSpecificityRules.some(r => r.specificity.ids > 1)) {
      recommendation += 'Reduce ID selectors - use classes instead. '
    }
    
    if (highSpecificityRules.some(r => r.specificity.classes > 3)) {
      recommendation += 'Simplify selector chains - avoid deep nesting. '
    }
    
    recommendation += 'Consider using CSS custom properties or utility classes for better maintainability.'
    
    return recommendation
  }
  
  /**
   * Generate detailed recommendation for !important overuse
   */
  private static generateImportantOveruseRecommendation(
    rules: EnhancedCSSRule[], 
    property: string
  ): string {
    const sources = rules.map(r => r.source.type).join(', ')
    
    return `Multiple !important declarations for ${property} from sources: ${sources}. ` +
           'Remove !important and restructure CSS cascade order. ' +
           'Use more specific selectors or reorganize stylesheet order instead.'
  }
  
  /**
   * Generate detailed recommendation for source order issues
   */
  private static generateSourceOrderRecommendation(
    issue: { conflictingRules: EnhancedCSSRule[]; reason: string }, 
    property: string
  ): string {
    const sources = issue.conflictingRules.map(r => 
      r.source.href || r.source.type
    ).join(' → ')
    
    return `Source order conflict for ${property}: ${sources}. ${issue.reason} ` +
           'Reorganize stylesheets or increase specificity of intended winning rule.'
  }
  
  /**
   * Detect source order issues with detailed analysis
   */
  private static detectSourceOrderIssue(
    rules: EnhancedCSSRule[]
  ): { conflictingRules: EnhancedCSSRule[]; reason: string } | null {
    // Group rules by specificity
    const specificityGroups = new Map<string, EnhancedCSSRule[]>()
    
    for (const rule of rules) {
      const key = SpecificityCalculator.formatSpecificity(rule.specificity)
      if (!specificityGroups.has(key)) {
        specificityGroups.set(key, [])
      }
      specificityGroups.get(key)!.push(rule)
    }
    
    // Check each specificity group for source order conflicts
    for (const [specificityKey, group] of specificityGroups) {
      if (group.length > 1) {
        // Sort by source order
        const sortedByOrder = group.sort((a, b) => a.order - b.order)
        
        // Check for different values with same specificity
        const values = sortedByOrder.map(r => r.value)
        const uniqueValues = new Set(values)
        
        if (uniqueValues.size > 1) {
          // Find the actual conflict
          const winningRule = sortedByOrder[sortedByOrder.length - 1] // Last in source order
          const conflictingRules = sortedByOrder.filter(r => r.value !== winningRule.value)
          
          if (conflictingRules.length > 0) {
            let reason = `Rules with same specificity (${specificityKey}) have different values. `
            
            // Analyze the type of conflict
            if (conflictingRules.some(r => r.source.type === 'inline')) {
              reason += 'Inline styles are overriding stylesheet rules.'
            } else if (conflictingRules.length > 1) {
              const stylesheets = conflictingRules.map(r => r.source.href).filter(Boolean)
              if (stylesheets.length > 1) {
                reason += `Multiple stylesheets (${stylesheets.join(', ')}) define conflicting values.`
              } else {
                reason += 'Rules in same stylesheet have conflicting values - check rule order.'
              }
            }
            
            if (winningRule) {
              return {
                conflictingRules: [...conflictingRules, winningRule],
                reason
              }
            }
          }
        }
      }
    }
    
    return null
  }
  
  /**
   * Get cascade chain for a property
   */
  static getCascadeChain(element: HTMLElement, property: string): {
    rule: CSSStyleRule
    specificity: SpecificityScore
    value: string
    wins: boolean
  }[] {
    const rules = this.getApplicableRules(element)
    const propertyRules = rules.filter(rule => 
      rule.rule instanceof CSSStyleRule && 
      rule.rule.style.getPropertyValue(property)
    )
    
    const computedValue = window.getComputedStyle(element).getPropertyValue(property)
    
    return propertyRules.map(enhancedRule => {
      const rule = enhancedRule.rule
      const specificity = SpecificityCalculator.calculateSpecificity(rule.selectorText)
      const value = rule.style.getPropertyValue(property)
      
      return {
        rule,
        specificity,
        value,
        wins: value === computedValue
      }
    }).sort((a, b) => 
      SpecificityCalculator.compareSpecificity(b.specificity, a.specificity)
    )
  }
  
  /**
   * Generate comprehensive conflict resolution suggestions
   */
  static generateConflictResolutions(issues: CascadeIssue[]): ConflictResolution[] {
    const resolutions: ConflictResolution[] = []
    
    for (const issue of issues) {
      switch (issue.type) {
        case 'specificity_war':
          resolutions.push(...this.generateSpecificityWarResolutions(issue))
          break
          
        case 'important_overuse':
          resolutions.push(...this.generateImportantOveruseResolutions(issue))
          break
          
        case 'source_order':
          resolutions.push(...this.generateSourceOrderResolutions(issue))
          break
      }
    }
    
    return resolutions
  }
  
  /**
   * Generate resolutions for specificity wars
   */
  private static generateSpecificityWarResolutions(issue: CascadeIssue): ConflictResolution[] {
    const resolutions: ConflictResolution[] = []
    
    // Resolution 1: Reduce selector specificity
    resolutions.push({
      id: `reduce_specificity_${Date.now()}`,
      type: 'css_change',
      description: 'Reduce selector specificity by using classes instead of IDs',
      changes: issue.conflictingRules.map(rule => ({
        type: 'modify',
        target: 'css_class',
        path: (rule as any).rule?.selectorText || 'unknown',
        oldValue: 'high specificity selector',
        newValue: 'lower specificity class-based selector',
        reason: 'Reduce specificity conflicts and improve maintainability'
      })),
      confidence: 0.8,
      riskLevel: 'medium',
      autoApplicable: false,
      rollbackable: true
    })
    
    // Resolution 2: Use CSS custom properties
    resolutions.push({
      id: `use_custom_properties_${Date.now()}`,
      type: 'css_change',
      description: 'Replace conflicting values with CSS custom properties',
      changes: [{
        type: 'add',
        target: 'css_property',
        path: ':root',
        oldValue: undefined,
        newValue: 'CSS custom property definition',
        reason: 'Centralize value management and reduce specificity conflicts'
      }],
      confidence: 0.7,
      riskLevel: 'low',
      autoApplicable: false,
      rollbackable: true
    })
    
    return resolutions
  }
  
  /**
   * Generate resolutions for !important overuse
   */
  private static generateImportantOveruseResolutions(issue: CascadeIssue): ConflictResolution[] {
    const resolutions: ConflictResolution[] = []
    
    // Resolution 1: Remove !important and restructure cascade
    resolutions.push({
      id: `remove_important_${Date.now()}`,
      type: 'css_change',
      description: 'Remove !important declarations and restructure CSS cascade order',
      changes: issue.conflictingRules.map(rule => ({
        type: 'modify',
        target: 'css_property',
        path: (rule as any).rule?.selectorText || 'unknown',
        oldValue: 'property: value !important',
        newValue: 'property: value',
        reason: 'Eliminate !important conflicts and restore natural cascade'
      })),
      confidence: 0.9,
      riskLevel: 'medium',
      autoApplicable: false,
      rollbackable: true
    })
    
    // Resolution 2: Increase specificity instead of using !important
    resolutions.push({
      id: `increase_specificity_${Date.now()}`,
      type: 'css_change',
      description: 'Increase selector specificity instead of using !important',
      changes: [{
        type: 'modify',
        target: 'css_class',
        path: 'selector',
        oldValue: '.class !important',
        newValue: '.parent .class',
        reason: 'Use natural cascade instead of !important'
      }],
      confidence: 0.7,
      riskLevel: 'low',
      autoApplicable: false,
      rollbackable: true
    })
    
    return resolutions
  }
  
  /**
   * Generate resolutions for source order issues
   */
  private static generateSourceOrderResolutions(issue: CascadeIssue): ConflictResolution[] {
    const resolutions: ConflictResolution[] = []
    
    // Resolution 1: Reorganize stylesheet order
    resolutions.push({
      id: `reorganize_stylesheets_${Date.now()}`,
      type: 'structure_change',
      description: 'Reorganize stylesheet loading order to fix cascade conflicts',
      changes: [{
        type: 'modify',
        target: 'component',
        path: 'stylesheet order',
        oldValue: 'current order',
        newValue: 'optimized order',
        reason: 'Ensure proper cascade order for conflicting rules'
      }],
      confidence: 0.8,
      riskLevel: 'medium',
      autoApplicable: false,
      rollbackable: true
    })
    
    // Resolution 2: Increase specificity of intended winning rule
    resolutions.push({
      id: `increase_winner_specificity_${Date.now()}`,
      type: 'css_change',
      description: 'Increase specificity of the intended winning rule',
      changes: [{
        type: 'modify',
        target: 'css_class',
        path: 'winning selector',
        oldValue: 'current selector',
        newValue: 'more specific selector',
        reason: 'Ensure intended rule wins without relying on source order'
      }],
      confidence: 0.7,
      riskLevel: 'low',
      autoApplicable: false,
      rollbackable: true
    })
    
    return resolutions
  }
  
  /**
   * Suggest cascade optimization (legacy method for backward compatibility)
   */
  static suggestCascadeOptimization(issues: CascadeIssue[]): string[] {
    const suggestions: string[] = []
    
    for (const issue of issues) {
      switch (issue.type) {
        case 'specificity_war':
          suggestions.push('Use CSS custom properties or utility classes to reduce specificity')
          suggestions.push('Refactor selectors to use single classes instead of complex chains')
          break
          
        case 'important_overuse':
          suggestions.push('Remove !important declarations and fix cascade order')
          suggestions.push('Use more specific selectors instead of !important')
          break
          
        case 'source_order':
          suggestions.push('Reorganize CSS files to ensure proper cascade order')
          suggestions.push('Move more specific rules after general ones')
          break
      }
    }
    
    return [...new Set(suggestions)] // Remove duplicates
  }
  
  /**
   * Track CSS rule sources for better conflict analysis
   */
  static trackRuleSources(): Map<CSSRule, RuleSource> {
    const ruleSourceMap = new Map<CSSRule, RuleSource>()
    
    for (let sheetIndex = 0; sheetIndex < document.styleSheets.length; sheetIndex++) {
      const stylesheet = document.styleSheets[sheetIndex]
      if (!stylesheet) continue
      
      try {
        if (stylesheet.cssRules) {
          for (let ruleIndex = 0; ruleIndex < stylesheet.cssRules.length; ruleIndex++) {
            const rule = stylesheet.cssRules[ruleIndex]
            if (!rule) continue
            
            const source: RuleSource = {
              type: 'stylesheet',
              stylesheet,
              index: ruleIndex,
              href: stylesheet.href || 'inline-stylesheet',
              media: stylesheet.media.mediaText || 'all'
            }
            
            ruleSourceMap.set(rule, source)
          }
        }
      } catch (e) {
        // Cross-origin stylesheet - skip
        logger.warn('Cannot access stylesheet rules:', stylesheet.href, e)
      }
    }
    
    return ruleSourceMap
  }
}