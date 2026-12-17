/* ==========================================================================
   SithumSec Studio — Structured Data (Services & GitHub Projects)
   All items sourced from Sithum Sanjana's portfolio & CV
   ========================================================================== */

export const SERVICES = [
  {
    id: 'pos-systems',
    tag: 'POS & Retail',
    title: 'Custom POS & Inventory Systems',
    short: 'Fast, audit-logged Point of Sale & station management software built for live retail and fuel operations.',
    meta: 'RBAC + Daily Reports',
    deliverables: [
      'Role-Based Cashier & Admin Access',
      'Live Inventory & Shift Tracking',
      'Tamper-Evident Audit Logs',
      'CSV / PDF Daily Sales Exports'
    ],
    icon: 'pos'
  },
  {
    id: 'web-apps',
    tag: 'Full-Stack',
    title: 'Enterprise Web Applications',
    short: 'Role-based portals, reservation engines, and internal workflow platforms using Node.js, Spring Boot & React.',
    meta: 'TOTP MFA + PostgreSQL',
    deliverables: [
      'Multi-Role Portals & Dashboards',
      'TOTP MFA & Scrypt Auth',
      'REST APIs + Relational DBs',
      'Automated QA & Security Tests'
    ],
    icon: 'app'
  },
  {
    id: 'business-websites',
    tag: 'Websites',
    title: 'High-Speed Business Websites',
    short: 'Modern, responsive, SEO-ready websites with strict CSP, zero bloat, and hardened static or cloud hosting.',
    meta: '95+ Lighthouse + CSP',
    deliverables: [
      'Custom Dark / Brand UI Design',
      'Strict Content Security Policy',
      'Mobile-First & Accessible',
      'GitHub Pages / Vercel / Azure'
    ],
    icon: 'web'
  },
  {
    id: 'pentest-audit',
    tag: 'Offensive Sec',
    title: 'Web App Pentesting & Audit',
    short: 'OWASP Top 10 vulnerability assessment, SQLi & auth bypass testing, and actionable remediation reports.',
    meta: 'Burp Suite + Manual PoC',
    deliverables: [
      'OWASP Top 10 Manual Testing',
      'Auth, Session & RBAC Review',
      'API & Input Validation Audit',
      'Prioritized Fix Roadmap'
    ],
    icon: 'shield'
  },
  {
    id: 'secure-devops',
    tag: 'DevSecOps',
    title: 'Hardened Linux & CI/CD Deploy',
    short: 'Production Linux VPS setup with Caddy HTTPS, UFW firewall, systemd, automated backups, and rollback pipelines.',
    meta: 'Caddy HTTPS + UFW',
    deliverables: [
      'Caddy TLS & Security Headers',
      'UFW Firewall & systemd Hardening',
      'GitHub Actions CI/CD Gates',
      'Encrypted Off-Site Backups'
    ],
    icon: 'server'
  },
  {
    id: 'security-tooling',
    tag: 'Automation',
    title: 'Custom Security Tooling & APIs',
    short: 'Bespoke Python/FastAPI scanners, OSINT pipelines, packet analyzers, and HMAC-signed microservice integrations.',
    meta: 'Python + HMAC-SHA256',
    deliverables: [
      'Python / FastAPI Backends',
      'HMAC-SHA256 Request Signing',
      'Automated Recon & Alerting',
      'Clean CLI & Web Dashboards'
    ],
    icon: 'terminal'
  }
];

