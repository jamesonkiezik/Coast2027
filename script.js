const jobs = [
  {
    title: "Deckhand / Wildlife Viewing Crew",
    employer: "Jamie’s Whaling Station",
    initials: "JW",
    location: "Tofino, BC · Priority 1",
    category: "tourism",
    fit: "Top fit",
    tags: ["PCOC", "Guest-facing"],
    status: "Priority target",
    url: "https://jw-whales.com/careers/"
  },
  {
    title: "Deckhand / Marine Operations",
    employer: "Ocean Outfitters",
    initials: "OO",
    location: "Tofino, BC · Priority 1",
    category: "marine",
    fit: "Top fit",
    tags: ["Deck", "Whale tours"],
    status: "Priority target",
    url: "https://ocean-outfitters.com/careers/"
  },
  {
    title: "Dockhand / Marina Crew",
    employer: "Tofino Resort + Marina",
    initials: "TR",
    location: "Tofino, BC · Priority 1",
    category: "marine",
    fit: "Top fit",
    tags: ["Dock", "Guest service"],
    status: "Priority target",
    url: "https://www.tofinoresortandmarina.com/careers"
  },
  {
    title: "Deckhand / Tour Crew",
    employer: "Remote Passages",
    initials: "RP",
    location: "Tofino, BC · Priority 1",
    category: "tourism",
    fit: "Top fit",
    tags: ["Marine", "Customer service"],
    status: "Priority target",
    url: "https://www.remotepassages.com/careers/"
  },
  {
    title: "Marina / Dock Operations",
    employer: "West Coast Aquatic Safaris",
    initials: "WA",
    location: "Tofino, BC · Priority 1",
    category: "marine",
    fit: "Top fit",
    tags: ["Dock", "Tourism"],
    status: "Priority target",
    url: "https://www.westcoastaquaticsafaris.com/"
  },
  {
    title: "Seasonal Marina Support",
    employer: "Tofino harbour operators",
    initials: "TH",
    location: "Tofino, BC · Priority 1",
    category: "marine",
    fit: "Strong fit",
    tags: ["Marina", "Maintenance"],
    status: "Direct outreach",
    url: "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=deckhand&locationstring=Tofino%2C%20BC"
  },
  {
    title: "Deckhand / Marine Crew",
    employer: "Prince of Whales",
    initials: "PW",
    location: "Victoria, BC · Plan B",
    category: "marine",
    fit: "Strong fit",
    tags: ["PCOC", "Guest-facing"],
    status: "Seasonal target",
    url: "https://princeofwhales.com/careers/"
  },
  {
    title: "Deckhand",
    employer: "Eagle Wing Tours",
    initials: "EW",
    location: "Victoria, BC · Plan B",
    category: "tourism",
    fit: "Strong fit",
    tags: ["Marine", "Customer service"],
    status: "Watch careers",
    url: "https://www.eaglewingtours.com/employment/"
  },
  {
    title: "Dockhand / Marina",
    employer: "Oak Bay Marina",
    initials: "OB",
    location: "Victoria, BC · Plan B",
    category: "marine",
    fit: "Strong fit",
    tags: ["Dock operations", "Guest service"],
    status: "Hiring target",
    url: "https://oakbaymarinegroup.com/careers/"
  },
  {
    title: "Marine Crew",
    employer: "Seasmoke Whale Watching",
    initials: "SW",
    location: "Campbell River, BC · Plan B",
    category: "tourism",
    fit: "Strong fit",
    tags: ["Deck", "Tourism"],
    status: "Watch careers",
    url: "https://seasmoke.com/careers"
  },
  {
    title: "Marine Dockhand",
    employer: "Van Isle Marina",
    initials: "VI",
    location: "Sidney, BC · Plan B",
    category: "marine",
    fit: "Strong fit",
    tags: ["Marina", "Boating"],
    status: "Hiring target",
    url: "https://www.vanislemarina.com/employment"
  },
  {
    title: "Deckhand",
    employer: "Lady Rose Marine",
    initials: "LR",
    location: "Port Alberni, BC · Plan B",
    category: "marine",
    fit: "Strong fit",
    tags: ["Coastal", "Guest-facing"],
    status: "Seasonal target",
    url: "https://ladyrosemarine.com/careers/"
  },
  {
    title: "Marine Services Assistant",
    employer: "Maple Leaf Adventures",
    initials: "ML",
    location: "Coastal BC",
    category: "tourism",
    fit: "Good fit",
    tags: ["Crew", "Expedition"],
    status: "Watch careers",
    url: "https://mapleleafadventures.com/careers/"
  },
  {
    title: "Marine Deckhand",
    employer: "Ocean Fix / Inlet-based operators",
    initials: "OC",
    location: "Vancouver Island",
    category: "marine",
    fit: "Good fit",
    tags: ["Deck", "Maintenance"],
    status: "Search lead",
    url: "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=deckhand&locationstring=British%20Columbia"
  },
  {
    title: "Seasonal Marine Technician",
    employer: "Coastal marina network",
    initials: "CM",
    location: "Victoria / Nanaimo",
    category: "mechanical",
    fit: "Strong fit",
    tags: ["Mechanics", "Forklift"],
    status: "Search lead",
    url: "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=marine%20technician&locationstring=Victoria%2C%20BC"
  },
  {
    title: "Operations / Dock Crew",
    employer: "Western Canoeing / tourism operators",
    initials: "WC",
    location: "Sunshine Coast",
    category: "tourism",
    fit: "Good fit",
    tags: ["Outdoor", "Guest service"],
    status: "Search lead",
    url: "https://ca.indeed.com/jobs?q=dockhand+OR+marina&l=British+Columbia"
  },
  {
    title: "Seasonal Park / Harbour Crew",
    employer: "Parks Canada / local harbours",
    initials: "PC",
    location: "BC coast",
    category: "marine",
    fit: "Good fit",
    tags: ["Public-facing", "Safety"],
    status: "Applications open later",
    url: "https://parks.canada.ca/agence-agency/emplois-jobs"
  },
  {
    title: "Retail / Rental Sales",
    employer: "Sport & outdoor retailers",
    initials: "SR",
    location: "Victoria / Langford",
    category: "tourism",
    fit: "Strong fit",
    tags: ["Sales", "Equipment"],
    status: "Local backup",
    url: "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=seasonal%20outdoor%20retail&locationstring=Victoria%2C%20BC"
  }
];

