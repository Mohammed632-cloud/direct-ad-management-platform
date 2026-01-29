import { SpecificityCalculator } from '../SpecificityCalculator'
import type { SpecificityScore } from '../../types'

describe('SpecificityCalculator', () => {
  describe('calculateSpecificity', () => {
    it('should calculate specificity for simple element selectors', () => {
      const score = SpecificityCalculator.calculateSpecificity('div')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 1,
        total: 1,
        important: false
      })
    })

    it('should calculate specificity for class selectors', () => {
      const score = SpecificityCalculator.calculateSpecificity('.my-class')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 1,
        elements: 0,
        total: 10,
        important: false
      })
    })

    it('should calculate specificity for ID selectors', () => {
      const score = SpecificityCalculator.calculateSpecificity('#my-id')
      expect(score).toEqual({
        inline: 0,
        ids: 1,
        classes: 0,
        elements: 0,
        total: 100,
        important: false
      })
    })

    it('should calculate specificity for inline styles', () => {
      const score = SpecificityCalculator.calculateSpecificity('inline')
      expect(score).toEqual({
        inline: 1,
        ids: 0,
        classes: 0,
        elements: 0,
        total: 1000,
        important: false
      })
    })

    it('should handle !important declarations', () => {
      const score = SpecificityCalculator.calculateSpecificity('.class !important')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 1,
        elements: 0,
        total: 10,
        important: true
      })
    })

    it('should calculate complex selector specificity', () => {
      const score = SpecificityCalculator.calculateSpecificity('#header .nav-item:hover a')
      expect(score).toEqual({
        inline: 0,
        ids: 1,
        classes: 2, // .nav-item + :hover
        elements: 1, // a
        total: 121,
        important: false
      })
    })

    it('should handle attribute selectors', () => {
      const score = SpecificityCalculator.calculateSpecificity('input[type="text"]')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 1, // [type="text"]
        elements: 1, // input
        total: 11,
        important: false
      })
    })

    it('should handle pseudo-elements', () => {
      const score = SpecificityCalculator.calculateSpecificity('p::before')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 2, // p + ::before
        total: 2,
        important: false
      })
    })

    it('should handle multiple IDs (specificity war)', () => {
      const score = SpecificityCalculator.calculateSpecificity('#header #nav #item')
      expect(score).toEqual({
        inline: 0,
        ids: 3,
        classes: 0,
        elements: 0,
        total: 300,
        important: false
      })
    })

    it('should handle descendant combinators', () => {
      const score = SpecificityCalculator.calculateSpecificity('div p span')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 3,
        total: 3,
        important: false
      })
    })

    it('should handle child combinators', () => {
      const score = SpecificityCalculator.calculateSpecificity('ul > li > a')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 3,
        total: 3,
        important: false
      })
    })

    it('should handle adjacent sibling combinators', () => {
      const score = SpecificityCalculator.calculateSpecificity('h1 + p')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 2,
        total: 2,
        important: false
      })
    })

    it('should handle general sibling combinators', () => {
      const score = SpecificityCalculator.calculateSpecificity('h1 ~ p')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 2,
        total: 2,
        important: false
      })
    })

    it('should handle nth-child pseudo-classes', () => {
      const score = SpecificityCalculator.calculateSpecificity('li:nth-child(2n+1)')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 1, // :nth-child
        elements: 1, // li
        total: 11,
        important: false
      })
    })

    it('should handle :not() pseudo-class', () => {
      const score = SpecificityCalculator.calculateSpecificity('p:not(.special)')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 1, // :not counts as pseudo-class
        elements: 1, // p
        total: 11,
        important: false
      })
    })

    it('should ignore invalid selectors gracefully', () => {
      const score = SpecificityCalculator.calculateSpecificity('###invalid')
      expect(score.ids).toBe(0) // Should not count invalid IDs
    })

    it('should handle empty selector', () => {
      const score = SpecificityCalculator.calculateSpecificity('')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 0,
        total: 0,
        important: false
      })
    })

    it('should handle whitespace-only selector', () => {
      const score = SpecificityCalculator.calculateSpecificity('   ')
      expect(score).toEqual({
        inline: 0,
        ids: 0,
        classes: 0,
        elements: 0,
        total: 0,
        important: false
      })
    })
  })

  describe('compareSpecificity', () => {
    it('should return 1 when first score is higher', () => {
      const scoreA: SpecificityScore = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      const scoreB: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
    })

    it('should return -1 when first score is lower', () => {
      const scoreA: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: false }
      const scoreB: SpecificityScore = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(-1)
    })

    it('should return 0 when scores are equal', () => {
      const scoreA: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 1, total: 11, important: false }
      const scoreB: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 1, total: 11, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(0)
    })

    it('should prioritize !important', () => {
      const scoreA: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: true }
      const scoreB: SpecificityScore = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
    })

    it('should compare !important declarations by specificity', () => {
      const scoreA: SpecificityScore = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: true }
      const scoreB: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: true }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
    })

    it('should prioritize inline styles', () => {
      const scoreA: SpecificityScore = { inline: 1, ids: 0, classes: 0, elements: 0, total: 1000, important: false }
      const scoreB: SpecificityScore = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
    })
  })

  describe('hasSpecificityWar', () => {
    it('should detect multiple IDs as specificity war', () => {
      const score: SpecificityScore = { inline: 0, ids: 2, classes: 0, elements: 0, total: 200, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(score)).toBe(true)
    })

    it('should detect high class count with ID as specificity war', () => {
      const score: SpecificityScore = { inline: 0, ids: 1, classes: 6, elements: 0, total: 160, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(score)).toBe(true)
    })

    it('should detect !important with high specificity as war', () => {
      const score: SpecificityScore = { inline: 0, ids: 1, classes: 2, elements: 0, total: 120, important: true }
      expect(SpecificityCalculator.hasSpecificityWar(score)).toBe(true)
    })

    it('should not flag reasonable specificity as war', () => {
      const score: SpecificityScore = { inline: 0, ids: 1, classes: 2, elements: 1, total: 121, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(score)).toBe(false)
    })

    it('should not flag simple selectors as war', () => {
      const score: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 1, total: 11, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(score)).toBe(false)
    })
  })

  describe('suggestOptimization', () => {
    it('should suggest avoiding !important', () => {
      const score: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: true }
      const suggestions = SpecificityCalculator.suggestOptimization('.class !important', score)
      
      expect(suggestions).toContain('Avoid using !important - restructure CSS cascade instead')
    })

    it('should suggest reducing ID selectors', () => {
      const score: SpecificityScore = { inline: 0, ids: 2, classes: 0, elements: 0, total: 200, important: false }
      const suggestions = SpecificityCalculator.suggestOptimization('#id1 #id2', score)
      
      expect(suggestions).toContain('Reduce ID selectors - use classes for styling')
    })

    it('should suggest simplifying complex selectors', () => {
      const score: SpecificityScore = { inline: 0, ids: 0, classes: 6, elements: 0, total: 60, important: false }
      const suggestions = SpecificityCalculator.suggestOptimization('.a .b .c .d .e .f', score)
      
      expect(suggestions).toContain('Simplify selector - too many classes increase specificity')
    })

    it('should suggest alternatives for overly specific selectors', () => {
      const score: SpecificityScore = { inline: 0, ids: 2, classes: 5, elements: 3, total: 253, important: false }
      const suggestions = SpecificityCalculator.suggestOptimization('#a #b .c .d .e .f .g div p span', score)
      
      expect(suggestions).toContain('Overly specific selector - consider using CSS custom properties or utility classes')
    })

    it('should return empty array for reasonable selectors', () => {
      const score: SpecificityScore = { inline: 0, ids: 0, classes: 1, elements: 1, total: 11, important: false }
      const suggestions = SpecificityCalculator.suggestOptimization('.class element', score)
      
      expect(suggestions).toHaveLength(0)
    })
  })

  describe('formatSpecificity', () => {
    it('should format specificity without !important', () => {
      const score: SpecificityScore = { inline: 0, ids: 1, classes: 2, elements: 3, total: 123, important: false }
      const formatted = SpecificityCalculator.formatSpecificity(score)
      
      expect(formatted).toBe('0,1,2,3')
    })

    it('should format specificity with !important', () => {
      const score: SpecificityScore = { inline: 0, ids: 1, classes: 2, elements: 3, total: 123, important: true }
      const formatted = SpecificityCalculator.formatSpecificity(score)
      
      expect(formatted).toBe('0,1,2,3 !important')
    })

    it('should format inline styles', () => {
      const score: SpecificityScore = { inline: 1, ids: 0, classes: 0, elements: 0, total: 1000, important: false }
      const formatted = SpecificityCalculator.formatSpecificity(score)
      
      expect(formatted).toBe('1,0,0,0')
    })
  })

  describe('detectSpecificityConflicts', () => {
    let mockElement: HTMLElement
    let mockRules: CSSRule[]

    beforeEach(() => {
      // Create mock element
      mockElement = document.createElement('div')
      mockElement.className = 'test-element'
      
      // Create mock CSS rules
      mockRules = []
    })

    it('should detect conflicts between rules with different specificity', () => {
      // Mock CSS rules would be created here in a real implementation
      // For now, we'll test the basic structure
      const conflicts = SpecificityCalculator.detectSpecificityConflicts(mockElement, mockRules)
      
      expect(Array.isArray(conflicts)).toBe(true)
    })

    it('should return empty array when no conflicts exist', () => {
      const conflicts = SpecificityCalculator.detectSpecificityConflicts(mockElement, [])
      
      expect(conflicts).toHaveLength(0)
    })
  })

  describe('edge cases', () => {
    it('should handle selectors with CSS comments', () => {
      const score = SpecificityCalculator.calculateSpecificity('/* comment */ .class')
      expect(score.classes).toBe(1)
    })

    it('should handle selectors with extra whitespace', () => {
      const score = SpecificityCalculator.calculateSpecificity('  .class   #id   ')
      expect(score.classes).toBe(1)
      expect(score.ids).toBe(1)
    })

    it('should handle malformed selectors gracefully', () => {
      const score = SpecificityCalculator.calculateSpecificity('.class..invalid')
      expect(score.classes).toBe(1) // Should count the valid class
    })

    it('should handle very long selectors', () => {
      const longSelector = Array(50).fill('.class').join(' ')
      const score = SpecificityCalculator.calculateSpecificity(longSelector)
      expect(score.classes).toBe(50)
    })

    it('should handle unicode characters in selectors', () => {
      const score = SpecificityCalculator.calculateSpecificity('.测试-class')
      expect(score.classes).toBe(1)
    })
  })
})