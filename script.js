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
    title: "CICD Pipeline",
    category: "cicd",
    image: "/assets/images/aws.png",
    description: "Build Pipeline Gitlab CI and Deploy to AWS",
    tags: [
      { name: "AWS", icon: "fab fa-aws aws" },
      { name: "GitLab CI", icon: "fab fa-gitlab" }
    ],
    link: "portfolio-detail/cicd-gitlabci-aws.html"
  },
  {
    title: "CICD Pipeline",
    category: "cicd",
    image: "/assets/images/cicd-jenkins.png",
    description: "Implemented CICD Jenkins Integration Monitoring Prometheus and Grafana",
    tags: [
      { name: "Jenkins", icon: "fab fa-jenkins" },
      { name: "Grafana", icon: "fab fa-grafana" },
      { name: "Prometheus", icon: "fas fa-fire" }
    ],
    link: "portfolio-detail/cicd-jenkins-monitoring.html"
  },
    {
    title: "CICD Pipeline",
    category: "cicd",
    image: "/assets/images/cicd-jenkins.png",
    description: "CICD Pipeline Gitlab CI and Deploy to Netlify",
    tags: [
      { name: "Netlify", icon: "fab fa-netlify" },
      { name: "GitLab CI", icon: "fab fa-gitlab" }
    ],
    link: "portfolio-detail/cicd-gitlabci-netlify.html"
  },
  {
    title: "Scripting Python",
    category: "automation",
    image: "/assets/images/ansible-automation.png",
    description: "Adduser in 100+ VM Linux with automation scripting Python",
    tags: [
      { name: "Python", icon: "fas fa-terminal" },
      { name: "Linux", icon: "fas fa-server" }
    ],
    link: "portfolio-detail/terraform-modules.html"
  },
  {
    title: "Living: Home Search App Management",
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
    title: "Deploy Website Profil on Google Cloud Platform",
    category: "cloud",
    image: "/assets/images/monitoring-stack.png",
    description: "Centralized logging for 1000+ containers",
    tags: [
      { name: "Google Cloud", icon: "fab fa-google" },
      { name: "Linux", icon: "fas fa-server" }
    ],
    link: "portfolio-detail/monitoring-stack.html"
  },
  {
    title: "Cloud Migration Project: Money Tracker App",
    category: "cloud",
    image: "/assets/images/monitoring-stack.png",
    description: "Centralized logging for 1000+ containers",
    tags: [
      { name: "Google Cloud", icon: "fab fa-google" },
      { name: "App Engine", icon: "fas fa-cogs" },
      { name: "Cloud SQL", icon: "fas fa-database" },
      { name: "Cloud Storage", icon: "fas fa-hdd" },
      { name: "IAM", icon: "fas fa-user-shield" }
    ],
    link: "portfolio-detail/monitoring-stack.html"
  },
  {
    title: "BookShelf API",
    category: "cloud",
    image: "/assets/images/monitoring-stack.png",
    description: "Centralized logging for 1000+ containers",
    tags: [
      { name: "Google Cloud", icon: "fab fa-google" },
      { name: "RESTful API", icon: "fas fa-exchange-alt" },
      { name: "Postman", icon: "fab fa-postman" }
    ],
    link: "portfolio-detail/monitoring-stack.html"
  },
  // {
  //   title: "Monitoring Stack",
  //   category: "monitoring",
  //   image: "/assets/images/monitoring-stack.png",
  //   description: "Centralized logging for 1000+ containers",
  //   tags: [
  //     { name: "Prometheus", icon: "fas fa-chart-line" },
  //     { name: "Grafana", icon: "fas fa-chart-pie" },
  //     { name: "ELK", icon: "fas fa-search" }
  //   ],
  //   link: "portfolio-detail/monitoring-stack.html"
  // },
  {
    title: "Ansible Automation",
    category: "automation",
    image: "/assets/images/ansible-automation.png",
    description: "Infrastructure automation for 100+ servers",
    tags: [
      { name: "Ansible", icon: "fab fa-redhat" },
      { name: "YAML", icon: "fas fa-file-code" },
      { name: "Automation", icon: "fas fa-robot" }
    ],
    link: "portfolio-detail/ansible.html"
  }
  // {
  //   title: "Microservices",
  //   category: "microservice",
  //   image: "/assets/images/karsajobs.png",
  //   description: "Deploy Karsa Jobs Apps with Kubernetes ",
  //   tags: [
  //     { name: "Kubernetes", icon: "fas fa-dharmachakra" },  // Kubernetes icon
  //     { name: "Docker", icon: "fab fa-docker" },             // Docker icon
  //   ],
  //   link: "portfolio-detail/karsajob.html"
  // }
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