const certifications = [
  { name: "SDV-BS", full: "Small Domestic Vessel Basic Safety", state: "held", date: "Held", detail: "Ex-MED A3 · core deckhand credential" },
  { name: "PCOC", full: "Pleasure Craft Operator Card", state: "held", date: "Held", detail: "Small boat operation credential" },
  { name: "SVOP", full: "Small Vessel Operator Proficiency", state: "booked", date: "Feb 2027", detail: "Course booked" },
  { name: "ROC-MC", full: "Marine Radio Operator, Restricted", state: "next", date: "Jan 2027", detail: "Complete before season" },
  { name: "Marine Basic First Aid", full: "First Aid + CPR", state: "next", date: "Mar 2027", detail: "Complete before season" },
  { name: "Wilderness First Aid", full: "40-hour certificate", state: "next", date: "Feb 2027", detail: "Includes Standard First Aid + CPR-C" }
];

const timeline = [
  { date: "December 2026", title: "Build employer list", detail: "Save career pages, identify 2027 seasonal intake dates and follow local operators.", state: "active" },
  { date: "January 2027", title: "Complete ROC-MC", detail: "Prepare course materials and finish the restricted marine radio certificate.", state: "" },
  { date: "February 2027", title: "Take SVOP + WFA", detail: "Complete the SVOP course and 40-hour wilderness first aid certificate.", state: "" },
  { date: "March 2027", title: "Marine First Aid + apply", detail: "Complete Marine Basic First Aid, update application package and begin direct outreach.", state: "" },
  { date: "April 2027", title: "Arrive on the BC coast", detail: "Begin the April–October full-season search and confirm housing near the target region.", state: "" },
  { date: "May–October", title: "Season employment", detail: "Deckhand, dockhand, marina or tourism operations; keep a rotating backup search.", state: "" }
];

