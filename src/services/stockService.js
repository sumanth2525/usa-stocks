import { supabase, STOCK_TABLE } from '../lib/supabase'

export const stockService = {
  // Insert stock data from CSV
  async insertStocks(stocks, uploadDate) {
    try {
      const stocksWithDate = stocks.map(stock => ({
        ...stock,
        upload_date: uploadDate,
        created_at: new Date().toISOString()
      }))

      const { data, error } = await supabase
        .from(STOCK_TABLE)
        .insert(stocksWithDate)
        .select()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error inserting stocks:', error)
      return { data: null, error }
    }
  },

  // Get all stocks
  async getAllStocks() {
    try {
      const { data, error } = await supabase
        .from(STOCK_TABLE)
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error fetching stocks:', error)
      return { data: null, error }
    }
  },

  // Get stocks by upload date
  async getStocksByDate(uploadDate) {
    try {
      const { data, error } = await supabase
        .from(STOCK_TABLE)
        .select('*')
        .eq('upload_date', uploadDate)
        .order('ticker', { ascending: true })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error fetching stocks by date:', error)
      return { data: null, error }
    }
  },

  // Get distinct upload dates
  async getUploadDates() {
    try {
      const { data, error } = await supabase
        .from(STOCK_TABLE)
        .select('upload_date')
        .order('upload_date', { ascending: false })

      if (error) throw error
      
      const uniqueDates = [...new Set(data.map(item => item.upload_date))]
      return { data: uniqueDates, error: null }
    } catch (error) {
      console.error('Error fetching upload dates:', error)
      return { data: null, error }
    }
  },

  // Get last updated date
  async getLastUpdatedDate() {
    try {
      const { data, error } = await supabase
        .from(STOCK_TABLE)
        .select('upload_date, created_at')
        .order('created_at', { ascending: false })
        .limit(1)

      if (error) throw error
      return { data: data[0] || null, error: null }
    } catch (error) {
      console.error('Error fetching last updated date:', error)
      return { data: null, error }
    }
  },

  // Compare stocks between two dates
  async compareStocks(date1, date2, segment) {
    try {
      const { data: stocks1, error: error1 } = await supabase
        .from(STOCK_TABLE)
        .select('*')
        .eq('upload_date', date1)

      const { data: stocks2, error: error2 } = await supabase
        .from(STOCK_TABLE)
        .select('*')
        .eq('upload_date', date2)

      if (error1 || error2) throw error1 || error2

      // Create maps for easy lookup
      const map1 = new Map(stocks1.map(s => [s.ticker, s]))
      const map2 = new Map(stocks2.map(s => [s.ticker, s]))

      // Compare and find increases
      const comparisons = []
      const segmentField = this.getSegmentField(segment)

      map2.forEach((stock2, ticker) => {
        const stock1 = map1.get(ticker)
        if (stock1 && stock2[segmentField] && stock1[segmentField]) {
          const value1 = parseFloat(stock1[segmentField])
          const value2 = parseFloat(stock2[segmentField])
          
          if (value2 > value1) {
            const increase = value2 - value1
            const percentage = ((increase / value1) * 100).toFixed(2)
            comparisons.push({
              ticker: stock2.ticker,
              company_name: stock2.company_name || ticker,
              previous_value: value1,
              current_value: value2,
              increase: increase,
              percentage: parseFloat(percentage),
              segment: segment
            })
          }
        }
      })

      // Sort by percentage increase (descending)
      comparisons.sort((a, b) => b.percentage - a.percentage)

      return { data: comparisons, error: null }
    } catch (error) {
      console.error('Error comparing stocks:', error)
      return { data: null, error }
    }
  },

  // Get segment field name
  getSegmentField(segment) {
    const segmentMap = {
      'Sales': 'sales_value',
      'Intrinsic Value': 'intrinsic_value',
      'EPS': 'eps',
      'PE Ratio': 'pe_ratio',
      'ROC': 'roc',
      'ROE': 'roe',
      'Market Cap': 'market_cap',
      'EBITDA': 'ebitda',
      'Sales Growth': 'sales_growth'
    }
    return segmentMap[segment] || 'sales_value'
  }
}
