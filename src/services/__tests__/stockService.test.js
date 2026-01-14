import { describe, it, expect } from 'vitest'
import { stockService } from '../stockService'

describe('stockService', () => {
  describe('getSegmentField', () => {
    it('returns correct field name for Sales', () => {
      expect(stockService.getSegmentField('Sales')).toBe('sales_value')
    })

    it('returns correct field name for Intrinsic Value', () => {
      expect(stockService.getSegmentField('Intrinsic Value')).toBe('intrinsic_value')
    })

    it('returns correct field name for EPS', () => {
      expect(stockService.getSegmentField('EPS')).toBe('eps')
    })

    it('returns correct field name for PE Ratio', () => {
      expect(stockService.getSegmentField('PE Ratio')).toBe('pe_ratio')
    })

    it('returns correct field name for ROC', () => {
      expect(stockService.getSegmentField('ROC')).toBe('roc')
    })

    it('returns correct field name for ROE', () => {
      expect(stockService.getSegmentField('ROE')).toBe('roe')
    })

    it('returns correct field name for Market Cap', () => {
      expect(stockService.getSegmentField('Market Cap')).toBe('market_cap')
    })

    it('returns correct field name for EBITDA', () => {
      expect(stockService.getSegmentField('EBITDA')).toBe('ebitda')
    })

    it('returns correct field name for Sales Growth', () => {
      expect(stockService.getSegmentField('Sales Growth')).toBe('sales_growth')
    })

    it('returns default field for unknown segment', () => {
      expect(stockService.getSegmentField('Unknown')).toBe('sales_value')
    })
  })
})
