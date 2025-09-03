import * as XLSX from 'xlsx';

export const parseExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Get the first worksheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length === 0) {
          reject(new Error('The Excel file appears to be empty'));
          return;
        }
        
        // First row as headers
        const headers = jsonData[0] || [];
        const rows = jsonData.slice(1);
        
        // Clean and validate data
        const cleanedRows = rows.map(row => {
          return headers.map((_, index) => {
            const value = row[index];
            if (value === undefined || value === null) return '';
            if (typeof value === 'string') return value.trim();
            return value;
          });
        }).filter(row => row.some(cell => cell !== '' && cell !== null));
        
        resolve({
          headers: headers.map(header => header?.toString() || `Column ${headers.indexOf(header) + 1}`),
          data: cleanedRows,
        });
      } catch (error) {
        reject(new Error('Failed to parse Excel file: ' + error.message));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsArrayBuffer(file);
  });
};

export const exportToExcel = (data, filename = 'export.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, filename);
};