export const PROJECTS = [
  {
    id: 'kcc-digital-campus',
    category: 'software',
    categoryLabel: 'Enterprise Web App',
    title: 'KCC Digital Campus',
    snippet: '$ curl -I https://kcc-staging.../ -> 200 OK | CSP + TOTP MFA + RBAC',
    description:
      'Public website and 5-role operations portal (Admin, Principal, Teacher, Student, Parent) with live marksheets, timetable generator, .ics calendar, scrypt hashing, TOTP MFA, hidden admin route, and Azure Linux VM deploy behind Caddy HTTPS.',
    tags: ['Node.js', 'PostgreSQL', 'TOTP MFA', 'GitHub Actions', 'Caddy', 'Azure VM'],
    liveUrl: 'https://kcc-staging-2d69fbb-6a0700.indiasouthcentral.cloudapp.azure.com/',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'lanka-ioc-pos',
    category: 'software',
    categoryLabel: 'POS System',
    title: 'Lanka IOC Station & POS System',
    snippet: 'POS_TX #4082 | Shift Synced | Inventory Updated | Audit Logged',
    description:
      'Production Point of Sale and fuel station management system deployed for a live Lanka IOC station in Kebithigollewa, featuring real-time inventory tracking, daily sales reporting, and automated shift workflows.',
    tags: ['POS', 'Inventory', 'Daily Reporting', 'Workflow Automation'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'nipunatha-portal',
    category: 'software',
    categoryLabel: 'Gov Prototype',
    title: 'Nipunatha Productivity Portal',
    snippet: 'POST /api/submissions -> 201 Created | Audit Trail Recorded',
    description:
      'Full-stack role-based portal for the National Productivity Secretariat replacing manual spreadsheets with company registration, approval workflows, district intelligence map, and an auditable activity feed.',
    tags: ['Node.js', 'Python', 'RBAC', 'Audit Feed'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'currentgiya',
    category: 'software',
    categoryLabel: 'Web App',
    title: 'CurrentGiya.lk Outage Dashboard',
    snippet: 'GET /api/outages -> 200 OK | Low-Bandwidth Mode Active',
    description:
      'Community power outage reporting dashboard for Sri Lanka powered by a Node.js API, persistent shared reports, Docker containerization, and a lightweight UI optimized for slow connections.',
    tags: ['Node.js', 'Docker', 'Vercel', 'REST API'],
    liveUrl: 'https://currentgiya.vercel.app',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'cyclocast',
    category: 'software',
    categoryLabel: 'Web App',
    title: 'CycloCast Cyclone Radar',
    snippet: 'MODELS: GFS + ECMWF + ICON | Bay of Bengal 14-Day Forecast',
    description:
      'Static radar and cyclone formation predictor combining 14-day weather and marine forecasts from GFS, ECMWF, and ICON models with NASA EONET event feeds for Sri Lanka.',
    tags: ['JavaScript', 'Open-Meteo API', 'NASA EONET', 'GitHub Pages'],
    liveUrl: 'https://sithum5433.github.io/cyclocast',
    repoUrl: 'https://github.com/sithum5433/cyclocast'
  },
  {
    id: 'spring-boot-reservations',
    category: 'software',
    categoryLabel: 'Java Spring Boot',
    title: 'Hotel, Salon & Wedding Systems',
    snippet: '@RestController /api/v1/bookings -> Azure App Services',
    description:
      'Enterprise reservation backends engineered with Java Spring Boot REST controllers, relational database schemas, and cloud deployment on Microsoft Azure App Services.',
    tags: ['Java Spring Boot', 'REST API', 'SQL', 'Azure'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'vanguard-pcap',
    category: 'security',
    categoryLabel: 'Network Security',
    title: 'Vanguard PCAP Traffic Analyzer',
    snippet: '[ALERT] Port Scan + Cleartext Creds Detected in capture.pcap',
    description:
      'Tactical Python CLI performing deep packet inspection on PCAP captures to uncover exposed credentials, track connections, and alert on port scans, ARP spoofing, and covert tunnels.',
    tags: ['Python', 'DPI', 'PCAP', 'Blue Team'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'deepsight-nids',
    category: 'security',
    categoryLabel: 'Intrusion Detection',
    title: 'DeepSight Behavioral NIDS',
    snippet: '[NIDS] Anomalous Exfiltration Blocked | False-Positive Queue: 0',
    description:
      'Real-time network anomaly detector targeting data exfiltration, featuring an automated alert queue engineered to minimize false positives on encrypted traffic.',
    tags: ['Python', 'Anomaly Detection', 'NIDS', 'Traffic Analysis'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'sqli-crawler-scanner',
    category: 'security',
    categoryLabel: 'Offensive Sec',
    title: 'Multi-Threaded SQLi Scanner',
    snippet: '[FOUND] Blind SQLi on /search?q= (Dual Detection Engine)',
    description:
      'Recursive multi-threaded Python web crawler that enumerates forms and URL query parameters and tests them with a dual detection engine to uncover blind SQL Injection.',
    tags: ['Python', 'SQL Injection', 'Web Crawler', 'AppSec'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'qr-guard',
    category: 'security',
    categoryLabel: 'Mobile + API Sec',
    title: 'QR Guard & OSINT Dashboard',
    snippet: 'X-Signature: HMAC-SHA256 Verified | Phishing Link Flagged',
    description:
      'Kotlin Android scanner and Python FastAPI backend that inspects QR URLs with OSINT checks to catch phishing and masked redirects, secured via API keys and HMAC-SHA256 signing.',
    tags: ['Kotlin', 'FastAPI', 'OSINT', 'HMAC-SHA256'],
    liveUrl: '',
    repoUrl: 'https://github.com/sithum5433'
  },
  {
    id: 'network-security-lab',
    category: 'security',
    categoryLabel: 'Interactive Lab',
    title: 'Network Security Lab & Sinhala Hub',
    snippet: '15 Scenarios | 73 Walkthroughs | 64+ TryHackMe Modules',
    description:
      'Interactive Network Security Lab (15 scenarios, 73 walkthroughs) and Cyber-Sec Sinhala Hub — a bilingual penetration testing knowledge base built from 64+ TryHackMe modules.',
    tags: ['Pentesting', 'Education', 'Bilingual', 'GitHub Pages'],
    liveUrl: 'https://sithum5433.github.io/network-security-lab',
    repoUrl: 'https://github.com/sithum5433/cyber-sec-sinhala-hub'
  }
];
