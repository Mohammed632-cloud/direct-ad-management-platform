/**
 * Email Templates
 * 
 * HTML email templates for various notifications.
 */

// import { ImportResult } from '@/features/subscription-management/types/import'

/**
 * Base email template with branding
 */
function baseTemplate(content: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ChargeBrite Notification</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background-color: #f3f4f6;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      background: linear-gradient(135deg, #075985 0%, #0284c7 100%);
      color: #ffffff;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .content {
      padding: 40px 30px;
    }
    .status-badge {
      display: inline-block;
      padding: 8px 16px;
      border-radius: 6px;
      font-weight: 600;
      font-size: 14px;
      margin: 20px 0;
    }
    .status-success {
      background-color: #d1fae5;
      color: #065f46;
    }
    .status-warning {
      background-color: #fef3c7;
      color: #92400e;
    }
    .status-error {
      background-color: #fee2e2;
      color: #991b1b;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin: 24px 0;
    }
    .stat-card {
      background-color: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 16px;
      text-align: center;
    }
    .stat-value {
      font-size: 32px;
      font-weight: 700;
      margin: 8px 0;
    }
    .stat-label {
      color: #6b7280;
      font-size: 14px;
    }
    .success-color { color: #16a34a; }
    .error-color { color: #dc2626; }
    .warning-color { color: #d97706; }
    .info-color { color: #0284c7; }
    .button {
      display: inline-block;
      background-color: #075985;
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 6px;
      font-weight: 600;
      margin: 20px 0;
    }
    .footer {
      background-color: #f9fafb;
      padding: 20px 30px;
      text-align: center;
      color: #6b7280;
      font-size: 14px;
      border-top: 1px solid #e5e7eb;
    }
    .divider {
      border: 0;
      border-top: 1px solid #e5e7eb;
      margin: 24px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚀 ChargeBrite Subscriptions</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      <p>This is an automated notification from ChargeBrite Subscription Management System.</p>
      <p>© ${new Date().getFullYear()} ChargeBrite. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`
}

/**
 * Import completion email template
 */
export function importCompletionTemplate(data: {
  fileName: string
  result: any
  userName: string
  organizationName: string
  dashboardUrl?: string
}): { subject: string; html: string; text: string } {
  const { fileName, result, userName, organizationName, dashboardUrl } = data
  const statusBadge = result.success
    ? '<span class="status-badge status-success">✓ Import Completed</span>'
    : '<span class="status-badge status-error">✗ Import Failed</span>'

  const content = `
    <h2>Subscription Import Completed</h2>
    ${statusBadge}
    
    <p>Hello ${userName},</p>
    <p>Your subscription import for <strong>${organizationName}</strong> has been processed.</p>
    
    <hr class="divider">
    
    <h3>Import Details</h3>
    <p><strong>File:</strong> ${fileName}</p>
    <p><strong>Batch ID:</strong> ${result.batchId}</p>
    <p><strong>Duration:</strong> ${(result.duration / 1000).toFixed(2)}s</p>
    
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value info-color">${result.totalRows}</div>
        <div class="stat-label">Total Rows</div>
      </div>
      <div class="stat-card">
        <div class="stat-value success-color">${result.successfulImports}</div>
        <div class="stat-label">Successful</div>
      </div>
      <div class="stat-card">
        <div class="stat-value error-color">${result.failedImports}</div>
        <div class="stat-label">Failed</div>
      </div>
      <div class="stat-card">
        <div class="stat-value warning-color">${result.skippedImports}</div>
        <div class="stat-label">Skipped</div>
      </div>
    </div>
    
    ${result.errors.length > 0 ? `
      <hr class="divider">
      <h3 style="color: #dc2626;">Errors (${result.errors.length})</h3>
      <ul>
        ${result.errors.slice(0, 5).map(e => `<li>Row ${e.rowNumber}: ${e.message}</li>`).join('')}
        ${result.errors.length > 5 ? `<li><em>... and ${result.errors.length - 5} more</em></li>` : ''}
      </ul>
    ` : ''}
    
    ${result.warnings.length > 0 ? `
      <hr class="divider">
      <h3 style="color: #d97706;">Warnings (${result.warnings.length})</h3>
      <ul>
        ${result.warnings.slice(0, 5).map(w => `<li>Row ${w.rowNumber}: ${w.message}</li>`).join('')}
        ${result.warnings.length > 5 ? `<li><em>... and ${result.warnings.length - 5} more</em></li>` : ''}
      </ul>
    ` : ''}
    
    ${dashboardUrl ? `
      <hr class="divider">
      <p style="text-align: center;">
        <a href="${dashboardUrl}" class="button">View Import Details</a>
      </p>
    ` : ''}
    
    <hr class="divider">
    <p style="color: #6b7280; font-size: 14px;">
      <strong>Next Steps:</strong><br>
      ${result.success
        ? '• Review imported subscriptions in your dashboard<br>• Verify customer data and billing information'
        : '• Check the error log for details<br>• Fix data issues and retry the import<br>• Contact support if you need assistance'
      }
    </p>
  `

  const html = baseTemplate(content)

  const text = `
Subscription Import Completed

File: ${fileName}
Batch ID: ${result.batchId}
Status: ${result.success ? 'SUCCESS' : 'FAILED'}
Duration: ${(result.duration / 1000).toFixed(2)}s

Summary:
- Total Rows: ${result.totalRows}
- Successful: ${result.successfulImports}
- Failed: ${result.failedImports}
- Skipped: ${result.skippedImports}

${result.errors.length > 0 ? `Errors: ${result.errors.length}` : ''}
${result.warnings.length > 0 ? `Warnings: ${result.warnings.length}` : ''}

${dashboardUrl ? `View details: ${dashboardUrl}` : ''}
`

  return {
    subject: `Import ${result.success ? 'Completed' : 'Failed'}: ${fileName}`,
    html,
    text
  }
}

/**
 * Scheduled import reminder template
 */
export function scheduledImportReminderTemplate(data: {
  scheduleName: string
  nextRunDate: Date
  userName: string
}): { subject: string; html: string; text: string } {
  const { scheduleName, nextRunDate, userName } = data

  const content = `
    <h2>Scheduled Import Reminder</h2>
    <span class="status-badge status-warning">⏰ Upcoming Import</span>
    
    <p>Hello ${userName},</p>
    <p>This is a reminder that your scheduled import is coming up soon.</p>
    
    <hr class="divider">
    
    <h3>Schedule Details</h3>
    <p><strong>Schedule Name:</strong> ${scheduleName}</p>
    <p><strong>Next Run:</strong> ${nextRunDate.toLocaleString()}</p>
    
    <hr class="divider">
    <p style="color: #6b7280; font-size: 14px;">
      Make sure your import file is ready and accessible at the configured location.
    </p>
  `

  const html = baseTemplate(content)
  const text = `
Scheduled Import Reminder

Schedule: ${scheduleName}
Next Run: ${nextRunDate.toLocaleString()}

Make sure your import file is ready and accessible.
`

  return {
    subject: `Reminder: Scheduled Import "${scheduleName}" Coming Up`,
    html,
    text
  }
}

/**
 * Import validation error template
 */
export function importValidationErrorTemplate(data: {
  fileName: string
  errorCount: number
  errors: Array<{ rowNumber: number; message: string }>
  userName: string
}): { subject: string; html: string; text: string } {
  const { fileName, errorCount, errors, userName } = data

  const content = `
    <h2>Import Validation Failed</h2>
    <span class="status-badge status-error">✗ Validation Errors</span>
    
    <p>Hello ${userName},</p>
    <p>Your import file <strong>${fileName}</strong> contains validation errors and cannot be processed.</p>
    
    <hr class="divider">
    
    <h3>Validation Errors (${errorCount})</h3>
    <ul>
      ${errors.slice(0, 10).map(e => `<li>Row ${e.rowNumber}: ${e.message}</li>`).join('')}
      ${errors.length > 10 ? `<li><em>... and ${errors.length - 10} more</em></li>` : ''}
    </ul>
    
    <hr class="divider">
    <p style="color: #6b7280; font-size: 14px;">
      <strong>Action Required:</strong><br>
      • Download the error report from your dashboard<br>
      • Fix the data issues in your import file<br>
      • Re-upload and try again
    </p>
  `

  const html = baseTemplate(content)
  const text = `
Import Validation Failed

File: ${fileName}
Errors: ${errorCount}

${errors.slice(0, 10).map(e => `Row ${e.rowNumber}: ${e.message}`).join('\n')}

Please fix these errors and try again.
`

  return {
    subject: `Import Validation Failed: ${fileName}`,
    html,
    text
  }
}


