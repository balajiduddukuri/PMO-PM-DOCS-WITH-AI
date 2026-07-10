import { PMITemplate } from '../data/templates';

/**
 * Exports a PMI template to a beautifully formatted MS Word (.doc) file.
 * Word parses HTML-based files saved with a .doc extension flawlessly when the proper XML namespaces are included.
 */
export function exportTemplateToDoc(template: PMITemplate) {
  // Build metadata HTML
  const metadataHtml = Object.entries(template.metadata)
    .map(([key, val]) => `
      <tr style="mso-yfti-rrow: 1;">
        <td style="font-family: 'Arial', sans-serif; font-size: 10pt; font-weight: bold; background-color: #002F6C; color: #FFFFFF; padding: 6px; border: 1px solid #CBD5E1; width: 30%;">${key}</td>
        <td style="font-family: 'Arial', sans-serif; font-size: 10pt; background-color: #F8FAFC; color: #1E293B; padding: 6px; border: 1px solid #CBD5E1; width: 70%;">${val}</td>
      </tr>
    `).join('');

  // Build sections HTML
  const sectionsHtml = template.sections.map(sec => {
    let contentHtml = '';
    
    if (sec.type === 'text') {
      contentHtml = (sec.content || '')
        .split('\n')
        .map(p => {
          const trimmed = p.trim();
          if (!trimmed) return '';
          
          // Render bullet items
          if (trimmed.startsWith('- ')) {
            return `<li style="font-family: 'Georgia', 'Times New Roman', serif; font-size: 11pt; color: #1E293B; line-height: 1.6; margin-bottom: 4px; margin-left: 20px;">${trimmed.substring(2)}</li>`;
          }
          
          // Render bold titles inside content
          if (trimmed.includes(':') && trimmed.length < 60 && !trimmed.startsWith('http')) {
            const parts = trimmed.split(':');
            return `<p style="font-family: 'Georgia', 'Times New Roman', serif; font-size: 11pt; color: #1E293B; line-height: 1.6; margin-bottom: 8px;"><strong>${parts[0]}:</strong>${parts.slice(1).join(':')}</p>`;
          }
          
          // Standard paragraph
          return `<p style="font-family: 'Georgia', 'Times New Roman', serif; font-size: 11pt; color: #1E293B; line-height: 1.6; margin-bottom: 12px; text-align: justify; text-justify: inter-word;">${trimmed}</p>`;
        }).join('');
        
      // Group contiguous <li> tags under a <ul>
      if (contentHtml.includes('<li ')) {
        // Regex to wrap list items correctly
        contentHtml = contentHtml.replace(/(<li [^>]*>.*?<\/li>)+/g, (match) => {
          return `<ul style="margin-top: 4px; margin-bottom: 12px; list-style-type: square;">${match}</ul>`;
        });
      }
    } else if (sec.type === 'table' && sec.tableData) {
      const headersHtml = sec.tableData.headers
        .map(h => `<th style="font-family: 'Arial', sans-serif; font-size: 10pt; font-weight: bold; background-color: #002F6C; color: #FFFFFF; padding: 8px; border: 1px solid #94A3B8; text-align: left; vertical-align: middle;">${h}</th>`)
        .join('');
        
      const rowsHtml = sec.tableData.rows
        .map((row, i) => {
          const bg = i % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
          const cellsHtml = row
            .map(cell => `<td style="font-family: 'Arial', sans-serif; font-size: 9.5pt; color: #1E293B; padding: 8px; border: 1px solid #CBD5E1; background-color: ${bg}; vertical-align: top;">${cell}</td>`)
            .join('');
          return `<tr style="mso-yfti-irow: ${i + 1};">${cellsHtml}</tr>`;
        })
        .join('');
      
      contentHtml = `
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; border: 1px solid #CBD5E1; mso-table-lspace: 2.25pt; mso-table-rspace: 2.25pt; mso-table-bspace: 2.25pt; mso-table-tspace: 2.25pt;">
          <thead>
            <tr style="mso-yfti-irow: 0; mso-yfti-firstrow: yes;">${headersHtml}</tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      `;
    }

    return `
      <div style="margin-bottom: 30px; mso-element: para-border-div; border: none; padding: 0in 0in 0in 0in;">
        <h2 style="font-family: 'Georgia', 'Times New Roman', serif; font-size: 14pt; font-weight: bold; color: #002F6C; border-bottom: 2px solid #C5A059; mso-border-bottom-alt: solid #C5A059 1.5pt; padding-bottom: 4px; margin-top: 25px; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;">${sec.title}</h2>
        <div style="padding-left: 2px; padding-right: 2px;">
          ${contentHtml}
        </div>
      </div>
    `;
  }).join('');

  // Combined full Word HTML template using Office XML styling features
  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>${template.title}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
          <w:ValidateAgainstSchemas/>
          <w:SaveIfXMLInvalid>false</w:SaveIfXMLInvalid>
          <w:IgnoreMixedContent>false</w:IgnoreMixedContent>
          <w:AlwaysShowPlaceholderText>false</w:AlwaysShowPlaceholderText>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page {
          size: 8.5in 11.0in;
          margin: 1.0in 1.0in 1.0in 1.0in;
          mso-header-margin: .5in;
          mso-footer-margin: .5in;
          mso-paper-source: 0;
        }
        body {
          font-family: 'Georgia', 'Times New Roman', serif;
          color: #1E293B;
          line-height: 1.6;
        }
        p {
          margin: 0in;
          margin-bottom: 8pt;
        }
        ul {
          margin-top: 0in;
          margin-bottom: 10pt;
        }
        table {
          mso-style-name: "Table Grid";
          mso-tstyle-rowband-size: 1;
          mso-tstyle-colband-size: 1;
        }
      </style>
    </head>
    <body style="tab-interval: .5in;">
      <!-- PMI Header -->
      <div style="border-bottom: 3.5pt solid #002F6C; padding-bottom: 15px; margin-bottom: 25px;">
        <table style="width: 100%; border-collapse: collapse; border: none; mso-border-alt: none;">
          <tr>
            <td style="border: none; padding: 0;">
              <span style="font-family: Arial, sans-serif; font-size: 9pt; letter-spacing: 2px; color: #C5A059; font-weight: bold; text-transform: uppercase;">PMI PMO Standard Core Template</span>
              <h1 style="font-family: 'Georgia', 'Times New Roman', serif; font-size: 24pt; font-weight: bold; color: #002F6C; margin: 4px 0 0 0; line-height: 1.2;">${template.title}</h1>
            </td>
            <td style="border: none; padding: 0; text-align: right; vertical-align: bottom;">
              <span style="font-family: Arial, sans-serif; font-size: 15pt; font-weight: bold; color: #002F6C; border: 2.5pt solid #002F6C; padding: 5px 10px; display: inline-block;">${template.code}</span>
            </td>
          </tr>
        </table>
      </div>

      <!-- Administrative Metadata Block -->
      <div style="margin-bottom: 30px; mso-element: para-border-div;">
        <h3 style="font-family: Arial, sans-serif; font-size: 10.5pt; font-weight: bold; color: #4A5568; margin-top: 0; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px;">Project Administrative Metadata</h3>
        <table style="width: 100%; border-collapse: collapse; border: 1px solid #CBD5E1;">
          <tbody>
            ${metadataHtml}
          </tbody>
        </table>
      </div>

      <!-- Document Content Body -->
      ${sectionsHtml}

      <!-- Professional Standard Footer -->
      <div style="margin-top: 50px; border-top: 1px solid #CBD5E1; padding-top: 15px; text-align: center; mso-element: footer;">
        <p style="font-family: Arial, sans-serif; font-size: 8.5pt; color: #64748B; font-style: italic; margin-bottom: 0;">
          Confidential PMI PMO Governance artifact. This is a PMBOK-aligned deliverable. Generated via PMI PMO Template Workspace.
        </p>
      </div>
    </body>
    </html>
  `;

  // Create document and download
  const blob = new Blob(['\ufeff' + htmlContent], {
    type: 'application/msword;charset=utf-8'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  
  // Format clean file names
  const safeProjectName = (template.metadata['Project Name'] || 'project')
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase();
  const safeTemplateName = template.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  
  link.download = `${template.code}_${safeTemplateName}_${safeProjectName}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
