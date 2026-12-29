/**
 * Centralized bilingual translation dictionary (EN / ID).
 * All UI copy, headings, labels, and descriptions are manually authored
 * for professional engineering clarity in both English and Indonesian.
 */
window.TRANSLATIONS = {
  en: {
    meta: {
      title: 'Suryana Saputra — Forward Deployed Engineer & Solution Engineer',
      description: 'Portfolio of Suryana Saputra, Forward Deployed Engineer, Solution Engineer, and Full-Stack Engineer turning complex business problems into practical software solutions.'
    },
    nav: {
      home: 'Home',
      about: 'About',
      expertise: 'Expertise',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      downloadCv: 'Download CV',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langLabel: 'Language selector'
    },
    hero: {
      kicker: 'FORWARD DEPLOYED ENGINEERING · SOLUTION ENGINEERING',
      title: 'I turn complex business problems into practical software solutions.',
      lead: 'Software & Solution Engineer with 5+ years of experience working directly with stakeholders to understand operational challenges, design technical solutions, and deliver business applications from concept to production.',
      statement: 'From understanding the problem to deploying the solution — I work across business processes, system architecture, software development, and implementation.',
      ctaPrimary: 'Explore My Work',
      ctaSecondary: "Let's Connect",
      metrics: {
        yearsLabel: 'Years Experience',
        appsLabel: 'Business Applications',
        coreLabel: 'Core Applications',
        branchesLabel: 'Branches Supported'
      },
      diagramTitle: 'SYSTEM ARCHITECTURE · SOLUTION FLOW',
      diagramStatus: 'Production Ready',
      diagram: {
        stakeholder: 'Stakeholder Needs',
        stakeholderSub: 'Operations & Bottlenecks',
        analysis: 'Requirement Analysis',
        analysisSub: 'Functional & Tech Specs',
        architecture: 'System Architecture',
        architectureSub: 'Data Model & APIs',
        delivery: 'Application Delivery',
        deliverySub: 'ERP · AI · Automation',
        production: 'Production Impact',
        productionSub: '27 Branches · 500–1,000 Users'
      }
    },
    about: {
      kicker: 'About Me',
      title: 'Engineering beyond the code.',
      p1: "I'm a Full-Stack Engineer with a strong focus on solution engineering and business-oriented software development.",
      p2: "Throughout my professional experience, I've worked closely with business users and stakeholders to understand operational challenges, translate requirements into technical specifications, evaluate architectural decisions, and deliver applications that support real business processes.",
      p3: 'My approach goes beyond writing code. I focus on understanding why a solution is needed, how it should work, and how it can remain reliable, maintainable, and adaptable as business needs evolve.',
      approachLabel: 'Engineering Approach',
      approach: {
        understand: 'UNDERSTAND',
        analyze: 'ANALYZE',
        design: 'DESIGN',
        build: 'BUILD',
        deploy: 'DEPLOY',
        improve: 'IMPROVE'
      }
    },
    expertise: {
      kicker: 'Core Expertise',
      title: 'Capabilities across business analysis, architecture, and delivery.',
      items: [
        {
          index: '01',
          title: 'Business & Requirement Analysis',
          points: [
            'Stakeholder collaboration',
            'Business process analysis',
            'Requirement gathering',
            'Functional and technical specifications'
          ]
        },
        {
          index: '02',
          title: 'Solution Architecture',
          points: [
            'Architecture evaluation',
            'Technology selection',
            'Database design',
            'Scalable and maintainable systems'
          ]
        },
        {
          index: '03',
          title: 'Full-Stack Development',
          points: [
            'PHP, Laravel, CodeIgniter',
            'JavaScript, Vue.js, React.js',
            'Node.js, Go (Gin), Rust'
          ]
        },
        {
          index: '04',
          title: 'Enterprise Systems',
          points: [
            'ERP',
            'Distribution Management System',
            'Inventory Management',
            'Sales Order Processing',
            'Business workflow automation'
          ]
        },
        {
          index: '05',
          title: 'AI & Automation',
          points: [
            'Llama 3 / LLM integration',
            'AI-powered recruitment workflows',
            'n8n',
            'Workflow automation'
          ]
        },
        {
          index: '06',
          title: 'Infrastructure & Integration',
          points: [
            'REST API',
            'Docker',
            'Linux',
            'Nginx',
            'Git & GitHub',
            'CI/CD',
            'Database optimization'
          ]
        }
      ]
    },
    experience: {
      kicker: 'Professional Experience',
      title: "Where I've made an impact.",
      pro: {
        badge: 'Full-Time Employment',
        company: 'PT Tirta Varia Inti Pratama (TVIP)',
        role: 'Full-Stack Engineer',
        period: 'March 2021 – Present',
        description: 'Working directly with business users and stakeholders to translate operational challenges into technical solutions. Responsible for the technical development and continuous improvement of business-critical applications.',
        respLabel: 'Key Responsibilities',
        responsibilities: [
          'Gathering operational requirements.',
          'Translating business needs into functional and technical specifications.',
          'Designing and developing end-to-end applications.',
          'Evaluating architecture, technology, and database structures.',
          'Maintaining application performance and availability.',
          'Coordinating application improvements and CI/CD updates.',
          'Supporting production releases and maintenance.'
        ],
        highlights: [
          { value: '19', label: 'Applications under technical responsibility' },
          { value: '13', label: 'Core applications used in daily operations' },
          { value: '500–1,000', label: 'Estimated users across core applications' }
        ]
      },
      academic: {
        kicker: 'Academic Research & Development',
        badge: 'Academic R&D Project',
        company: 'PT Lingga Cipta Insania',
        role: 'Research Team Lead | April 2024 – August 2025',
        note: 'Academic research and development project — distinct from professional employment or a corporate Technical Lead position.',
        highlights: [
          'Led a five-member research team.',
          'Coordinated backend and frontend development.',
          'Managed task distribution and GitHub collaboration.',
          'Contributed to architecture and technical decisions.'
        ]
      }
    },
    projects: {
      kicker: 'Selected Projects',
      title: 'Case studies from business problem to production.',
      subtitle: 'Each system was built to resolve concrete operational bottlenecks, standardize workflows, and support real daily users.',
      readCaseStudy: 'Read Full Case Study',
      impactPreviewLabel: 'Business Impact',
      modal: {
        close: 'Close case study',
        businessContext: 'Business Context',
        problem: 'Problem & Operational Challenge',
        role: 'My Role & Contribution',
        approach: 'Solution Approach',
        implementation: 'Technical Implementation',
        impact: 'Business Impact',
        workflow: 'System Workflow'
      }
    },
    process: {
      kicker: 'How I Approach Problems',
      title: 'From business challenges to working solutions.',
      stages: [
        {
          num: '01',
          title: 'Discover',
          desc: 'Understand business goals, users, and operational challenges.'
        },
        {
          num: '02',
          title: 'Analyze',
          desc: 'Identify bottlenecks, requirements, constraints, and opportunities.'
        },
        {
          num: '03',
          title: 'Architect',
          desc: 'Design the appropriate solution, technology stack, and data structure.'
        },
        {
          num: '04',
          title: 'Build',
          desc: 'Develop the application, integrations, and business workflows.'
        },
        {
          num: '05',
          title: 'Deploy',
          desc: 'Validate, release, and implement solutions in production.'
        },
        {
          num: '06',
          title: 'Improve',
          desc: 'Monitor, maintain, optimize, and adapt to changing requirements.'
        }
      ]
    },
    stack: {
      kicker: 'Technical Stack',
      title: 'Technologies applied across production systems.',
      categories: [
        {
          title: 'Backend',
          items: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js', 'Go (Gin)', 'Rust']
        },
        {
          title: 'Frontend',
          items: ['JavaScript', 'Vue.js', 'React.js', 'Bootstrap', 'Tailwind CSS', 'jQuery']
        },
        {
          title: 'AI & Automation',
          items: ['Llama 3', 'n8n', 'LLM Integration', 'Workflow Automation']
        },
        {
          title: 'Database',
          items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server']
        },
        {
          title: 'DevOps',
          items: ['Docker', 'Git', 'GitHub', 'CI/CD', 'Linux', 'Nginx']
        },
        {
          title: 'Software Engineering',
          items: ['REST API', 'MVC', 'Modular Application Design', 'System Integration', 'Database Optimization']
        }
      ]
    },
    education: {
      kicker: 'Education',
      institution: 'Universitas Pamulang',
      degree: "Bachelor's Degree in Information Systems (S1)",
      gpa: 'GPA: 3.53 / 4.00'
    },
    contact: {
      kicker: 'Contact',
      title: 'Have a problem worth solving?',
      description: "I'm always interested in connecting with people who are building meaningful products, solving complex operational challenges, and exploring practical technology solutions.",
      ctaPrimary: "Let's Talk",
      ctaSecondary: 'View LinkedIn Profile',
      mailtoNote: 'Clicking "Let\'s Talk" opens your default email client addressed to suryana.saputra2002@gmail.com.',
      labels: {
        email: 'Email',
        phone: 'Phone',
        linkedin: 'LinkedIn',
        github: 'GitHub'
      }
    },
    footer: {
      tagline: 'Engineering solutions that make business work better.',
      copyright: '© 2026 Suryana Saputra. All rights reserved.'
    }
  },
  id: {
    meta: {
      title: 'Suryana Saputra — Forward Deployed Engineer & Solution Engineer',
      description: 'Portofolio Suryana Saputra, Forward Deployed Engineer, Solution Engineer, dan Full-Stack Engineer yang mengubah tantangan bisnis kompleks menjadi solusi perangkat lunak yang praktis.'
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      expertise: 'Keahlian',
      experience: 'Pengalaman',
      projects: 'Proyek',
      contact: 'Kontak',
      downloadCv: 'Unduh CV',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      langLabel: 'Pemilih bahasa'
    },
    hero: {
      kicker: 'FORWARD DEPLOYED ENGINEERING · SOLUTION ENGINEERING',
      title: 'Saya mengubah masalah bisnis yang kompleks menjadi solusi perangkat lunak yang praktis.',
      lead: 'Software & Solution Engineer dengan pengalaman lebih dari 5 tahun bekerja langsung bersama pemangku kepentingan untuk memahami tantangan operasional, merancang solusi teknis, dan menghadirkan aplikasi bisnis dari konsep hingga produksi.',
      statement: 'Dari memahami masalah hingga menerapkan solusi — saya bekerja lintas proses bisnis, arsitektur sistem, pengembangan perangkat lunak, dan implementasi.',
      ctaPrimary: 'Lihat Karya Saya',
      ctaSecondary: 'Mari Terhubung',
      metrics: {
        yearsLabel: 'Tahun Pengalaman',
        appsLabel: 'Aplikasi Bisnis',
        coreLabel: 'Aplikasi Inti',
        branchesLabel: 'Cabang Didukung'
      },
      diagramTitle: 'ARSITEKTUR SISTEM · ALUR SOLUSI',
      diagramStatus: 'Siap Produksi',
      diagram: {
        stakeholder: 'Kebutuhan Stakeholder',
        stakeholderSub: 'Operasional & Hambatan',
        analysis: 'Analisis Kebutuhan',
        analysisSub: 'Spesifikasi Fungsional & Teknis',
        architecture: 'Arsitektur Sistem',
        architectureSub: 'Model Data & API',
        delivery: 'Pengembangan Aplikasi',
        deliverySub: 'ERP · AI · Otomasi',
        production: 'Dampak Produksi',
        productionSub: '27 Cabang · 500–1.000 Pengguna'
      }
    },
    about: {
      kicker: 'Tentang Saya',
      title: 'Rekayasa perangkat lunak melampaui sekadar kode.',
      p1: 'Saya adalah Full-Stack Engineer dengan fokus kuat pada solution engineering dan pengembangan perangkat lunak yang berorientasi bisnis.',
      p2: 'Sepanjang pengalaman profesional saya, saya bekerja erat dengan pengguna bisnis dan pemangku kepentingan untuk memahami tantangan operasional, menerjemahkan kebutuhan menjadi spesifikasi teknis, mengevaluasi keputusan arsitektur, dan menghadirkan aplikasi yang mendukung proses bisnis nyata.',
      p3: 'Pendekatan saya melampaui sekadar menulis kode. Saya berfokus pada pemahaman mengapa sebuah solusi dibutuhkan, bagaimana solusi tersebut harus bekerja, serta bagaimana menjaganya tetap andal, mudah dipelihara, dan adaptif seiring berkembangnya kebutuhan bisnis.',
      approachLabel: 'Pendekatan Rekayasa',
      approach: {
        understand: 'PAHAMI',
        analyze: 'ANALISIS',
        design: 'RANCANG',
        build: 'BANGUN',
        deploy: 'TERAPKAN',
        improve: 'TINGKATKAN'
      }
    },
    expertise: {
      kicker: 'Keahlian Inti',
      title: 'Kapabilitas lintas analisis bisnis, arsitektur, dan implementasi.',
      items: [
        {
          index: '01',
          title: 'Analisis Bisnis & Kebutuhan',
          points: [
            'Kolaborasi pemangku kepentingan',
            'Analisis proses bisnis',
            'Pengumpulan kebutuhan',
            'Spesifikasi fungsional dan teknis'
          ]
        },
        {
          index: '02',
          title: 'Arsitektur Solusi',
          points: [
            'Evaluasi arsitektur',
            'Pemilihan teknologi',
            'Perancangan basis data',
            'Sistem yang skalabel dan mudah dipelihara'
          ]
        },
        {
          index: '03',
          title: 'Pengembangan Full-Stack',
          points: [
            'PHP, Laravel, CodeIgniter',
            'JavaScript, Vue.js, React.js',
            'Node.js, Go (Gin), Rust'
          ]
        },
        {
          index: '04',
          title: 'Sistem Enterprise',
          points: [
            'ERP',
            'Distribution Management System',
            'Manajemen Inventaris',
            'Pemrosesan Sales Order',
            'Otomasi alur kerja bisnis'
          ]
        },
        {
          index: '05',
          title: 'AI & Otomasi',
          points: [
            'Integrasi Llama 3 / LLM',
            'Alur kerja rekrutmen berbasis AI',
            'n8n',
            'Otomasi alur kerja'
          ]
        },
        {
          index: '06',
          title: 'Infrastruktur & Integrasi',
          points: [
            'REST API',
            'Docker',
            'Linux',
            'Nginx',
            'Git & GitHub',
            'CI/CD',
            'Optimasi basis data'
          ]
        }
      ]
    },
    experience: {
      kicker: 'Pengalaman Profesional',
      title: 'Tempat saya memberikan dampak.',
      pro: {
        badge: 'Pekerjaan Penuh Waktu',
        company: 'PT Tirta Varia Inti Pratama (TVIP)',
        role: 'Full-Stack Engineer',
        period: 'Maret 2021 – Sekarang',
        description: 'Bekerja langsung dengan pengguna bisnis dan pemangku kepentingan untuk menerjemahkan tantangan operasional menjadi solusi teknis. Bertanggung jawab atas pengembangan teknis dan peningkatan berkelanjutan pada aplikasi-aplikasi kritikal bisnis.',
        respLabel: 'Tanggung Jawab Utama',
        responsibilities: [
          'Mengumpulkan kebutuhan operasional.',
          'Menerjemahkan kebutuhan bisnis menjadi spesifikasi fungsional dan teknis.',
          'Merancang dan mengembangkan aplikasi secara end-to-end.',
          'Mengevaluasi arsitektur, teknologi, dan struktur basis data.',
          'Menjaga performa dan ketersediaan aplikasi.',
          'Mengkoordinasikan peningkatan aplikasi dan pembaruan CI/CD.',
          'Mendukung rilis produksi dan pemeliharaan sistem.'
        ],
        highlights: [
          { value: '19', label: 'Aplikasi di bawah tanggung jawab teknis' },
          { value: '13', label: 'Aplikasi inti yang digunakan dalam operasional harian' },
          { value: '500–1.000', label: 'Perkiraan pengguna di seluruh aplikasi inti' }
        ]
      },
      academic: {
        kicker: 'Riset & Pengembangan Akademik',
        badge: 'Proyek R&D Akademik',
        company: 'PT Lingga Cipta Insania',
        role: 'Research Team Lead | April 2024 – Agustus 2025',
        note: 'Proyek riset dan pengembangan akademik — bukan pekerjaan profesional ataupun posisi Technical Lead korporat.',
        highlights: [
          'Memimpin tim riset beranggotakan lima orang.',
          'Mengkoordinasikan pengembangan backend dan frontend.',
          'Mengelola pembagian tugas dan kolaborasi GitHub.',
          'Berkontribusi pada keputusan arsitektur dan teknis.'
        ]
      }
    },
    projects: {
      kicker: 'Proyek Pilihan',
      title: 'Studi kasus dari masalah bisnis hingga produksi.',
      subtitle: 'Setiap sistem dibangun untuk mengatasi hambatan operasional nyata, menstandarkan alur kerja, dan mendukung pengguna harian.',
      readCaseStudy: 'Baca Studi Kasus Lengkap',
      impactPreviewLabel: 'Dampak Bisnis',
      modal: {
        close: 'Tutup studi kasus',
        businessContext: 'Konteks Bisnis',
        problem: 'Masalah & Tantangan Operasional',
        role: 'Peran & Kontribusi Saya',
        approach: 'Pendekatan Solusi',
        implementation: 'Implementasi Teknis',
        impact: 'Dampak Bisnis',
        workflow: 'Alur Kerja Sistem'
      }
    },
    process: {
      kicker: 'Cara Saya Menangani Masalah',
      title: 'Dari tantangan bisnis menjadi solusi yang bekerja.',
      stages: [
        {
          num: '01',
          title: 'Pahami (Discover)',
          desc: 'Memahami tujuan bisnis, pengguna, dan tantangan operasional.'
        },
        {
          num: '02',
          title: 'Analisis (Analyze)',
          desc: 'Mengidentifikasi hambatan, kebutuhan, batasan, dan peluang.'
        },
        {
          num: '03',
          title: 'Arsitektur (Architect)',
          desc: 'Merancang solusi, tumpukan teknologi, dan struktur data yang tepat.'
        },
        {
          num: '04',
          title: 'Bangun (Build)',
          desc: 'Mengembangkan aplikasi, integrasi, dan alur kerja bisnis.'
        },
        {
          num: '05',
          title: 'Terapkan (Deploy)',
          desc: 'Memvalidasi, merilis, dan mengimplementasikan solusi ke produksi.'
        },
        {
          num: '06',
          title: 'Tingkatkan (Improve)',
          desc: 'Memantau, memelihara, mengoptimalkan, dan beradaptasi dengan kebutuhan yang berubah.'
        }
      ]
    },
    stack: {
      kicker: 'Tumpukan Teknologi',
      title: 'Teknologi yang diterapkan pada sistem produksi.',
      categories: [
        {
          title: 'Backend',
          items: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js', 'Go (Gin)', 'Rust']
        },
        {
          title: 'Frontend',
          items: ['JavaScript', 'Vue.js', 'React.js', 'Bootstrap', 'Tailwind CSS', 'jQuery']
        },
        {
          title: 'AI & Otomasi',
          items: ['Llama 3', 'n8n', 'Integrasi LLM', 'Otomasi Alur Kerja']
        },
        {
          title: 'Basis Data',
          items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server']
        },
        {
          title: 'DevOps',
          items: ['Docker', 'Git', 'GitHub', 'CI/CD', 'Linux', 'Nginx']
        },
        {
          title: 'Rekayasa Perangkat Lunak',
          items: ['REST API', 'MVC', 'Desain Aplikasi Modular', 'Integrasi Sistem', 'Optimasi Basis Data']
        }
      ]
    },
    education: {
      kicker: 'Pendidikan',
      institution: 'Universitas Pamulang',
      degree: 'Sarjana Sistem Informasi (S1)',
      gpa: 'IPK: 3.53 / 4.00'
    },
    contact: {
      kicker: 'Kontak',
      title: 'Punya masalah yang layak dipecahkan?',
      description: 'Saya selalu terbuka untuk terhubung dengan orang-orang yang sedang membangun produk bermakna, menyelesaikan tantangan operasional yang kompleks, dan mengeksplorasi solusi teknologi yang praktis.',
      ctaPrimary: 'Mari Berdiskusi',
      ctaSecondary: 'Lihat Profil LinkedIn',
      mailtoNote: 'Mengklik "Mari Berdiskusi" akan membuka aplikasi email bawaan Anda yang ditujukan ke suryana.saputra2002@gmail.com.',
      labels: {
        email: 'Email',
        phone: 'Telepon',
        linkedin: 'LinkedIn',
        github: 'GitHub'
      }
    },
    footer: {
      tagline: 'Merekayasa solusi yang membuat bisnis berjalan lebih baik.',
      copyright: '© 2026 Suryana Saputra. Hak cipta dilindungi.'
    }
  }
};
