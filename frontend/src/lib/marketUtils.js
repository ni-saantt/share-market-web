export const getStockLogo = (symbol) => {
  if (!symbol) return null;
  
  const mapping = {
    'TCS': 'tcs.com',
    'RELIANCE': 'ril.com',
    'INFY': 'infosys.com',
    'HDFCBANK': 'hdfcbank.com',
    'TATAMOTORS': 'tatamotors.com',
    'TECHM': 'techmahindra.com',
    'TITAN': 'titan.co.in',
    'ICICIBANK': 'icicibank.com',
    'SBIN': 'sbi.co.in',
    'BHARTIARTL': 'airtel.in',
    'AXISBANK': 'axisbank.com',
    'ITC': 'itcportal.com',
    'LT': 'larsentoubro.com',
    'HINDUNILVR': 'hul.co.in',
    'KOTAKBANK': 'kotak.com',
    'ADANIENT': 'adanienterprises.com',
    'BAJFINANCE': 'bajajfinserv.in',
    'MARUTI': 'marutisuzuki.com',
    'SUNPHARMA': 'sunpharma.com',
    'WIPRO': 'wipro.com',
    'HCLTECH': 'hcltech.com',
    'ASIANPAINT': 'asianpaints.com'
  };

  // Clean the symbol: Remove .NS, .BO and anything after a dot
  const base = symbol.split('.')[0].replace('.NS', '').replace('.BO', '').toUpperCase();
  const domain = mapping[base];
  
  // Using Google's favicon service as a more reliable alternative to Clearbit in some regions
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : null;
};
