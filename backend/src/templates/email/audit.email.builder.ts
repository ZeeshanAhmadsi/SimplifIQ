import { ILead } from '../../models/Lead';

export const buildAuditEmailHtml = (lead: ILead): string => {
  return \`
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: #333333;
      margin: 0;
      padding: 0;
      background-color: #f9fafb;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    }
    .header {
      background-color: #0f172a;
      padding: 30px 40px;
      text-align: center;
    }
    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .content {
      padding: 40px;
    }
    .greeting {
      font-size: 18px;
      margin-bottom: 20px;
    }
    .button {
      display: inline-block;
      padding: 12px 24px;
      background-color: #3b82f6;
      color: #ffffff !important;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      margin-top: 20px;
      margin-bottom: 20px;
    }
    .footer {
      background-color: #f1f5f9;
      padding: 20px 40px;
      text-align: center;
      font-size: 14px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Your Strategic Audit is Ready</h1>
    </div>
    <div class="content">
      <p class="greeting">Hi \${lead.name},</p>
      
      <p>Thank you for requesting a technical and strategic audit for <strong>\${lead.companyUrl}</strong>.</p>
      
      <p>Our AI-powered engine has finished deeply analyzing your digital presence, identifying key growth opportunities, UX improvements, and automation strategies tailored to your industry.</p>
      
      <p><strong>I have attached your personalized PDF report directly to this email.</strong></p>
      
      <p>If you have any questions or would like to discuss how to implement these findings, feel free to reply directly to this email.</p>
      
      <p>Best regards,<br>The Growth Team</p>
    </div>
    <div class="footer">
      &copy; \${new Date().getFullYear()} Lead Enrichment Platform. All rights reserved.
    </div>
  </div>
</body>
</html>
  \`;
};