function jobCard(job) {
  return `
    <article class="job-card">
      <div class="job-card-top">
        <div class="employer-logo">${job.initials}</div>
        <span class="status">${job.status}</span>
      </div>
      <h3>${job.title}</h3>
      <div class="job-meta">${job.employer}<br>${job.location}</div>
      <div class="job-card-bottom">
        <div class="job-tags">${job.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
        <a class="open-button" href="${job.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${job.employer} careers"><span>↗</span></a>
      </div>
    </article>`;
}

function jobRow(job) {
  return `
    <article class="job-row">
      <div class="employer-logo">${job.initials}</div>
      <div>
        <h3>${job.title}</h3>
        <p>${job.employer}</p>
      </div>
      <div class="job-row-location">${job.location}</div>
      <div class="job-row-tags"><span class="job-row-fit">${job.fit}</span></div>
      <a class="job-row-action" href="${job.url}" target="_blank" rel="noopener noreferrer"><span>View</span> ↗</a>
    </article>`;
}

function renderJobs(filter = "all", search = "") {
  const normalized = search.trim().toLowerCase();
  const filtered = jobs.filter(job => {
    const matchesFilter = filter === "all" || job.category === filter;
    const haystack = `${job.title} ${job.employer} ${job.location} ${job.tags.join(" ")}`.toLowerCase();
    return matchesFilter && (!normalized || haystack.includes(normalized));
  });
  document.getElementById("job-list").innerHTML = filtered.length
    ? filtered.map(jobRow).join("")
    : '<div class="empty-state">No leads match that search.</div>';
}

function renderCerts() {
  document.getElementById("cert-grid").innerHTML = certifications.map(cert => `
    <article class="cert-card">
      <div class="cert-card-top">
        <div class="cert-icon">${cert.state === "held" ? "✓" : cert.state === "booked" ? "→" : "•"}</div>
        <span class="cert-state ${cert.state}">${cert.date}</span>
      </div>
      <h3>${cert.name}</h3>
      <p>${cert.full}<br>${cert.detail}</p>
    </article>
  `).join("");
}

function renderTimeline() {
  document.getElementById("mini-timeline").innerHTML = timeline.slice(0, 4).map(item => `
    <div class="mini-step ${item.state === "active" ? "done" : ""}">
      <i></i>
      <strong>${item.date.replace(" 2027", "").replace(" 2026", "")}</strong>
      <span>${item.title}</span>
    </div>
  `).join("");

  document.getElementById("full-timeline").innerHTML = timeline.map(item => `
    <article class="timeline-entry ${item.state}">
      <time>${item.date}</time>
      <div class="timeline-entry-marker"><i></i></div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.detail}</p>
      </div>
    </article>
  `).join("");
}

function setView(view) {
  document.querySelectorAll(".view").forEach(section => section.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  document.getElementById(`${view}-view`).classList.add("active");
  const activeNav = document.querySelector(`.nav-item[data-view="${view}"]`);
  if (activeNav) activeNav.classList.add("active");

  const titles = {
    overview: "Good morning, Jameson",
    jobs: "BC coast job leads",
    certs: "Certification tracker",
    timeline: "2027 application timeline"
  };
  document.getElementById("page-title").textContent = titles[view];
  document.getElementById("menu-button").setAttribute("aria-expanded", "false");
  document.querySelector(".sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.go));
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderJobs(button.dataset.filter, document.getElementById("job-search").value);
  });
});

document.getElementById("job-search").addEventListener("input", event => {
  const activeFilter = document.querySelector(".filter.active").dataset.filter;
  renderJobs(activeFilter, event.target.value);
});

document.getElementById("menu-button").addEventListener("click", event => {
  const sidebar = document.querySelector(".sidebar");
  const isOpen = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("featured-jobs").innerHTML = jobs.slice(0, 6).map(jobCard).join("");
document.getElementById("job-count").textContent = jobs.length;
renderJobs();
renderCerts();
renderTimeline();

document.getElementById("today-date").textContent = new Intl.DateTimeFormat("en-CA", {
  month: "short",
  day: "numeric",
  year: "numeric"
}).format(new Date());
