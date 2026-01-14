-- Supabase Database Schema for USA Stocks Dashboard
-- Run this SQL in your Supabase SQL Editor

-- Create stocks table
CREATE TABLE IF NOT EXISTS stocks (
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

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_ticker ON stocks(ticker);
CREATE INDEX IF NOT EXISTS idx_upload_date ON stocks(upload_date);
CREATE INDEX IF NOT EXISTS idx_created_at ON stocks(created_at);

-- Enable Row Level Security (RLS) - adjust policies as needed
ALTER TABLE stocks ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (adjust based on your security needs)
-- For development, you might want to allow all operations
CREATE POLICY "Allow all operations for authenticated users" ON stocks
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- Alternative: Allow public read/write (for development only)
-- CREATE POLICY "Allow public access" ON stocks
--     FOR ALL
--     USING (true)
--     WITH CHECK (true);

-- Optional: Create a view for latest stock data per ticker
CREATE OR REPLACE VIEW latest_stocks AS
SELECT DISTINCT ON (ticker) *
FROM stocks
ORDER BY ticker, created_at DESC;
