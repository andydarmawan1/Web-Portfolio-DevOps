document.addEventListener('DOMContentLoaded', function() {
    // Tab System
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
  
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // 1. Hapus class active dari semua button/content
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // 2. Tambahkan class active ke button yang diklik
        btn.classList.add('active');
        
        // 3. Tampilkan content yang sesuai
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
      });
    });
  
    // Animate metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.5s ease ' + (index * 0.1) + 's';
      
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 100);
    });
  });
  
  // Syntax Highlighting (optional - would need Prism.js)
  function highlightCode() {
    // This would require including Prism.js library
    // if (typeof Prism !== 'undefined') {
    //   Prism.highlightAll();
    // }
  }
  
  // Initialize
  document.addEventListener('DOMContentLoaded', highlightCode);

  // Interactive Diagram Logic
const components = document.querySelectorAll('.component');
const tooltip = document.getElementById('tooltip');
const tooltipTitle = document.getElementById('tooltip-title');
const tooltipDesc = document.getElementById('tooltip-desc');

const componentData = {
  eks: {
    title: "Amazon EKS Cluster",
    desc: "Managed Kubernetes control plane with 10 worker nodes (m5.large)"
  },
  rds: {
    title: "Amazon RDS PostgreSQL",
    desc: "HA database with read replicas and 2TB storage"
  }
};

components.forEach(comp => {
  comp.addEventListener('mouseenter', (e) => {
    const target = e.target.dataset.target;
    tooltipTitle.textContent = componentData[target].title;
    tooltipDesc.textContent = componentData[target].desc;
    tooltip.style.opacity = '1';
  });

  comp.addEventListener('mouseleave', () => {
    tooltip.style.opacity = '0';
  });

  comp.addEventListener('mousemove', (e) => {
    tooltip.style.left = `${e.pageX + 15}px`;
    tooltip.style.top = `${e.pageY + 15}px`;
  });
});

// Cost Calculator Logic
document.getElementById('calculate-btn').addEventListener('click', () => {
    const legacyCost = parseFloat(document.getElementById('legacy-cost').value);
    const savings = legacyCost * 0.42; // 42% savings
    document.getElementById('savings-result').textContent = `$${savings.toLocaleString()}`;
  });

  // Cost Calculator Logic
document.getElementById('calculate-btn').addEventListener('click', () => {
    const legacyCost = parseFloat(document.getElementById('legacy-cost').value);
    const savings = legacyCost * 0.42; // 42% savings
    document.getElementById('savings-result').textContent = `$${savings.toLocaleString()}`;
  });

// FAQ Accordion Logic
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      question.classList.toggle('active');
      const answer = question.nextElementSibling;
      answer.classList.toggle('show');
    });
  });

  // Pastikan DOM fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');
        const targetContent = document.getElementById(targetId);
        
        // Reset semua tab
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Aktifkan tab yang diklik
        tab.classList.add('active');
        targetContent.classList.add('active');
      });
    });
});

//ansible
document.addEventListener('DOMContentLoaded', function() {
    // Tab Functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Show corresponding content
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Code Tab Functionality
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all code tabs and blocks
            codeTabs.forEach(t => t.classList.remove('active'));
            codeBlocks.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding code block
            const lang = tab.getAttribute('data-lang');
            document.querySelector(`.code-block[data-lang="${lang}"]`).classList.add('active');
        });
    });
    
    // Animate stats counting
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.textContent = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                animateValue(target, 0, countTo, 2000);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => {
        observer.observe(num);
    });
    
    // Copy code functionality
    document.querySelectorAll('pre code').forEach(codeBlock => {
        const container = codeBlock.parentNode;
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '<i class="far fa-copy"></i>';
        copyBtn.title = 'Copy to clipboard';
        
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(codeBlock.textContent)
                .then(() => {
                    copyBtn.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="far fa-copy"></i>';
                    }, 2000);
                });
        });
        
        container.style.position = 'relative';
        copyBtn.style.position = 'absolute';
        copyBtn.style.top = '10px';
        copyBtn.style.right = '10px';
        container.appendChild(copyBtn);
    });
});

// Add this to your existing portfolio-detail.js

document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Accordion functionality
    const accordionBtns = document.querySelectorAll('.accordion-btn');
    
    accordionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const content = btn.nextElementSibling;
            
            if (btn.classList.contains('active')) {
                content.classList.add('show');
            } else {
                content.classList.remove('show');
            }
        });
    });
    
    // Tooltip for architecture components
    const archComponents = document.querySelectorAll('.arch-component');
    
    archComponents.forEach(comp => {
        const tooltipText = comp.getAttribute('data-tooltip');
        if (tooltipText) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            comp.appendChild(tooltip);
            
            comp.addEventListener('mouseenter', () => {
                tooltip.style.visibility = 'visible';
                tooltip.style.opacity = '1';
            });
            
            comp.addEventListener('mouseleave', () => {
                tooltip.style.visibility = 'hidden';
                tooltip.style.opacity = '0';
            });
        }
    });
});

