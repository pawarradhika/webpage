export const REQUIRED_DOCUMENTS_LIST = [
  {
    id: 'entrance-scorecard',
    title: 'Entrance Exam Scorecard (MHT-CET / JEE Main)',
    column: 'left',
    category: 'Mandatory',
    notes: 'Original downloaded scorecard showing percentile, application number, and roll number.',
  },
  {
    id: 'ssc-marksheet',
    title: '10th (SSC) Marksheet & Passing Certificate',
    column: 'left',
    category: 'Mandatory',
    notes: 'Used to verify Date of Birth and secondary school completion.',
  },
  {
    id: 'hsc-marksheet',
    title: '12th (HSC) Marksheet & Passing Certificate',
    column: 'left',
    category: 'Mandatory',
    notes: 'Required for PCM / PCB aggregate eligibility verification.',
  },
  {
    id: 'graduation-marksheet',
    title: 'Graduation Marksheet (if applicable)',
    column: 'left',
    category: 'Conditional',
    notes: 'Applicable for Direct Second Year / PG / lateral entry admissions.',
  },
  {
    id: 'transfer-certificate',
    title: 'Transfer / School Leaving Certificate (LC/TC)',
    column: 'left',
    category: 'Mandatory',
    notes: 'Original Leaving Certificate from the last attended junior college or institute.',
  },
  {
    id: 'migration-certificate',
    title: 'Migration Certificate (if outside Maharashtra Board)',
    column: 'left',
    category: 'Conditional',
    notes: 'Required for CBSE, ICSE, or other state board students moving to state universities.',
  },
  {
    id: 'domicile-certificate',
    title: 'Domicile & Nationality Certificate',
    column: 'right',
    category: 'Mandatory',
    notes: 'Maharashtra State Domicile or Indian Nationality proof (Birth Certificate / Passport also accepted).',
  },
  {
    id: 'caste-certificate',
    title: 'Caste & Caste Validity Certificate (if applicable)',
    column: 'right',
    category: 'Category / Reserved',
    notes: 'Required along with Non-Creamy Layer Certificate (for OBC/VJNT/SBC) during CAP verification.',
  },
  {
    id: 'income-certificate',
    title: 'Income Certificate / EWS Certificate (if applicable)',
    column: 'right',
    category: 'Scholarship / TFWS',
    notes: 'Tehsildar Income Certificate (< ₹8 Lakh) for TFWS, EBC, or MahaDBT fee waivers.',
  },
  {
    id: 'photos',
    title: 'Passport-Size Photographs (6–8 Copies)',
    column: 'right',
    category: 'Mandatory',
    notes: 'Recent color passport photographs matching your application form photo.',
  },
  {
    id: 'identity-proof',
    title: 'Identity Proof (Aadhaar Card / PAN / Passport)',
    column: 'right',
    category: 'Mandatory',
    notes: 'Government-issued photo ID with current address and matching name.',
  },
  {
    id: 'other-docs',
    title: 'Other Applicable Documents (Gap / Defence / PWD)',
    column: 'right',
    category: 'Conditional',
    notes: 'Gap affidavit (if drop year), Proforma certificates, or college-specific medical fitness form.',
  },
];

export function downloadDocumentChecklist() {
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>NextOrbit - Admission Document Checklist</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; margin: 36px; line-height: 1.5; }
    .header { background: #071734; color: #ffffff; padding: 20px 24px; border-radius: 10px; margin-bottom: 24px; }
    .header h1 { margin: 0 0 6px; font-size: 22px; }
    .header p { margin: 0; font-size: 13px; color: #cbd5e1; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; font-size: 13px; }
    th { background: #eef5ff; color: #071734; }
    .box { width: 16px; height: 16px; border: 1.5px solid #1d75ff; display: inline-block; border-radius: 3px; }
    .note { margin-top: 20px; padding: 12px 16px; background: #f0f6ff; border-left: 4px solid #1d75ff; font-size: 12.5px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>NextOrbit Counselling — Admission Document Checklist (2027)</h1>
    <p>Keep original documents plus 3 self-attested photocopies ready for FC / E-Scrutiny and final college reporting.</p>
  </div>
  <table>
    <thead>
      <tr>
        <th style="width: 48px;">Check</th>
        <th>Document Name</th>
        <th style="width: 140px;">Applicability</th>
        <th>Important Notes</th>
      </tr>
    </thead>
    <tbody>
      ${REQUIRED_DOCUMENTS_LIST.map(
        (doc) => `
      <tr>
        <td style="text-align:center;"><span class="box"></span></td>
        <td><strong>${doc.title}</strong></td>
        <td>${doc.category}</td>
        <td>${doc.notes}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>
  <div class="note">
    <strong>Note:</strong> Document requirements may vary slightly based on your allotted college, category, and State CET Cell / JoSAA notifications. Always verify the latest official CAP brochure guidelines.
  </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'NextOrbit-Required-Documents-Checklist.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

