/**
 * Selected Project Case Studies (EN / ID).
 * Each project communicates business context, operational challenge,
 * engineering role, solution approach, technical implementation, and business impact.
 */
window.PROJECTS_DATA = [
  {
    id: 'erp-dms',
    number: '01',
    layout: 'featured',
    techSummary: 'PHP · Laravel · MySQL · REST API · Multi-Branch ERP',
    en: {
      category: 'Enterprise Systems / Solution Engineering',
      title: 'ERP & Distribution Management System',
      overview: 'An integrated ERP and Distribution Management solution supporting operational processes across 27 branches in Banten, DKI Jakarta, and Lampung.',
      businessContext: 'The business requires coordinated operational processes across multiple branches, including inventory, Sales Orders, distribution, and reporting.',
      problem: 'Multi-branch distribution operations create friction when inventory tracking, order processing, and branch reporting are fragmented or rely on inconsistent manual rules.',
      role: [
        'Collaborated with stakeholders to understand operational requirements.',
        'Identified business process bottlenecks.',
        'Designed and developed integrated application workflows.',
        'Implemented inventory management and Sales Order processing.',
        'Supported distribution coordination and operational reporting.',
        'Evaluated system architecture and database structures.'
      ],
      approach: 'Mapped end-to-end branch workflows with operational stakeholders, standardized core business rules across regions, and structured modular application workflows for inventory, orders, and distribution.',
      implementation: 'Built integrated multi-branch modules covering inventory control, Sales Order lifecycle, distribution dispatch coordination, and management reporting backed by structured relational database schemas.',
      impact: [
        'Automated operational processes.',
        'Standardized business rules across branches.',
        'Improved visibility through management-oriented reporting.',
        'Provided flexibility for evolving business requirements.'
      ],
      workflow: [
        { title: 'Sales Order Capture', detail: 'Standardized branch order entry & validation' },
        { title: 'Inventory Allocation', detail: 'Real-time stock verification across branches' },
        { title: 'Distribution Coordination', detail: 'Dispatch scheduling & operational tracking' },
        { title: 'Management Reporting', detail: 'Consolidated multi-branch operational visibility' }
      ]
    },
    id: {
      category: 'Sistem Enterprise / Solution Engineering',
      title: 'ERP & Distribution Management System',
      overview: 'Solusi ERP dan Distribution Management terintegrasi yang mendukung proses operasional di 27 cabang di Banten, DKI Jakarta, dan Lampung.',
      businessContext: 'Bisnis membutuhkan proses operasional yang terkoordinasi di berbagai cabang, termasuk inventaris, Sales Order, distribusi, dan pelaporan.',
      problem: 'Operasional distribusi multi-cabang menimbulkan hambatan ketika pelacakan inventaris, pemrosesan pesanan, dan pelaporan cabang terfragmentasi atau bergantung pada aturan manual yang tidak konsisten.',
      role: [
        'Berkolaborasi dengan pemangku kepentingan untuk memahami kebutuhan operasional.',
        'Mengidentifikasi hambatan dalam proses bisnis.',
        'Merancang dan mengembangkan alur kerja aplikasi terintegrasi.',
        'Mengimplementasikan manajemen inventaris dan pemrosesan Sales Order.',
        'Mendukung koordinasi distribusi dan pelaporan operasional.',
        'Mengevaluasi arsitektur sistem dan struktur basis data.'
      ],
      approach: 'Memetakan alur kerja cabang secara end-to-end bersama pemangku kepentingan operasional, menstandarkan aturan bisnis inti lintas wilayah, dan menyusun alur aplikasi modular untuk inventaris, pesanan, dan distribusi.',
      implementation: 'Membangun modul multi-cabang terintegrasi yang mencakup kontrol inventaris, siklus Sales Order, koordinasi pengiriman distribusi, dan pelaporan manajemen di atas skema basis data relasional yang terstruktur.',
      impact: [
        'Mengotomasi proses operasional.',
        'Menstandarkan aturan bisnis di seluruh cabang.',
        'Meningkatkan visibilitas melalui pelaporan berorientasi manajemen.',
        'Memberikan fleksibilitas untuk kebutuhan bisnis yang terus berkembang.'
      ],
      workflow: [
        { title: 'Pencatatan Sales Order', detail: 'Entri & validasi pesanan cabang terstandar' },
        { title: 'Alokasi Inventaris', detail: 'Verifikasi stok di seluruh cabang' },
        { title: 'Koordinasi Distribusi', detail: 'Penjadwalan pengiriman & pelacakan operasional' },
        { title: 'Pelaporan Manajemen', detail: 'Visibilitas operasional terpadu lintas cabang' }
      ]
    }
  },
  {
    id: 'ai-recruitment',
    number: '02',
    layout: 'standard',
    techSummary: 'Llama 3 · LLM Integration · Workflow Automation · Structured Reporting',
    en: {
      category: 'AI Engineering / Business Automation',
      title: 'AI-Powered Recruitment Management System',
      overview: 'An AI-powered recruitment solution designed to optimize candidate screening and walk-in interview processes.',
      businessContext: 'HR teams need to process candidate CVs and assessment results efficiently while maintaining structured and selective recruitment decisions.',
      problem: 'During walk-in interview sessions, reviewing high volumes of unstructured CVs and aligning psychometric results with role-specific interview questions creates heavy manual overhead.',
      role: [
        'Translated HR requirements into AI-powered workflows.',
        'Developed automated CV reading and screening.',
        'Integrated psychometric assessment analysis.',
        'Generated interview questions tailored to job positions.',
        'Supported structured recruitment reporting.'
      ],
      approach: 'Combined structured recruitment stages with LLM-assisted document parsing and role-specific prompt workflows so HR teams receive consistent candidate summaries prior to interviews.',
      implementation: 'Integrated Llama 3 / LLM pipelines to extract candidate qualifications from CVs, incorporate psychometric assessment inputs, generate targeted interview questions per position, and output structured evaluation reports.',
      impact: [
        'Reduced manual CV reading during walk-in interview processes.',
        'Enabled HR teams to focus more on candidate evaluation and decision-making.',
        'Improved consistency and structure in candidate assessments.',
        'Helped make interview processes more targeted and selective.'
      ],
      workflow: [
        { title: 'CV Ingestion', detail: 'Automated CV reading & qualification extraction' },
        { title: 'Psychometric Integration', detail: 'Combining assessment results with profile data' },
        { title: 'Question Generation', detail: 'Role-tailored interview prompts for interviewers' },
        { title: 'Structured Reporting', detail: 'Consistent candidate evaluation summaries' }
      ]
    },
    id: {
      category: 'Rekayasa AI / Otomasi Bisnis',
      title: 'AI-Powered Recruitment Management System',
      overview: 'Solusi rekrutmen berbasis AI yang dirancang untuk mengoptimalkan penyaringan kandidat dan proses walk-in interview.',
      businessContext: 'Tim HR perlu memproses CV kandidat dan hasil asesmen secara efisien sambil tetap menjaga keputusan rekrutmen yang terstruktur dan selektif.',
      problem: 'Selama sesi walk-in interview, meninjau banyak CV yang tidak terstruktur dan menyelaraskan hasil psikotes dengan pertanyaan wawancara spesifik posisi menimbulkan beban kerja manual yang tinggi.',
      role: [
        'Menerjemahkan kebutuhan HR menjadi alur kerja berbasis AI.',
        'Mengembangkan pembacaan dan penyaringan CV otomatis.',
        'Mengintegrasikan analisis hasil asesmen psikometrik.',
        'Menghasilkan pertanyaan wawancara yang disesuaikan dengan posisi kerja.',
        'Mendukung pelaporan rekrutmen yang terstruktur.'
      ],
      approach: 'Menggabungkan tahapan rekrutmen terstruktur dengan pemrosesan dokumen berbantuan LLM dan alur prompt spesifik peran agar tim HR memperoleh ringkasan kandidat yang konsisten sebelum wawancara.',
      implementation: 'Mengintegrasikan pipeline Llama 3 / LLM untuk mengekstrak kualifikasi kandidat dari CV, menggabungkan input asesmen psikometrik, menghasilkan pertanyaan wawancara terarah per posisi, serta menyusun laporan evaluasi terstruktur.',
      impact: [
        'Mengurangi pembacaan CV secara manual selama proses walk-in interview.',
        'Memungkinkan tim HR lebih fokus pada evaluasi kandidat dan pengambilan keputusan.',
        'Meningkatkan konsistensi dan struktur dalam penilaian kandidat.',
        'Membantu membuat proses wawancara lebih terarah dan selektif.'
      ],
      workflow: [
        { title: 'Pemrosesan CV', detail: 'Pembacaan CV otomatis & ekstraksi kualifikasi' },
        { title: 'Integrasi Psikometrik', detail: 'Menggabungkan hasil asesmen dengan data profil' },
        { title: 'Pembuatan Pertanyaan', detail: 'Pertanyaan wawancara sesuai posisi pekerjaan' },
        { title: 'Pelaporan Terstruktur', detail: 'Ringkasan evaluasi kandidat yang konsisten' }
      ]
    }
  },
  {
    id: 'promotion-claim',
    number: '03',
    layout: 'standard',
    techSummary: 'Approval Workflows · Business Rules · Process Integration',
    en: {
      category: 'Business Process Automation',
      title: 'Promotion Management & Claim System',
      overview: 'An integrated promotion management platform covering the complete promotional program lifecycle.',
      businessContext: 'Promotional programs require tight coordination across planning, field execution, user application availability, and claim verification.',
      problem: 'Disconnected promotion planning and manual claim tracking lead to unclear approval trails, delayed visibility, and difficulty enforcing consistent business rules.',
      role: [
        'Promotion planning and creation.',
        'Promotion claim submission.',
        'Approval workflows.',
        'Promotion publication and availability in user applications.',
        'Process integration and business rule implementation.'
      ],
      approach: 'Unified the full promotional lifecycle into a single rule-driven workflow connecting program setup, multi-stage approvals, application publication, and claim settlement.',
      implementation: 'Engineered structured promotion creation forms, configurable approval routing, automated publication sync to user-facing applications, and auditable claim submission workflows.',
      impact: [
        'Simplified promotion management workflows.',
        'Improved claim control and accountability.',
        'Centralized visibility of promotion and claim statuses.',
        'Improved coordination between internal teams.'
      ],
      workflow: [
        { title: 'Program Planning', detail: 'Promotion setup & business rule definition' },
        { title: 'Approval Routing', detail: 'Structured multi-level review & sign-off' },
        { title: 'App Publication', detail: 'Availability sync to user applications' },
        { title: 'Claim & Audit', detail: 'Tracked claim submission & status visibility' }
      ]
    },
    id: {
      category: 'Otomasi Proses Bisnis',
      title: 'Promotion Management & Claim System',
      overview: 'Platform manajemen promosi terintegrasi yang mencakup seluruh siklus hidup program promosi.',
      businessContext: 'Program promosi membutuhkan koordinasi ketat mulai dari perencanaan, eksekusi lapangan, ketersediaan di aplikasi pengguna, hingga verifikasi klaim.',
      problem: 'Perencanaan promosi yang terpisah dan pelacakan klaim manual menyebabkan jejak persetujuan tidak jelas, visibilitas tertunda, serta sulitnya menerapkan aturan bisnis yang konsisten.',
      role: [
        'Perencanaan dan pembuatan program promosi.',
        'Pengajuan klaim promosi.',
        'Alur kerja persetujuan (approval workflows).',
        'Publikasi dan ketersediaan promosi di aplikasi pengguna.',
        'Integrasi proses dan implementasi aturan bisnis.'
      ],
      approach: 'Menyatukan seluruh siklus promosi ke dalam satu alur kerja berbasis aturan yang menghubungkan pembuatan program, persetujuan bertahap, publikasi ke aplikasi, dan penyelesaian klaim.',
      implementation: 'Membangun modul pembuatan promosi terstruktur, perutean persetujuan yang terkonfigurasi, sinkronisasi publikasi ke aplikasi pengguna, dan alur pengajuan klaim yang dapat diaudit.',
      impact: [
        'Menyederhanakan alur kerja manajemen promosi.',
        'Meningkatkan kontrol dan akuntabilitas klaim.',
        'Memusatkan visibilitas status promosi dan klaim.',
        'Meningkatkan koordinasi antar tim internal.'
      ],
      workflow: [
        { title: 'Perencanaan Program', detail: 'Pengaturan promosi & definisi aturan bisnis' },
        { title: 'Alur Persetujuan', detail: 'Peninjauan & persetujuan berjenjang' },
        { title: 'Publikasi Aplikasi', detail: 'Sinkronisasi ketersediaan ke aplikasi pengguna' },
        { title: 'Klaim & Audit', detail: 'Pengajuan klaim terpantau & visibilitas status' }
      ]
    }
  },
  {
    id: 'bymax-monitor',
    number: '04',
    layout: 'wide',
    techSummary: 'Rust · Terminal UI · Linux Systems · Open Source',
    en: {
      category: 'Infrastructure / Open Source',
      title: 'Bymax Monitor',
      overview: 'A Rust-based terminal application designed to monitor VPS health and system resources.',
      businessContext: 'Maintaining production servers requires lightweight, immediate visibility into system health directly from SSH/terminal environments without heavy web overhead.',
      problem: 'Checking CPU, memory, disk, network, and running processes across multiple tools slows down incident triage on remote VPS instances.',
      role: [
        'Designed and built the terminal monitoring architecture in Rust.',
        'Implemented real-time resource telemetry views for CPU, memory, disk, network, and processes.',
        'Published and maintained as an open-source engineering utility.'
      ],
      approach: 'Focused on low-overhead native execution and clear terminal layout so engineers can inspect server health instantly over SSH.',
      implementation: 'Developed in Rust with modular system metric collectors covering CPU load, memory utilization, disk capacity, network activity, and active process inspection.',
      impact: [
        'Open-source engineering project focused on server monitoring and infrastructure visibility.'
      ],
      workflow: [
        { title: 'System Probes', detail: 'CPU, memory & disk telemetry collection' },
        { title: 'Network & Processes', detail: 'Active interface & process state tracking' },
        { title: 'Terminal Dashboard', detail: 'Low-overhead real-time VPS health view' }
      ]
    },
    id: {
      category: 'Infrastruktur / Open Source',
      title: 'Bymax Monitor',
      overview: 'Aplikasi terminal berbasis Rust yang dirancang untuk memantau kesehatan VPS dan sumber daya sistem.',
      businessContext: 'Pemeliharaan server produksi membutuhkan visibilitas yang ringan dan cepat terhadap kesehatan sistem langsung dari lingkungan SSH/terminal tanpa beban antarmuka web yang berat.',
      problem: 'Memeriksa CPU, memori, disk, jaringan, dan proses yang berjalan menggunakan banyak alat terpisah memperlambat penanganan insiden pada server VPS.',
      role: [
        'Merancang dan membangun arsitektur pemantauan terminal menggunakan Rust.',
        'Mengimplementasikan tampilan telemetri real-time untuk CPU, memori, disk, jaringan, dan proses.',
        'Mempublikasikan dan memelihara utilitas sebagai proyek rekayasa open-source.'
      ],
      approach: 'Berfokus pada eksekusi native ber-overhead rendah dan tata letak terminal yang jelas agar engineer dapat memeriksa kesehatan server secara instan melalui SSH.',
      implementation: 'Dikembangkan dengan Rust menggunakan kolektor metrik sistem modular yang mencakup beban CPU, penggunaan memori, kapasitas disk, aktivitas jaringan, dan inspeksi proses aktif.',
      impact: [
        'Proyek rekayasa open-source yang berfokus pada pemantauan server dan visibilitas infrastruktur.'
      ],
      workflow: [
        { title: 'Probe Sistem', detail: 'Pengumpulan telemetri CPU, memori & disk' },
        { title: 'Jaringan & Proses', detail: 'Pelacakan antarmuka jaringan & proses aktif' },
        { title: 'Dasbor Terminal', detail: 'Tampilan kesehatan VPS real-time yang ringan' }
      ]
    }
  },
  {
    id: 'crm-system',
    number: '05',
    layout: 'standard',
    techSummary: 'Internal Web App · Customer Data · Activity Tracking',
    en: {
      category: 'Business Applications',
      title: 'Customer Relationship Management',
      overview: 'An internal CRM application for managing customer information and monitoring business activities.',
      businessContext: 'Commercial and operational teams need a reliable single source of truth for customer profiles, interaction histories, and follow-up actions.',
      problem: 'Scattered customer records and untracked follow-ups reduce visibility across teams and slow down business analysis.',
      role: [
        'Gathered internal team requirements for customer data management.',
        'Designed structured customer profile and activity tracking modules.',
        'Delivered maintainable workflows for daily updates and follow-up monitoring.'
      ],
      approach: 'Structured customer records around clear activity timelines so teams can access, update, and analyze customer interactions from one centralized application.',
      implementation: 'Built centralized customer master records, searchable activity logs, and follow-up tracking views tailored to internal operational workflows.',
      impact: [
        'Centralized customer information.',
        'Easier customer data access and updates.',
        'Improved visibility into customer activity history.',
        'Better information for business follow-up and analysis.'
      ],
      workflow: [
        { title: 'Customer Master', detail: 'Centralized & searchable customer profiles' },
        { title: 'Activity Logging', detail: 'Structured history of business interactions' },
        { title: 'Follow-Up & Analysis', detail: 'Actionable visibility for commercial teams' }
      ]
    },
    id: {
      category: 'Aplikasi Bisnis',
      title: 'Customer Relationship Management',
      overview: 'Aplikasi CRM internal untuk mengelola informasi pelanggan dan memantau aktivitas bisnis.',
      businessContext: 'Tim komersial dan operasional membutuhkan satu sumber data yang andal untuk profil pelanggan, riwayat interaksi, dan tindak lanjut.',
      problem: 'Data pelanggan yang tersebar dan tindak lanjut yang tidak tercatat mengurangi visibilitas antar tim serta memperlambat analisis bisnis.',
      role: [
        'Mengumpulkan kebutuhan tim internal untuk pengelolaan data pelanggan.',
        'Merancang modul profil pelanggan dan pelacakan aktivitas yang terstruktur.',
        'Menghadirkan alur kerja yang mudah dipelihara untuk pembaruan harian dan pemantauan tindak lanjut.'
      ],
      approach: 'Menyusun catatan pelanggan berdasarkan linimasa aktivitas yang jelas agar tim dapat mengakses, memperbarui, dan menganalisis interaksi pelanggan dari satu aplikasi terpusat.',
      implementation: 'Membangun data induk pelanggan terpusat, log aktivitas yang mudah dicari, serta tampilan pelacakan tindak lanjut yang disesuaikan dengan alur kerja internal.',
      impact: [
        'Memusatkan informasi pelanggan.',
        'Mempermudah akses dan pembaruan data pelanggan.',
        'Meningkatkan visibilitas terhadap riwayat aktivitas pelanggan.',
        'Menyediakan informasi yang lebih baik untuk tindak lanjut dan analisis bisnis.'
      ],
      workflow: [
        { title: 'Data Induk Pelanggan', detail: 'Profil pelanggan terpusat & mudah dicari' },
        { title: 'Pencatatan Aktivitas', detail: 'Riwayat interaksi bisnis yang terstruktur' },
        { title: 'Tindak Lanjut & Analisis', detail: 'Visibilitas yang dapat ditindaklanjuti tim' }
      ]
    }
  },
  {
    id: 'learning-performance',
    number: '06',
    layout: 'standard',
    techSummary: 'LMS · KPI Evaluation · HR Workflows',
    en: {
      category: 'Enterprise HR Systems',
      title: 'Learning Center & Performance Management',
      overview: 'An integrated platform for employee learning and performance evaluation.',
      businessContext: 'Organizations need a unified way to distribute training materials, track employee learning progress, and conduct structured KPI-based evaluations.',
      problem: 'Separating learning tracking from performance appraisals creates administrative overhead and makes employee development harder for management to evaluate.',
      role: [
        'Translated HR and management requirements into unified learning and KPI modules.',
        'Designed structured training material distribution and progress tracking.',
        'Implemented KPI-based performance evaluation workflows.'
      ],
      approach: 'Connected employee learning records directly with structured KPI evaluation cycles to reduce manual administration and support management review.',
      implementation: 'Developed centralized learning content management, employee progress monitoring, and structured KPI scoring and review workflows.',
      impact: [
        'Centralized employee learning materials.',
        'Structured KPI-based performance evaluation.',
        'Improved monitoring of employee learning progress.',
        'Reduced administrative processes.',
        'Supported management decisions regarding employee development.'
      ],
      workflow: [
        { title: 'Learning Hub', detail: 'Centralized training modules & materials' },
        { title: 'Progress Tracking', detail: 'Monitoring completion across employees' },
        { title: 'KPI Evaluation', detail: 'Structured performance review & development insights' }
      ]
    },
    id: {
      category: 'Sistem HR Enterprise',
      title: 'Learning Center & Performance Management',
      overview: 'Platform terintegrasi untuk pembelajaran karyawan dan evaluasi kinerja.',
      businessContext: 'Organisasi membutuhkan cara terpadu untuk mendistribusikan materi pelatihan, memantau progres belajar karyawan, dan menjalankan evaluasi berbasis KPI secara terstruktur.',
      problem: 'Pemisahan antara pelacakan pembelajaran dan penilaian kinerja menimbulkan beban administratif serta menyulitkan manajemen dalam mengevaluasi pengembangan karyawan.',
      role: [
        'Menerjemahkan kebutuhan HR dan manajemen menjadi modul pembelajaran dan KPI yang terpadu.',
        'Merancang distribusi materi pelatihan dan pelacakan progres yang terstruktur.',
        'Mengimplementasikan alur kerja evaluasi kinerja berbasis KPI.'
      ],
      approach: 'Menghubungkan catatan pembelajaran karyawan secara langsung dengan siklus evaluasi KPI terstruktur untuk mengurangi administrasi manual dan mendukung tinjauan manajemen.',
      implementation: 'Mengembangkan pengelolaan materi pembelajaran terpusat, pemantauan progres karyawan, serta alur kerja penilaian dan tinjauan KPI yang terstruktur.',
      impact: [
        'Memusatkan materi pembelajaran karyawan.',
        'Evaluasi kinerja berbasis KPI yang terstruktur.',
        'Meningkatkan pemantauan progres pembelajaran karyawan.',
        'Mengurangi proses administratif.',
        'Mendukung keputusan manajemen terkait pengembangan karyawan.'
      ],
      workflow: [
        { title: 'Pusat Pembelajaran', detail: 'Modul & materi pelatihan terpusat' },
        { title: 'Pelacakan Progres', detail: 'Pemantauan penyelesaian di seluruh karyawan' },
        { title: 'Evaluasi KPI', detail: 'Tinjauan kinerja terstruktur & pengembangan SDM' }
      ]
    }
  }
];
