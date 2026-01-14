import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file')
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')

// Stock data schema helper
export const STOCK_TABLE = 'stocks'

export const createStockSchema = async () => {
  // This would typically be done via Supabase SQL editor
  // For reference, here's the expected schema:
  /*
  CREATE TABLE stocks (
    id BIGSERIAL PRIMARY KEY,
    ticker VARCHAR(10) NOT NULL,
    company_name VARCHAR(255),
    upload_date DATE NOT NULL,
    market_cap NUMERIC,
    roc NUMERIC,
    roe NUMERIC,
    debt_to_equity NUMERIC,
    intrinsic_value NUMERIC,
    sales_value NUMERIC,
    sales_growth NUMERIC,
    ebitda NUMERIC,
    eps NUMERIC,
    pe_ratio NUMERIC,
    created_at TIMESTAMP DEFAULT NOW()
  );
  
  CREATE INDEX idx_ticker ON stocks(ticker);
  CREATE INDEX idx_upload_date ON stocks(upload_date);
  */
}
