/**
 * Google Apps Script for Home Cafe Order System
 * 
 * Instructions:
 * 1. Open your Google Sheet
 * 2. Go to Extensions → Apps Script
 * 3. Delete the default code
 * 4. Paste this entire file
 * 5. Save (Ctrl+S or Cmd+S)
 * 6. Deploy as Web App (see README.md for detailed instructions)
 */

/**
 * Handles POST requests to submit new orders
 * Called when a customer places an order
 */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Generate unique Order ID using timestamp
    const orderId = 'ORD-' + Date.now();
    const timestamp = new Date();
    
    // Format items and quantities as comma-separated strings
    const items = data.items.map(item => item.name).join(', ');
    const quantities = data.items.map(item => item.quantity).join(', ');
    
    // Append order to spreadsheet
    // Column order: Timestamp, Order ID, Customer Name, Items, Quantities, Total, Status
    sheet.appendRow([
      timestamp,
      orderId,
      data.customerName,
      items,
      quantities,
      data.total,
      'in-progress'  // Initial status
    ]);
    
    // Return success response with order ID
    // Add CORS headers to allow cross-origin requests
    const output = ContentService.createTextOutput(JSON.stringify({
      success: true,
      orderId: orderId
    })).setMimeType(ContentService.MimeType.JSON);
    
    // Note: CORS headers are automatically handled by Google Apps Script
    // when deployed as a web app with "Anyone" access
    return output;
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handles GET requests to check order status
 * Called when the Order Status page polls for updates
 */
function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const orderId = e.parameter.orderId;
    
    // Validate order ID parameter
    if (!orderId) {
      return ContentService.createTextOutput(JSON.stringify({
        error: 'Order ID required'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get all data from the sheet
    const data = sheet.getDataRange().getValues();
    
    // Search for the order (skip header row, start from index 1)
    // Column indices: 0=Timestamp, 1=Order ID, 2=Customer Name, 3=Items, 4=Quantities, 5=Total, 6=Status
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] === orderId) {
        // Order found - return status information
        const output = ContentService.createTextOutput(JSON.stringify({
          orderId: orderId,
          status: data[i][6] || 'in-progress',  // Status column (index 6)
          customerName: data[i][2] || ''         // Customer Name column (index 2)
        })).setMimeType(ContentService.MimeType.JSON);
        return output;
      }
    }

    // Order not found
    return ContentService.createTextOutput(JSON.stringify({
      error: orderId
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional: Helper function to manually update order status
 * You can call this from the Apps Script editor or create a custom menu
 */
function updateOrderStatus(orderId, newStatus) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  // Find the order row
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === orderId) {
      // Update status in column G (index 6)
      sheet.getRange(i + 1, 7).setValue(newStatus);
      return true;
    }
  }
  return false;
}
