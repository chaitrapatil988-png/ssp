const roleData = {
  citizen: {
    avatar: 'AD',
    name: 'Aarav Desai <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 4px; vertical-align: middle;"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    title: 'Welcome back, Aarav',
    desc: 'Here is an overview of your civic profile and active applications.',
    kpis: [
      { num: '3', label: 'Active Applications' },
      { num: '1', label: 'Action Required' },
      { num: '12', label: 'Secure Documents' }
    ],
    table: `
      <tr>
        <td>#APP-2026-8941</td>
        <td>Passport Renewal (Tatkal)</td>
        <td>Oct 12, 2026</td>
        <td><span class="status-badge status-pending">In Progress</span></td>
        <td><a href="404.html" class="action-link">Track</a></td>
      </tr>
      <tr>
        <td>#TAX-2026-1102</td>
        <td>Property Tax Payment (FY25)</td>
        <td>Sep 28, 2026</td>
        <td><span class="status-badge status-approved">Completed</span></td>
        <td><a href="404.html" class="action-link">Receipt</a></td>
      </tr>
      <tr>
        <td>#LIC-2026-4409</td>
        <td>Driving License Address Update</td>
        <td>Sep 15, 2026</td>
        <td><span class="status-badge status-review">Under Review</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
      <tr>
        <td>#EDU-2026-0052</td>
        <td>University Scholarship Grant</td>
        <td>Aug 02, 2026</td>
        <td><span class="status-badge status-approved">Approved</span></td>
        <td><a href="404.html" class="action-link">Details</a></td>
      </tr>
    `,
    applicationsTable: `
      <tr>
        <td>#APP-2026-8941</td>
        <td>Passport Renewal (Tatkal)</td>
        <td>Oct 12, 2026</td>
        <td><span class="status-badge status-pending">In Progress</span></td>
        <td><a href="404.html" class="action-link">Track</a></td>
      </tr>
      <tr>
        <td>#LIC-2026-4409</td>
        <td>Driving License Address Update</td>
        <td>Sep 15, 2026</td>
        <td><span class="status-badge status-review">Under Review</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
    `,
    digilockerGrid: `
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Aadhaar Card</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Driving License</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">PAN Card</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
    `,
    paymentsTable: `
      <tr>
        <td>#TXN-99120</td>
        <td>Property Tax (FY25)</td>
        <td>Sep 28, 2026</td>
        <td>₹12,450</td>
        <td><span class="status-badge status-approved">Success</span></td>
      </tr>
      <tr>
        <td>#TXN-88102</td>
        <td>Passport Processing Fee</td>
        <td>Oct 12, 2026</td>
        <td>₹1,500</td>
        <td><span class="status-badge status-approved">Success</span></td>
      </tr>
    `,
    settingsEmail: "aarav.desai@example.com",
    settingsPhone: "+91 98765 43210"
  },
  business: {
    avatar: 'MC',
    name: 'Meera Tech Corp <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 4px; vertical-align: middle;"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    title: 'Welcome back, Meera Tech',
    desc: 'Manage your corporate licenses, tax filings, and employee benefits.',
    kpis: [
      { num: '5', label: 'Active Licenses' },
      { num: '2', label: 'Pending Inspections' },
      { num: '₹1.2M', label: 'Tax Paid (FY25)' }
    ],
    table: `
      <tr>
        <td>#CORP-2026-1011</td>
        <td>Corporate Tax Filing</td>
        <td>Oct 14, 2026</td>
        <td><span class="status-badge status-approved">Completed</span></td>
        <td><a href="404.html" class="action-link">Download</a></td>
      </tr>
      <tr>
        <td>#TRD-2026-992</td>
        <td>Trade License Renewal</td>
        <td>Oct 01, 2026</td>
        <td><span class="status-badge status-review">Under Review</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
      <tr>
        <td>#EPF-2026-411</td>
        <td>Employee Provident Fund</td>
        <td>Sep 25, 2026</td>
        <td><span class="status-badge status-pending">Processing</span></td>
        <td><a href="404.html" class="action-link">Track</a></td>
      </tr>
      <tr>
        <td>#UTL-2026-788</td>
        <td>Commercial Utility Registration</td>
        <td>Sep 10, 2026</td>
        <td><span class="status-badge status-approved">Active</span></td>
        <td><a href="404.html" class="action-link">Manage</a></td>
      </tr>
    `,
    applicationsTable: `
      <tr>
        <td>#TRD-2026-992</td>
        <td>Trade License Renewal</td>
        <td>Oct 01, 2026</td>
        <td><span class="status-badge status-review">Under Review</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
      <tr>
        <td>#CORP-2026-1011</td>
        <td>Corporate Tax Filing</td>
        <td>Oct 14, 2026</td>
        <td><span class="status-badge status-approved">Completed</span></td>
        <td><a href="404.html" class="action-link">Download</a></td>
      </tr>
      <tr>
        <td>#EPF-2026-411</td>
        <td>EPF Registration Update</td>
        <td>Sep 25, 2026</td>
        <td><span class="status-badge status-pending">Processing</span></td>
        <td><a href="404.html" class="action-link">Track</a></td>
      </tr>
    `,
    digilockerGrid: `
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Incorporation Cert</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">GST Registration</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Trade License</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
      </div>
    `,
    paymentsTable: `
      <tr>
        <td>#TXN-CORP-455</td>
        <td>Corporate Tax (FY25)</td>
        <td>Oct 14, 2026</td>
        <td>₹4,50,000</td>
        <td><span class="status-badge status-approved">Success</span></td>
      </tr>
      <tr>
        <td>#TXN-UTL-12</td>
        <td>Commercial Utility Bill</td>
        <td>Sep 30, 2026</td>
        <td>₹12,450</td>
        <td><span class="status-badge status-approved">Success</span></td>
      </tr>
    `,
    settingsEmail: "admin@meeratech.com",
    settingsPhone: "+91 12345 67890"
  },
  official: {
    avatar: 'OS',
    name: 'Officer Sharma <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 4px; vertical-align: middle;"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    title: 'Gov Portal: Officer Sharma',
    desc: 'Review pending citizen applications and monitor departmental metrics.',
    kpis: [
      { num: '124', label: 'Pending Reviews' },
      { num: '98%', label: 'SLA Compliance' },
      { num: '45', label: 'Active Queries' }
    ],
    table: `
      <tr>
        <td>#APP-2026-8941</td>
        <td>Passport Renewal (Tatkal)</td>
        <td>Oct 12, 2026</td>
        <td><span class="status-badge status-pending">Requires Action</span></td>
        <td><a href="404.html" class="action-link">Review</a></td>
      </tr>
      <tr>
        <td>#LIC-2026-4409</td>
        <td>Driving License Address Update</td>
        <td>Oct 12, 2026</td>
        <td><span class="status-badge status-pending">Requires Action</span></td>
        <td><a href="404.html" class="action-link">Review</a></td>
      </tr>
      <tr>
        <td>#TRD-2026-992</td>
        <td>Trade License Renewal</td>
        <td>Oct 11, 2026</td>
        <td><span class="status-badge status-review">Escalated</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
      <tr>
        <td>#TAX-2026-1102</td>
        <td>Property Tax Payment (FY25)</td>
        <td>Oct 10, 2026</td>
        <td><span class="status-badge status-approved">Verified</span></td>
        <td><a href="404.html" class="action-link">Log</a></td>
      </tr>
    `,
    applicationsTable: `
      <tr>
        <td>#APP-2026-8941</td>
        <td>Review Passport App</td>
        <td>Oct 12, 2026</td>
        <td><span class="status-badge status-pending">Action Required</span></td>
        <td><a href="404.html" class="action-link">Review</a></td>
      </tr>
      <tr>
        <td>#TRD-2026-992</td>
        <td>Approve Trade License</td>
        <td>Oct 11, 2026</td>
        <td><span class="status-badge status-review">Escalated</span></td>
        <td><a href="404.html" class="action-link">View</a></td>
      </tr>
    `,
    digilockerGrid: `
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Official ID Card</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Dept Access Pass</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Active</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a></div>
      </div>
      <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
        <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Digital Signature</h3>
        <span class="status-badge status-approved" style="margin-bottom: 1rem;">Valid</span>
        <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">Manage</a></div>
      </div>
    `,
    paymentsTable: `
      <tr>
        <td>#VOUCHER-811</td>
        <td>Internal Travel Voucher</td>
        <td>Oct 05, 2026</td>
        <td>₹8,200</td>
        <td><span class="status-badge status-review">Reimbursed</span></td>
      </tr>
      <tr>
        <td>#INV-PROC-99</td>
        <td>Equipment Procurement</td>
        <td>Sep 15, 2026</td>
        <td>₹45,000</td>
        <td><span class="status-badge status-approved">Cleared</span></td>
      </tr>
    `,
    settingsEmail: "o.sharma@gov.in",
    settingsPhone: "+91 99988 77766"
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const roleSelector = document.getElementById('roleSelector');
  if (roleSelector) {
    roleSelector.addEventListener('change', (e) => {
      const role = e.target.value;
      const data = roleData[role];
      
      if (data) {
        // Simple fade out/in effect
        const content = document.querySelector('.dashboard-content');
        content.style.transition = 'opacity 0.3s ease';
        content.style.opacity = '0';
        
        setTimeout(() => {
          // Update Overview
          document.getElementById('userAvatar').innerHTML = data.avatar;
          document.getElementById('userName').innerHTML = data.name;
          
          const savedEmail = localStorage.getItem('userEmail');
          document.getElementById('userEmailDisplay').innerHTML = savedEmail || data.settingsEmail;
          
          document.getElementById('welcomeTitle').innerHTML = data.title;
          document.getElementById('welcomeDesc').innerHTML = data.desc;
          
          document.getElementById('kpi1-num').innerHTML = data.kpis[0].num;
          document.getElementById('kpi1-label').innerHTML = data.kpis[0].label;
          
          document.getElementById('kpi2-num').innerHTML = data.kpis[1].num;
          document.getElementById('kpi2-label').innerHTML = data.kpis[1].label;
          
          document.getElementById('kpi3-num').innerHTML = data.kpis[2].num;
          document.getElementById('kpi3-label').innerHTML = data.kpis[2].label;
          
          document.getElementById('activityTable').innerHTML = data.table;

          // Update Secondary Views
          document.getElementById('appViewTable').innerHTML = data.applicationsTable;
          document.getElementById('digilockerGrid').innerHTML = data.digilockerGrid;
          document.getElementById('paymentsTable').innerHTML = data.paymentsTable;
          
          const savedEmailSettings = localStorage.getItem('userEmail');
          document.getElementById('settingsEmail').value = savedEmailSettings || data.settingsEmail;
          
          document.getElementById('settingsPhone').value = data.settingsPhone;
          
          content.style.opacity = '1';
        }, 300);
      }
    });
  }

  // Also apply immediately on load to override hardcoded HTML
  const initEmail = localStorage.getItem('userEmail');
  if (initEmail) {
    const displayEl = document.getElementById('userEmailDisplay');
    const settingsEl = document.getElementById('settingsEmail');
    if (displayEl) displayEl.innerHTML = initEmail;
    if (settingsEl) settingsEl.value = initEmail;
  }
});
