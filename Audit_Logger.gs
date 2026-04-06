/**
 * 🛡️ ACCOUNTING AUDIT LOGGER (V1.0)
 * Developed by: Amit Sah, MBA
 * * PURPOSE: 
 * To provide a non-repudiable audit trail for financial ledgers 
 * by capturing user identity, timestamps, and delta-changes.
 */

function onEdit(e) {
  var ss = e.source;
  var sheet = ss.getActiveSheet();
  
  // CONFIGURATION: Set the name of the sheet you want to monitor
  var monitorSheetName = "Ledger"; 
  var logSheetName = "Audit_Log";

  // Check if the edit happened on the monitored sheet
  if (sheet.getName() === monitorSheetName) {
    var auditSheet = ss.getSheetByName(logSheetName);
    
    // Auto-create the Audit_Log sheet if it's missing
    if (!auditSheet) {
      auditSheet = ss.insertSheet(logSheetName);
      auditSheet.appendRow(["Timestamp", "Cell", "Old Value", "New Value", "User Email"]);
      auditSheet.getRange("1:1").setFontWeight("bold").setBackground("#f3f3f3");
    }
    
    // Capture the metadata of the edit
    var timestamp = new Date();
    var cell = e.range.getA1Notation();
    var oldValue = e.oldValue || "[Empty/New Entry]";
    var newValue = e.value || "[Deleted/Cleared]";
    
    // Capture the active user (Note: Requires edit permissions from the user)
    var userEmail = Session.getActiveUser().getEmail();
    
    // Append the audit data to the log
    auditSheet.appendRow([
      timestamp, 
      cell, 
      oldValue, 
      newValue, 
      userEmail
    ]);
    
    // Optional: Auto-resize columns for readability
    auditSheet.autoResizeColumns(1, 5);
  }
}
