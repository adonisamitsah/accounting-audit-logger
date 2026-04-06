# 🛡️ Accounting-Audit-Logger
**An Immutable Data Integrity Tool for Cloud-Based Ledgers**

### 📖 Overview
In mid-market accounting, data integrity is often compromised by manual overrides in shared spreadsheets. This project provides a **JavaScript (Google Apps Script)** solution that creates a non-repudiable audit trail by tracking every modification in real-time.

### ✨ Key Features
* **Automated Versioning:** Captures "Old Value" vs. "New Value" for every edit.
* **User Identification:** Logs the specific Google account email associated with the change.
* **Timestamping:** Precise ISO-standard time tracking for audit reconstruction.
* **Non-Intrusive:** Runs in the background via a simple `onEdit` trigger.

### 🛠️ Technical Logic
The script utilizes the `onEdit(e)` event object to capture the source range and user session. 
```javascript
var user = Session.getActiveUser().getEmail();
var cell = e.range.getA1Notation();
