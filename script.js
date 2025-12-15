// Terminal Animation
const terminalCommands = [
  { text: "$ kubectl get pods", delay: 800 },
  { text: "\n$ terraform apply", delay: 1000 },
  { text: "\n$ aws ec2 describe-instances", delay: 1200 },
  { text: "\n$ helm install my-release", delay: 1500 }
];

function typeTerminal() {
  const terminal = document.getElementById('terminal');
  let i = 0;
  
  function type() {
    if (i < terminalCommands.length) {
      terminal.innerHTML += terminalCommands[i].text;
      i++;
      setTimeout(type, terminalCommands[i-1].delay);
    } else {
      terminal.innerHTML += '\n$ <span class="cursor">█</span>';
    }
  }
  
  setTimeout(type, 1000);
}

// Portfolio Data
const portfolioItems = [
  {
    title: "AWS EKS Migration",
    category: "cloud",
    image: "/assets/images/aws.png",
    description: "Migrated 50+ microservices to managed Kubernetes with zero downtime",
    tags: [
      { name: "AWS", icon: "fab fa-aws aws" },
      { name: "EKS", icon: "fas fa-server" },
      { name: "Terraform", icon: "fas fa-code terraform" }
    ],
    link: "portfolio-detail/aws-eks.html"
  },
  {
    title: "CICD Pipeline",
    category: "cicd",
    image: "/assets/images/cicd-jenkins.png",
    description: "Implemented CICD with Jenkins",
    tags: [
      { name: "CI/CD", icon: "fas fa-arrows-rotate" },       // CI/CD process
      { name: "Jenkins", icon: "fab fa-jenkins" }
    ],
    link: "portfolio-detail/cicd-monitoring.html"
  },
  {
    title: "Terraform Modules",
    category: "automation",
    image: "/assets/images/ansible-automation.png",
    description: "Standardized cloud provisioning across 10+ teams",
    tags: [
      { name: "Terraform", icon: "fas fa-code terraform" },
      { name: "Azure", icon: "fab fa-microsoft azure" },
      { name: "CI/CD", icon: "fas fa-sync-alt" }
    ],
    link: "portfolio-detail/terraform-modules.html"
  },
  {
    title: "Monitoring Stack",
    category: "monitoring",
    image: "/assets/images/monitoring-stack.png",
    description: "Centralized logging for 1000+ containers",
    tags: [
      { name: "Prometheus", icon: "fas fa-chart-line" },
      { name: "Grafana", icon: "fas fa-chart-pie" },
      { name: "ELK", icon: "fas fa-search" }
    ],
    link: "portfolio-detail/monitoring-stack.html"
  },
  {
    title: "Ansible Automation",
    category: "automation",
    image: "/assets/images/ansible-automation.png",
    description: "Infrastructure automation for 1000+ servers",
    tags: [
      { name: "Ansible", icon: "fab fa-redhat" },
      { name: "YAML", icon: "fas fa-file-code" },
      { name: "Automation", icon: "fas fa-robot" }
    ],
    link: "portfolio-detail/ansible.html"
  },
  {
    title: "Microservices",
    category: "microservice",
    image: "/assets/images/karsajobs.png",
    description: "Deploy Karsa Jobs Apps with Kubernetes ",
    tags: [
      { name: "Kubernetes", icon: "fas fa-dharmachakra" },  // Kubernetes icon
      { name: "Docker", icon: "fab fa-docker" },             // Docker icon
    ],
    link: "portfolio-detail/karsajob.html"
  }
];

// Render Portfolio
const portfolioGrid = document.querySelector('.portfolio-grid');
const filterButtons = document.querySelectorAll('.filter-buttons button');

function renderPortfolio(filter = 'all') {
  portfolioGrid.innerHTML = '';
  
  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);
  
  filteredItems.forEach(item => {
    const portfolioItem = document.createElement('div');
    portfolioItem.className = `portfolio-item ${item.category}`;
    
    portfolioItem.innerHTML = `
      <div class="portfolio-img">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="portfolio-info">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="portfolio-tags">
          ${item.tags.map(tag => `
            <span class="tag">
              <i class="tech-icon ${tag.icon}"></i>
              ${tag.name}
            </span>
          `).join('')}
        </div>
        <a href="${item.link}" class="demo-link">
          View Details <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    `;
    
    portfolioGrid.appendChild(portfolioItem);
  });
}

// Filter Portfolio
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderPortfolio(button.dataset.filter);
  });
});

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  typeTerminal();
  renderPortfolio();
});

// Dark Mode Toggle
// const darkModeToggle = document.createElement('button');
// darkModeToggle.textContent = '🌓';
// darkModeToggle.addEventListener('click', () => {
//   document.body.classList.toggle('dark-mode');
// });
// document.querySelector('nav .container').appendChild(darkModeToggle);