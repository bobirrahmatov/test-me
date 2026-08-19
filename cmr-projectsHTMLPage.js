/**
 * CMR Projects — HTML markup injector for Confluence
 *
 * Required macro order:
 *   1) <div id="cmrProjectsHub"></div>
 *   2) apexcharts, xlsx, html2canvas
 *   3) cmr-projects-style.css, cmr-projects-page-style.css
 *   4) cmr-projects.js
 *   5) cmr-projectsHTMLPage.js  (this file)
 */
(function () {
  var host = document.getElementById("cmrProjectsHub");
  if (!host) {
    console.error("[CMR Projects] #cmrProjectsHub not found. Paste the macro div first.");
    return;
  }
  if (host.getAttribute("data-cmr-mounted") === "1") {
    if (typeof window.bootstrapCmrProjectsPage === "function" && !window.__cmrBootstrapped) {
      window.__cmrBootstrapped = true;
      window.bootstrapCmrProjectsPage();
    }
    return;
  }
  host.setAttribute("data-cmr-mounted", "1");

  host.innerHTML = `
<div class="cmr-page-root bg-gray-50 dark:bg-gray-950">
  <div class="mx-auto max-w-[1536px] p-4 md:p-6">
    <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800" style="background-color: var(--card-bg, white);">
      <div class="px-5 py-4 sm:px-6 sm:py-5">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div class="flex-shrink-0">
            <h3 class="!text-xl font-medium text-gray-800 dark:text-white/90">CMR Projects &amp; BAU Reports</h3>
            <p class="mt-1 !text-base text-gray-500 dark:text-gray-400">End-to-end tracker for Reporting team projects and recurring BAU reports</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="relative w-full lg:w-64 flex-shrink-0">
              <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
                <svg class="fill-gray-500 dark:fill-gray-400" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.04199 9.37381C3.04199 5.87712 5.87735 3.04218 9.37533 3.04218C12.8733 3.04218 15.7087 5.87712 15.7087 9.37381C15.7087 12.8705 12.8733 15.7055 9.37533 15.7055C5.87735 15.7055 3.04199 12.8705 3.04199 9.37381ZM9.37533 1.54218C5.04926 1.54218 1.54199 5.04835 1.54199 9.37381C1.54199 13.6993 5.04926 17.2055 9.37533 17.2055C11.2676 17.2055 13.0032 16.5346 14.3572 15.4178L17.1773 18.2381C17.4702 18.531 17.945 18.5311 18.2379 18.2382C18.5308 17.9453 18.5309 17.4704 18.238 17.1775L15.4182 14.3575C16.5367 13.0035 17.2087 11.2671 17.2087 9.37381C17.2087 5.04835 13.7014 1.54218 9.37533 1.54218Z" fill=""></path></svg>
              </span>
              <input type="text" id="cmrSearchInput" placeholder="Search projects and reports..."
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-[42px] !text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 focus:outline-none shadow-sm dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500" />
            </div>
            <div class="relative" id="cmrFilterWrap">
              <button type="button" id="cmrFilterButton" onclick="Cmr.toggleFilterPanel(event)"
                class="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 shadow-theme-xs transition-colors dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h18M6 8h12M9 12h6M11 16h2" /></svg>
                Filters
                <span id="cmrFilterCount" class="cmr-filter-count hidden">0</span>
              </button>
              <div id="cmrFilterPanel" class="cmr-filter-panel">
                <div class="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
                  <h4 class="!text-base font-semibold text-gray-800">Filters</h4>
                </div>
                <div class="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Status</label>
                    <div class="cmr-dd relative" data-dropdown="status">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Statuses</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div id="cmrStatusFilterOptions" class="cmr-dd-panel absolute z-50 mt-1 w-full max-h-72 overflow-y-auto space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md"></div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Region</label>
                    <div class="cmr-dd relative" data-dropdown="region">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Regions</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('All', this)">All Regions</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('NAM', this)">NAM</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('EMEA', this)">EMEA</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('APAC', this)">APAC</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('LATAM', this)">LATAM</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegionFilter('Global', this)">Global</button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Priority</label>
                    <div class="cmr-dd relative" data-dropdown="priority">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Priorities</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setPriorityFilter('All', this)">All Priorities</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setPriorityFilter('Urgent', this)">Urgent</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setPriorityFilter('High', this)">High</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setPriorityFilter('Medium', this)">Medium</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setPriorityFilter('Low', this)">Low</button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Category</label>
                    <div class="cmr-dd relative" data-dropdown="category">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Categories</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('All', this)">All Categories</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('Dashboard', this)">Dashboard</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('ETL', this)">ETL</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('Regulatory', this)">Regulatory</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('Management', this)">Management</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('Control &amp; Monitoring', this)">Control &amp; Monitoring</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCategoryFilter('Ad-hoc', this)">Ad-hoc</button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Owner</label>
                    <div class="cmr-dd relative" data-dropdown="owner">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Owners</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div id="cmrOwnerFilterOptions" class="cmr-dd-panel absolute z-50 mt-1 w-full max-h-64 overflow-y-auto space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md"></div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Year</label>
                    <div class="cmr-dd relative" data-dropdown="year">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Years</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div id="cmrYearFilterOptions" class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md"></div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Frequency</label>
                    <div class="cmr-dd relative" data-dropdown="frequency">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>All Frequencies</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full max-h-64 overflow-y-auto space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('All', this)">All Frequencies</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Daily', this)">Daily</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Weekly', this)">Weekly</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Twice a month', this)">Twice a month</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Monthly', this)">Monthly</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Quarterly', this)">Quarterly</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Bi-quarterly', this)">Bi-quarterly</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Yearly', this)">Yearly</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setFrequencyFilter('Ad hoc', this)">Ad hoc</button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Critical report</label>
                    <div class="cmr-dd relative" data-dropdown="critical">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>Critical: All</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCriticalFilter('All', this)">All</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCriticalFilter('Yes', this)">Yes</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setCriticalFilter('No', this)">No</button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label class="mb-1.5 block !text-base font-medium text-gray-700">Regulatory report</label>
                    <div class="cmr-dd relative" data-dropdown="regulatory">
                      <button type="button" onclick="Cmr.toggleDropdown(this)" class="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-800 hover:bg-gray-50 shadow-theme-xs">
                        <span data-dd-label>Regulatory: All</span>
                        <svg class="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div class="cmr-dd-panel absolute z-50 mt-1 w-full space-y-1 rounded-lg border border-gray-200 bg-white p-1 shadow-theme-md">
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegulatoryFilter('All', this)">All</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegulatoryFilter('Yes', this)">Yes</button>
                        <button type="button" class="flex w-full rounded-lg px-3 py-2 text-left !text-base font-medium text-gray-700 hover:bg-gray-100" onclick="Cmr.setRegulatoryFilter('No', this)">No</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button type="button" onclick="Cmr.openItemModal()"
              class="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 !text-base font-medium text-white hover:bg-brand-600 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              Add
            </button>
            <button type="button" onclick="Cmr.exportToExcel()"
              class="flex items-center gap-1.5 rounded-lg bg-success-500 px-3 py-2 !text-base font-medium text-white hover:bg-success-600 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              Export
            </button>
            <button type="button" id="cmrRefreshButton" onclick="Cmr.refresh()"
              class="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-200 transition-all duration-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
              <svg id="cmrRefreshIcon" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 10C21 10 18.995 7.26822 17.3662 5.63824C15.7373 4.00827 13.4864 3 11 3C6.02944 3 2 7.02944 2 12C2 16.9706 6.02944 21 11 21C15.1031 21 18.5649 18.2543 19.6482 14.5M21 10V4M21 10H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
              Refresh
            </button>
          </div>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-3">
          <div class="flex flex-wrap items-center gap-x-1 gap-y-2 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900" id="cmrWorkTypePills">
            <button type="button" class="cmr-pill is-active inline-flex items-center gap-2 px-4 py-2 !text-base font-medium rounded-md text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors" data-worktype="All" onclick="Cmr.setWorkTypeFilter('All')">
              All
              <span class="cmr-pill-count is-active inline-flex rounded-full px-2 py-0.5 !text-base font-medium leading-normal bg-white dark:bg-white/[0.03]" id="cmr-count-all">0</span>
            </button>
            <button type="button" class="cmr-pill inline-flex items-center gap-2 px-4 py-2 !text-base font-medium rounded-md text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors" data-worktype="Project" onclick="Cmr.setWorkTypeFilter('Project')">
              Projects
              <span class="cmr-pill-count inline-flex rounded-full px-2 py-0.5 !text-base font-medium leading-normal bg-white dark:bg-white/[0.03]" id="cmr-count-project">0</span>
            </button>
            <button type="button" class="cmr-pill inline-flex items-center gap-2 px-4 py-2 !text-base font-medium rounded-md text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors" data-worktype="BAU" onclick="Cmr.setWorkTypeFilter('BAU')">
              BAU Reports
              <span class="cmr-pill-count inline-flex rounded-full px-2 py-0.5 !text-base font-medium leading-normal bg-white dark:bg-white/[0.03]" id="cmr-count-bau">0</span>
            </button>
            <button type="button" class="cmr-pill inline-flex items-center gap-2 px-4 py-2 !text-base font-medium rounded-md text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors" data-worktype="Adhoc" onclick="Cmr.setWorkTypeFilter('Adhoc')">
              Ad hoc
              <span class="cmr-pill-count inline-flex rounded-full px-2 py-0.5 !text-base font-medium leading-normal bg-white dark:bg-white/[0.03]" id="cmr-count-adhoc">0</span>
            </button>
          </div>
          <button type="button" onclick="Cmr.clearAllFilters()"
            class="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 shadow-theme-xs transition-colors dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            Clear
          </button>
        </div>

        <div id="activeFiltersBadges" class="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200" style="display: none"></div>
      </div>

      <div class="mt-2">
        <div class="border-b border-gray-200 dark:border-gray-800">
          <nav class="-mb-px flex space-x-2 overflow-x-auto px-6 pt-4">
            <button type="button" class="cmr-tab is-active inline-flex items-center gap-2 border-b-2 px-2.5 py-2 !text-base font-medium transition-colors" data-tab="table" onclick="Cmr.setTab('table')">
              <svg class="size-5" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 3.5C3 2.67157 3.67157 2 4.5 2H15.5C16.3284 2 17 2.67157 17 3.5V16.5C17 17.3284 16.3284 18 15.5 18H4.5C3.67157 18 3 17.3284 3 16.5V3.5ZM15.5 3.5H4.5V7.5H15.5V3.5ZM4.5 9V12H15.5V9H4.5ZM4.5 13.5V16.5H15.5V13.5H4.5Z" fill="currentColor" /></svg>
              Table View
            </button>
            <button type="button" class="cmr-tab inline-flex items-center gap-2 border-b-2 border-transparent px-2.5 py-2 !text-base font-medium text-gray-500 hover:text-gray-700 transition-colors" data-tab="kanban" onclick="Cmr.setTab('kanban')">
              <svg class="size-5" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.5 3C2.5 2.44772 2.94772 2 3.5 2H6.5C7.05228 2 7.5 2.44772 7.5 3V17C7.5 17.5523 7.05228 18 6.5 18H3.5C2.94772 18 2.5 17.5523 2.5 17V3ZM4 3.5V16.5H6V3.5H4ZM10 3C10 2.44772 10.4477 2 11 2H14C14.5523 2 15 2.44772 15 3V11C15 11.5523 14.5523 12 14 12H11C10.4477 12 10 11.5523 10 11V3ZM11.5 3.5V10.5H13.5V3.5H11.5ZM16.5 3C16.5 2.44772 16.9477 2 17.5 2H20.5C21.0523 2 21.5 2.44772 21.5 3V14C21.5 14.5523 21.0523 15 20.5 15H17.5C16.9477 15 16.5 14.5523 16.5 14V3Z" fill="currentColor" /></svg>
              Kanban View
            </button>
            <button type="button" class="cmr-tab inline-flex items-center gap-2 border-b-2 border-transparent px-2.5 py-2 !text-base font-medium text-gray-500 hover:text-gray-700 transition-colors" data-tab="timeline" onclick="Cmr.setTab('timeline')">
              <svg class="size-5" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.5 3C2.67157 3 2 3.67157 2 4.5V15.5C2 16.3284 2.67157 17 3.5 17H16.5C17.3284 17 18 16.3284 18 15.5V4.5C18 3.67157 17.3284 3 16.5 3H3.5ZM3.5 6.5H16.5V15.5H3.5V6.5ZM5 8H8V10H5V8ZM9.5 8H15V10H9.5V8ZM5 11.5H10V13.5H5V11.5ZM11.5 11.5H15V13.5H11.5V11.5Z" fill="currentColor" /></svg>
              Timeline
            </button>
            <button type="button" class="cmr-tab inline-flex items-center gap-2 border-b-2 border-transparent px-2.5 py-2 !text-base font-medium text-gray-500 hover:text-gray-700 transition-colors" data-tab="summary" onclick="Cmr.setTab('summary')">
              <svg class="size-5" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.85954 4.0835C9.5834 4.0835 9.35954 4.30735 9.35954 4.5835V15.4161C9.35954 15.6922 9.5834 15.9161 9.85954 15.9161H10.1373C10.4135 15.9161 10.6373 15.6922 10.6373 15.4161V4.5835C10.6373 4.30735 10.4135 4.0835 10.1373 4.0835H9.85954ZM7.85954 4.5835C7.85954 3.47893 8.75497 2.5835 9.85954 2.5835H10.1373C11.2419 2.5835 12.1373 3.47893 12.1373 4.5835V15.4161C12.1373 16.5206 11.2419 17.4161 10.1373 17.4161H9.85954C8.75497 17.4161 7.85954 16.5206 7.85954 15.4161V4.5835ZM4.58203 8.9598C4.30589 8.9598 4.08203 9.18366 4.08203 9.4598V15.4168C4.08203 15.693 4.30589 15.9168 4.58203 15.9168H4.85981C5.13595 15.9168 5.35981 15.693 5.35981 15.4168V9.4598C5.35981 9.18366 5.13595 8.9598 4.85981 8.9598H4.58203ZM2.58203 9.4598C2.58203 8.35523 3.47746 7.4598 4.58203 7.4598H4.85981C5.96438 7.4598 6.85981 8.35523 6.85981 9.4598V15.4168C6.85981 16.5214 5.96438 17.4168 4.85981 17.4168H4.58203C3.47746 17.4168 2.58203 16.5214 2.58203 15.4168V9.4598ZM14.637 12.435C14.637 12.1589 14.8609 11.935 15.137 11.935H15.4148C15.691 11.935 15.9148 12.1589 15.9148 12.435V15.4168C15.9148 15.693 15.691 15.9168 15.4148 15.9168H15.137C14.8609 15.9168 14.637 15.693 14.637 15.4168V12.435ZM15.137 10.435C14.0325 10.435 13.137 11.3304 13.137 12.435V15.4168C13.137 16.5214 14.0325 17.4168 15.137 17.4168H15.4148C16.5194 17.4168 17.4148 16.5214 17.4148 15.4168V12.435C17.4148 11.3304 16.5194 10.435 15.4148 10.435H15.137Z" fill="currentColor" /></svg>
              Summary
            </button>
          </nav>
        </div>

        <div class="p-4 dark:border-gray-800 sm:p-6">
          <div id="cmr-panel-table" class="cmr-tab-panel is-active">
            <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 relative" style="background-color: var(--card-bg, white);" id="cmrTableContainer">
              <div id="cmrTableLoadingOverlay" class="absolute inset-0 bg-white/80 dark:bg-gray-900/80 rounded-2xl hidden z-[9999] items-center justify-center">
                <div class="text-center">
                  <svg class="animate-spin h-12 w-12 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  <p class="mt-3 !text-base font-medium text-gray-700">Refreshing...</p>
                </div>
              </div>
              <div class="custom-scrollbar overflow-x-auto" id="cmrTableContent">
                <table class="min-w-full" id="cmrMainTable">
                  <thead>
                    <tr class="bg-gray-50 dark:bg-gray-800/50">
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500">Actions</th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('itemId')">ID <span id="cmr-sort-itemId"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('workType')">Type <span id="cmr-sort-workType"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" style="min-width: 240px;">Name</th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('owner')">Owner <span id="cmr-sort-owner"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('region')">Region <span id="cmr-sort-region"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('status')">Status <span id="cmr-sort-status"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500">Progress</th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('targetDate')">Target <span id="cmr-sort-targetDate"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('priority')">Priority <span id="cmr-sort-priority"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('frequency')">Frequency <span id="cmr-sort-frequency"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('criticalReport')">Critical <span id="cmr-sort-criticalReport"></span></th>
                      <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('regulatoryReport')">Regulatory <span id="cmr-sort-regulatoryReport"></span></th>
                      <th class="px-6 py-4 text-left !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSort('notes')" style="min-width: 220px;">Notes <span id="cmr-sort-notes"></span></th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200 dark:divide-gray-700" id="cmrTableBody"></tbody>
                </table>
              </div>
              <div class="border-t border-gray-200 px-6 py-4 dark:border-gray-800">
                <div class="flex items-center justify-between flex-wrap gap-3">
                  <div class="flex items-center gap-4">
                    <div class="flex items-center gap-2">
                      <span class="!text-base text-gray-700 dark:text-gray-400">Show</span>
                      <select id="cmrItemsPerPage" class="rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white" onchange="Cmr.changeItemsPerPage()">
                        <option value="10">10</option>
                        <option value="25" selected>25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                      </select>
                      <span class="!text-base text-gray-700 dark:text-gray-400">per page</span>
                    </div>
                    <div class="!text-base text-gray-700 dark:text-gray-400">
                      Showing <span id="cmrShowingStart">0</span> to <span id="cmrShowingEnd">0</span> of <span id="cmrTotalItems">0</span> items
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" onclick="Cmr.previousPage()" id="cmrPrevButton" class="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Previous</button>
                    <span class="!text-base font-medium text-gray-700 dark:text-gray-400">Page <span id="cmrCurrentPage">1</span> of <span id="cmrTotalPages">1</span></span>
                    <button type="button" onclick="Cmr.nextPage()" id="cmrNextButton" class="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Next</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="cmr-panel-kanban" class="cmr-tab-panel">
            <div class="mt-4 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 overflow-x-auto custom-scrollbar border-t border-gray-200 dark:border-gray-800">
              <div class="flex min-w-max min-h-[600px]" id="cmrKanbanBoard">
                <div class="swim-lane flex flex-col gap-5 border-r border-gray-200 dark:border-gray-800 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800 dark:text-white/90"><span class="h-2.5 w-2.5 rounded-full bg-gray-400 flex-shrink-0"></span>Intake <span id="kanban-intake-count" class="inline-flex rounded-full bg-gray-100 px-2 py-0.5 !text-base font-medium text-gray-700">0</span></h3>
                  </div>
                  <div id="kanban-intake" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'Intake')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
                <div class="swim-lane flex flex-col gap-5 border-r border-gray-200 dark:border-gray-800 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800"><span class="h-2.5 w-2.5 rounded-full bg-purple-500 flex-shrink-0"></span>Scoping <span id="kanban-scoping-count" class="inline-flex rounded-full bg-purple-50 px-2 py-0.5 !text-base font-medium text-purple-700">0</span></h3>
                  </div>
                  <div id="kanban-scoping" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'Scoping')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
                <div class="swim-lane flex flex-col gap-5 border-r border-gray-200 dark:border-gray-800 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800"><span class="h-2.5 w-2.5 rounded-full bg-orange-500 flex-shrink-0"></span>In Progress <span id="kanban-inprogress-count" class="inline-flex rounded-full bg-orange-50 px-2 py-0.5 !text-base font-medium text-orange-700">0</span></h3>
                  </div>
                  <div id="kanban-inprogress" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'In Progress')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
                <div class="swim-lane flex flex-col gap-5 border-r border-gray-200 dark:border-gray-800 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800"><span class="h-2.5 w-2.5 rounded-full bg-blue-500 flex-shrink-0"></span>UAT <span id="kanban-uat-count" class="inline-flex rounded-full bg-blue-50 px-2 py-0.5 !text-base font-medium text-blue-700">0</span></h3>
                  </div>
                  <div id="kanban-uat" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'UAT')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
                <div class="swim-lane flex flex-col gap-5 border-r border-gray-200 dark:border-gray-800 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800"><span class="h-2.5 w-2.5 rounded-full bg-yellow-500 flex-shrink-0"></span>On Hold <span id="kanban-onhold-count" class="inline-flex rounded-full bg-yellow-50 px-2 py-0.5 !text-base font-medium text-yellow-700">0</span></h3>
                  </div>
                  <div id="kanban-onhold" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'On Hold')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
                <div class="swim-lane flex flex-col gap-5 w-72 flex-shrink-0">
                  <div class="mb-1 flex items-center justify-between p-4 xl:px-5 xl:pt-5">
                    <h3 class="flex items-center gap-2 !text-base font-medium text-gray-800"><span class="h-2.5 w-2.5 rounded-full bg-emerald-500 flex-shrink-0"></span>Completed <span id="kanban-completed-count" class="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 !text-base font-medium text-emerald-700">0</span></h3>
                  </div>
                  <div id="kanban-completed" class="cmr-kanban-col space-y-4 min-h-[700px] max-h-[900px] overflow-y-scroll custom-scrollbar px-4 pb-4 xl:px-5" ondrop="Cmr.drop(event, 'Completed')" ondragover="Cmr.allowDrop(event)" ondragleave="Cmr.dragLeave(event)"></div>
                </div>
              </div>
            </div>
          </div>

          <div id="cmr-panel-timeline" class="cmr-tab-panel">
            <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800" style="background-color: var(--card-bg, white);">
              <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                <div class="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 class="!text-lg font-semibold text-gray-800">Project timeline</h3>
                    <p class="mt-1 !text-base text-gray-500">Gantt view of filtered projects and BAU reports — click a bar to open the item</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-3 !text-base text-gray-600">
                    <span>Items <span id="cmrTimelineCount" class="font-semibold text-gray-800">0</span></span>
                    <span class="h-4 w-px bg-gray-300"></span>
                    <span>In flight <span id="cmrTimelineActive" class="font-semibold text-orange-600">0</span></span>
                    <span class="h-4 w-px bg-gray-300"></span>
                    <span>Overdue <span id="cmrTimelineOverdue" class="font-semibold text-red-600">0</span></span>
                  </div>
                </div>
                <div id="cmrTimelineLegend" class="mt-4 flex flex-wrap items-center gap-3"></div>
              </div>
              <div class="px-6 py-4">
                <div id="cmrTimelineEmpty" class="hidden flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 px-6 py-16 text-center">
                  <p class="!text-base font-medium text-gray-700">No dated items to plot</p>
                  <p class="mt-1 !text-base text-gray-500">Items need a start date and a target or close date. Adjust filters to see the schedule.</p>
                </div>
                <div id="cmrTimelineChartWrap" class="cmr-timeline-wrap">
                  <div id="cmrTimelineNames" class="cmr-timeline-names"></div>
                  <div id="cmrTimelineChart" class="cmr-timeline-plot"></div>
                </div>
              </div>
            </div>
          </div>

          <div id="cmr-panel-summary" class="cmr-tab-panel">
            <div class="grid grid-cols-12 gap-4 md:gap-6">
              <div class="col-span-12">
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
                  <div class="rounded-2xl border border-gray-200 bg-white px-6 pb-5 pt-6 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                    <div class="mb-6 flex items-center gap-3">
                      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                        <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                      </div>
                      <div>
                        <h3 id="summary-kpi1-title" class="!text-base font-semibold text-gray-800">Total items</h3>
                        <span id="summary-kpi1-sub" class="block !text-base text-gray-500">All items</span>
                      </div>
                    </div>
                    <div class="flex items-end justify-between">
                      <h4 id="summary-total" class="!text-3xl font-bold text-gray-800 leading-none">0</h4>
                    </div>
                  </div>
                  <div class="rounded-2xl border border-gray-200 bg-white px-6 pb-5 pt-6 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                    <div class="mb-6 flex items-center gap-3">
                      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                        <svg class="h-6 w-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </div>
                      <div>
                        <h3 id="summary-kpi2-title" class="!text-base font-semibold text-gray-800">Pending</h3>
                        <span id="summary-kpi2-sub" class="block !text-base text-gray-500">Intake + Scoping</span>
                      </div>
                    </div>
                    <div class="flex items-end justify-between gap-3">
                      <h4 id="summary-projects" class="!text-3xl font-bold text-gray-800 leading-none">0</h4>
                      <span id="summary-projects-pct" class="flex items-center rounded-full bg-gray-100 px-3 py-1 !text-xl font-bold text-gray-600 leading-none">0%</span>
                    </div>
                  </div>
                  <div class="rounded-2xl border border-gray-200 bg-white px-6 pb-5 pt-6 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                    <div class="mb-6 flex items-center gap-3">
                      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                        <svg class="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                      </div>
                      <div>
                        <h3 id="summary-kpi3-title" class="!text-base font-semibold text-gray-800">Active</h3>
                        <span id="summary-kpi3-sub" class="block !text-base text-gray-500">In Progress + UAT + On Hold</span>
                      </div>
                    </div>
                    <div class="flex items-end justify-between gap-3">
                      <h4 id="summary-bau" class="!text-3xl font-bold text-gray-800 leading-none">0</h4>
                      <span id="summary-bau-pct" class="flex items-center rounded-full bg-orange-50 px-3 py-1 !text-xl font-bold text-orange-600 leading-none">0%</span>
                    </div>
                  </div>
                  <div class="rounded-2xl border border-gray-200 bg-white px-6 pb-5 pt-6 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                    <div class="mb-6 flex items-center gap-3">
                      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                        <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </div>
                      <div>
                        <h3 id="summary-kpi4-title" class="!text-base font-semibold text-gray-800">Done</h3>
                        <span id="summary-kpi4-sub" class="block !text-base text-gray-500">Completed items</span>
                      </div>
                    </div>
                    <div class="flex items-end justify-between gap-3">
                      <h4 id="summary-overdue" class="!text-3xl font-bold text-gray-800 leading-none">0</h4>
                      <span id="summary-overdue-pct" class="flex items-center rounded-full bg-success-50 px-3 py-1 !text-xl font-bold text-success-600 leading-none">0%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="col-span-12 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
                <div class="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                  <div class="mb-6">
                    <h3 id="cmrChart1Title" class="!text-lg font-semibold text-gray-800">Status mix</h3>
                    <p id="cmrChart1Sub" class="mt-1 !text-base text-gray-500">Pipeline by lifecycle stage</p>
                  </div>
                  <div id="cmrStatusChart" class="-ml-5"></div>
                </div>
                <div class="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                  <div class="mb-6">
                    <h3 id="cmrChart2Title" class="!text-lg font-semibold text-gray-800">Work mix</h3>
                    <p id="cmrChart2Sub" class="mt-1 !text-base text-gray-500">Projects vs BAU vs Ad hoc</p>
                  </div>
                  <div id="cmrTypeChart"></div>
                </div>
              </div>

              <div class="col-span-12">
                <div class="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800" style="background-color: var(--card-bg, white);">
                  <div class="mb-6">
                    <h3 id="cmrChart3Title" class="!text-lg font-semibold text-gray-800">Started vs completed</h3>
                    <p id="cmrChart3Sub" class="mt-1 !text-base text-gray-500">Monthly intake compared with close-outs</p>
                  </div>
                  <div id="cmrTrendChart" class="-ml-4 pl-2"></div>
                </div>
              </div>

              <div class="col-span-12">
                <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 relative" style="background-color: var(--card-bg, white);">
                  <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 id="cmrSummaryTableTitle" class="!text-lg font-semibold text-gray-800">Recent items</h3>
                        <p id="cmrSummaryTableSub" class="mt-1 !text-base text-gray-500">Filtered items in the current view</p>
                      </div>
                      <div class="flex flex-wrap items-center gap-2">
                        <div class="relative w-full sm:w-64">
                          <span class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2">
                            <svg class="fill-gray-500" width="18" height="18" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.04199 9.37381C3.04199 5.87712 5.87735 3.04218 9.37533 3.04218C12.8733 3.04218 15.7087 5.87712 15.7087 9.37381C15.7087 12.8705 12.8733 15.7055 9.37533 15.7055C5.87735 15.7055 3.04199 12.8705 3.04199 9.37381ZM9.37533 1.54218C5.04926 1.54218 1.54199 5.04835 1.54199 9.37381C1.54199 13.6993 5.04926 17.2055 9.37533 17.2055C11.2676 17.2055 13.0032 16.5346 14.3572 15.4178L17.1773 18.2381C17.4702 18.531 17.945 18.5311 18.2379 18.2382C18.5308 17.9453 18.5309 17.4704 18.238 17.1775L15.4182 14.3575C16.5367 13.0035 17.2087 11.2671 17.2087 9.37381C17.2087 5.04835 13.7014 1.54218 9.37533 1.54218Z" fill="" /></svg>
                          </span>
                          <input type="text" id="cmrSummarySearch" placeholder="Search items..." class="h-9 w-full rounded-lg border border-gray-300 bg-white py-2 pr-3 pl-9 !text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none shadow-sm" />
                        </div>
                        <button type="button" onclick="Cmr.exportSummaryToExcel()" class="inline-flex items-center gap-1.5 rounded-lg bg-success-500 px-3 py-2 !text-base font-medium text-white hover:bg-success-600">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                          Export
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="custom-scrollbar overflow-x-auto">
                    <table class="min-w-full" id="cmrSummaryTable">
                      <thead id="cmrSummaryTableHead">
                        <tr class="bg-gray-50 dark:bg-gray-800/50">
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('itemId')">ID <span id="cmr-sort-sum-itemId"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('name')" style="min-width: 240px;">Name <span id="cmr-sort-sum-name"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('workType')">Type <span id="cmr-sort-sum-workType"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('status')">Status <span id="cmr-sort-sum-status"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('priority')">Priority <span id="cmr-sort-sum-priority"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('region')">Region <span id="cmr-sort-sum-region"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('owner')">Owner <span id="cmr-sort-sum-owner"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('targetDate')">Target <span id="cmr-sort-sum-targetDate"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('frequency')">Frequency <span id="cmr-sort-sum-frequency"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('criticalReport')">Critical <span id="cmr-sort-sum-criticalReport"></span></th>
                          <th class="px-6 py-4 text-center !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('regulatoryReport')">Regulatory <span id="cmr-sort-sum-regulatoryReport"></span></th>
                          <th class="px-6 py-4 text-left !text-base font-medium whitespace-nowrap text-gray-500" onclick="Cmr.toggleSummarySort('notes')" style="min-width: 220px;">Notes <span id="cmr-sort-sum-notes"></span></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-gray-200 dark:divide-gray-700" id="cmrSummaryTableBody"></tbody>
                    </table>
                  </div>
                  <div class="border-t border-gray-200 px-6 py-4 dark:border-gray-800">
                    <div class="flex items-center justify-between flex-wrap gap-3">
                      <div class="flex items-center gap-4">
                        <div class="flex items-center gap-2">
                          <span class="!text-base text-gray-700 dark:text-gray-400">Show</span>
                          <select id="cmrSummaryItemsPerPage" class="rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white" onchange="Cmr.changeSummaryItemsPerPage()">
                            <option value="10">10</option>
                            <option value="25" selected>25</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                          </select>
                          <span class="!text-base text-gray-700 dark:text-gray-400">per page</span>
                        </div>
                        <div class="!text-base text-gray-700 dark:text-gray-400">
                          Showing <span id="cmrSummaryShowingStart">0</span> to <span id="cmrSummaryShowingEnd">0</span> of <span id="cmrSummaryTotalItems">0</span> items
                        </div>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" onclick="Cmr.previousSummaryPage()" id="cmrSummaryPrevButton" class="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Previous</button>
                        <span class="!text-base font-medium text-gray-700 dark:text-gray-400">Page <span id="cmrSummaryCurrentPage">1</span> of <span id="cmrSummaryTotalPages">1</span></span>
                        <button type="button" onclick="Cmr.nextSummaryPage()" id="cmrSummaryNextButton" class="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 !text-base font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Next</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="cmr-modal hidden" id="cmrItemModal">
    <div class="modal-close-btn fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[32px]" onclick="Cmr.closeItemModal()"></div>
    <div class="relative w-full max-w-[900px] rounded-3xl bg-white p-6 lg:p-10" style="background-color: var(--card-bg, white);">
      <button type="button" onclick="Cmr.closeItemModal()" class="group absolute right-3 top-3 z-[99999] flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300 sm:right-6 sm:top-6">
        <svg class="fill-current" width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z" fill="" /></svg>
      </button>
      <form id="cmrItemForm">
        <input type="hidden" id="cmr-item-id" />
        <h4 class="mb-6 !text-lg font-medium text-gray-800" id="cmrItemModalTitle">Add item</h4>
        <div class="max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
          <div class="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <div class="col-span-1 sm:col-span-2">
              <label class="mb-1.5 block !text-base font-medium text-red-600">Name <span class="text-red-600">*</span></label>
              <input type="text" id="cmr-name" required placeholder="e.g. PAL Covenants Dashboard" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-500 focus:outline-none" />
            </div>
            <div class="col-span-1 sm:col-span-2">
              <label class="mb-1.5 block !text-base font-medium text-red-600">Description <span class="text-red-600">*</span></label>
              <textarea id="cmr-description" rows="2" required placeholder="What is being delivered?" class="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-500 focus:outline-none"></textarea>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-red-600">Work type <span class="text-red-600">*</span></label>
              <select id="cmr-workType" required class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800" onchange="Cmr.syncBauFields()">
                <option value="Project">Project</option>
                <option value="BAU">BAU Report</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-red-600">Status <span class="text-red-600">*</span></label>
              <select id="cmr-status" required class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>Intake</option>
                <option>Scoping</option>
                <option>In Progress</option>
                <option>UAT</option>
                <option>On Hold</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Priority</label>
              <select id="cmr-priority" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>Low</option>
                <option selected>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Region</label>
              <select id="cmr-region" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>NAM</option>
                <option>EMEA</option>
                <option>APAC</option>
                <option>LATAM</option>
                <option>Global</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Category</label>
              <select id="cmr-category" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>Dashboard</option>
                <option>ETL</option>
                <option>Regulatory</option>
                <option>Management</option>
                <option>Control &amp; Monitoring</option>
                <option>Ad-hoc</option>
              </select>
            </div>
            <div class="cmr-bau-only hidden">
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Frequency</label>
              <select id="cmr-frequency" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option value="">—</option>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Twice a month</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Bi-quarterly</option>
                <option>Yearly</option>
                <option>Ad hoc</option>
              </select>
            </div>
            <div class="cmr-bau-only hidden">
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Critical report</label>
              <select id="cmr-criticalReport" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div class="cmr-bau-only hidden">
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Regulatory report</label>
              <select id="cmr-regulatoryReport" class="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800">
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-red-600">Owner <span class="text-red-600">*</span></label>
              <input type="text" id="cmr-owner" required placeholder="Owner name" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800 shadow-theme-xs" />
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Requestor</label>
              <input type="text" id="cmr-requestor" placeholder="Who asked for this?" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800 shadow-theme-xs" />
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Start date</label>
              <input type="date" id="cmr-startDate" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800" />
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Target date</label>
              <input type="date" id="cmr-targetDate" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800" />
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Close date</label>
              <input type="date" id="cmr-closeDate" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800" />
            </div>
            <div>
              <label class="mb-1.5 block !text-base font-medium text-gray-700">% complete</label>
              <input type="number" id="cmr-percent" min="0" max="100" value="0" class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800" />
            </div>
            <div class="col-span-1 sm:col-span-2">
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Notes</label>
              <textarea id="cmr-itemNotes" rows="3" placeholder="Standing notes for this item (coverage, source, caveats)" class="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800"></textarea>
            </div>
            <div class="col-span-1 sm:col-span-2">
              <label class="mb-1.5 block !text-base font-medium text-gray-700">Activity comment</label>
              <textarea id="cmr-notes" rows="2" placeholder="Optional comment added to the audit trail on save" class="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 !text-base text-gray-800"></textarea>
            </div>
          </div>
        </div>
        <div class="mt-6 flex items-center justify-end gap-3">
          <button type="button" onclick="Cmr.closeItemModal()" class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 !text-base font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
          <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2.5 !text-base font-medium text-white hover:bg-brand-600">Save</button>
        </div>
      </form>
    </div>
  </div>

  <div id="cmrDeleteModal" class="cmr-modal hidden">
    <div class="cmr-delete-backdrop" onclick="Cmr.closeDeleteModal()"></div>
    <div class="cmr-delete-dialog" onclick="event.stopPropagation()">
      <div class="mb-6 text-center">
        <div class="cmr-delete-icon">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        </div>
        <h5 class="mb-2 font-semibold text-gray-800 !text-xl">Delete item</h5>
        <p class="!text-base text-gray-500">Are you sure you want to delete <span id="cmr-delete-name" class="font-semibold text-gray-800"></span>?</p>
        <p class="mt-2 !text-base text-gray-500">This action cannot be undone.</p>
      </div>
      <div class="flex items-center gap-3">
        <button type="button" onclick="Cmr.closeDeleteModal()" class="flex w-full justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 !text-base font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
        <button type="button" onclick="Cmr.confirmDelete()" class="flex w-full justify-center rounded-lg bg-error-500 px-4 py-2.5 !text-base font-medium text-white hover:bg-error-600">Delete</button>
      </div>
    </div>
  </div>

  <div class="fixed left-0 top-0 z-[99999] hidden h-screen w-full flex-col overflow-y-auto overflow-x-hidden overscroll-contain bg-white dark:bg-gray-900 px-6 pb-6 lg:px-10 lg:pb-10" id="cmrViewModal" style="background-color: var(--card-bg, white);">
    <div class="sticky top-0 z-[99999] flex items-center justify-between gap-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-3 -mx-6 lg:-mx-10 px-6 lg:px-10 mb-8">
      <div id="view-item-buttons" class="flex items-center gap-2">
        <button type="button" id="view-item-edit-btn" onclick="Cmr.toggleEditMode()" class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 !text-base font-medium text-white shadow-sm hover:bg-brand-600 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
          Edit
        </button>
        <div id="view-item-save-cancel-btns" class="hidden flex gap-2">
          <button type="button" onclick="Cmr.cancelEditMode()" class="flex items-center gap-2 rounded-lg bg-gray-100 dark:bg-gray-700 px-4 py-2 !text-base font-medium text-gray-700 dark:text-gray-300 shadow-sm hover:bg-gray-200">Cancel</button>
          <button type="button" onclick="Cmr.saveFromView()" class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 !text-base font-medium text-white shadow-sm hover:bg-brand-600">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Save Changes
          </button>
        </div>
      </div>
      <button type="button" onclick="Cmr.closeViewModal()" class="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700">
        <svg class="fill-current" width="20" height="20" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z" fill=""/></svg>
      </button>
    </div>

    <div class="mx-auto max-w-7xl w-full">
      <div class="grid max-w-full grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
        <div class="lg:col-start-3 lg:row-start-1">
          <div class="rounded-lg bg-gray-50 dark:bg-gray-800/50 shadow-sm border border-gray-100 dark:border-gray-800">
            <dl class="flex flex-wrap">
              <div class="flex-auto pt-6 pl-6">
                <dt class="!text-base font-semibold text-gray-900 dark:text-white/90">Item #</dt>
                <dd class="mt-1 text-base font-semibold text-gray-900 dark:text-white/90" id="view-itemId">-</dd>
              </div>
              <div class="flex-none self-end px-6 pt-4">
                <dd class="rounded-md px-2 py-1 !text-base font-medium" id="view-status-badge">Intake</dd>
              </div>
              <div class="mt-6 flex w-full flex-none gap-x-4 border-t border-gray-900/5 px-6 pt-6">
                <dd class="!text-base font-medium text-gray-900"><span class="font-semibold text-gray-700">Type:</span> <span id="view-type-sidebar">-</span></dd>
              </div>
              <div class="mt-4 flex w-full flex-none gap-x-4 px-6">
                <dd class="!text-base text-gray-500"><span class="font-semibold text-gray-700">Priority:</span> <span id="view-priority-sidebar">-</span></dd>
              </div>
              <div class="mt-4 flex w-full flex-none gap-x-4 px-6">
                <dd class="!text-base text-gray-500"><span class="font-semibold text-gray-700">Owner:</span> <span id="view-owner-sidebar">-</span></dd>
              </div>
              <div class="mt-4 flex w-full flex-none gap-x-4 px-6 pb-6">
                <dd class="!text-base text-gray-500"><span class="font-semibold text-gray-700">Region:</span> <span id="view-region-sidebar">-</span></dd>
              </div>
            </dl>
          </div>

          <div class="mt-8 flex flex-col" style="min-height: 520px;">
            <h2 class="!text-base font-semibold text-gray-900 dark:text-white/90 mb-4">Activity</h2>
            <div class="rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 p-6 flex-1 flex flex-col">
              <div class="overflow-y-auto flex-1 custom-scrollbar pr-2" id="cmrTimelineContainer">
                <ul role="list" class="space-y-6" id="cmrTimeline"></ul>
              </div>
              <div class="mt-6 flex gap-x-3">
                <div class="flex size-6 flex-none items-center justify-center rounded-full bg-brand-100">
                  <svg class="size-3 text-brand-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" /></svg>
                </div>
                <form class="relative flex-auto" onsubmit="Cmr.addComment(event)">
                  <div class="overflow-hidden rounded-lg pb-12 border border-gray-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/10">
                    <textarea id="cmrComment" rows="2" placeholder="Add your comment..." class="block w-full resize-none bg-transparent px-3 py-1.5 !text-base text-gray-900 placeholder:text-gray-400 focus:outline-none border-0"></textarea>
                  </div>
                  <div class="absolute inset-x-0 bottom-0 flex justify-end py-2 pr-2 pl-3">
                    <button type="submit" class="rounded-lg bg-white px-3 py-1.5 !text-base font-semibold text-gray-900 shadow-sm border border-gray-300 hover:bg-gray-50">Comment</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div class="shadow-sm border border-gray-100 dark:border-gray-800 rounded-lg px-4 py-8 sm:px-8 sm:pb-14 lg:col-span-2 lg:row-span-2 lg:row-start-1 xl:px-16 xl:pt-16 xl:pb-20">
          <h2 class="!text-2xl font-semibold text-gray-900 dark:text-white/90 mb-6" id="view-name">Item details</h2>

          <div class="mb-6">
            <dt class="!text-base font-semibold text-gray-900 mb-2">Name</dt>
            <div id="view-name-display" class="!text-base text-gray-600">-</div>
            <input type="text" id="view-name-edit" class="hidden w-full h-11 rounded-lg border border-gray-300 bg-transparent text-gray-800 !text-base px-4 py-2.5 shadow-theme-xs" />
          </div>

          <div class="mb-8 p-4 rounded-lg bg-gray-50">
            <dt class="!text-base font-semibold text-gray-900 mb-2">Description</dt>
            <div id="view-description-display" class="!text-base text-gray-600">No description provided</div>
            <textarea id="view-description-edit" rows="3" class="hidden w-full rounded-lg border border-gray-300 bg-transparent text-gray-800 !text-base px-4 py-2.5 shadow-theme-xs"></textarea>
          </div>

          <div class="mb-6">
            <dt class="!text-base font-semibold text-gray-900 mb-2">Progress</dt>
            <div class="cmr-progress-bar"><span id="view-progress-bar" style="width:0%"></span></div>
            <p class="mt-1 !text-base text-gray-500"><span id="view-percent">0</span>% complete</p>
            <input type="number" id="view-percent-edit" min="0" max="100" class="hidden mt-2 h-11 w-40 rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
          </div>

          <dl class="grid grid-cols-1 gap-6 !text-base sm:grid-cols-2">
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Work type</dt>
              <div id="view-workType-display" class="mt-2"></div>
              <select id="view-workType-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800" onchange="Cmr.syncBauFields()"><option value="Project">Project</option><option value="BAU">BAU Report</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Status</dt>
              <div id="view-status-display" class="mt-2"></div>
              <select id="view-status-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>Intake</option><option>Scoping</option><option>In Progress</option><option>UAT</option><option>On Hold</option><option>Completed</option><option>Cancelled</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Priority</dt>
              <div id="view-priority-display" class="mt-2"></div>
              <select id="view-priority-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Region</dt>
              <div id="view-region-display" class="mt-2"></div>
              <select id="view-region-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>NAM</option><option>EMEA</option><option>APAC</option><option>LATAM</option><option>Global</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Owner</dt>
              <div id="view-owner-display" class="mt-2 text-gray-600">-</div>
              <input type="text" id="view-owner-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Requestor</dt>
              <div id="view-requestor-display" class="mt-2 text-gray-600">-</div>
              <input type="text" id="view-requestor-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Start date</dt>
              <div id="view-start-display" class="mt-2 text-gray-600">-</div>
              <input type="date" id="view-start-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Target date</dt>
              <div id="view-target-display" class="mt-2 text-gray-600">-</div>
              <input type="date" id="view-target-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Close date</dt>
              <div id="view-close-display" class="mt-2 text-gray-600">-</div>
              <input type="date" id="view-close-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 !text-base text-gray-800" />
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Category</dt>
              <div id="view-category-display" class="mt-2 text-gray-600">-</div>
              <select id="view-category-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>Dashboard</option><option>ETL</option><option>Regulatory</option><option>Management</option><option>Control &amp; Monitoring</option><option>Ad-hoc</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4 cmr-bau-only hidden">
              <dt class="font-semibold text-gray-700">Frequency</dt>
              <div id="view-frequency-display" class="mt-2 text-gray-600">-</div>
              <select id="view-frequency-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option value="">—</option><option>Daily</option><option>Weekly</option><option>Twice a month</option><option>Monthly</option><option>Quarterly</option><option>Bi-quarterly</option><option>Yearly</option><option>Ad hoc</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4 cmr-bau-only hidden">
              <dt class="font-semibold text-gray-700">Critical report</dt>
              <div id="view-critical-display" class="mt-2"></div>
              <select id="view-critical-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>No</option><option>Yes</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4 cmr-bau-only hidden">
              <dt class="font-semibold text-gray-700">Regulatory report</dt>
              <div id="view-regulatory-display" class="mt-2"></div>
              <select id="view-regulatory-edit" class="hidden mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 !text-base text-gray-800"><option>No</option><option>Yes</option></select>
            </div>
            <div class="border-b border-gray-100 pb-4">
              <dt class="font-semibold text-gray-700">Notes</dt>
              <div id="view-notes-display" class="mt-2 text-gray-600 whitespace-pre-wrap">-</div>
              <textarea id="view-notes-edit" rows="4" class="hidden mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 !text-base text-gray-800"></textarea>
            </div>
          </dl>

          <h5 class="mt-8 mb-3 !text-base font-semibold text-gray-800">Milestones</h5>
          <div id="view-milestones" class="space-y-2"></div>
        </div>
      </div>
    </div>
  </div>
</div>
`;

  function startCmr() {
    if (typeof window.bootstrapCmrProjectsPage === "function") {
      if (window.__cmrBootstrapped) return;
      window.__cmrBootstrapped = true;
      try {
        window.bootstrapCmrProjectsPage();
      } catch (err) {
        console.error("[CMR Projects] bootstrap failed:", err);
        window.__cmrBootstrapped = false;
      }
      return;
    }
    window.__cmrHtmlReady = true;
    console.warn("[CMR Projects] cmr-projects.js missing bootstrapCmrProjectsPage. Check macro script order.");
  }

  function waitForLibs(attempts) {
    var ready = typeof window.ApexCharts !== "undefined";
    if (ready || attempts <= 0) {
      startCmr();
      return;
    }
    setTimeout(function () {
      waitForLibs(attempts - 1);
    }, 50);
  }

  waitForLibs(60);
})();
