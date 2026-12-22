let applicationList = [
  {
    id: 1,
    companyName: 'Mobile First Corp',
    position: 'React Native Developer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.',
    status: 'Not Applied'
  },
  {
    id: 2,
    companyName: 'WebFlow Agency',
    position: 'Web Designer & Developer',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    salary: '$80,000 - $120,000',
    description: 'Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.',
    status: 'Not Applied'
  },
  {
    id: 3,
    companyName: 'DataViz Solutions',
    position: 'Data Visualization Specialist',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$125,000 - $165,000',
    description: 'Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.',
    status: 'Not Applied'
  },
  {
    id: 4,
    companyName: 'CloudFirst Inc',
    position: 'Backend Developer',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$140,000 - $190,000',
    description: 'Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.',
    status: 'Not Applied'
  },
  {
    id: 5,
    companyName: 'Innovation Labs',
    position: 'UI/UX Engineer',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110,000 - $150,000',
    description: 'Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.',
    status: 'Not Applied'
  },
  {
    id: 6,
    companyName: 'MegaCorp Solutions',
    position: 'JavaScript Developer',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130,000 - $170,000',
    description: 'Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.',
    status: 'Not Applied'
  },
  {
    id: 7,
    companyName: 'StartupXYZ',
    position: 'Full Stack Engineer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    description: 'Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.',
    status: 'Not Applied'
  },
  {
    id: 8,
    companyName: 'TechCorp Industries',
    position: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.',
    status: 'Not Applied'
  }
];

const cardHolder = document.getElementById('card-holder');
const listCounter = document.getElementById('list-counter');
const allSum = document.getElementById('all-sum');
const shortlistSum = document.getElementById('shortlist-sum');
const declinedSum = document.getElementById('declined-sum');

let activeFilter = 'all';

function renderApplications() {
  let visibleList = applicationList;
  if (activeFilter === 'interview') {
    visibleList = applicationList.filter(item => item.status === 'Interview');
  } else if (activeFilter === 'rejected') {
    visibleList = applicationList.filter(item => item.status === 'Rejected');
  }

  listCounter.innerText = visibleList.length + ' jobs';
  cardHolder.innerHTML = '';

  if (visibleList.length === 0) {
    cardHolder.innerHTML = `
      <div class="empty-box">
        <img src="assets/jobs.png" alt="No jobs">
        <h3>No jobs available</h3>
        <p>Check back soon for new job opportunities</p>
      </div>
    `;
    return;
  }

  for (const item of visibleList) {
    const cardEl = document.createElement('div');
    cardEl.className = 'job-card';
    cardEl.innerHTML = `
      <div class="card-head">
        <div>
          <h3 class="company-title">${item.companyName}</h3>
          <p class="role-text">${item.position}</p>
        </div>
        <button class="remove-btn" data-id="${item.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>

      <p class="meta-line">${item.location} • ${item.type} • ${item.salary}</p>

      <span class="status-badge">${item.status}</span>
      <p class="desc-text">${item.description}</p>

      <div class="action-row">
        <button class="shortlist-btn" data-id="${item.id}">Interview</button>
        <button class="decline-btn" data-id="${item.id}">Rejected</button>
      </div>
    `;
    cardHolder.appendChild(cardEl);
  }
}

function refreshCounters() {
  let interviewTotal = 0;
  let rejectedTotal = 0;

  for (const item of applicationList) {
    if (item.status === 'Interview') {
      interviewTotal++;
    } else if (item.status === 'Rejected') {
      rejectedTotal++;
    }
  }

  allSum.innerText = applicationList.length;
  shortlistSum.innerText = interviewTotal;
  declinedSum.innerText = rejectedTotal;
}

const filterNames = ['all', 'interview', 'rejected'];

function switchFilter(nextTab) {
  activeFilter = nextTab;

  for (const name of filterNames) {
    const tabBtn = document.getElementById(name + '-tab');
    if (name === nextTab) {
      tabBtn.classList.add('active-filter');
    } else {
      tabBtn.classList.remove('active-filter');
    }
  }

  renderApplications();
}

document.getElementById('all-tab').addEventListener('click', () => switchFilter('all'));
document.getElementById('interview-tab').addEventListener('click', () => switchFilter('interview'));
document.getElementById('rejected-tab').addEventListener('click', () => switchFilter('rejected'));



cardHolder.addEventListener('click', function (event) {
  const shortlistBtn = event.target.closest('.shortlist-btn');
  const declineBtn = event.target.closest('.decline-btn');
  const removeBtn = event.target.closest('.remove-btn');

  const clickedBtn = shortlistBtn || declineBtn || removeBtn;
  if (!clickedBtn) {
    return;
  }

  const targetId = Number(clickedBtn.dataset.id);
  const foundJob = applicationList.find(item => item.id === targetId);
  if (!foundJob) {
    return;
  }

  if (shortlistBtn) {
    foundJob.status = 'Interview';
  } else if (declineBtn) {
    foundJob.status = 'Rejected';
  } else if (removeBtn) {
    applicationList = applicationList.filter(item => item.id !== targetId);
  }

  renderApplications();
  refreshCounters();
});

renderApplications();
refreshCounters();


cardHolder.addEventListener('click', function (event) {
  const shortlistBtn = event.target.closest('.shortlist-btn');
  const declineBtn = event.target.closest('.decline-btn');
  const removeBtn = event.target.closest('.remove-btn');

  const clickedBtn = shortlistBtn || declineBtn || removeBtn;
  if (!clickedBtn) {
    return;
  }

  const targetId = Number(clickedBtn.dataset.id);
  const foundJob = applicationList.find(item => item.id === targetId);
  if (!foundJob) {
    return;
  }

  if (shortlistBtn) {
    foundJob.status = 'Interview';
  } else if (declineBtn) {
    foundJob.status = 'Rejected';
  } else if (removeBtn) {
    applicationList = applicationList.filter(item => item.id !== targetId);
  }

  renderApplications();
  refreshCounters();
});

renderApplications();
refreshCounters();