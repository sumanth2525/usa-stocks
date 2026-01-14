USA STOCKS DASHBOARD
================================================================================

A React-based dashboard application for screening and analyzing US stocks to 
identify multi-baggers (stocks with significant growth potential).

================================================================================
FEATURES
================================================================================

1. Dashboard with KPI Cards
   - Last Updated Date
   - Total Stocks Count
   - Data Sets Count

2. Virtual Screener
   - Filter stocks by ROE, ROC, Sales Growth, PE Ratio, Intrinsic Value
   - Search by ticker or company name
   - Sort by various metrics
   - Identify potential multi-baggers

3. Import CSV Files
   - Upload stock fundamental data from CSV files
   - Automatic data normalization
   - Store data in Supabase database

4. Compare CSV to CSV
   - Compare stock performance between two time periods
   - Filter by segments (Sales, EPS, PE Ratio, ROC, ROE, etc.)
   - View percentage increases
   - Identify stocks with growth

================================================================================
TECHNOLOGY STACK
================================================================================

- React 18.2.0
- Vite 5.0.8
- React Router 6.20.0
- Supabase (Database)
- PapaParse (CSV parsing)
- Recharts (Charts - if needed)
- Lucide React (Icons)
- Vitest (Testing)

================================================================================
PREREQUISITES
================================================================================

- Node.js (v18 or higher)
- npm or yarn
- Supabase account and project
- Ngrok (for mobile access - optional)

================================================================================
INSTALLATION
================================================================================

1. Install dependencies:
   npm install

2. Set up Supabase:
   - Create a Supabase project at https://supabase.com
   - Create a table named "stocks" with the following schema:
   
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

3. Configure environment variables:
   - Create a .env file in the root directory
   - Add your Supabase credentials:
   
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

================================================================================
RUNNING THE APPLICATION
================================================================================

Development Mode:
-----------------
npm run dev

The application will be available at http://localhost:5173

Production Build:
-----------------
npm run build
npm run preview

Testing:
--------
npm test
npm run test:ui

Mobile Access (with Ngrok):
---------------------------
1. Start dev server: npm run dev
2. In another terminal: npm run ngrok
3. Use the ngrok HTTPS URL on your mobile device

See ngrok-setup.txt for detailed Ngrok setup instructions.

================================================================================
PROJECT STRUCTURE
================================================================================

src/
  components/
    Dashboard.jsx          - Main dashboard with KPI cards
    ImportCSV.jsx         - CSV file upload component
    CompareCSV.jsx        - Stock comparison component
    VirtualScreener.jsx   - Stock screening component
    Sidebar.jsx           - Navigation sidebar
    KPICard.jsx           - KPI card component
    SegmentCard.jsx       - Segment card component
  services/
    stockService.js       - Supabase database operations
  lib/
    supabase.js           - Supabase client configuration
  test/
    setup.js              - Test configuration
  App.jsx                 - Main app component with routing
  main.jsx                - Application entry point
  index.css               - Global styles

================================================================================
CSV FILE FORMAT
================================================================================

Your CSV file should include the following columns (column names can vary):

Required:
- ticker / Ticker / symbol
- company_name / Company / company

Optional (will be parsed if available):
- market_cap / Market Cap / marketCap
- roc / ROC / return_on_capital
- roe / ROE / return_on_equity
- debt_to_equity / Debt to Equity / debtToEquity
- intrinsic_value / Intrinsic Value / intrinsicValue
- sales_value / Sales / sales
- sales_growth / Sales Growth / salesGrowth
- ebitda / EBITDA
- eps / EPS / earnings_per_share
- pe_ratio / PE Ratio / peRatio

================================================================================
USAGE EXAMPLES
================================================================================

1. Import Stock Data:
   - Navigate to "Import CSV Files"
   - Select a CSV file with stock data
   - Choose the upload date (quarter/date)
   - Click "Upload to Database"

2. Compare Stocks:
   - Navigate to "Compare CSV to CSV"
   - Select previous period date
   - Select current period date
   - Choose a segment (Sales, EPS, etc.)
   - View stocks with increased metrics

3. Screen Stocks:
   - Navigate to "Virtual Screener"
   - Set filters (Min ROE, Min ROC, etc.)
   - Search for specific stocks
   - Sort by different metrics
   - Identify potential multi-baggers

================================================================================
MOBILE OPTIMIZATION
================================================================================

The dashboard is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Responsive grid layouts
- Mobile-optimized navigation
- Adaptive font sizes
- Optimized for various screen sizes

================================================================================
TESTING
================================================================================

Test files are located in:
- src/components/__tests__/
- src/services/__tests__/

Run tests with:
npm test

Run tests with UI:
npm run test:ui

================================================================================
TROUBLESHOOTING
================================================================================

Issue: "Supabase connection error"
Solution: Check your .env file and ensure VITE_SUPABASE_URL and 
          VITE_SUPABASE_ANON_KEY are correctly set

Issue: "CSV upload fails"
Solution: Check CSV format and ensure required columns (ticker) are present

Issue: "No data showing"
Solution: Ensure you've uploaded CSV files and data is in Supabase

Issue: "Mobile access not working"
Solution: Check ngrok-setup.txt for Ngrok configuration

================================================================================
LICENSE
================================================================================

This project is for educational and personal use.

================================================================================
