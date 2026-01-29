import { DiagnosticEngine } from '../core/DiagnosticEngine'
import { SpecificityCalculator } from '../utils/SpecificityCalculator'
import { CascadeAnalyzer } from '../utils/CascadeAnalyzer'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'

// Mock DOM environment for testing
const mockElement = {
  tagName: 'DIV',
  id: 'test-element',
  className: 'test-class',
  style: {},
  matches: jest.fn(() => true),
  querySelector: jest.fn(),
  querySelectorAll: jest.fn(() => [])
} as unknown as HTMLElement

// Mock getComputedStyle
Object.defineProperty(window, 'getComputedStyle', {
  value: jest.fn(() => ({
    getPropertyValue: jest.fn(() => 'test-value'),
    display: 'block',
    position: 'static',
    zIndex: 'auto'
  }))
})

describe('DiagnosticEngine', () => {
  let engine: DiagnosticEngine
  
  beforeEach(() => {
    engine = DiagnosticEngine.getInstance()
    DiagnosticLogger.clearLogs()
  })
  
  describe('initialization', () => {
    it('should initialize successfully', () => {
      expect(() => engine.initialize()).not.toThrow()
    })
    
    it('should be a singleton', () => {
      const engine2 = DiagnosticEngine.getInstance()
      expect(engine).toBe(engine2)
    })
  })
  
  describe('conflict detection', () => {
    it('should detect conflicts without throwing', () => {
      const conflicts = engine.detectConflicts(mockElement)
      expect(Array.isArray(conflicts)).toBe(true)
    })
    
    it('should handle errors gracefully', () => {
      const invalidElement = null as unknown as HTMLElement
      const conflicts = engine.detectConflicts(invalidElement)
      expect(Array.isArray(conflicts)).toBe(true)
      expect(conflicts).toHaveLength(0)
    })
  })
  
  describe('specificity analysis', () => {
    it('should analyze selector specificity', () => {
      const result = engine.analyzeSpecificity('.test-class')
      expect(result).toHaveProperty('score')
      expect(result).toHaveProperty('issues')
      expect(result).toHaveProperty('hasWar')
      expect(result).toHaveProperty('formatted')
    })
    
    it('should handle invalid selectors', () => {
      const result = engine.analyzeSpecificity('invalid[selector')
      expect(result).toBeNull()
    })
  })
  
  describe('cascade analysis', () => {
    it('should find cascade issues', () => {
      const issues = engine.findCascadeIssues(mockElement)
      expect(Array.isArray(issues)).toBe(true)
    })
  })
  
  describe('style comparison', () => {
    it('should compare computed vs expected styles', () => {
      const expected = { color: 'red', 'font-size': '16px' }
      const diffs = engine.getComputedVsExpected(mockElement, expected)
      
      expect(Array.isArray(diffs)).toBe(true)
      expect(diffs).toHaveLength(2)
      expect(diffs[0]).toHaveProperty('property')
      expect(diffs[0]).toHaveProperty('computed')
      expect(diffs[0]).toHaveProperty('expected')
      expect(diffs[0]).toHaveProperty('matches')
    })
  })
  
  describe('layout issues', () => {
    it('should identify layout issues', () => {
      const issues = engine.identifyLayoutIssues(mockElement)
      expect(Array.isArray(issues)).toBe(true)
    })
  })
  
  describe('z-index problems', () => {
    it('should check z-index problems', () => {
      const issues = engine.checkZIndexProblems(mockElement)
      expect(Array.isArray(issues)).toBe(true)
    })
  })
})

describe('SpecificityCalculator', () => {
  describe('calculateSpecificity', () => {
    it('should calculate basic selector specificity', () => {
      const score = SpecificityCalculator.calculateSpecificity('.class')
      expect(score.classes).toBe(1)
      expect(score.ids).toBe(0)
      expect(score.elements).toBe(0)
      expect(score.total).toBe(10)
    })
    
    it('should calculate complex selector specificity', () => {
      const score = SpecificityCalculator.calculateSpecificity('#id .class div')
      expect(score.ids).toBe(1)
      expect(score.classes).toBe(1)
      expect(score.elements).toBe(1)
      expect(score.total).toBe(111)
    })
    
    it('should detect !important', () => {
      const score = SpecificityCalculator.calculateSpecificity('.class { color: red !important; }')
      expect(score.important).toBe(true)
    })
  })
  
  describe('compareSpecificity', () => {
    it('should compare specificity scores correctly', () => {
      const scoreA = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      const scoreB = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
      expect(SpecificityCalculator.compareSpecificity(scoreB, scoreA)).toBe(-1)
    })
    
    it('should prioritize !important', () => {
      const scoreA = { inline: 0, ids: 0, classes: 1, elements: 0, total: 10, important: true }
      const scoreB = { inline: 0, ids: 1, classes: 0, elements: 0, total: 100, important: false }
      
      expect(SpecificityCalculator.compareSpecificity(scoreA, scoreB)).toBe(1)
    })
  })
  
  describe('hasSpecificityWar', () => {
    it('should detect specificity wars', () => {
      const highScore = { inline: 0, ids: 2, classes: 5, elements: 3, total: 253, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(highScore)).toBe(true)
      
      const normalScore = { inline: 0, ids: 0, classes: 1, elements: 1, total: 11, important: false }
      expect(SpecificityCalculator.hasSpecificityWar(normalScore)).toBe(false)
    })
  })
})

describe('DiagnosticLogger', () => {
  beforeEach(() => {
    DiagnosticLogger.clearLogs()
  })
  
  it('should log messages', () => {
    DiagnosticLogger.info('Test message')
    const logs = DiagnosticLogger.getLogs()
    expect(logs).toHaveLength(1)
    expect(logs[0].message).toBe('Test message')
    expect(logs[0].level).toBe('info')
  })
  
  it('should log operations', () => {
    const operationId = DiagnosticLogger.startOperation('Test Operation')
    DiagnosticLogger.endOperation(operationId, 'Test Operation', true)
    
    const logs = DiagnosticLogger.getLogs()
    expect(logs.length).toBeGreaterThanOrEqual(2)
  })
  
  it('should filter logs by level', () => {
    DiagnosticLogger.debug('Debug message')
    DiagnosticLogger.info('Info message')
    DiagnosticLogger.warn('Warning message')
    DiagnosticLogger.error('Error message')
    
    const errorLogs = DiagnosticLogger.getLogs('error')
    expect(errorLogs).toHaveLength(1)
    expect(errorLogs[0].level).toBe('error')
  })
})

describe('ErrorHandler', () => {
  it('should check browser support', () => {
    const support = ErrorHandler.checkBrowserSupport()
    expect(support).toHaveProperty('supported')
    expect(support).toHaveProperty('missingFeatures')
    expect(Array.isArray(support.missingFeatures)).toBe(true)
  })
  
  it('should execute operations safely', () => {
    const result = ErrorHandler.safeExecute(
      () => 'success',
      { operation: 'test', timestamp: new Date() },
      'fallback'
    )
    expect(result).toBe('success')
  })
  
  it('should handle errors in safe execution', () => {
    const result = ErrorHandler.safeExecute(
      () => { throw new Error('Test error') },
      { operation: 'test', timestamp: new Date() },
      'fallback'
    )
    expect(result).toBe('fallback')
  })
})