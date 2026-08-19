/**
 * CMR Projects — application logic for Confluence
 *
 * Macro order:
 *   <div id="cmrProjectsHub"></div>
 *   apexcharts → xlsx → html2canvas
 *   cmr-projects-style.css → cmr-projects-page-style.css
 *   cmr-projects.js  (this file)
 *   cmr-projectsHTMLPage.js
 *
 * Data: cmr_projects.json (local file, then Confluence attachment on page 2740868871)
 */
(function () {
  "use strict";

  var CONFLUENCE_PAGE_ID = "2740868871";
  var DATA_FILENAME = "cmr_projects.json";
  var CONFLUENCE_DOWNLOAD =
    "https://cedt-confluence.net/confluence/download/attachments/" +
    CONFLUENCE_PAGE_ID +
    "/" +
    DATA_FILENAME +
    "?api=v2";
  var CONFLUENCE_ATTACH_LIST =
    "https://cedt-confluence.net/confluence/rest/api/content/" +
    CONFLUENCE_PAGE_ID +
    "/child/attachment?filename=" +
    DATA_FILENAME;

  var EMBEDDED_PROJECTS = [{"id":"cmr-001","itemId":"CMR-101","workType":"Project","name":"PAL Covenants Dashboard","description":"End-to-end Covenant Monitoring dashboard for Portfolio Analytics Lending — past due, waived, and deleted covenants with regional drill-down.","status":"In Progress","priority":"High","region":"NAM","category":"Dashboard","owner":"Bob Rahmatov","requestor":"Anne Chen","team":"Reporting","cadence":null,"startDate":"2026-01-15","targetDate":"2026-06-30","closeDate":null,"percentComplete":68,"jiraKey":"WCM-4101","notes":"ApexCharts + Confluence HTML macro. CSS compiled without Tailwind CDN.","milestones":[{"name":"Kickoff & requirements","date":"2026-01-22","status":"Done"},{"name":"Data model + Excel ingest","date":"2026-03-10","status":"Done"},{"name":"Dashboard UAT","date":"2026-05-20","status":"In Progress"},{"name":"Go-live on Confluence","date":"2026-06-30","status":"Pending"}],"updates":[{"date":"2026-01-22","author":"Bob Rahmatov","text":"Kickoff complete. Scope locked to Past Due / Waived / Deleted views."},{"date":"2026-03-12","author":"Bob Rahmatov","text":"Excel ingest live. Regional summary tables wired."},{"date":"2026-08-01","author":"Anne Chen","text":"UAT feedback: add aging by region and PNG export."}],"createdAt":"2026-01-15T09:00:00Z","updatedAt":"2026-08-01T14:20:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-002","itemId":"CMR-102","workType":"Project","name":"PAL ETL Refresh","description":"Rebuild PAL ETL so monthly lending extracts land cleanly for dashboards and covenant monitoring.","status":"UAT","priority":"High","region":"NAM","category":"ETL","owner":"Michael Chen","requestor":"Anne Chen","team":"Reporting","cadence":null,"startDate":"2026-02-01","targetDate":"2026-08-15","closeDate":null,"percentComplete":85,"jiraKey":"WCM-4102","notes":"UAT with sample July 2026 extract.","milestones":[{"name":"Source mapping","date":"2026-02-20","status":"Done"},{"name":"Pipeline build","date":"2026-06-01","status":"Done"},{"name":"UAT sign-off","date":"2026-08-15","status":"In Progress"}],"updates":[{"date":"2026-06-02","author":"Michael Chen","text":"Pipeline in UAT. Reconciling NAM vs EMEA balances."},{"date":"2026-08-10","author":"Anne Chen","text":"Two residual mapping issues on LATAM NPL flags."}],"createdAt":"2026-02-01T10:00:00Z","updatedAt":"2026-08-10T11:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-003","itemId":"CMR-103","workType":"BAU","name":"Monthly Credit Risk Pack","description":"Recurring monthly credit risk pack for Head of WCM — limits, utilisation, past due, and watchlist.","status":"Completed","priority":"Medium","region":"NAM","category":"Management","owner":"Sarah Johnson","requestor":"Head of WCM","team":"Reporting","cadence":"Monthly","startDate":"2025-01-01","targetDate":"2026-08-05","closeDate":"2026-08-04","percentComplete":100,"jiraKey":"WCM-2203","notes":"August 2026 pack delivered.","milestones":[{"name":"Data cut","date":"2026-08-02","status":"Done"},{"name":"QC","date":"2026-08-03","status":"Done"},{"name":"Distribution","date":"2026-08-04","status":"Done"}],"updates":[{"date":"2026-08-04","author":"Sarah Johnson","text":"August pack circulated to WCM leadership."}],"createdAt":"2025-01-01T08:00:00Z","updatedAt":"2026-08-04T16:00:00Z","frequency":"Monthly","criticalReport":"Yes","regulatoryReport":"No"},{"id":"cmr-004","itemId":"CMR-104","workType":"BAU","name":"Weekly Pipeline Report","description":"Weekly origination pipeline by region, product, and stage for EMEA coverage.","status":"In Progress","priority":"Low","region":"EMEA","category":"Management","owner":"Emma Williams","requestor":"EMEA Coverage","team":"Reporting","cadence":"Weekly","startDate":"2025-06-01","targetDate":"2026-08-18","closeDate":null,"percentComplete":40,"jiraKey":"WCM-2204","notes":"Current cycle in QC.","milestones":[{"name":"Extract","date":"2026-08-17","status":"Done"},{"name":"QC + send","date":"2026-08-18","status":"In Progress"}],"updates":[{"date":"2026-08-17","author":"Emma Williams","text":"Extract loaded. Checking UK vs DACH split."}],"createdAt":"2025-06-01T08:00:00Z","updatedAt":"2026-08-17T09:30:00Z","frequency":"Weekly","criticalReport":"No","regulatoryReport":"No"},{"id":"cmr-005","itemId":"CMR-105","workType":"Project","name":"CCAR Regulatory Submission Pack","description":"Build automated CCAR credit pack: PD/LGD overlays, concentration, and board appendix.","status":"Scoping","priority":"Urgent","region":"NAM","category":"Regulatory","owner":"Bob Rahmatov","requestor":"Risk Regulatory","team":"Reporting","cadence":null,"startDate":"2026-07-01","targetDate":"2026-11-15","closeDate":null,"percentComplete":18,"jiraKey":"WCM-4105","notes":"Waiting on final template from Regulatory.","milestones":[{"name":"Template lock","date":"2026-08-31","status":"In Progress"},{"name":"Build","date":"2026-10-15","status":"Pending"},{"name":"Submission dry-run","date":"2026-11-15","status":"Pending"}],"updates":[{"date":"2026-07-08","author":"Bob Rahmatov","text":"Scoping workshop held. Open questions on overlay ownership."}],"createdAt":"2026-07-01T09:00:00Z","updatedAt":"2026-07-08T15:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-006","itemId":"CMR-106","workType":"Project","name":"APAC Limit Utilisation Dashboard","description":"Interactive utilisation dashboard for APAC facilities with early-warning thresholds.","status":"Intake","priority":"High","region":"APAC","category":"Dashboard","owner":"Lisa Anderson","requestor":"APAC Credit","team":"Reporting","cadence":null,"startDate":"2026-08-10","targetDate":"2026-12-15","closeDate":null,"percentComplete":5,"jiraKey":"WCM-4106","notes":"Intake form received. Awaiting data owner sign-off.","milestones":[{"name":"Intake approval","date":"2026-08-25","status":"In Progress"},{"name":"MVP dashboard","date":"2026-11-01","status":"Pending"},{"name":"Go-live","date":"2026-12-15","status":"Pending"}],"updates":[{"date":"2026-08-10","author":"Lisa Anderson","text":"Request logged. Scheduling intake call with APAC Credit."}],"createdAt":"2026-08-10T08:00:00Z","updatedAt":"2026-08-10T08:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-007","itemId":"CMR-107","workType":"BAU","name":"MCA Control Reports","description":"Recurring MCA deliverable and dependency reports for EMEA control testing.","status":"On Hold","priority":"Medium","region":"EMEA","category":"Control & Monitoring","owner":"James Wilson","requestor":"MCA Office","team":"Reporting","cadence":"Bi-quarterly","startDate":"2025-03-01","targetDate":"2026-09-01","closeDate":null,"percentComplete":35,"jiraKey":"WCM-2207","notes":"On hold pending MCA taxonomy refresh.","milestones":[{"name":"Taxonomy refresh","date":"2026-09-01","status":"Pending"}],"updates":[{"date":"2026-07-20","author":"James Wilson","text":"Paused until new MCA control IDs are published."}],"createdAt":"2025-03-01T08:00:00Z","updatedAt":"2026-07-20T12:00:00Z","frequency":"Bi-quarterly","criticalReport":"Yes","regulatoryReport":"Yes"},{"id":"cmr-008","itemId":"CMR-108","workType":"BAU","name":"LATAM NPL Trend Report","description":"Monthly NPL and past-due trend for LATAM book with vintage view.","status":"Completed","priority":"Low","region":"LATAM","category":"Management","owner":"David Brown","requestor":"LATAM Credit","team":"Reporting","cadence":"Twice a month","startDate":"2025-04-01","targetDate":"2026-08-08","closeDate":"2026-08-07","percentComplete":100,"jiraKey":"WCM-2208","notes":"August cycle complete.","milestones":[{"name":"August distribution","date":"2026-08-07","status":"Done"}],"updates":[{"date":"2026-08-07","author":"David Brown","text":"Pack sent. NPL up 12bps MoM in Brazil."}],"createdAt":"2025-04-01T08:00:00Z","updatedAt":"2026-08-07T17:00:00Z","frequency":"Twice a month","criticalReport":"No","regulatoryReport":"No"},{"id":"cmr-009","itemId":"CMR-109","workType":"Project","name":"Wealth Concentration Monitor","description":"Single-name and sector concentration monitor for Wealth Credit, with board-ready heatmap.","status":"In Progress","priority":"High","region":"NAM","category":"Dashboard","owner":"Bob Rahmatov","requestor":"Head of Wealth","team":"Reporting","cadence":null,"startDate":"2026-03-01","targetDate":"2026-09-30","closeDate":null,"percentComplete":52,"jiraKey":"WCM-4109","notes":"Heatmap prototype in review.","milestones":[{"name":"Data dictionary","date":"2026-03-31","status":"Done"},{"name":"Heatmap MVP","date":"2026-07-15","status":"Done"},{"name":"Board pack integration","date":"2026-09-30","status":"In Progress"}],"updates":[{"date":"2026-07-16","author":"Bob Rahmatov","text":"MVP heatmap shared. Feedback: add country drill-down."}],"createdAt":"2026-03-01T09:00:00Z","updatedAt":"2026-07-16T10:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-010","itemId":"CMR-110","workType":"Project","name":"Covenant Breach Alerting","description":"Automated alerting when covenants breach or age past SLA, feeding the PAL dashboard.","status":"UAT","priority":"Urgent","region":"NAM","category":"Control & Monitoring","owner":"Michael Chen","requestor":"Anne Chen","team":"Reporting","cadence":null,"startDate":"2026-04-01","targetDate":"2026-08-20","closeDate":null,"percentComplete":90,"jiraKey":"WCM-4110","notes":"UAT with live July file. One false-positive on waived items.","milestones":[{"name":"Rules engine","date":"2026-05-30","status":"Done"},{"name":"UAT","date":"2026-08-20","status":"In Progress"},{"name":"Production alerts","date":"2026-08-31","status":"Pending"}],"updates":[{"date":"2026-08-12","author":"Michael Chen","text":"False positives on waived covenants — filter added, retesting."}],"createdAt":"2026-04-01T09:00:00Z","updatedAt":"2026-08-12T13:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-011","itemId":"CMR-111","workType":"BAU","name":"Daily Limit Exception Report","description":"Daily exceptions vs approved limits for NAM trading and lending desks.","status":"Completed","priority":"High","region":"NAM","category":"Control & Monitoring","owner":"Sarah Johnson","requestor":"NAM Credit Ops","team":"Reporting","cadence":"Daily","startDate":"2024-11-01","targetDate":"2026-08-17","closeDate":"2026-08-17","percentComplete":100,"jiraKey":"WCM-2211","notes":"Stable BAU. Today's run complete.","milestones":[{"name":"Today's run","date":"2026-08-17","status":"Done"}],"updates":[{"date":"2026-08-17","author":"Sarah Johnson","text":"Zero exceptions above 5% utilisation breach."}],"createdAt":"2024-11-01T08:00:00Z","updatedAt":"2026-08-17T07:15:00Z","frequency":"Daily","criticalReport":"Yes","regulatoryReport":"No"},{"id":"cmr-012","itemId":"CMR-112","workType":"Project","name":"EMEA Early Warning System","description":"Early-warning scorecard for EMEA names using PD movement, overdue, and covenant signals.","status":"Scoping","priority":"High","region":"EMEA","category":"Dashboard","owner":"Emma Williams","requestor":"EMEA Credit","team":"Reporting","cadence":null,"startDate":"2026-06-15","targetDate":"2026-12-01","closeDate":null,"percentComplete":22,"jiraKey":"WCM-4112","notes":"Scorecard weights under discussion.","milestones":[{"name":"Factor list","date":"2026-08-31","status":"In Progress"},{"name":"Pilot book","date":"2026-10-15","status":"Pending"},{"name":"Go-live","date":"2026-12-01","status":"Pending"}],"updates":[{"date":"2026-06-20","author":"Emma Williams","text":"Scoping with EMEA Credit. Need PD overlay owner."}],"createdAt":"2026-06-15T09:00:00Z","updatedAt":"2026-06-20T11:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-013","itemId":"CMR-113","workType":"BAU","name":"Quarterly Board Pack","description":"Quarterly Wealth Credit board pack: portfolio, covenants, NPL, and concentration.","status":"In Progress","priority":"Medium","region":"NAM","category":"Management","owner":"Bob Rahmatov","requestor":"Head of Wealth","team":"Reporting","cadence":"Quarterly","startDate":"2026-07-01","targetDate":"2026-09-10","closeDate":null,"percentComplete":30,"jiraKey":"WCM-2213","notes":"Q3 2026 pack in build.","milestones":[{"name":"Data freeze","date":"2026-09-02","status":"Pending"},{"name":"Board circulation","date":"2026-09-10","status":"Pending"}],"updates":[{"date":"2026-08-05","author":"Bob Rahmatov","text":"Skeleton slides ready. Waiting on Q3 freeze."}],"createdAt":"2026-07-01T08:00:00Z","updatedAt":"2026-08-05T09:00:00Z","frequency":"Quarterly","criticalReport":"Yes","regulatoryReport":"Yes"},{"id":"cmr-014","itemId":"CMR-114","workType":"Project","name":"Collateral Coverage Dashboard","description":"APAC collateral coverage vs exposure with haircut sensitivity.","status":"Intake","priority":"Medium","region":"APAC","category":"Dashboard","owner":"Lisa Anderson","requestor":"APAC Credit Ops","team":"Reporting","cadence":null,"startDate":"2026-08-12","targetDate":"2027-01-31","closeDate":null,"percentComplete":8,"jiraKey":"WCM-4114","notes":"Need collateral data owner from Ops.","milestones":[{"name":"Data access","date":"2026-09-15","status":"In Progress"},{"name":"MVP","date":"2026-12-15","status":"Pending"}],"updates":[{"date":"2026-08-12","author":"Lisa Anderson","text":"Intake logged. Data access request raised."}],"createdAt":"2026-08-12T08:00:00Z","updatedAt":"2026-08-12T08:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-015","itemId":"CMR-115","workType":"BAU","name":"Past Due Aging Report","description":"LATAM past-due aging buckets with collector comments.","status":"Completed","priority":"Medium","region":"LATAM","category":"Control & Monitoring","owner":"David Brown","requestor":"LATAM Collections","team":"Reporting","cadence":"Weekly","startDate":"2025-02-01","targetDate":"2026-08-14","closeDate":"2026-08-14","percentComplete":100,"jiraKey":"WCM-2215","notes":"Last weekly cycle delivered.","milestones":[{"name":"Weekly send","date":"2026-08-14","status":"Done"}],"updates":[{"date":"2026-08-14","author":"David Brown","text":"Aging pack sent. 90+ bucket stable."}],"createdAt":"2025-02-01T08:00:00Z","updatedAt":"2026-08-14T18:00:00Z","frequency":"Weekly","criticalReport":"Yes","regulatoryReport":"No"},{"id":"cmr-016","itemId":"CMR-116","workType":"Project","name":"PAL Methodology Wiki","description":"Business-friendly methodology pages for PAL dashboard metrics, published to Confluence.","status":"On Hold","priority":"Low","region":"NAM","category":"Ad-hoc","owner":"Bob Rahmatov","requestor":"Anne Chen","team":"Reporting","cadence":null,"startDate":"2026-05-01","targetDate":"2026-07-31","closeDate":null,"percentComplete":45,"jiraKey":"WCM-4116","notes":"On hold — dashboard delivery taking priority.","milestones":[{"name":"Draft pages","date":"2026-06-15","status":"Done"},{"name":"Business review","date":"2026-07-31","status":"Pending"}],"updates":[{"date":"2026-07-05","author":"Bob Rahmatov","text":"Paused until Covenants dashboard UAT closes."}],"createdAt":"2026-05-01T09:00:00Z","updatedAt":"2026-07-05T10:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-017","itemId":"CMR-117","workType":"Project","name":"Stress Testing Automation","description":"Automate mild/severe stress overlays for the Wealth Credit book and feed board pack.","status":"In Progress","priority":"Urgent","region":"NAM","category":"Regulatory","owner":"Michael Chen","requestor":"Risk Regulatory","team":"Reporting","cadence":null,"startDate":"2026-02-15","targetDate":"2026-08-10","closeDate":null,"percentComplete":72,"jiraKey":"WCM-4117","notes":"Target date slipped — treating as overdue until new date agreed.","milestones":[{"name":"Scenario library","date":"2026-04-01","status":"Done"},{"name":"Engine","date":"2026-07-01","status":"Done"},{"name":"UAT","date":"2026-08-10","status":"In Progress"}],"updates":[{"date":"2026-08-11","author":"Michael Chen","text":"UAT delayed by overlay file from Regulatory. Flagged overdue."}],"createdAt":"2026-02-15T09:00:00Z","updatedAt":"2026-08-11T16:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-018","itemId":"CMR-118","workType":"BAU","name":"Weekly Watchlist Report","description":"EMEA weekly watchlist movements, new entries, and exits.","status":"In Progress","priority":"Medium","region":"EMEA","category":"Control & Monitoring","owner":"James Wilson","requestor":"EMEA Credit","team":"Reporting","cadence":"Weekly","startDate":"2025-01-15","targetDate":"2026-08-19","closeDate":null,"percentComplete":55,"jiraKey":"WCM-2218","notes":"This week's cycle in progress.","milestones":[{"name":"Extract","date":"2026-08-18","status":"Pending"},{"name":"Send","date":"2026-08-19","status":"Pending"}],"updates":[{"date":"2026-08-16","author":"James Wilson","text":"Two new names expected from coverage this week."}],"createdAt":"2025-01-15T08:00:00Z","updatedAt":"2026-08-16T09:00:00Z","frequency":"Weekly","criticalReport":"Yes","regulatoryReport":"No"},{"id":"cmr-019","itemId":"CMR-119","workType":"Project","name":"Data Quality Scorecard","description":"Scorecard of PAL source-data quality: completeness, timeliness, recon breaks.","status":"UAT","priority":"High","region":"NAM","category":"ETL","owner":"Sarah Johnson","requestor":"Anne Chen","team":"Reporting","cadence":null,"startDate":"2026-03-15","targetDate":"2026-09-01","closeDate":null,"percentComplete":78,"jiraKey":"WCM-4119","notes":"UAT with Data Ops.","milestones":[{"name":"KPI dictionary","date":"2026-04-15","status":"Done"},{"name":"Scorecard build","date":"2026-07-01","status":"Done"},{"name":"UAT sign-off","date":"2026-09-01","status":"In Progress"}],"updates":[{"date":"2026-08-08","author":"Sarah Johnson","text":"UAT started. Completeness KPI agreed; recon KPI still debated."}],"createdAt":"2026-03-15T09:00:00Z","updatedAt":"2026-08-08T14:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-020","itemId":"CMR-120","workType":"BAU","name":"Legacy Access Entitlement Report","description":"Retired BAU report of legacy system access. Replaced by IAM dashboard.","status":"Cancelled","priority":"Low","region":"NAM","category":"Ad-hoc","owner":"David Brown","requestor":"IT Risk","team":"Reporting","cadence":"Ad hoc","startDate":"2024-06-01","targetDate":"2026-03-31","closeDate":"2026-03-15","percentComplete":0,"jiraKey":"WCM-2220","notes":"Retired entitlement report. Keep on the register for audit trail; IAM dashboard is now source of truth.","milestones":[{"name":"Handover to IAM","date":"2026-03-15","status":"Done"}],"updates":[{"date":"2026-03-15","author":"David Brown","text":"Report retired. IAM dashboard is source of truth."}],"createdAt":"2024-06-01T08:00:00Z","updatedAt":"2026-03-15T12:00:00Z","frequency":"Ad hoc","criticalReport":"No","regulatoryReport":"Yes"},{"id":"cmr-021","itemId":"CMR-121","workType":"Project","name":"Global Limit Hierarchy Rebuild","description":"Rebuild global vs regional vs name-level limit hierarchy used across PAL reports.","status":"Scoping","priority":"Urgent","region":"Global","category":"ETL","owner":"Bob Rahmatov","requestor":"Head of WCM","team":"Reporting","cadence":null,"startDate":"2026-08-01","targetDate":"2026-10-31","closeDate":null,"percentComplete":12,"jiraKey":"WCM-4121","notes":"Cross-region dependency. Needs NAM + EMEA data owners.","milestones":[{"name":"As-is mapping","date":"2026-08-31","status":"In Progress"},{"name":"Target model","date":"2026-09-30","status":"Pending"},{"name":"Cutover","date":"2026-10-31","status":"Pending"}],"updates":[{"date":"2026-08-05","author":"Bob Rahmatov","text":"Kickoff with WCM. As-is limit tree is inconsistent across regions."}],"createdAt":"2026-08-01T09:00:00Z","updatedAt":"2026-08-05T11:00:00Z","frequency":"","criticalReport":"","regulatoryReport":""},{"id":"cmr-022","itemId":"CMR-122","workType":"BAU","name":"Monthly FTE Hours Inventory","description":"BAU hours inventory by report category and region (hours / 160 FTE).","status":"Completed","priority":"Low","region":"Global","category":"Management","owner":"Lisa Anderson","requestor":"LPTM Leadership","team":"Reporting","cadence":"Yearly","startDate":"2025-09-01","targetDate":"2026-08-06","closeDate":"2026-08-06","percentComplete":100,"jiraKey":"WCM-2222","notes":"Feeds Reports Inventory summary.","milestones":[{"name":"August inventory","date":"2026-08-06","status":"Done"}],"updates":[{"date":"2026-08-06","author":"Lisa Anderson","text":"August FTE inventory posted to Reports Inventory page."}],"createdAt":"2025-09-01T08:00:00Z","updatedAt":"2026-08-06T15:00:00Z","frequency":"Yearly","criticalReport":"No","regulatoryReport":"No"},{"id":"cmr-023","itemId":"CMR-123","workType":"BAU","name":"PRA FRTB Q&A pack","description":"One-off Q&A pack for PRA on FRTB implementation and NAM/EMEA overlap.","status":"In Progress","priority":"Urgent","region":"EMEA","category":"Regulatory","owner":"Bob Rahmatov","requestor":"Risk Regulatory","team":"Reporting","cadence":"Ad hoc","frequency":"Ad hoc","criticalReport":"Yes","regulatoryReport":"Yes","startDate":"2026-08-04","targetDate":"2026-08-22","closeDate":null,"percentComplete":45,"jiraKey":"WCM-2223","notes":"Scope locked to 12 questions. Waiting on overlay evidence from Market Risk.","milestones":[{"name":"Question list locked","date":"2026-08-06","status":"Done"},{"name":"Draft pack","date":"2026-08-18","status":"In Progress"},{"name":"Submit to Regulatory","date":"2026-08-22","status":"Pending"}],"updates":[{"date":"2026-08-06","author":"Bob Rahmatov","text":"PRA question list agreed. Two items need NAM data."}],"createdAt":"2026-08-04T09:00:00Z","updatedAt":"2026-08-12T11:00:00Z"},{"id":"cmr-024","itemId":"CMR-124","workType":"BAU","name":"LATAM concentration deep-dive","description":"One-off name and sector concentration pack for LATAM Credit committee.","status":"UAT","priority":"High","region":"LATAM","category":"Ad-hoc","owner":"David Brown","requestor":"LATAM Credit","team":"Reporting","cadence":"Ad hoc","frequency":"Ad hoc","criticalReport":"No","regulatoryReport":"No","startDate":"2026-08-08","targetDate":"2026-08-21","closeDate":null,"percentComplete":70,"jiraKey":"WCM-2224","notes":"Committee wants Brazil vs Mexico split and a single-name heatmap. Draft in review.","milestones":[{"name":"Extract","date":"2026-08-10","status":"Done"},{"name":"Committee pack","date":"2026-08-21","status":"In Progress"}],"updates":[{"date":"2026-08-11","author":"David Brown","text":"Extract complete. Heatmap prototype shared."}],"createdAt":"2026-08-08T08:00:00Z","updatedAt":"2026-08-11T16:00:00Z"}];
  var STATUSES = [
    "Intake",
    "Scoping",
    "In Progress",
    "UAT",
    "On Hold",
    "Completed",
    "Cancelled",
  ];
  var KANBAN_STATUSES = [
    "Intake",
    "Scoping",
    "In Progress",
    "UAT",
    "On Hold",
    "Completed",
  ];
  var CLOSED_STATUSES = ["Completed", "Cancelled"];
  var FREQUENCIES = [
    "Daily",
    "Weekly",
    "Twice a month",
    "Monthly",
    "Quarterly",
    "Bi-quarterly",
    "Yearly",
    "Ad hoc",
  ];

  var statusColumnIds = {
    Intake: "kanban-intake",
    Scoping: "kanban-scoping",
    "In Progress": "kanban-inprogress",
    UAT: "kanban-uat",
    "On Hold": "kanban-onhold",
    Completed: "kanban-completed",
  };
  var statusCountIds = {
    All: "cmr-status-all",
    Intake: "cmr-status-intake",
    Scoping: "cmr-status-scoping",
    "In Progress": "cmr-status-inprogress",
    UAT: "cmr-status-uat",
    "On Hold": "cmr-status-onhold",
    Completed: "cmr-status-completed",
    Cancelled: "cmr-status-cancelled",
  };
  var kanbanCountIds = {
    Intake: "kanban-intake-count",
    Scoping: "kanban-scoping-count",
    "In Progress": "kanban-inprogress-count",
    UAT: "kanban-uat-count",
    "On Hold": "kanban-onhold-count",
    Completed: "kanban-completed-count",
  };

  var items = [];
  var filtered = [];
  var currentTab = "table";
  var workTypeFilter = "All";
  var statusFilter = "All";
  var regionFilter = "All";
  var priorityFilter = "All";
  var categoryFilter = "All";
  var ownerFilter = "All";
  var yearFilter = "All";
  var frequencyFilter = "All";
  var criticalFilter = "All";
  var regulatoryFilter = "All";
  var searchTerm = "";
  var viewingEditMode = false;
  var originalViewData = null;
  var currentPage = 1;
  var itemsPerPage = 25;
  var sortColumn = "itemId";
  var sortDirection = "asc";
  var summaryPage = 1;
  var summaryItemsPerPage = 25;
  var summarySortColumn = "itemId";
  var summarySortDirection = "asc";
  var cachedAttachmentId = null;
  var viewingId = null;
  var pendingDeleteId = null;
  var charts = { status: null, type: null, trend: null, timeline: null };
  var timelineChartItems = [];
  var timelineRenderToken = 0;
  var saveTimer = null;

  function fallbackToast(msg, type) {
    var host = document.getElementById("cmr-toast-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "cmr-toast-host";
      host.style.cssText =
        "position:fixed;top:80px;right:16px;z-index:100000;display:flex;flex-direction:column;gap:8px;";
      document.body.appendChild(host);
    }
    var colors = {
      success: { bg: "#f0fdf4", border: "#bbf7d0", text: "#166534" },
      error: { bg: "#fef2f2", border: "#fecaca", text: "#991b1b" },
      info: { bg: "#eff6ff", border: "#bfdbfe", text: "#1e40af" },
    };
    var c = colors[type] || colors.info;
    var el = document.createElement("div");
    el.style.cssText =
      "min-width:240px;max-width:360px;padding:12px 16px;border-radius:8px;border:1px solid " +
      c.border +
      ";background:" +
      c.bg +
      ";color:" +
      c.text +
      ";font-size:14px;box-shadow:0 10px 15px -3px rgba(0,0,0,.1);";
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3500);
  }

  function toast(fn, fallbackType) {
    return function (msg) {
      if (typeof window[fn] === "function") window[fn](msg);
      else fallbackToast(msg, fallbackType);
    };
  }
  var showSuccessToast = toast("showSuccessToast", "success");
  var showErrorToast = toast("showErrorToast", "error");
  var showInfoToast = toast("showInfoToast", "info");

  function isLocalHost() {
    return ["localhost", "127.0.0.1", ""].indexOf(window.location.hostname) !== -1;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(value) {
    if (!value) return "—";
    var d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function parseDateMs(value) {
    if (!value) return null;
    var s = String(value).slice(0, 10);
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10)).getTime();
    }
    var d = new Date(value);
    return isNaN(d.getTime()) ? null : d.getTime();
  }

  function itemSchedule(it) {
    var start = parseDateMs(it.startDate) || parseDateMs(it.createdAt);
    var end = parseDateMs(it.closeDate) || parseDateMs(it.targetDate);
    if (!start) return null;
    if (!end) end = start + 14 * 86400000;
    if (end < start) end = start + 86400000;
    return { start: start, end: end };
  }

  function todayISO() {
    return new Date().toISOString().split("T")[0];
  }

  function itemMatchesYear(it, year) {
    var dates = [it.startDate, it.closeDate, it.targetDate, it.createdAt, it.updatedAt];
    for (var i = 0; i < dates.length; i++) {
      if (dates[i] && String(dates[i]).slice(0, 4) === String(year)) return true;
    }
    return false;
  }

  function collectYears() {
    var set = {};
    items.forEach(function (it) {
      [it.startDate, it.closeDate, it.targetDate, it.createdAt].forEach(function (d) {
        if (d) set[String(d).slice(0, 4)] = true;
      });
    });
    return Object.keys(set).sort().reverse();
  }

  function monthLabel(ym) {
    var names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var parts = String(ym).split("-");
    var m = parseInt(parts[1], 10) - 1;
    var y = parts[0];
    if (m >= 0 && m < 12) return names[m] + " " + y;
    return ym;
  }

  function relativeTime(timestamp) {
    if (!timestamp) return "Unknown";
    var date = new Date(timestamp);
    if (isNaN(date.getTime())) return String(timestamp);
    var diffMs = Date.now() - date.getTime();
    var mins = Math.floor(diffMs / 60000);
    var hours = Math.floor(diffMs / 3600000);
    var days = Math.floor(diffMs / 86400000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + "m ago";
    if (hours < 24) return hours + "h ago";
    if (days < 7) return days + "d ago";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function ensureTimeline(it) {
    if (!it.timeline) it.timeline = [];
    if (it.timeline.length) return;
    it.timeline.push({
      type: "created",
      user: it.requestor || it.owner || "System",
      timestamp: it.createdAt || it.startDate || new Date().toISOString(),
    });
    (it.updates || []).forEach(function (u) {
      it.timeline.push({
        type: "update",
        user: u.author || "Reporting team",
        timestamp: u.date,
        comment: u.text,
      });
    });
  }

  function pushTimeline(it, type, user, comment, changes) {
    ensureTimeline(it);
    it.timeline.push({
      type: type,
      user: user || it.owner || "Reporting team",
      timestamp: new Date().toISOString(),
      comment: comment || null,
      changes: changes || null,
    });
  }

  var VIEW_DISPLAY_FIELDS = [
    "view-name-display",
    "view-description-display",
    "view-workType-display",
    "view-status-display",
    "view-priority-display",
    "view-region-display",
    "view-owner-display",
    "view-requestor-display",
    "view-start-display",
    "view-target-display",
    "view-close-display",
    "view-category-display",
    "view-frequency-display",
    "view-critical-display",
    "view-regulatory-display",
    "view-notes-display",
  ];
  var VIEW_EDIT_FIELDS = [
    "view-name-edit",
    "view-description-edit",
    "view-percent-edit",
    "view-workType-edit",
    "view-status-edit",
    "view-priority-edit",
    "view-region-edit",
    "view-owner-edit",
    "view-requestor-edit",
    "view-start-edit",
    "view-target-edit",
    "view-close-edit",
    "view-category-edit",
    "view-frequency-edit",
    "view-critical-edit",
    "view-regulatory-edit",
    "view-notes-edit",
  ];

  function setHtml(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function toggleFieldHidden(ids, hide) {
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (hide) el.classList.add("hidden");
      else el.classList.remove("hidden");
    });
  }

  function timelineAction(entry) {
    if (entry.type === "created") return "created this item";
    if (entry.type === "update") return "updated the item";
    if (entry.type === "comment") return "added a comment";
    return "performed an action";
  }

  function timelineDotClass(type) {
    if (type === "created") return "bg-green-400 ring ring-green-300";
    if (type === "update") return "bg-blue-400 ring ring-blue-300";
    return "bg-gray-100 ring ring-gray-300";
  }

  function populateViewOverlay(it) {
    ensureTimeline(it);
    setText("view-itemId", it.itemId || "—");
    setText("view-name", it.name || "Item details");
    setText("view-type-sidebar", it.workType === "BAU" ? "BAU Report" : "Project");
    setText("view-priority-sidebar", it.priority || "—");
    setText("view-owner-sidebar", it.owner || "—");
    setText("view-region-sidebar", it.region || "—");

    var statusBadge = document.getElementById("view-status-badge");
    if (statusBadge) {
      statusBadge.textContent = it.status || "Intake";
      statusBadge.className = STATUS_BADGE_RING[it.status] || STATUS_BADGE_RING.Intake;
    }

    var priorityEl = document.getElementById("view-priority-sidebar");
    if (priorityEl) {
      var pcls = {
        Urgent: "!text-base font-medium text-error-600",
        High: "!text-base font-medium text-warning-600",
        Medium: "!text-base font-medium text-blue-600",
        Low: "!text-base font-medium text-success-600",
      };
      priorityEl.className = pcls[it.priority] || "!text-base font-medium text-gray-900";
    }

    setText("view-name-display", it.name || "—");
    setVal("view-name-edit", it.name);
    setText("view-description-display", it.description || "No description provided");
    setVal("view-description-edit", it.description);
    setText("view-percent", String(Number(it.percentComplete) || 0));
    setVal("view-percent-edit", Number(it.percentComplete) || 0);
    var bar = document.getElementById("view-progress-bar");
    if (bar) bar.style.width = (Number(it.percentComplete) || 0) + "%";

    setHtml("view-workType-display", badge(it.workType === "BAU" ? "BAU Report" : "Project", workTypeClass(it.workType)));
    setVal("view-workType-edit", it.workType || "Project");
    setHtml("view-status-display", badge(it.status || "Intake", statusClass(it.status)));
    setVal("view-status-edit", it.status || "Intake");
    setHtml("view-priority-display", badge(it.priority || "—", priorityClass(it.priority)));
    setVal("view-priority-edit", it.priority || "Medium");
    setHtml("view-region-display", badge(it.region || "—", regionClass(it.region)));
    setVal("view-region-edit", it.region || "NAM");

    setText("view-owner-display", it.owner || "—");
    setVal("view-owner-edit", it.owner);
    setText("view-requestor-display", it.requestor || "—");
    setVal("view-requestor-edit", it.requestor);
    setText("view-start-display", formatDate(it.startDate));
    setVal("view-start-edit", it.startDate);
    setText("view-target-display", formatDate(it.targetDate));
    setVal("view-target-edit", it.targetDate);
    setText("view-close-display", formatDate(it.closeDate));
    setVal("view-close-edit", it.closeDate);
    setText("view-category-display", it.category || "—");
    setVal("view-category-edit", it.category || "Dashboard");
    setText("view-frequency-display", itemFrequency(it) || "—");
    setVal("view-frequency-edit", itemFrequency(it));
    setHtml(
      "view-critical-display",
      it.workType === "BAU" ? yesNoBadge(it.criticalReport) : "—"
    );
    setVal("view-critical-edit", it.criticalReport === "Yes" ? "Yes" : "No");
    setHtml(
      "view-regulatory-display",
      it.workType === "BAU" ? yesNoBadge(it.regulatoryReport) : "—"
    );
    setVal("view-regulatory-edit", it.regulatoryReport === "Yes" ? "Yes" : "No");
    setText("view-notes-display", it.notes || "No notes yet");
    setVal("view-notes-edit", it.notes || "");
    syncBauFields();

    var ms = document.getElementById("view-milestones");
    if (ms) {
      if (!it.milestones || !it.milestones.length) {
        ms.innerHTML = '<p class="!text-base text-gray-500">No milestones yet.</p>';
      } else {
        ms.innerHTML = it.milestones
          .map(function (m) {
            return (
              '<div class="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">' +
              '<div><p class="!text-base font-medium text-gray-800">' +
              escapeHtml(m.name) +
              '</p><p class="!text-base text-gray-500">' +
              formatDate(m.date) +
              "</p></div>" +
              badge(
                m.status || "Pending",
                statusClass(m.status === "Done" ? "Completed" : m.status === "In Progress" ? "In Progress" : "Intake")
              ) +
              "</div>"
            );
          })
          .join("");
      }
    }
  }

  function setViewModeUI() {
    toggleFieldHidden(VIEW_DISPLAY_FIELDS, false);
    toggleFieldHidden(VIEW_EDIT_FIELDS, true);
    var editBtn = document.getElementById("view-item-edit-btn");
    var saveBtns = document.getElementById("view-item-save-cancel-btns");
    if (editBtn) editBtn.classList.remove("hidden");
    if (saveBtns) saveBtns.classList.add("hidden");
    syncBauFields();
  }

  function setEditModeUI() {
    toggleFieldHidden(VIEW_DISPLAY_FIELDS, true);
    toggleFieldHidden(VIEW_EDIT_FIELDS, false);
    var editBtn = document.getElementById("view-item-edit-btn");
    var saveBtns = document.getElementById("view-item-save-cancel-btns");
    if (editBtn) editBtn.classList.add("hidden");
    if (saveBtns) saveBtns.classList.remove("hidden");
    syncBauFields();
  }

  function renderItemTimeline(it) {
    var ul = document.getElementById("cmrTimeline");
    if (!ul) return;
    ensureTimeline(it);
    var timeline = (it.timeline || []).slice().sort(function (a, b) {
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
    if (!timeline.length) {
      ul.innerHTML =
        '<li class="relative flex gap-x-4">' +
        '<div class="relative flex size-6 flex-none items-center justify-center">' +
        '<div class="size-1.5 rounded-full bg-gray-100 ring ring-gray-300"></div></div>' +
        '<p class="flex-auto py-0.5 !text-base text-gray-500"><span class="font-medium text-gray-900">System</span> created this item.</p>' +
        '<time class="flex-none py-0.5 !text-base text-gray-500">Just now</time></li>';
      return;
    }
    ul.innerHTML = timeline
      .map(function (entry, index) {
        var isLast = index === timeline.length - 1;
        var changesHtml = "";
        if (entry.changes && entry.changes.length) {
          changesHtml =
            '<div class="mt-2 space-y-1 !text-sm text-gray-600">' +
            entry.changes
              .map(function (c) {
                return "<div>• " + escapeHtml(c) + "</div>";
              })
              .join("") +
            "</div>";
        }
        var commentHtml = entry.comment
          ? '<div class="mt-2 !text-base text-gray-600 italic">"' + escapeHtml(entry.comment) + '"</div>'
          : "";
        return (
          '<li class="relative flex gap-x-4">' +
          (isLast
            ? ""
            : '<div class="absolute top-0 -bottom-6 left-0 flex w-6 justify-center"><div class="w-px bg-gray-200"></div></div>') +
          '<div class="relative flex size-6 flex-none items-center justify-center">' +
          '<div class="size-1.5 rounded-full ' +
          timelineDotClass(entry.type) +
          '"></div></div>' +
          '<div class="flex-auto"><p class="py-0.5 !text-base"><span class="font-medium text-gray-900">' +
          escapeHtml(entry.user || "System") +
          '</span> <span class="text-gray-500">' +
          timelineAction(entry) +
          "</span></p>" +
          changesHtml +
          commentHtml +
          "</div>" +
          '<time class="flex-none py-0.5 !text-base text-gray-500">' +
          relativeTime(entry.timestamp) +
          "</time></li>"
        );
      })
      .join("");
  }

  function setDropdownLabel(dropdownKey, text) {
    var dd = document.querySelector('.cmr-dd[data-dropdown="' + dropdownKey + '"]');
    if (!dd) return;
    var label = dd.querySelector("[data-dd-label]");
    if (label) label.textContent = text;
  }

  var STATUS_COLORS = {
    Intake: "#98a2b3",
    Scoping: "#7c3aed",
    "In Progress": "#f97316",
    UAT: "#3b82f6",
    "On Hold": "#eab308",
    Completed: "#10b981",
    Cancelled: "#f04438",
  };

  var STATUS_BADGE_RING = {
    Intake: "rounded-md bg-gray-100 px-2 py-1 !text-base font-medium text-gray-700 ring-1 ring-gray-400/20 ring-inset",
    Scoping: "rounded-md bg-purple-50 px-2 py-1 !text-base font-medium text-purple-700 ring-1 ring-purple-600/20 ring-inset",
    "In Progress": "rounded-md bg-orange-50 px-2 py-1 !text-base font-medium text-orange-700 ring-1 ring-orange-600/20 ring-inset",
    UAT: "rounded-md bg-blue-50 px-2 py-1 !text-base font-medium text-blue-700 ring-1 ring-blue-600/20 ring-inset",
    "On Hold": "rounded-md bg-yellow-50 px-2 py-1 !text-base font-medium text-yellow-700 ring-1 ring-yellow-600/20 ring-inset",
    Completed: "rounded-md bg-emerald-50 px-2 py-1 !text-base font-medium text-emerald-700 ring-1 ring-emerald-600/20 ring-inset",
    Cancelled: "rounded-md bg-red-50 px-2 py-1 !text-base font-medium text-red-700 ring-1 ring-red-600/20 ring-inset",
  };

  function isOverdue(item) {
    if (!item.targetDate) return false;
    if (CLOSED_STATUSES.indexOf(item.status) !== -1) return false;
    return item.targetDate < todayISO();
  }

  function cycleDays(item) {
    if (!item.startDate || !item.closeDate) return null;
    var a = new Date(item.startDate);
    var b = new Date(item.closeDate);
    if (isNaN(a) || isNaN(b)) return null;
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  function nextItemId() {
    var max = 100;
    items.forEach(function (it) {
      var m = String(it.itemId || "").match(/(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return "CMR-" + (max + 1);
  }

  function uid() {
    return "cmr-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
  }

  function statusClass(status) {
    var map = {
      Intake: "bg-gray-100 text-gray-700",
      Scoping: "bg-purple-50 text-purple-700",
      "In Progress": "bg-orange-50 text-orange-700",
      UAT: "bg-blue-50 text-blue-700",
      "On Hold": "bg-yellow-50 text-yellow-700",
      Completed: "bg-emerald-50 text-emerald-700",
      Cancelled: "bg-red-50 text-red-700",
    };
    return map[status] || "bg-gray-100 text-gray-700";
  }

  function workTypeClass(type) {
    return type === "BAU"
      ? "bg-teal-50 text-teal-600"
      : "bg-purple-50 text-purple-700";
  }

  function priorityClass(priority) {
    var map = {
      Low: "bg-gray-100 text-gray-700",
      Medium: "bg-blue-50 text-blue-700",
      High: "bg-orange-50 text-orange-700",
      Urgent: "bg-red-50 text-red-700",
    };
    return map[priority] || "bg-gray-100 text-gray-700";
  }

  function regionClass(region) {
    var map = {
      NAM: "bg-blue-50 text-blue-700",
      EMEA: "bg-purple-50 text-purple-700",
      APAC: "bg-green-50 text-green-700",
      LATAM: "bg-amber-50 text-amber-700",
      Global: "bg-gray-100 text-gray-700",
    };
    return map[region] || "bg-gray-100 text-gray-700";
  }

  function yesNoClass(value) {
    return value === "Yes" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-600";
  }

  function yesNoBadge(value) {
    var v = value === "Yes" ? "Yes" : "No";
    return badge(v, yesNoClass(v));
  }

  function itemFrequency(it) {
    if (!it || it.workType !== "BAU") return "";
    return it.frequency || it.cadence || "";
  }

  function isAdhocItem(it) {
    return !!(it && it.workType === "BAU" && itemFrequency(it) === "Ad hoc");
  }

  function isRecurringBau(it) {
    return !!(it && it.workType === "BAU" && itemFrequency(it) !== "Ad hoc");
  }

  function matchesWorkTypeFilter(it) {
    if (workTypeFilter === "All") return true;
    if (workTypeFilter === "Project") return it.workType === "Project";
    if (workTypeFilter === "BAU") return isRecurringBau(it);
    if (workTypeFilter === "Adhoc") return isAdhocItem(it);
    return it.workType === workTypeFilter;
  }

  function typeBadgeLabel(it) {
    if (isAdhocItem(it)) return "Ad hoc";
    if (it.workType === "BAU") return "BAU";
    return "Project";
  }

  function typeBadgeClass(it) {
    if (isAdhocItem(it)) return "bg-amber-50 text-amber-700";
    return workTypeClass(it.workType);
  }

  function notesCell(it) {
    var n = String((it && it.notes) || "").trim();
    if (!n) return '<span class="!text-base text-gray-400">—</span>';
    return (
      '<div class="cmr-notes-cell !text-base text-gray-600" title="' +
      escapeHtml(n) +
      '">' +
      escapeHtml(n) +
      "</div>"
    );
  }

  function pctOf(part, total) {
    return total ? Math.round((part / total) * 100) + "%" : "0%";
  }

  function uniqueCount(list, keyFn) {
    var seen = {};
    var n = 0;
    (list || []).forEach(function (it) {
      var k = keyFn(it);
      if (!k || seen[k]) return;
      seen[k] = true;
      n += 1;
    });
    return n;
  }

  function summaryMode() {
    if (workTypeFilter === "Adhoc" || frequencyFilter === "Ad hoc") return "adhoc";
    if (workTypeFilter === "BAU") return "bau";
    if (workTypeFilter === "Project") return "project";
    var hasP = false;
    var hasB = false;
    var hasA = false;
    filtered.forEach(function (it) {
      if (it.workType === "Project") hasP = true;
      else if (isAdhocItem(it)) hasA = true;
      else if (it.workType === "BAU") hasB = true;
    });
    if (hasA && !hasP && !hasB) return "adhoc";
    if (hasB && !hasP && !hasA) return "bau";
    if (hasP && !hasB && !hasA) return "project";
    return "all";
  }

  function normalizeItem(it) {
    if (!it) return it;
    var isBau = it.workType === "BAU";
    it.frequency = isBau ? it.frequency || it.cadence || "" : "";
    it.cadence = it.frequency || null;
    if (isBau) {
      it.criticalReport = it.criticalReport === "Yes" ? "Yes" : "No";
      it.regulatoryReport = it.regulatoryReport === "Yes" ? "Yes" : "No";
    } else {
      it.criticalReport = "";
      it.regulatoryReport = "";
    }
    return it;
  }

  function normalizeItems(list) {
    return (list || []).map(function (it) {
      return normalizeItem(it);
    });
  }

  function bauCell(it, html) {
    if (!it || it.workType !== "BAU") {
      return '<span class="!text-base text-gray-400">—</span>';
    }
    return html;
  }

  function syncBauFields() {
    var viewModal = document.getElementById("cmrViewModal");
    var viewOpen =
      viewModal &&
      viewModal.classList.contains("flex") &&
      !viewModal.classList.contains("hidden");
    var workType = "Project";
    if (viewOpen) {
      workType = viewingEditMode
        ? val("view-workType-edit") || "Project"
        : (items.find(function (x) {
            return x.id === viewingId;
          }) || {}).workType || "Project";
    } else {
      workType = val("cmr-workType") || "Project";
    }
    var isBau = workType === "BAU";
    document.querySelectorAll(".cmr-bau-only").forEach(function (el) {
      el.classList.toggle("hidden", !isBau);
    });
  }

  function badge(text, cls) {
    return (
      '<span class="inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 !text-base font-medium ' +
      cls +
      '">' +
      escapeHtml(text) +
      "</span>"
    );
  }

  function initials(name) {
    if (!name) return "?";
    var parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function applyFilters() {
    var q = searchTerm.trim().toLowerCase();
    filtered = items.filter(function (it) {
      if (!matchesWorkTypeFilter(it)) return false;
      if (statusFilter !== "All" && it.status !== statusFilter) return false;
      if (regionFilter !== "All" && it.region !== regionFilter) return false;
      if (priorityFilter !== "All" && it.priority !== priorityFilter) return false;
      if (categoryFilter !== "All" && it.category !== categoryFilter) return false;
      if (ownerFilter !== "All" && it.owner !== ownerFilter) return false;
      if (yearFilter !== "All" && !itemMatchesYear(it, yearFilter)) return false;
      if (frequencyFilter !== "All" && itemFrequency(it) !== frequencyFilter) return false;
      if (criticalFilter !== "All") {
        if (it.workType !== "BAU" || (it.criticalReport || "No") !== criticalFilter) return false;
      }
      if (regulatoryFilter !== "All") {
        if (it.workType !== "BAU" || (it.regulatoryReport || "No") !== regulatoryFilter) return false;
      }
      if (q) {
        var hay = [
          it.itemId,
          it.name,
          it.description,
          it.owner,
          it.requestor,
          it.region,
          it.category,
          it.notes,
          it.workType,
          it.status,
          itemFrequency(it),
          it.criticalReport,
          it.regulatoryReport,
          it.notes,
        ]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (sortColumn) {
      filtered.sort(function (a, b) {
        var av = a[sortColumn] == null ? "" : String(a[sortColumn]).toLowerCase();
        var bv = b[sortColumn] == null ? "" : String(b[sortColumn]).toLowerCase();
        if (av < bv) return sortDirection === "asc" ? -1 : 1;
        if (av > bv) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    var maxPage = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
    if (currentPage > maxPage) currentPage = maxPage;
  }

  function updatePillActive(containerId, attr, value, pillClass, countClass) {
    var root = document.getElementById(containerId);
    if (!root) return;
    root.querySelectorAll("." + pillClass).forEach(function (btn) {
      var on = btn.getAttribute(attr) === value;
      btn.classList.toggle("is-active", on);
      var count = btn.querySelector("." + countClass);
      if (count) count.classList.toggle("is-active", on);
    });
  }

  function updateCounts() {
    var typeBase = items.filter(function (it) {
      if (statusFilter !== "All" && it.status !== statusFilter) return false;
      if (regionFilter !== "All" && it.region !== regionFilter) return false;
      if (priorityFilter !== "All" && it.priority !== priorityFilter) return false;
      if (categoryFilter !== "All" && it.category !== categoryFilter) return false;
      if (ownerFilter !== "All" && it.owner !== ownerFilter) return false;
      if (yearFilter !== "All" && !itemMatchesYear(it, yearFilter)) return false;
      if (frequencyFilter !== "All" && itemFrequency(it) !== frequencyFilter) return false;
      if (criticalFilter !== "All") {
        if (it.workType !== "BAU" || (it.criticalReport || "No") !== criticalFilter) return false;
      }
      if (regulatoryFilter !== "All") {
        if (it.workType !== "BAU" || (it.regulatoryReport || "No") !== regulatoryFilter) return false;
      }
      return true;
    });
    setText("cmr-count-all", typeBase.length);
    setText(
      "cmr-count-project",
      typeBase.filter(function (i) {
        return i.workType === "Project";
      }).length
    );
    setText(
      "cmr-count-bau",
      typeBase.filter(isRecurringBau).length
    );
    setText(
      "cmr-count-adhoc",
      typeBase.filter(isAdhocItem).length
    );

    var statusBase = items.filter(function (it) {
      if (!matchesWorkTypeFilter(it)) return false;
      if (regionFilter !== "All" && it.region !== regionFilter) return false;
      if (priorityFilter !== "All" && it.priority !== priorityFilter) return false;
      if (categoryFilter !== "All" && it.category !== categoryFilter) return false;
      if (ownerFilter !== "All" && it.owner !== ownerFilter) return false;
      if (yearFilter !== "All" && !itemMatchesYear(it, yearFilter)) return false;
      if (frequencyFilter !== "All" && itemFrequency(it) !== frequencyFilter) return false;
      if (criticalFilter !== "All") {
        if (it.workType !== "BAU" || (it.criticalReport || "No") !== criticalFilter) return false;
      }
      if (regulatoryFilter !== "All") {
        if (it.workType !== "BAU" || (it.regulatoryReport || "No") !== regulatoryFilter) return false;
      }
      return true;
    });
    populateStatusFilter(statusBase);
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function populateOwnerFilter() {
    var box = document.getElementById("cmrOwnerFilterOptions");
    if (!box) return;
    var owners = [];
    items.forEach(function (it) {
      if (it.owner && owners.indexOf(it.owner) === -1) owners.push(it.owner);
    });
    owners.sort();
    var html =
      '<button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setOwnerFilter(\'All\', this)">All Owners</button>';
    owners.forEach(function (o) {
      html +=
        '<button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setOwnerFilter(\'' +
        o.replace(/'/g, "\\'") +
        "', this)\">" +
        escapeHtml(o) +
        "</button>";
    });
    box.innerHTML = html;
  }

  function filterOptionHtml(onclick, label, count) {
    var countHtml =
      count == null
        ? ""
        : ' <span class="ml-auto inline-flex rounded-full bg-gray-100 px-2 py-0.5 !text-base font-medium text-gray-600">' +
          count +
          "</span>";
    return (
      '<button type="button" class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="' +
      onclick +
      '"><span>' +
      escapeHtml(label) +
      "</span>" +
      countHtml +
      "</button>"
    );
  }

  function populateStatusFilter(statusBase) {
    var box = document.getElementById("cmrStatusFilterOptions");
    if (!box) return;
    var html = filterOptionHtml("Cmr.setStatusFilter('All', this)", "All Statuses", statusBase.length);
    STATUSES.forEach(function (s) {
      var n = statusBase.filter(function (i) {
        return i.status === s;
      }).length;
      html += filterOptionHtml("Cmr.setStatusFilter('" + s + "', this)", s, n);
    });
    box.innerHTML = html;
  }

  function populateYearFilter() {
    var box = document.getElementById("cmrYearFilterOptions");
    if (!box) return;
    var years = collectYears();
    var html = filterOptionHtml("Cmr.setYearFilter('All', this)", "All Years");
    years.forEach(function (y) {
      html += filterOptionHtml("Cmr.setYearFilter('" + y + "', this)", y);
    });
    box.innerHTML = html;
  }

  function renderAppliedFilters() {
    var box = document.getElementById("activeFiltersBadges");
    if (!box) return;
    var chips = [];
    if (searchTerm) chips.push({ key: "search", label: "Search", value: '"' + searchTerm + '"' });
    if (workTypeFilter !== "All")
      chips.push({
        key: "workType",
        label: "Type",
        value:
          workTypeFilter === "BAU"
            ? "BAU Reports"
            : workTypeFilter === "Adhoc"
            ? "Ad hoc"
            : "Projects",
      });
    if (statusFilter !== "All") chips.push({ key: "status", label: "Status", value: statusFilter });
    if (regionFilter !== "All") chips.push({ key: "region", label: "Region", value: regionFilter });
    if (priorityFilter !== "All") chips.push({ key: "priority", label: "Priority", value: priorityFilter });
    if (categoryFilter !== "All") chips.push({ key: "category", label: "Category", value: categoryFilter });
    if (ownerFilter !== "All") chips.push({ key: "owner", label: "Owner", value: ownerFilter });
    if (yearFilter !== "All") chips.push({ key: "year", label: "Year", value: yearFilter });
    if (frequencyFilter !== "All") chips.push({ key: "frequency", label: "Frequency", value: frequencyFilter });
    if (criticalFilter !== "All") chips.push({ key: "critical", label: "Critical", value: criticalFilter });
    if (regulatoryFilter !== "All") chips.push({ key: "regulatory", label: "Regulatory", value: regulatoryFilter });
    if (!chips.length) {
      box.style.display = "none";
      box.innerHTML = "";
      updateFilterButton();
      return;
    }
    box.style.display = "flex";
    box.innerHTML =
      chips
        .map(function (c) {
          return (
            '<span class="inline-flex items-center bg-white !text-base text-gray-600 border border-gray-300 rounded-lg gap-x-2 py-1.5 pl-3 pr-1">' +
            '<span class="text-gray-600">' +
            escapeHtml(c.label) +
            "</span>" +
            '<span class="h-4 w-px bg-gray-300"></span>' +
            '<span class="font-medium text-gray-800">' +
            escapeHtml(c.value) +
            "</span>" +
            '<button type="button" onclick="Cmr.removeAppliedFilter(\'' +
            c.key +
            '\')" class="flex h-5 w-5 items-center justify-center rounded text-gray-500 hover:bg-gray-100 hover:text-gray-700" aria-label="Remove">' +
            '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>' +
            "</button></span>"
          );
        })
        .join("");
    updateFilterButton();
  }

  function updateFilterButton() {
    var n = 0;
    if (statusFilter !== "All") n += 1;
    if (regionFilter !== "All") n += 1;
    if (priorityFilter !== "All") n += 1;
    if (categoryFilter !== "All") n += 1;
    if (ownerFilter !== "All") n += 1;
    if (yearFilter !== "All") n += 1;
    if (frequencyFilter !== "All") n += 1;
    if (criticalFilter !== "All") n += 1;
    if (regulatoryFilter !== "All") n += 1;
    var count = document.getElementById("cmrFilterCount");
    var btn = document.getElementById("cmrFilterButton");
    if (count) {
      count.textContent = String(n);
      count.classList.toggle("hidden", n === 0);
    }
    if (btn) btn.classList.toggle("is-active", n > 0);
  }

  function renderTable() {
    var tbody = document.getElementById("cmrTableBody");
    if (!tbody) return;
    var start = (currentPage - 1) * itemsPerPage;
    var pageItems = filtered.slice(start, start + itemsPerPage);
    if (!pageItems.length) {
      tbody.innerHTML =
        '<tr><td colspan="14" class="px-6 py-12 text-center !text-base text-gray-500">No items match the current filters.</td></tr>';
    } else {
      tbody.innerHTML = pageItems
        .map(function (it) {
          var overdue = isOverdue(it);
          var pct = Number(it.percentComplete) || 0;
          return (
            "<tr class=\"hover:bg-gray-50 dark:hover:bg-white/[0.03]\">" +
            '<td class="px-6 py-3 text-center whitespace-nowrap">' +
            '<div class="inline-flex items-center gap-1">' +
            '<button type="button" class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-500" title="View" onclick="Cmr.viewItem(\'' +
            it.id +
            '\')"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg></button>' +
            '<button type="button" class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-500" title="Edit" onclick="Cmr.viewItem(\'' +
            it.id +
            "', true)\"><svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z\"/></svg></button>" +
            '<button type="button" class="rounded-lg p-1.5 text-error-500 hover:bg-error-50 hover:text-error-600" title="Delete" onclick="event.stopPropagation(); Cmr.deleteItem(\'' +
            it.id +
            '\')"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>' +
            "</div></td>" +
            '<td class="px-6 py-3 text-center whitespace-nowrap"><button type="button" class="!text-base font-medium text-brand-500 hover:text-brand-600" onclick="Cmr.viewItem(\'' +
            it.id +
            "')\">" +
            escapeHtml(it.itemId) +
            "</button></td>" +
            '<td class="px-6 py-3 text-center">' +
            badge(typeBadgeLabel(it), typeBadgeClass(it)) +
            "</td>" +
            '<td class="px-6 py-3 text-left whitespace-nowrap" style="min-width:220px;max-width:320px">' +
            '<div class="cmr-name-cell" title="' +
            escapeHtml(it.name) +
            '">' +
            '<span class="cmr-name-text">' +
            escapeHtml(it.name) +
            "</span>" +
            (overdue ? '<span class="cmr-overdue-flag">Overdue</span>' : "") +
            "</div></td>" +
            '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' +
            escapeHtml(it.owner || "—") +
            "</td>" +
            '<td class="px-6 py-3 text-center">' +
            badge(it.region || "—", regionClass(it.region)) +
            "</td>" +
            '<td class="px-6 py-3 text-center whitespace-nowrap">' +
            statusDropdown(it) +
            "</td>" +
            '<td class="px-6 py-3 text-center" style="min-width:120px"><div class="cmr-progress-bar mx-auto" style="width:96px"><span style="width:' +
            pct +
            '%"></span></div><div class="mt-1 !text-base text-gray-500">' +
            pct +
            "%</div></td>" +
            '<td class="px-6 py-3 text-center whitespace-nowrap !text-base ' +
            (overdue ? "text-red-600 font-medium" : "text-gray-700") +
            '">' +
            formatDate(it.targetDate) +
            "</td>" +
            '<td class="px-6 py-3 text-center">' +
            badge(it.priority || "—", priorityClass(it.priority)) +
            "</td>" +
            '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' +
            bauCell(it, escapeHtml(itemFrequency(it) || "—")) +
            "</td>" +
            '<td class="px-6 py-3 text-center">' +
            bauCell(it, yesNoBadge(it.criticalReport)) +
            "</td>" +
            '<td class="px-6 py-3 text-center">' +
            bauCell(it, yesNoBadge(it.regulatoryReport)) +
            "</td>" +
            '<td class="px-6 py-3 text-left">' +
            notesCell(it) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
    }
    updatePaginationInfo();
    updateSortIndicators();
  }

  function statusDropdown(it) {
    var opts = STATUSES.map(function (s) {
      return (
        '<button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100 ' +
        (s === it.status ? "bg-gray-50" : "") +
        "\" onclick=\"Cmr.changeStatus('" +
        it.id +
        "', '" +
        s +
        "')\">" +
        escapeHtml(s) +
        "</button>"
      );
    }).join("");
    return (
      '<div class="cmr-dd relative inline-block" data-dropdown="status-' +
      it.id +
      '">' +
      '<button type="button" onclick="Cmr.toggleDropdown(this); event.stopPropagation();" class="cmr-status-pill inline-flex items-center flex-nowrap gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 !text-base font-medium ' +
      statusClass(it.status) +
      ' hover:opacity-80">' +
      escapeHtml(it.status) +
      '<svg class="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></button>' +
      '<div class="cmr-dd-panel absolute z-[9999] mt-1 w-44 space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">' +
      opts +
      "</div></div>"
    );
  }

  function updatePaginationInfo() {
    var total = filtered.length;
    var start = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    var end = Math.min(currentPage * itemsPerPage, total);
    var pages = Math.max(1, Math.ceil(total / itemsPerPage) || 1);
    setText("cmrShowingStart", start);
    setText("cmrShowingEnd", end);
    setText("cmrTotalItems", total);
    setText("cmrCurrentPage", currentPage);
    setText("cmrTotalPages", pages);
    var prev = document.getElementById("cmrPrevButton");
    var next = document.getElementById("cmrNextButton");
    if (prev) prev.disabled = currentPage <= 1;
    if (next) next.disabled = currentPage >= pages;
  }

  function updateSortIndicators() {
    ["itemId", "workType", "owner", "region", "status", "targetDate", "priority", "frequency", "criticalReport", "regulatoryReport", "notes"].forEach(
      function (col) {
        var el = document.getElementById("cmr-sort-" + col);
        if (!el) return;
        el.textContent = sortColumn === col ? (sortDirection === "asc" ? " ↑" : " ↓") : "";
      }
    );
  }

  function renderKanban() {
    var empty =
      '<div class="flex items-center justify-center p-8 text-gray-400"><div class="text-center"><p class="!text-base">No items</p></div></div>';
    KANBAN_STATUSES.forEach(function (status) {
      var col = document.getElementById(statusColumnIds[status]);
      if (!col) return;
      var list = filtered.filter(function (it) {
        return it.status === status;
      });
      setText(kanbanCountIds[status], list.length);
      if (!list.length) {
        col.innerHTML = empty;
        return;
      }
      col.innerHTML = list
        .map(function (it) {
          var overdue = isOverdue(it);
          return (
            '<div draggable="true" ondragstart="Cmr.drag(event, \'' +
            it.id +
            '\')" class="cmr-task rounded-xl border border-gray-200 bg-white p-4 shadow-theme-sm dark:border-gray-800 cursor-grab" data-item-id="' +
            it.id +
            '">' +
            '<div class="flex items-start justify-between gap-3">' +
            '<div class="flex-1 min-w-0" onclick="Cmr.viewItem(\'' +
            it.id +
            '\')" style="cursor:pointer">' +
            '<div class="mb-2 flex flex-wrap gap-1">' +
            badge(typeBadgeLabel(it), typeBadgeClass(it)) +
            badge(it.priority || "", priorityClass(it.priority)) +
            (it.workType === "BAU" && it.criticalReport === "Yes"
              ? badge("Critical", "bg-emerald-50 text-emerald-700")
              : "") +
            (it.workType === "BAU" && it.regulatoryReport === "Yes"
              ? badge("Regulatory", "bg-blue-50 text-blue-700")
              : "") +
            (overdue ? badge("Overdue", "bg-red-50 text-red-700") : "") +
            "</div>" +
            '<h4 class="mb-2 !text-base text-gray-800 dark:text-white/90">' +
            escapeHtml(it.itemId) +
            " · " +
            escapeHtml(it.name) +
            "</h4>" +
            '<div class="cmr-progress-bar mb-2"><span style="width:' +
            (Number(it.percentComplete) || 0) +
            '%"></span></div>' +
            '<div class="flex flex-wrap items-center gap-2 !text-base text-gray-500">' +
            '<span>' +
            formatDate(it.targetDate) +
            "</span>" +
            (itemFrequency(it) ? "<span>· " + escapeHtml(itemFrequency(it)) + "</span>" : "") +
            (it.notes
              ? '<div class="mt-2 cmr-notes-cell !text-base text-gray-500">' +
                escapeHtml(it.notes) +
                "</div>"
              : "") +
            "</div></div>" +
            '<div class="h-9 w-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-medium !text-base flex-shrink-0">' +
            escapeHtml(initials(it.owner)) +
            "</div></div></div>"
          );
        })
        .join("");
    });
    initKanbanScroll();
  }

  function initKanbanScroll() {
    Object.keys(statusColumnIds).forEach(function (s) {
      var col = document.getElementById(statusColumnIds[s]);
      if (!col || col._cmrScrollBound) return;
      col._cmrScrollBound = true;
      var t;
      col.addEventListener("scroll", function () {
        col.classList.add("scrolling");
        clearTimeout(t);
        t = setTimeout(function () {
          col.classList.remove("scrolling");
        }, 600);
      });
    });
  }

  function renderSummary() {
    var mode = summaryMode();
    var list = filtered;
    var total = list.length;
    var projects = list.filter(function (i) {
      return i.workType === "Project";
    }).length;
    var bau = list.filter(isRecurringBau).length;
    var adhoc = list.filter(isAdhocItem).length;
    var overdue = list.filter(isOverdue).length;
    var pending = list.filter(function (i) {
      return i.status === "Intake" || i.status === "Scoping";
    }).length;
    var active = list.filter(function (i) {
      return i.status === "In Progress" || i.status === "UAT" || i.status === "On Hold";
    }).length;
    var done = list.filter(function (i) {
      return i.status === "Completed";
    }).length;
    var openItems = list.filter(function (i) {
      return CLOSED_STATUSES.indexOf(i.status) === -1;
    });
    var avgPct = openItems.length
      ? Math.round(
          openItems.reduce(function (a, i) {
            return a + (Number(i.percentComplete) || 0);
          }, 0) / openItems.length
        )
      : 0;
    var critical = list.filter(function (i) {
      return i.workType === "BAU" && i.criticalReport === "Yes";
    }).length;
    var regulatory = list.filter(function (i) {
      return i.workType === "BAU" && i.regulatoryReport === "Yes";
    }).length;
    var highFreq = list.filter(function (i) {
      return ["Daily", "Weekly", "Twice a month"].indexOf(itemFrequency(i)) !== -1;
    }).length;
    var requestors = uniqueCount(list, function (i) {
      return i.requestor;
    });

    applySummarySkin(mode);
    if (mode === "bau") {
      setText("summary-total", total);
      setText("summary-projects", critical);
      setText("summary-projects-pct", pctOf(critical, total));
      setText("summary-bau", regulatory);
      setText("summary-bau-pct", pctOf(regulatory, total));
      setText("summary-overdue", overdue);
      setText("summary-overdue-pct", pctOf(overdue, total));
    } else if (mode === "adhoc") {
      setText("summary-total", total);
      setText("summary-projects", openItems.length);
      setText("summary-projects-pct", pctOf(openItems.length, total));
      setText("summary-bau", critical);
      setText("summary-bau-pct", pctOf(critical, total));
      setText("summary-overdue", overdue);
      setText("summary-overdue-pct", pctOf(overdue, total));
    } else if (mode === "project") {
      setText("summary-total", total);
      setText("summary-projects", openItems.length);
      setText("summary-projects-pct", pctOf(openItems.length, total));
      setText("summary-bau", active);
      setText("summary-bau-pct", pctOf(active, total));
      setText("summary-overdue", done);
      setText("summary-overdue-pct", pctOf(done, total));
    } else {
      setText("summary-total", total);
      setText("summary-projects", pending);
      setText("summary-projects-pct", pctOf(pending, total));
      setText("summary-bau", active);
      setText("summary-bau-pct", pctOf(active, total));
      setText("summary-overdue", done);
      setText("summary-overdue-pct", pctOf(done, total));
    }
    setSummaryBadge("summary-overdue-pct", mode === "bau" || mode === "adhoc" ? "alert" : "success");

    renderSummaryTable();
    renderCharts();
  }

  function setSummaryBadge(id, kind) {
    var el = document.getElementById(id);
    if (!el) return;
    if (kind === "alert") {
      el.className = "flex items-center rounded-full bg-error-50 px-3 py-1 !text-xl font-bold text-error-600 leading-none";
    } else {
      el.className = "flex items-center rounded-full bg-success-50 px-3 py-1 !text-xl font-bold text-success-600 leading-none";
    }
  }

  function applySummarySkin(mode) {
    var copy = {
      all: {
        k1t: "Total items",
        k1s: "All items",
        k2t: "Pending",
        k2s: "Intake + Scoping",
        k3t: "Active",
        k3s: "In Progress + UAT + On Hold",
        k4t: "Done",
        k4s: "Completed items",
        c1t: "Status mix",
        c1s: "Pipeline by lifecycle stage",
        c2t: "Work mix",
        c2s: "Projects vs BAU vs Ad hoc",
        c3t: "Started vs completed",
        c3s: "Monthly intake compared with close-outs",
        tt: "Recent items",
        ts: "Filtered items in the current view",
      },
      project: {
        k1t: "Total projects",
        k1s: "Project items",
        k2t: "Open",
        k2s: "Not yet completed",
        k3t: "Active",
        k3s: "In Progress + UAT + On Hold",
        k4t: "Done",
        k4s: "Completed projects",
        c1t: "Status mix",
        c1s: "Lifecycle of the project book",
        c2t: "Priority mix",
        c2s: "Urgent through Low",
        c3t: "Started vs completed",
        c3s: "Monthly project intake and close-outs",
        tt: "Recent projects",
        ts: "Delivery items in the current view",
      },
      bau: {
        k1t: "Recurring",
        k1s: "BAU reports",
        k2t: "Critical",
        k2s: "Critical reports",
        k3t: "Regulatory",
        k3s: "Regulatory reports",
        k4t: "Overdue",
        k4s: "Past target date",
        c1t: "Frequency mix",
        c1s: "How often the book runs",
        c2t: "Critical & regulatory",
        c2s: "Flag combination",
        c3t: "Status mix",
        c3s: "Production health",
        tt: "Recent BAU reports",
        ts: "Recurring reports in the current view",
      },
      adhoc: {
        k1t: "Requests",
        k1s: "Ad hoc items",
        k2t: "Open",
        k2s: "Not yet completed",
        k3t: "Critical",
        k3s: "Critical requests",
        k4t: "Overdue",
        k4s: "Past target date",
        c1t: "Status mix",
        c1s: "Where requests sit",
        c2t: "Open request aging",
        c2s: "Open ad hoc items by days since start",
        c3t: "Opened vs completed",
        c3s: "Monthly ad hoc intake and close-outs",
        tt: "Recent ad hoc",
        ts: "One-off reports in the current view",
      },
    };
    var c = copy[mode] || copy.all;
    setText("summary-kpi1-title", c.k1t);
    setText("summary-kpi1-sub", c.k1s);
    setText("summary-kpi2-title", c.k2t);
    setText("summary-kpi2-sub", c.k2s);
    setText("summary-kpi3-title", c.k3t);
    setText("summary-kpi3-sub", c.k3s);
    setText("summary-kpi4-title", c.k4t);
    setText("summary-kpi4-sub", c.k4s);
    setText("cmrChart1Title", c.c1t);
    setText("cmrChart1Sub", c.c1s);
    setText("cmrChart2Title", c.c2t);
    setText("cmrChart2Sub", c.c2s);
    setText("cmrChart3Title", c.c3t);
    setText("cmrChart3Sub", c.c3s);
    setText("cmrSummaryTableTitle", c.tt);
    setText("cmrSummaryTableSub", c.ts);
  }

  function renderInsights(mode, m) {
    var tag = "Insight";
    var title = "No items in this view";
    var body = "Adjust filters or add items to see a read on the book.";
    if (m.total) {
      if (mode === "bau") {
        tag = "Production";
        title = m.critical + " of " + m.total + " reports are critical";
        body = m.overdue
          ? m.overdue + " recurring items are past target. High-frequency load is " + m.highFreq + "."
          : "Cadence is stable. High-frequency (daily / weekly / 2x month) load is " + m.highFreq + ".";
      } else if (mode === "adhoc") {
        tag = "Demand";
        title = m.openItems + " open ad hoc requests";
        body = m.avgDays
          ? "Average close is " + m.avgDays + " days across " + m.requestors + " requestors."
          : m.requestors + " distinct requestors. Close a few items to measure turnaround.";
      } else if (mode === "project") {
        tag = "Delivery";
        title = m.openItems + " projects still open";
        body = m.overdue
          ? m.overdue + " are overdue. Average progress on open work is " + m.avgPct + "%."
          : "No overdue projects. Average progress on open work is " + m.avgPct + "%.";
      } else {
        tag = "Portfolio";
        title = m.projects + " projects · " + m.bau + " BAU · " + m.adhoc + " ad hoc";
        body = m.overdue
          ? m.overdue + " items are past target. Use the pills to isolate delivery, production or one-off demand."
          : "Nothing is overdue in this filter. Use the pills to switch the summary skin.";
      }
    }
    setText("cmrInsightTag", tag);
    setText("cmrInsightTitle", title);
    setText("cmrInsightBody", body);
  }

  function getSummaryRows() {
    var q = (document.getElementById("cmrSummarySearch") || {}).value || "";
    q = String(q).toLowerCase();
    var rows = filtered.filter(function (it) {
      if (!q) return true;
      return [it.itemId, it.name, it.owner, it.requestor, it.status, it.workType, it.region, it.priority, itemFrequency(it), it.criticalReport, it.regulatoryReport, it.notes]
        .join(" ")
        .toLowerCase()
        .indexOf(q) !== -1;
    });
    if (summarySortColumn) {
      rows.sort(function (a, b) {
        var av = a[summarySortColumn] == null ? "" : String(a[summarySortColumn]).toLowerCase();
        var bv = b[summarySortColumn] == null ? "" : String(b[summarySortColumn]).toLowerCase();
        if (av < bv) return summarySortDirection === "asc" ? -1 : 1;
        if (av > bv) return summarySortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }
    return rows;
  }

  function updateSummaryPaginationInfo(total) {
    var start = total === 0 ? 0 : (summaryPage - 1) * summaryItemsPerPage + 1;
    var end = Math.min(summaryPage * summaryItemsPerPage, total);
    var pages = Math.max(1, Math.ceil(total / summaryItemsPerPage) || 1);
    setText("cmrSummaryShowingStart", start);
    setText("cmrSummaryShowingEnd", end);
    setText("cmrSummaryTotalItems", total);
    setText("cmrSummaryCurrentPage", summaryPage);
    setText("cmrSummaryTotalPages", pages);
    var prev = document.getElementById("cmrSummaryPrevButton");
    var next = document.getElementById("cmrSummaryNextButton");
    if (prev) prev.disabled = summaryPage <= 1;
    if (next) next.disabled = summaryPage >= pages;
  }

  function updateSummarySortIndicators() {
    ["itemId", "name", "workType", "status", "priority", "region", "owner", "requestor", "targetDate", "frequency", "criticalReport", "regulatoryReport", "notes"].forEach(
      function (col) {
        var el = document.getElementById("cmr-sort-sum-" + col);
        if (!el) return;
        el.textContent =
          summarySortColumn === col ? (summarySortDirection === "asc" ? " ↑" : " ↓") : "";
      }
    );
  }

  function summaryTh(col, label, align) {
    return (
      '<th class="px-6 py-4 ' +
      (align === "left" ? "text-left" : "text-center") +
      ' !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort(\'' +
      col +
      "')\"" +
      (align === "left" ? ' style="min-width: 220px;"' : "") +
      ">" +
      escapeHtml(label) +
      ' <span id="cmr-sort-sum-' +
      col +
      '"></span></th>'
    );
  }

  function summaryTdCenter(html) {
    return '<td class="px-6 py-3 text-center whitespace-nowrap">' + html + "</td>";
  }

  function renderSummaryTable() {
    var thead = document.getElementById("cmrSummaryTableHead");
    var tbody = document.getElementById("cmrSummaryTableBody");
    if (!tbody) return;
    var mode = summaryMode();
    var cols;
    if (mode === "bau") {
      cols = ["itemId", "name", "frequency", "criticalReport", "regulatoryReport", "status", "owner", "targetDate", "notes"];
      if (thead) {
        thead.innerHTML =
          "<tr class=\"bg-gray-50 dark:bg-gray-800/50\">" +
          summaryTh("itemId", "ID") +
          summaryTh("name", "Name", "left") +
          summaryTh("frequency", "Frequency") +
          summaryTh("criticalReport", "Critical") +
          summaryTh("regulatoryReport", "Regulatory") +
          summaryTh("status", "Status") +
          summaryTh("owner", "Owner") +
          summaryTh("targetDate", "Target") +
          summaryTh("notes", "Notes", "left") +
          "</tr>";
      }
    } else if (mode === "adhoc") {
      cols = ["itemId", "name", "requestor", "criticalReport", "regulatoryReport", "status", "owner", "targetDate", "notes"];
      if (thead) {
        thead.innerHTML =
          "<tr class=\"bg-gray-50 dark:bg-gray-800/50\">" +
          summaryTh("itemId", "ID") +
          summaryTh("name", "Name", "left") +
          summaryTh("requestor", "Requestor") +
          summaryTh("criticalReport", "Critical") +
          summaryTh("regulatoryReport", "Regulatory") +
          summaryTh("status", "Status") +
          summaryTh("owner", "Owner") +
          summaryTh("targetDate", "Target") +
          summaryTh("notes", "Notes", "left") +
          "</tr>";
      }
    } else if (mode === "project") {
      cols = ["itemId", "name", "status", "priority", "region", "owner", "targetDate"];
      if (thead) {
        thead.innerHTML =
          "<tr class=\"bg-gray-50 dark:bg-gray-800/50\">" +
          summaryTh("itemId", "ID") +
          summaryTh("name", "Name", "left") +
          summaryTh("status", "Status") +
          summaryTh("priority", "Priority") +
          summaryTh("region", "Region") +
          summaryTh("owner", "Owner") +
          summaryTh("targetDate", "Target") +
          "</tr>";
      }
    } else {
      cols = ["itemId", "name", "workType", "status", "owner", "targetDate", "frequency", "criticalReport", "regulatoryReport", "notes"];
      if (thead) {
        thead.innerHTML =
          "<tr class=\"bg-gray-50 dark:bg-gray-800/50\">" +
          summaryTh("itemId", "ID") +
          summaryTh("name", "Name", "left") +
          summaryTh("workType", "Type") +
          summaryTh("status", "Status") +
          summaryTh("owner", "Owner") +
          summaryTh("targetDate", "Target") +
          summaryTh("frequency", "Frequency") +
          summaryTh("criticalReport", "Critical") +
          summaryTh("regulatoryReport", "Regulatory") +
          summaryTh("notes", "Notes", "left") +
          "</tr>";
      }
    }

    var rows = getSummaryRows();
    var maxPage = Math.max(1, Math.ceil(rows.length / summaryItemsPerPage));
    if (summaryPage > maxPage) summaryPage = maxPage;
    updateSummaryPaginationInfo(rows.length);
    updateSummarySortIndicators();
    var start = (summaryPage - 1) * summaryItemsPerPage;
    var pageRows = rows.slice(start, start + summaryItemsPerPage);
    if (!pageRows.length) {
      tbody.innerHTML =
        '<tr><td colspan="' +
        cols.length +
        '" class="px-6 py-8 text-center !text-base text-gray-500">No items.</td></tr>';
      return;
    }
    tbody.innerHTML = pageRows
      .map(function (it) {
        var cells = cols
          .map(function (col) {
            if (col === "itemId")
              return '<td class="px-6 py-3 text-center whitespace-nowrap !text-base font-medium text-brand-500">' + escapeHtml(it.itemId) + "</td>";
            if (col === "name")
              return '<td class="px-6 py-3 text-left whitespace-nowrap" style="max-width:320px"><div class="cmr-name-cell" title="' + escapeHtml(it.name) + '"><span class="cmr-name-text">' + escapeHtml(it.name) + "</span></div></td>";
            if (col === "workType") return summaryTdCenter(badge(typeBadgeLabel(it), typeBadgeClass(it)));
            if (col === "status") return summaryTdCenter(badge(it.status, statusClass(it.status)));
            if (col === "priority") return summaryTdCenter(badge(it.priority || "—", priorityClass(it.priority)));
            if (col === "region") return summaryTdCenter(badge(it.region || "—", regionClass(it.region)));
            if (col === "owner")
              return '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' + escapeHtml(it.owner || "—") + "</td>";
            if (col === "requestor")
              return '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' + escapeHtml(it.requestor || "—") + "</td>";
            if (col === "targetDate")
              return '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' + formatDate(it.targetDate) + "</td>";
            if (col === "frequency")
              return '<td class="px-6 py-3 text-center whitespace-nowrap !text-base text-gray-700">' + bauCell(it, escapeHtml(itemFrequency(it) || "—")) + "</td>";
            if (col === "criticalReport") return summaryTdCenter(bauCell(it, yesNoBadge(it.criticalReport)));
            if (col === "regulatoryReport") return summaryTdCenter(bauCell(it, yesNoBadge(it.regulatoryReport)));
            if (col === "notes") return '<td class="px-6 py-3 text-left">' + notesCell(it) + "</td>";
            return summaryTdCenter("—");
          })
          .join("");
        return (
          "<tr class=\"hover:bg-gray-50 cursor-pointer\" onclick=\"Cmr.viewItem('" +
          it.id +
          "')\">" +
          cells +
          "</tr>"
        );
      })
      .join("");
  }

  function chartTheme() {
    return {
      fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif",
      colors: ["#465fff", "#10b981", "#f79009", "#7c3aed", "#0ba5ec", "#f04438", "#667085"],
    };
  }

  var TYPE_COLORS = { Project: "#7c3aed", BAU: "#0d9488", Adhoc: "#d97706" };
  var PRIORITY_COLORS = { Urgent: "#f04438", High: "#f97316", Medium: "#3b82f6", Low: "#98a2b3" };
  var AGE_COLORS = ["#10b981", "#465fff", "#f79009", "#f97316", "#f04438"];
  var FREQ_COLORS = ["#f04438", "#f97316", "#f79009", "#465fff", "#7c3aed", "#0ba5ec", "#10b981", "#98a2b3"];

  function styledBar(series, categories, colors, opts) {
    opts = opts || {};
    var distributed = opts.distributed !== false && series.length === 1;
    return {
      series: series,
      colors: colors,
      chart: {
        type: "bar",
        height: opts.height || 280,
        toolbar: { show: false },
        fontFamily: chartTheme().fontFamily,
        animations: { enabled: true, easing: "easeinout", speed: 450 },
      },
      plotOptions: {
        bar: {
          distributed: distributed,
          borderRadius: opts.borderRadius != null ? opts.borderRadius : 6,
          borderRadiusApplication: "end",
          columnWidth: opts.columnWidth || "42%",
          dataLabels: { position: "top" },
        },
      },
      dataLabels: {
        enabled: true,
        offsetY: -18,
        style: { fontSize: "11px", fontWeight: 600, colors: ["#475467"] },
        formatter: function (val) {
          return val ? val : "";
        },
      },
      legend: {
        show: !distributed,
        position: "top",
        horizontalAlign: "right",
        fontSize: "12px",
        fontWeight: 500,
        labels: { colors: "#475467" },
        markers: { width: 10, height: 10, radius: 12 },
        itemMargin: { horizontal: 10, vertical: 0 },
      },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: {
        categories: categories,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          rotate: categories.length > 6 ? -28 : 0,
          rotateAlways: categories.length > 6,
          hideOverlappingLabels: false,
          style: { colors: "#667085", fontSize: "12px", fontWeight: 500 },
        },
      },
      yaxis: {
        min: 0,
        forceNiceScale: true,
        labels: { style: { colors: "#667085", fontSize: "12px" } },
      },
      grid: {
        borderColor: "#e5e7eb",
        strokeDashArray: 4,
        yaxis: { lines: { show: true } },
        xaxis: { lines: { show: false } },
        padding: { top: 18 },
      },
      fill: { opacity: 1 },
      tooltip: {
        y: {
          formatter: function (val) {
            return val + " items";
          },
        },
      },
      states: { hover: { filter: { type: "darken", value: 0.08 } } },
    };
  }

  function styledDonut(series, labels, colors, centerLabel) {
    var compactSeries = [];
    var compactLabels = [];
    var compactColors = [];
    (series || []).forEach(function (n, i) {
      if (!n) return;
      compactSeries.push(n);
      compactLabels.push(labels[i]);
      compactColors.push(colors[i]);
    });
    if (!compactSeries.length) {
      compactSeries = [1];
      compactLabels = ["None"];
      compactColors = ["#e4e7ec"];
    }
    var total = compactLabels[0] === "None" ? 0 : compactSeries.reduce(function (a, b) {
      return a + b;
    }, 0);
    return {
      series: compactSeries,
      labels: compactLabels,
      colors: compactColors,
      chart: {
        type: "donut",
        height: 300,
        fontFamily: chartTheme().fontFamily,
        animations: { enabled: true, easing: "easeinout", speed: 500 },
        selection: { enabled: false },
      },
      stroke: { show: true, width: 3, colors: ["#ffffff"] },
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 270,
          expandOnClick: false,
          donut: {
            size: "74%",
            background: "transparent",
            labels: {
              show: true,
              name: {
                show: true,
                offsetY: 22,
                color: "#667085",
                fontSize: "13px",
                fontWeight: 500,
              },
              value: {
                show: true,
                offsetY: -10,
                color: "#1d2939",
                fontSize: "26px",
                fontWeight: 700,
                formatter: function (val) {
                  return String(Math.round(Number(val) || 0));
                },
              },
              total: {
                show: true,
                showAlways: true,
                label: centerLabel || "Total",
                fontSize: "13px",
                fontWeight: 500,
                color: "#667085",
                formatter: function () {
                  return String(total);
                },
              },
            },
          },
        },
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "vertical",
          shadeIntensity: 0.28,
          inverseColors: false,
          opacityFrom: 1,
          opacityTo: 0.82,
          stops: [0, 100],
        },
      },
      dataLabels: { enabled: false },
      legend: {
        position: "right",
        offsetY: 16,
        fontSize: "13px",
        fontWeight: 500,
        labels: { colors: "#475467" },
        markers: { width: 10, height: 10, radius: 12 },
        itemMargin: { horizontal: 6, vertical: 7 },
        formatter: function (seriesName, opts) {
          var n = opts.w.globals.series[opts.seriesIndex] || 0;
          var pct = total ? Math.round((n / total) * 100) : 0;
          return seriesName + " · " + n + " (" + pct + "%)";
        },
      },
      tooltip: {
        y: {
          formatter: function (val) {
            var pct = total ? Math.round((val / total) * 100) : 0;
            return val + " items · " + pct + "%";
          },
        },
      },
      states: {
        hover: { filter: { type: "darken", value: 0.08 } },
        active: { allowMultipleDataPointsSelection: false, filter: { type: "none" } },
      },
      responsive: [
        {
          breakpoint: 768,
          options: {
            legend: { position: "bottom", offsetY: 0 },
          },
        },
      ],
    };
  }

  function renderCharts() {
    if (typeof ApexCharts === "undefined") return;
    var mode = summaryMode();
    var list = filtered;
    if (charts._summaryMode !== mode) {
      destroyChart("status");
      destroyChart("type");
      destroyChart("trend");
      charts._summaryMode = mode;
    }

    var months = {};
    var yearForChart = yearFilter !== "All" ? yearFilter : null;
    if (yearForChart) {
      for (var mi = 1; mi <= 12; mi++) {
        var key = yearForChart + "-" + (mi < 10 ? "0" + mi : String(mi));
        months[key] = { start: 0, close: 0 };
      }
    }
    list.forEach(function (it) {
      if (it.startDate) {
        var k = it.startDate.slice(0, 7);
        if (!yearForChart || k.indexOf(yearForChart) === 0) {
          months[k] = months[k] || { start: 0, close: 0 };
          months[k].start += 1;
        }
      }
      if (it.closeDate) {
        var c = it.closeDate.slice(0, 7);
        if (!yearForChart || c.indexOf(yearForChart) === 0) {
          months[c] = months[c] || { start: 0, close: 0 };
          months[c].close += 1;
        }
      }
    });
    var keys = Object.keys(months).sort();
    if (!yearForChart && keys.length > 12) keys = keys.slice(-12);
    var monthLabels = keys.map(monthLabel);
    var statusCounts = STATUSES.map(function (s) {
      return list.filter(function (i) {
        return i.status === s;
      }).length;
    });
    var statusBar = styledBar(
      [{ name: "Items", data: statusCounts }],
      STATUSES,
      STATUSES.map(function (s) {
        return STATUS_COLORS[s];
      })
    );
    var trendBar = styledBar(
      [
        { name: mode === "adhoc" ? "Opened" : "Started", data: keys.map(function (k) { return months[k].start; }) },
        { name: "Completed", data: keys.map(function (k) { return months[k].close; }) },
      ],
      monthLabels,
      ["#465fff", "#10b981"],
      { height: 300, columnWidth: "38%", distributed: false, borderRadius: 3 }
    );

    if (mode === "bau") {
      var freqCounts = FREQUENCIES.map(function (f) {
        return list.filter(function (i) {
          return itemFrequency(i) === f;
        }).length;
      });
      mountBar(
        "cmrStatusChart",
        "status",
        styledBar([{ name: "Reports", data: freqCounts }], FREQUENCIES, FREQ_COLORS)
      );
      var both = list.filter(function (i) {
        return i.criticalReport === "Yes" && i.regulatoryReport === "Yes";
      }).length;
      var critOnly = list.filter(function (i) {
        return i.criticalReport === "Yes" && i.regulatoryReport !== "Yes";
      }).length;
      var regOnly = list.filter(function (i) {
        return i.regulatoryReport === "Yes" && i.criticalReport !== "Yes";
      }).length;
      var neither = Math.max(0, list.length - both - critOnly - regOnly);
      mountDonut(
        "cmrTypeChart",
        "type",
        styledDonut(
          [critOnly, regOnly, both, neither],
          ["Critical only", "Regulatory only", "Both", "Neither"],
          ["#f04438", "#465fff", "#7c3aed", "#98a2b3"],
          "Reports"
        )
      );
      mountBar("cmrTrendChart", "trend", statusBar);
      return;
    }

    if (mode === "adhoc") {
      mountBar("cmrStatusChart", "status", statusBar);
      var ageLabels = ["0–7 days", "8–14 days", "15–30 days", "31–60 days", "60+ days"];
      var ageCounts = [0, 0, 0, 0, 0];
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      list.forEach(function (it) {
        if (CLOSED_STATUSES.indexOf(it.status) !== -1 || !it.startDate) return;
        var start = new Date(it.startDate);
        if (isNaN(start.getTime())) return;
        start.setHours(0, 0, 0, 0);
        var days = Math.max(0, Math.round((today - start) / 86400000));
        if (days <= 7) ageCounts[0] += 1;
        else if (days <= 14) ageCounts[1] += 1;
        else if (days <= 30) ageCounts[2] += 1;
        else if (days <= 60) ageCounts[3] += 1;
        else ageCounts[4] += 1;
      });
      mountBar(
        "cmrTypeChart",
        "type",
        styledBar([{ name: "Open requests", data: ageCounts }], ageLabels, AGE_COLORS)
      );
      mountBar("cmrTrendChart", "trend", trendBar);
      return;
    }

    if (mode === "project") {
      mountBar("cmrStatusChart", "status", statusBar);
      var prios = ["Urgent", "High", "Medium", "Low"];
      mountDonut(
        "cmrTypeChart",
        "type",
        styledDonut(
          prios.map(function (p) {
            return list.filter(function (i) {
              return i.priority === p;
            }).length;
          }),
          prios,
          prios.map(function (p) {
            return PRIORITY_COLORS[p];
          }),
          "Projects"
        )
      );
      mountBar("cmrTrendChart", "trend", trendBar);
      return;
    }

    mountBar("cmrStatusChart", "status", statusBar);
    mountDonut(
      "cmrTypeChart",
      "type",
      styledDonut(
        [
          list.filter(function (i) {
            return i.workType === "Project";
          }).length,
          list.filter(isRecurringBau).length,
          list.filter(isAdhocItem).length,
        ],
        ["Projects", "BAU Reports", "Ad hoc"],
        [TYPE_COLORS.Project, TYPE_COLORS.BAU, TYPE_COLORS.Adhoc],
        "Items"
      )
    );
    mountBar("cmrTrendChart", "trend", trendBar);
  }

  function mountBar(elId, key, options) {
    var el = document.getElementById(elId);
    if (!el) return;
    if (charts[key] && charts[key].w && charts[key].w.config.chart.type !== "bar") {
      destroyChart(key);
    }
    if (charts[key]) {
      charts[key].updateOptions(options, false, false);
      charts[key].updateSeries(options.series, false);
      return;
    }
    el.innerHTML = "";
    charts[key] = new ApexCharts(el, options);
    charts[key].render();
  }

  function mountDonut(elId, key, options) {
    var el = document.getElementById(elId);
    if (!el) return;
    destroyChart(key);
    el.innerHTML = "";
    charts[key] = new ApexCharts(el, options);
    charts[key].render();
  }

  function destroyChart(key) {
    if (!charts[key]) return;
    try {
      charts[key].destroy();
    } catch (e) {}
    charts[key] = null;
  }

  function renderTimelineNames(rows, rowH, topPad, bottomPad) {
    var box = document.getElementById("cmrTimelineNames");
    if (!box) return;
    box.style.paddingTop = topPad + "px";
    box.style.paddingBottom = bottomPad + "px";
    box.innerHTML = rows
      .map(function (row, index) {
        var label = index + 1 + ". " + (row.it.name || row.it.itemId || "Untitled");
        return (
          '<button type="button" class="cmr-timeline-name" style="height:' +
          rowH +
          'px" title="' +
          escapeHtml(label) +
          "\" onclick=\"Cmr.viewItem('" +
          row.it.id +
          "')\"><span>" +
          escapeHtml(label) +
          "</span></button>"
        );
      })
      .join("");
  }

  function nextOpenMilestone(it) {
    var list = (it.milestones || []).filter(function (m) {
      return m && m.status !== "Done";
    });
    if (!list.length) return null;
    list.sort(function (a, b) {
      return String(a.date || "").localeCompare(String(b.date || ""));
    });
    return list[0];
  }

  function renderTimelineLegend() {
    var box = document.getElementById("cmrTimelineLegend");
    if (!box) return;
    var html = STATUSES.map(function (s) {
      return (
        '<span class="inline-flex items-center gap-1.5 !text-base text-gray-600">' +
        '<span class="h-2.5 w-2.5 rounded-full flex-shrink-0" style="background:' +
        (STATUS_COLORS[s] || "#98a2b3") +
        '"></span>' +
        escapeHtml(s) +
        "</span>"
      );
    }).join("");
    html +=
      '<span class="inline-flex items-center gap-1.5 !text-base text-gray-600">' +
      '<span class="inline-block h-px w-6 border-t border-dashed border-red-500"></span>Today</span>';
    box.innerHTML = html;
  }

  function renderTimelineChart() {
    var empty = document.getElementById("cmrTimelineEmpty");
    var wrap = document.getElementById("cmrTimelineChartWrap");
    var el = document.getElementById("cmrTimelineChart");
    if (!el) return;

    renderTimelineLegend();
    destroyChart("timeline");
    el.innerHTML = "";

    var rows = filtered
      .map(function (it) {
        var range = itemSchedule(it);
        if (!range) return null;
        return { it: it, start: range.start, end: range.end };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        if (a.start !== b.start) return a.start - b.start;
        return String(a.it.itemId || "").localeCompare(String(b.it.itemId || ""));
      });

    var active = 0;
    var overdue = 0;
    rows.forEach(function (row) {
      if (CLOSED_STATUSES.indexOf(row.it.status) === -1) active += 1;
      if (isOverdue(row.it)) overdue += 1;
    });
    setText("cmrTimelineCount", rows.length);
    setText("cmrTimelineActive", active);
    setText("cmrTimelineOverdue", overdue);

    if (!rows.length) {
      if (empty) empty.classList.remove("hidden");
      if (wrap) wrap.style.display = "none";
      var namesEmpty = document.getElementById("cmrTimelineNames");
      if (namesEmpty) namesEmpty.innerHTML = "";
      return;
    }
    if (empty) empty.classList.add("hidden");
    if (wrap) wrap.style.display = "";

    timelineChartItems = rows.map(function (row) {
      return row.it;
    });

    var rowH = 44;
    var topPad = 10;
    var xAxisH = 36;
    renderTimelineNames(rows, rowH, topPad, xAxisH);

    var data = rows.map(function (row) {
      return {
        x: row.it.id,
        y: [row.start, row.end],
        fillColor: isOverdue(row.it) ? "#f04438" : STATUS_COLORS[row.it.status] || "#98a2b3",
      };
    });

    var xMin;
    var xMax;
    if (yearFilter !== "All") {
      xMin = new Date(parseInt(yearFilter, 10), 0, 1).getTime();
      xMax = new Date(parseInt(yearFilter, 10), 11, 31).getTime();
    } else {
      xMin = Math.min.apply(
        null,
        rows.map(function (r) {
          return r.start;
        })
      );
      xMax = Math.max.apply(
        null,
        rows.map(function (r) {
          return r.end;
        })
      );
      var pad = 7 * 86400000;
      xMin -= pad;
      xMax += pad;
    }

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var todayMs = today.getTime();
    var annotations = { xaxis: [] };
    if (todayMs >= xMin && todayMs <= xMax) {
      annotations.xaxis.push({
        x: todayMs,
        borderColor: "#f04438",
        strokeDashArray: 4,
        label: {
          text: "Today",
          orientation: "horizontal",
          borderColor: "#f04438",
          style: { color: "#fff", background: "#f04438", fontSize: "12px" },
        },
      });
    }

    var height = rows.length * rowH + topPad + xAxisH;
    el.style.height = height + "px";

    var options = {
      series: [{ name: "Schedule", data: data }],
      chart: {
        type: "rangeBar",
        height: height,
        fontFamily: chartTheme().fontFamily,
        parentHeightOffset: 0,
        offsetX: 0,
        offsetY: 0,
        toolbar: { show: false },
        zoom: { enabled: false },
        events: {
          click: function (event, ctx, config) {
            if (!config || config.dataPointIndex == null || config.dataPointIndex < 0) return;
            var it = timelineChartItems[config.dataPointIndex];
            if (it) Cmr.viewItem(it.id);
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: true,
          borderRadius: 4,
          barHeight: "58%",
          rangeBarOverlap: false,
        },
      },
      dataLabels: { enabled: false },
      tooltip: {
        custom: function (opts) {
          var it = timelineChartItems[opts.dataPointIndex];
          if (!it) return "";
          var range = itemSchedule(it);
          var ms = nextOpenMilestone(it);
          return (
            '<div class="px-3 py-2 !text-base">' +
            '<div class="font-semibold text-gray-900">' +
            escapeHtml(it.itemId) +
            " · " +
            escapeHtml(it.name) +
            "</div>" +
            '<div class="mt-1 text-gray-600">' +
            escapeHtml(it.workType === "BAU" ? "BAU Report" : "Project") +
            " · " +
            escapeHtml(it.status) +
            (isOverdue(it) ? " · Overdue" : "") +
            "</div>" +
            '<div class="mt-1 text-gray-600">Owner: ' +
            escapeHtml(it.owner || "—") +
            "</div>" +
            '<div class="mt-1 text-gray-600">' +
            formatDate(range && range.start) +
            " → " +
            formatDate(it.closeDate || it.targetDate) +
            " · " +
            (Number(it.percentComplete) || 0) +
            "%</div>" +
            (ms
              ? '<div class="mt-1 text-gray-600">Next: ' +
                escapeHtml(ms.name) +
                " (" +
                formatDate(ms.date) +
                ")</div>"
              : "") +
            "</div>"
          );
        },
      },
      xaxis: {
        type: "datetime",
        min: xMin,
        max: xMax,
        labels: { datetimeUTC: false },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        show: false,
        labels: { show: false },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      grid: {
        borderColor: "#e4e7ec",
        strokeDashArray: 4,
        padding: { left: 8, right: 8, top: 10, bottom: 0 },
        xaxis: { lines: { show: true } },
        yaxis: { lines: { show: false } },
      },
      legend: { show: false },
      annotations: annotations,
      colors: ["#465fff"],
    };

    var token = ++timelineRenderToken;
    setTimeout(function () {
      if (token !== timelineRenderToken || currentTab !== "timeline") return;
      if (typeof ApexCharts === "undefined") return;
      var host = document.getElementById("cmrTimelineChart");
      if (!host) return;
      destroyChart("timeline");
      host.innerHTML = "";
      charts.timeline = new ApexCharts(host, options);
      var rendered = charts.timeline.render();
      if (rendered && typeof rendered.then === "function") {
        rendered.then(function () {
          if (token !== timelineRenderToken || currentTab !== "timeline") return;
          var grid = host.querySelector(".apexcharts-grid");
          var svg = host.querySelector("svg");
          if (!grid || !svg || !rows.length) return;
          var g = grid.getBoundingClientRect();
          var s = svg.getBoundingClientRect();
          var top = Math.max(0, Math.round(g.top - s.top));
          var bottom = Math.max(0, Math.round(s.bottom - g.bottom));
          var rh = g.height / rows.length;
          if (rh > 0) renderTimelineNames(rows, rh, top, bottom);
        });
      }
    }, 40);
  }

  function renderAll() {
    applyFilters();
    updateCounts();
    populateYearFilter();
    updatePillActive("cmrWorkTypePills", "data-worktype", workTypeFilter, "cmr-pill", "cmr-pill-count");
    renderAppliedFilters();
    if (currentTab === "table") renderTable();
    else if (currentTab === "kanban") renderKanban();
    else if (currentTab === "timeline") renderTimelineChart();
    else renderSummary();
  }

  async function fetchItems() {
    var urls = [];
    if (isLocalHost()) {
      urls.push("cmr_projects.json");
      urls.push("./cmr_projects.json");
    }
    urls.push(CONFLUENCE_DOWNLOAD);
    if (!isLocalHost()) {
      urls.push("cmr_projects.json");
    }
    var lastError = null;
    for (var i = 0; i < urls.length; i++) {
      try {
        var res = await fetch(urls[i], { cache: "no-store" });
        if (!res.ok) continue;
        var data = await res.json();
        if (data && Array.isArray(data.projects)) return normalizeItems(data.projects);
        if (Array.isArray(data)) return normalizeItems(data);
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) console.warn("[CMR] fetch fallback", lastError);
    if (EMBEDDED_PROJECTS && EMBEDDED_PROJECTS.length) {
      return normalizeItems(JSON.parse(JSON.stringify(EMBEDDED_PROJECTS)));
    }
    return null;
  }

  async function saveItems() {
    try {
      if (!cachedAttachmentId) {
        try {
          var r = await fetch(CONFLUENCE_ATTACH_LIST);
          if (r.ok) {
            var d = await r.json();
            if (d.results && d.results[0] && d.results[0].id) cachedAttachmentId = d.results[0].id;
          }
        } catch (e) {}
      }
      var formData = new FormData();
      var blob = new Blob([JSON.stringify({ projects: items }, null, 2)], {
        type: "application/json",
      });
      formData.append("file", blob, DATA_FILENAME);
      var endpoint = cachedAttachmentId
        ? "https://cedt-confluence.net/confluence/rest/api/content/" +
          CONFLUENCE_PAGE_ID +
          "/child/attachment/" +
          cachedAttachmentId +
          "/data"
        : "https://cedt-confluence.net/confluence/rest/api/content/" +
          CONFLUENCE_PAGE_ID +
          "/child/attachment";
      var response = await fetch(endpoint, {
        method: "POST",
        headers: { "X-Atlassian-Token": "no-check" },
        body: formData,
      });
      if (!response.ok) {
        if (isLocalHost()) return true;
        throw new Error("Save failed: " + response.status);
      }
      if (!cachedAttachmentId) {
        try {
          var saved = await response.json();
          cachedAttachmentId = (saved.results && saved.results[0] && saved.results[0].id) || saved.id;
        } catch (e) {}
      }
      return true;
    } catch (error) {
      console.error("[CMR] save error", error);
      if (isLocalHost() || (error.message && error.message.indexOf("Failed to fetch") !== -1)) return true;
      throw error;
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveItems().catch(function (err) {
        showErrorToast("Could not save to Confluence");
        console.error(err);
      });
    }, 400);
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function setVal(id, value) {
    var el = document.getElementById(id);
    if (el) el.value = value == null ? "" : value;
  }

  var Cmr = {
    setTab: function (tab) {
      currentTab = tab;
      document.querySelectorAll(".cmr-tab").forEach(function (btn) {
        var on = btn.getAttribute("data-tab") === tab;
        btn.classList.toggle("is-active", on);
        btn.classList.toggle("border-transparent", !on);
        btn.classList.toggle("text-gray-500", !on);
      });
      document.querySelectorAll(".cmr-tab-panel").forEach(function (p) {
        p.classList.toggle("is-active", p.id === "cmr-panel-" + tab);
      });
      renderAll();
    },

    setWorkTypeFilter: function (value) {
      workTypeFilter = value;
      currentPage = 1;
      renderAll();
    },

    setStatusFilter: function (value, btn) {
      statusFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("status", value === "All" ? "All Statuses" : value);
      renderAll();
    },

    setYearFilter: function (value, btn) {
      yearFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("year", value === "All" ? "All Years" : value);
      renderAll();
    },

    setFrequencyFilter: function (value, btn) {
      frequencyFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("frequency", value === "All" ? "All Frequencies" : value);
      renderAll();
    },

    setCriticalFilter: function (value, btn) {
      criticalFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("critical", value === "All" ? "Critical: All" : "Critical: " + value);
      renderAll();
    },

    setRegulatoryFilter: function (value, btn) {
      regulatoryFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("regulatory", value === "All" ? "Regulatory: All" : "Regulatory: " + value);
      renderAll();
    },

    setRegionFilter: function (value, btn) {
      regionFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("region", value === "All" ? "All Regions" : value);
      renderAll();
    },

    setPriorityFilter: function (value, btn) {
      priorityFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("priority", value === "All" ? "All Priorities" : value);
      renderAll();
    },

    setCategoryFilter: function (value, btn) {
      categoryFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("category", value === "All" ? "All Categories" : value);
      renderAll();
    },

    setOwnerFilter: function (value, btn) {
      ownerFilter = value;
      currentPage = 1;
      Cmr.closeDropdowns();
      setDropdownLabel("owner", value === "All" ? "All Owners" : value);
      renderAll();
    },

    removeAppliedFilter: function (key) {
      if (key === "search") {
        searchTerm = "";
        var search = document.getElementById("cmrSearchInput");
        if (search) search.value = "";
      } else if (key === "workType") Cmr.setWorkTypeFilter("All");
      else if (key === "status") Cmr.setStatusFilter("All");
      else if (key === "region") Cmr.setRegionFilter("All");
      else if (key === "priority") Cmr.setPriorityFilter("All");
      else if (key === "category") Cmr.setCategoryFilter("All");
      else if (key === "owner") Cmr.setOwnerFilter("All");
      else if (key === "year") Cmr.setYearFilter("All");
      else if (key === "frequency") Cmr.setFrequencyFilter("All");
      else if (key === "critical") Cmr.setCriticalFilter("All");
      else if (key === "regulatory") Cmr.setRegulatoryFilter("All");
      if (key === "search") {
        currentPage = 1;
        renderAll();
      }
    },

    clearAllFilters: function () {
      workTypeFilter = "All";
      statusFilter = "All";
      regionFilter = "All";
      priorityFilter = "All";
      categoryFilter = "All";
      ownerFilter = "All";
      yearFilter = "All";
      frequencyFilter = "All";
      criticalFilter = "All";
      regulatoryFilter = "All";
      searchTerm = "";
      currentPage = 1;
      summaryPage = 1;
      var search = document.getElementById("cmrSearchInput");
      if (search) search.value = "";
      var summarySearch = document.getElementById("cmrSummarySearch");
      if (summarySearch) summarySearch.value = "";
      setDropdownLabel("status", "All Statuses");
      setDropdownLabel("region", "All Regions");
      setDropdownLabel("priority", "All Priorities");
      setDropdownLabel("category", "All Categories");
      setDropdownLabel("owner", "All Owners");
      setDropdownLabel("year", "All Years");
      setDropdownLabel("frequency", "All Frequencies");
      setDropdownLabel("critical", "Critical: All");
      setDropdownLabel("regulatory", "Regulatory: All");
      renderAll();
    },

    toggleDropdown: function (btn) {
      var dd = btn.closest(".cmr-dd");
      var panel = dd && dd.querySelector(".cmr-dd-panel");
      var wasOpen = panel && panel.classList.contains("is-open");
      Cmr.closeDropdowns();
      if (panel && !wasOpen) panel.classList.add("is-open");
    },

    toggleFilterPanel: function (e) {
      if (e) e.stopPropagation();
      var panel = document.getElementById("cmrFilterPanel");
      if (!panel) return;
      var open = panel.classList.contains("is-open");
      Cmr.closeDropdowns();
      panel.classList.toggle("is-open", !open);
    },

    closeFilterPanel: function () {
      var panel = document.getElementById("cmrFilterPanel");
      if (panel) panel.classList.remove("is-open");
    },

    closeDropdowns: function () {
      document.querySelectorAll(".cmr-dd-panel.is-open").forEach(function (p) {
        p.classList.remove("is-open");
      });
    },

    toggleSort: function (col) {
      if (sortColumn === col) sortDirection = sortDirection === "asc" ? "desc" : "asc";
      else {
        sortColumn = col;
        sortDirection = "asc";
      }
      renderAll();
    },

    changeItemsPerPage: function () {
      var sel = document.getElementById("cmrItemsPerPage");
      itemsPerPage = parseInt(sel && sel.value ? sel.value : "25", 10);
      currentPage = 1;
      renderAll();
    },

    previousPage: function () {
      if (currentPage > 1) {
        currentPage -= 1;
        renderAll();
      }
    },

    nextPage: function () {
      var pages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
      if (currentPage < pages) {
        currentPage += 1;
        renderAll();
      }
    },

    toggleSummarySort: function (col) {
      if (summarySortColumn === col)
        summarySortDirection = summarySortDirection === "asc" ? "desc" : "asc";
      else {
        summarySortColumn = col;
        summarySortDirection = "asc";
      }
      summaryPage = 1;
      renderSummaryTable();
    },

    changeSummaryItemsPerPage: function () {
      var sel = document.getElementById("cmrSummaryItemsPerPage");
      summaryItemsPerPage = parseInt(sel && sel.value ? sel.value : "25", 10);
      summaryPage = 1;
      renderSummaryTable();
    },

    previousSummaryPage: function () {
      if (summaryPage > 1) {
        summaryPage -= 1;
        renderSummaryTable();
      }
    },

    nextSummaryPage: function () {
      var rows = getSummaryRows();
      var pages = Math.max(1, Math.ceil(rows.length / summaryItemsPerPage));
      if (summaryPage < pages) {
        summaryPage += 1;
        renderSummaryTable();
      }
    },

    changeStatus: function (id, status) {
      var it = items.find(function (x) {
        return x.id === id;
      });
      if (!it) return;
      it.status = status;
      it.updatedAt = new Date().toISOString();
      if (status === "Completed" && !it.closeDate) it.closeDate = todayISO();
      if (status === "Completed") it.percentComplete = 100;
      it.updates = it.updates || [];
      it.updates.push({
        date: todayISO(),
        author: "Reporting team",
        text: "Status moved to " + status + ".",
      });
      pushTimeline(it, "update", it.owner || "Reporting team", null, ["Status changed to " + status]);
      Cmr.closeDropdowns();
      renderAll();
      scheduleSave();
      showSuccessToast(it.itemId + " → " + status);
    },

    allowDrop: function (event) {
      event.preventDefault();
      event.currentTarget.classList.add("bg-gray-50");
    },

    dragLeave: function (event) {
      event.currentTarget.classList.remove("bg-gray-50");
    },

    drag: function (event, id) {
      event.dataTransfer.setData("text/plain", id);
    },

    drop: function (event, status) {
      event.preventDefault();
      event.currentTarget.classList.remove("bg-gray-50");
      var id = event.dataTransfer.getData("text/plain");
      Cmr.changeStatus(id, status);
    },

    openItemModal: function (id) {
      var form = document.getElementById("cmrItemForm");
      if (form) form.reset();
      setVal("cmr-item-id", id || "");
      document.getElementById("cmrItemModalTitle").textContent = id ? "Edit item" : "Add item";
      if (id) {
        var it = items.find(function (x) {
          return x.id === id;
        });
        if (it) {
          setVal("cmr-name", it.name);
          setVal("cmr-description", it.description);
          setVal("cmr-workType", it.workType);
          setVal("cmr-status", it.status);
          setVal("cmr-priority", it.priority);
          setVal("cmr-region", it.region);
          setVal("cmr-category", it.category);
          setVal("cmr-frequency", itemFrequency(it));
          setVal("cmr-criticalReport", it.criticalReport === "Yes" ? "Yes" : "No");
          setVal("cmr-regulatoryReport", it.regulatoryReport === "Yes" ? "Yes" : "No");
          setVal("cmr-itemNotes", it.notes || "");
          setVal("cmr-notes", "");
          setVal("cmr-owner", it.owner);
          setVal("cmr-requestor", it.requestor);
          setVal("cmr-startDate", it.startDate);
          setVal("cmr-targetDate", it.targetDate);
          setVal("cmr-closeDate", it.closeDate);
          setVal("cmr-percent", it.percentComplete);
          setVal("cmr-notes", "");
        }
      } else {
        setVal("cmr-status", "Intake");
        setVal("cmr-priority", "Medium");
        setVal("cmr-workType", "Project");
        setVal("cmr-frequency", "");
        setVal("cmr-criticalReport", "No");
        setVal("cmr-regulatoryReport", "No");
        setVal("cmr-itemNotes", "");
        setVal("cmr-startDate", todayISO());
        setVal("cmr-percent", "0");
      }
      syncBauFields();
      var modal = document.getElementById("cmrItemModal");
      if (modal) {
        modal.classList.add("is-open");
        modal.classList.remove("hidden");
      }
    },

    closeItemModal: function () {
      var modal = document.getElementById("cmrItemModal");
      if (modal) {
        modal.classList.remove("is-open");
        modal.classList.add("hidden");
      }
    },

    closeViewModal: function () {
      var modal = document.getElementById("cmrViewModal");
      if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
      document.body.style.overflow = "";
      viewingId = null;
      viewingEditMode = false;
      originalViewData = null;
    },

    deleteItem: function (id) {
      var it = items.find(function (x) {
        return x.id === id;
      });
      if (!it) return;
      pendingDeleteId = id;
      setText("cmr-delete-name", (it.itemId || "") + (it.name ? " — " + it.name : ""));
      var modal = document.getElementById("cmrDeleteModal");
      if (!modal) {
        if (window.confirm("Delete " + (it.itemId || "this item") + "?")) {
          Cmr.confirmDelete();
        } else {
          pendingDeleteId = null;
        }
        return;
      }
      modal.classList.add("is-open");
      modal.classList.remove("hidden");
    },

    closeDeleteModal: function () {
      var modal = document.getElementById("cmrDeleteModal");
      if (modal) {
        modal.classList.remove("is-open");
        modal.classList.add("hidden");
        modal.style.display = "";
      }
      pendingDeleteId = null;
    },

    confirmDelete: function () {
      if (!pendingDeleteId) return;
      var id = pendingDeleteId;
      var it = items.find(function (x) {
        return x.id === id;
      });
      var label = it ? it.itemId : "Item";
      items = items.filter(function (x) {
        return x.id !== id;
      });
      Cmr.closeDeleteModal();
      if (viewingId === id) Cmr.closeViewModal();
      if (currentPage > 1) {
        var maxPage = Math.max(1, Math.ceil(items.length / itemsPerPage) || 1);
        if (currentPage > maxPage) currentPage = maxPage;
      }
      populateOwnerFilter();
      renderAll();
      scheduleSave();
      showSuccessToast("Deleted " + label);
    },

    viewItem: function (id, startEdit) {
      var it = items.find(function (x) {
        return x.id === id;
      });
      if (!it) return;
      viewingId = id;
      viewingEditMode = false;
      originalViewData = JSON.parse(JSON.stringify(it));
      populateViewOverlay(it);
      renderItemTimeline(it);
      setViewModeUI();
      var comment = document.getElementById("cmrComment");
      if (comment) comment.value = "";
      var modal = document.getElementById("cmrViewModal");
      if (modal) {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.style.overflow = "hidden";
      }
      if (startEdit) Cmr.toggleEditMode();
    },

    toggleEditMode: function () {
      if (!viewingId) return;
      viewingEditMode = true;
      setEditModeUI();
    },

    cancelEditMode: function () {
      viewingEditMode = false;
      if (originalViewData) populateViewOverlay(originalViewData);
      setViewModeUI();
    },

    saveFromView: function () {
      if (!viewingId) return;
      var it = items.find(function (x) {
        return x.id === viewingId;
      });
      if (!it) return;
      var changes = [];
      function apply(field, newVal, label) {
        var next = newVal == null ? "" : String(newVal);
        var prev = it[field] == null ? "" : String(it[field]);
        if (next !== prev) {
          changes.push(label + " updated");
          it[field] = newVal;
        }
      }
      apply("name", val("view-name-edit"), "Name");
      apply("description", val("view-description-edit"), "Description");
      apply("workType", val("view-workType-edit"), "Work type");
      apply("status", val("view-status-edit"), "Status");
      apply("priority", val("view-priority-edit"), "Priority");
      apply("region", val("view-region-edit"), "Region");
      apply("owner", val("view-owner-edit"), "Owner");
      apply("requestor", val("view-requestor-edit"), "Requestor");
      apply("startDate", val("view-start-edit"), "Start date");
      apply("targetDate", val("view-target-edit"), "Target date");
      apply("closeDate", val("view-close-edit"), "Close date");
      apply("category", val("view-category-edit"), "Category");
      var isBau = val("view-workType-edit") === "BAU";
      var freq = isBau ? val("view-frequency-edit") || "" : "";
      apply("frequency", freq, "Frequency");
      it.cadence = freq || null;
      apply(
        "criticalReport",
        isBau ? val("view-critical-edit") || "No" : "",
        "Critical report"
      );
      apply(
        "regulatoryReport",
        isBau ? val("view-regulatory-edit") || "No" : "",
        "Regulatory report"
      );
      apply("notes", val("view-notes-edit") || "", "Notes");
      var pct = Number(val("view-percent-edit") || 0);
      if (pct !== Number(it.percentComplete || 0)) {
        it.percentComplete = pct;
        changes.push("Progress updated");
      }
      if (it.status === "Completed") {
        it.percentComplete = 100;
        if (!it.closeDate) it.closeDate = todayISO();
      }
      it.updatedAt = new Date().toISOString();
      normalizeItem(it);
      if (changes.length) {
        pushTimeline(it, "update", it.owner || "Reporting team", null, changes);
      }
      originalViewData = JSON.parse(JSON.stringify(it));
      viewingEditMode = false;
      populateViewOverlay(it);
      renderItemTimeline(it);
      setViewModeUI();
      renderAll();
      scheduleSave();
      showSuccessToast("Saved " + it.itemId);
    },

    addComment: function (event) {
      event.preventDefault();
      if (!viewingId) return;
      var input = document.getElementById("cmrComment");
      var comment = input ? input.value.trim() : "";
      if (!comment) {
        showErrorToast("Please enter a comment");
        return;
      }
      var it = items.find(function (x) {
        return x.id === viewingId;
      });
      if (!it) return;
      pushTimeline(it, "comment", it.owner || "Reporting team", comment);
      it.updates = it.updates || [];
      it.updates.push({ date: todayISO(), author: it.owner || "Reporting team", text: comment });
      it.updatedAt = new Date().toISOString();
      if (input) input.value = "";
      renderItemTimeline(it);
      scheduleSave();
      showSuccessToast("Comment added");
    },

    syncBauFields: syncBauFields,

    exportToExcel: function () {
      if (typeof XLSX === "undefined") {
        showErrorToast("Excel library not loaded");
        return;
      }
      var rows = filtered.map(function (it) {
        return {
          ID: it.itemId,
          Type: typeBadgeLabel(it),
          Name: it.name,
          Description: it.description,
          Status: it.status,
          Priority: it.priority,
          Region: it.region,
          Category: it.category,
          Frequency: itemFrequency(it),
          "Critical Report": it.workType === "BAU" ? it.criticalReport || "No" : "",
          "Regulatory Report": it.workType === "BAU" ? it.regulatoryReport || "No" : "",
          Notes: it.notes || "",
          Owner: it.owner,
          Requestor: it.requestor,
          Start: it.startDate,
          Target: it.targetDate,
          Close: it.closeDate,
          Percent: it.percentComplete,
          Overdue: isOverdue(it) ? "Yes" : "No",
        };
      });
      var ws = XLSX.utils.json_to_sheet(rows);
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "CMR Projects");
      XLSX.writeFile(wb, "cmr-projects.xlsx");
      showSuccessToast("Exported " + rows.length + " rows");
    },

    exportSummaryToExcel: function () {
      if (typeof XLSX === "undefined") {
        showErrorToast("Excel library not loaded");
        return;
      }
      var rows = getSummaryRows().map(function (it) {
        return {
          ID: it.itemId,
          Type: typeBadgeLabel(it),
          Name: it.name,
          Status: it.status,
          Priority: it.priority,
          Region: it.region,
          Owner: it.owner,
          Requestor: it.requestor,
          Target: it.targetDate,
          Frequency: itemFrequency(it),
          "Critical Report": it.workType === "BAU" ? it.criticalReport || "No" : "",
          "Regulatory Report": it.workType === "BAU" ? it.regulatoryReport || "No" : "",
          Notes: it.notes || "",
        };
      });
      var ws = XLSX.utils.json_to_sheet(rows);
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "CMR Summary");
      XLSX.writeFile(wb, "cmr-summary.xlsx");
      showSuccessToast("Exported " + rows.length + " rows");
    },

    refresh: async function () {
      var btn = document.getElementById("cmrRefreshButton");
      var icon = document.getElementById("cmrRefreshIcon");
      var overlay = document.getElementById("cmrTableLoadingOverlay");
      if (btn) btn.disabled = true;
      if (icon) icon.classList.add("spinning");
      if (overlay) {
        overlay.classList.remove("hidden");
        overlay.classList.add("flex");
      }
      try {
        var fetched = await fetchItems();
        if (fetched !== null) items = normalizeItems(fetched);
        populateOwnerFilter();
        Cmr.clearAllFilters();
        showSuccessToast("Refreshed " + items.length + " items");
      } catch (e) {
        showErrorToast("Refresh failed");
      } finally {
        if (overlay) {
          overlay.classList.add("hidden");
          overlay.classList.remove("flex");
        }
        if (icon) icon.classList.remove("spinning");
        if (btn) btn.disabled = false;
      }
    },
  };

  window.Cmr = Cmr;

  window.bootstrapCmrProjectsPage = async function () {
    if (window.__cmrLogicStarted) return;
    window.__cmrLogicStarted = true;

    Cmr.closeItemModal();
    Cmr.closeDeleteModal();
    Cmr.closeViewModal();

    document.addEventListener("click", function (e) {
      if (!e.target.closest("#cmrFilterWrap")) {
        Cmr.closeFilterPanel();
        Cmr.closeDropdowns();
        return;
      }
      if (!e.target.closest(".cmr-dd")) Cmr.closeDropdowns();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      Cmr.closeFilterPanel();
      Cmr.closeDropdowns();
      var del = document.getElementById("cmrDeleteModal");
      if (del && del.classList.contains("is-open")) {
        Cmr.closeDeleteModal();
        return;
      }
      var view = document.getElementById("cmrViewModal");
      if (view && view.classList.contains("flex") && !view.classList.contains("hidden")) {
        Cmr.closeViewModal();
      }
    });

    window.addEventListener("resize", function () {
      if (currentTab === "timeline" && charts.timeline) {
        try {
          charts.timeline.resize();
        } catch (e) {}
      }
    });

    var search = document.getElementById("cmrSearchInput");
    if (search) {
      var t;
      search.addEventListener("input", function () {
        clearTimeout(t);
        t = setTimeout(function () {
          searchTerm = search.value;
          currentPage = 1;
          renderAll();
        }, 180);
      });
    }

    var summarySearch = document.getElementById("cmrSummarySearch");
    if (summarySearch) {
      var st;
      summarySearch.addEventListener("input", function () {
        clearTimeout(st);
        st = setTimeout(function () {
          summaryPage = 1;
          renderSummaryTable();
        }, 180);
      });
    }

    var form = document.getElementById("cmrItemForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var id = val("cmr-item-id");
        var existing = items.find(function (x) {
          return x.id === id;
        });
        var note = val("cmr-notes");
        var payload = {
          id: existing ? existing.id : uid(),
          itemId: existing ? existing.itemId : nextItemId(),
          workType: val("cmr-workType") || "Project",
          name: val("cmr-name"),
          description: val("cmr-description"),
          status: val("cmr-status") || "Intake",
          priority: val("cmr-priority") || "Medium",
          region: val("cmr-region") || "NAM",
          category: val("cmr-category") || "Dashboard",
          owner: val("cmr-owner"),
          requestor: val("cmr-requestor"),
          team: "Reporting",
          frequency: (val("cmr-workType") === "BAU" ? val("cmr-frequency") : "") || "",
          cadence: val("cmr-workType") === "BAU" ? val("cmr-frequency") || null : null,
          criticalReport: val("cmr-workType") === "BAU" ? val("cmr-criticalReport") || "No" : "",
          regulatoryReport: val("cmr-workType") === "BAU" ? val("cmr-regulatoryReport") || "No" : "",
          startDate: val("cmr-startDate") || todayISO(),
          targetDate: val("cmr-targetDate") || "",
          closeDate: val("cmr-closeDate") || "",
          percentComplete: Number(val("cmr-percent") || 0),
          jiraKey: existing && existing.jiraKey ? existing.jiraKey : "",
          notes: val("cmr-itemNotes") || "",
          milestones: (existing && existing.milestones) || [],
          updates: (existing && existing.updates ? existing.updates.slice() : []) || [],
          timeline: existing && existing.timeline ? existing.timeline.slice() : [],
          createdAt: existing ? existing.createdAt : new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        if (payload.status === "Completed") {
          payload.percentComplete = 100;
          if (!payload.closeDate) payload.closeDate = todayISO();
        }
        if (note) {
          payload.updates.push({
            date: todayISO(),
            author: payload.owner || "Reporting team",
            text: note,
          });
        }
        if (existing) {
          var idx = items.findIndex(function (x) {
            return x.id === existing.id;
          });
          if (note) pushTimeline(payload, "comment", payload.owner || "Reporting team", note);
          items[idx] = normalizeItem(payload);
          showSuccessToast("Updated " + payload.itemId);
        } else {
          payload.updates.push({
            date: todayISO(),
            author: payload.owner || "Reporting team",
            text: "Item created as " + payload.workType + " in " + payload.status + ".",
          });
          payload.timeline = [
            {
              type: "created",
              user: payload.owner || "Reporting team",
              timestamp: payload.createdAt,
              comment: "Item created as " + payload.workType + " in " + payload.status + ".",
            },
          ];
          if (note) {
            payload.timeline.push({
              type: "comment",
              user: payload.owner || "Reporting team",
              timestamp: new Date().toISOString(),
              comment: note,
            });
          }
          items.push(normalizeItem(payload));
          showSuccessToast("Added " + payload.itemId);
        }
        populateOwnerFilter();
        Cmr.closeItemModal();
        renderAll();
        scheduleSave();
      });
    }

    var fetched = await fetchItems();
    if (fetched && fetched.length) items = fetched;
    populateOwnerFilter();
    renderAll();
    if (items.length) showInfoToast("Loaded " + items.length + " CMR items");
  };

  if (document.getElementById("cmrProjectsHub") && document.getElementById("cmrProjectsHub").getAttribute("data-cmr-mounted") === "1") {
    if (!window.__cmrBootstrapped) {
      window.__cmrBootstrapped = true;
      window.bootstrapCmrProjectsPage();
    }
  } else if (window.__cmrHtmlReady) {
    window.__cmrBootstrapped = true;
    window.bootstrapCmrProjectsPage();
  }
})();
