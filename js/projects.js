// ==================================================
// DATA PROJECT PORTOFOLIO
// ==================================================
// File ini adalah SATU-SATUNYA tempat yang perlu diedit
// untuk menambah, mengubah, atau menyembunyikan project.
// Card project dan dialog detail dirender otomatis oleh
// js/main.js, jadi tidak perlu menyalin markup HTML.
//
// CARA MENAMBAH PROJECT
// 1. Salin satu object { ... } di bawah (termasuk koma).
// 2. Ganti seluruh nilainya dengan data project yang benar.
// 3. Simpan file, lalu jalankan `npm run build` agar CSS
//    Tailwind diperbarui (diperlukan hanya jika ada class baru).
//
// FIELD
// - title       (wajib)  Nama project.
// - category    (wajib)  Jenis project, mis. "Website" atau "REST API".
// - description (wajib)  Deskripsi singkat: apa yang dibangun dan untuk apa.
// - techStack   (wajib)  Array teknologi yang benar-benar dipakai.
//
// - image       (opsional) Path gambar, mis. "./img/portfolio/4.png".
//                          Jika null/kosong, card memakai placeholder.
// - imageAlt    (opsional) Deskripsi gambar untuk aksesibilitas.
// - context     (opsional) Konteks project, mis. "Final project · Bootcamp".
// - role        (opsional) Peran/kontribusi Anda, mis. "Backend developer".
// - demoUrl     (opsional) URL demo. Gunakan null jika belum ada.
// - repoUrl     (opsional) URL repository publik. Gunakan null jika
//                          tidak boleh dipublikasikan / belum ada.
// - published   (opsional) false = sembunyikan project dari website.
//                          Default-nya true jika field ini dihapus.
// - featured    (opsional) true = tampil sebagai card besar di grup
//                          "Featured work"; selain itu masuk "Earlier work".
// - gallery     (opsional) Screenshot tambahan, berurutan:
//                          [{ src: "./img/portfolio/x.webp", alt: "..." }].
//                          `image` selalu gambar pertama; urutan array ini
//                          dipakai slideshow card, galeri detail, dan lightbox.
// - details     (opsional) Informasi tambahan untuk dialog detail:
//     - overview   (string) Penjelasan lengkap project.
//     - problem    (string) Tujuan project (tampil sebagai "Objective").
//     - role       (string) Kontribusi/peran Anda (menggantikan field role).
//     - features   (array)  Daftar fitur utama yang benar-benar ada.
//     - highlights (array)  Catatan teknis (arsitektur, keamanan, dsb.).
//   Semua sub-field opsional. Jika belum ada datanya, hapus field tersebut;
//   dialog hanya menampilkan bagian yang terisi, tanpa teks kosong/undefined.
//   Satu object di bawah dipakai untuk card DAN dialog detail.
//
// URUTAN
// Project tampil sesuai urutan array: object paling atas tampil
// paling kiri/awal. Pindahkan object untuk mengubah urutan.
//
// GAMBAR
// Simpan gambar di folder img/portfolio/. Rasio yang disarankan
// 16:10 (mis. 1200 x 750 px). Format WebP lebih ringan dan
// direkomendasikan; PNG juga didukung. Usahakan < 300 KB.
// Tambahkan teks alt yang menjelaskan isi screenshot.
//
// URL
// demoUrl dan repoUrl harus berupa URL lengkap yang diawali
// https:// (atau http://). Jangan mengisi URL contoh/dummy.
// Link otomatis dibuka di tab baru dengan rel="noopener noreferrer".

const portfolioProjects = [
  {
    title: "Amal Mulia — Integrated School Payment Management System",
    category: "Payment System",
    description:
      "A Laravel platform that brings school payments into one system — admission, tuition (SPP), learning-activity (KBM) fees, and book orders — with online payment gateways, installments, and transaction tracking.",
    context: "School finance & payments · Team project",
    role: "Backend Development",
    featured: true,
    techStack: [
      "Laravel 10",
      "PHP 8.1",
      "MySQL",
      "Inertia.js",
      "Vue 3",
      "Duitku",
      "Netzme QRIS",
      "Tailwind CSS",
    ],
    image: "./img/portfolio/Amal Mulia - Landing Page.webp",
    imageAlt: "Amal Mulia school payment system landing page",
    gallery: [
      {
        src: "./img/portfolio/Amal Mulia - Menu Utama.webp",
        alt: "Combined payment screen listing admission, SPP, KBM, and book bills",
      },
      {
        src: "./img/portfolio/Amal Mulia - Login.webp",
        alt: "Amal Mulia sign-in page",
      },
    ],
    demoUrl: null,
    repoUrl: null,
    published: true,
    details: {
      overview:
        "A school administration platform where parents pay admission, tuition (SPP), learning-activity (KBM), and book obligations online, while administrators configure fees, review payments, and export reports. The Laravel backend keeps each payment module separate and connects them through a shared transaction layer, configurable payment channels, and gateway callbacks.",
      problem:
        "Bring several school payment flows into one consistent system, so every bill — from admission to books — follows the same rules for installments, payment status, and reconciliation.",
      role:
        "Backend development: payment services, transaction and installment logic, payment gateway integration, callback handling, and the admin and parent workflows built around them.",
      features: [
        "Admission registration with admission-fee billing and installment terms",
        "Tuition (SPP) billing per student and school year",
        "KBM fee configuration, bill snapshots, and installment schedules",
        "Book ordering with pricing, installments, and admin payment review",
        "Online payments through Duitku and Netzme QRIS with configurable channels and fees",
        "Admin dashboards, reconciliation views, and Excel/PDF exports",
        "Combined checkout that pays several bills with one invoice (in development)",
      ],
      highlights: [
        "A service layer per payment module (Admission, Tuition, KBM, Book) behind thin controllers",
        "Gateway callbacks with signature verification and idempotent status updates: only pending transactions can become paid",
        "Database transactions and row-level locking to prevent double payments under concurrent requests",
        "Scheduled commands that expire overdue pending transactions and reconcile combined payments with the provider",
        "One transactions table linked to each module's bills and installments through foreign keys",
      ],
    },
  },
  {
    title: "Learning Management System (LMS)",
    category: "REST API",
    description:
      "A Laravel-based Learning Management System API for academic data, classroom activities, assessments, attendance, and report cards across admin, teacher, student, and parent roles.",
    context: "School operations platform",
    role: "Backend Development",
    techStack: [
      "Laravel 10",
      "PHP 8.1",
      "REST API",
      "MySQL",
      "Laravel Sanctum",
      "Spatie Permission",
    ],
    featured: true,
    image: "./img/portfolio/LMS - Landing Page.webp",
    imageAlt: "Learning Management System landing page for Madina Islamic School",
    gallery: [
      {
        src: "./img/portfolio/LMS - Dashboard.webp",
        alt: "LMS dashboard with school statistics and the weekly subject schedule",
      },
      {
        src: "./img/portfolio/LMS - Classroom.webp",
        alt: "Classroom management table with homeroom teachers and academic years",
      },
      {
        src: "./img/portfolio/LMS - Login.webp",
        alt: "LMS sign-in page for Madina Islamic School",
      },
    ],
    demoUrl: null,
    repoUrl: null,
    published: true,
    details: {
      overview:
        "A backend service for a school learning management system. The Laravel API covers admin, teacher, student, and parent workflows, with request validation, role-based access, service layers, and database migrations for day-to-day academic operations.",
      problem:
        "Provide one backend for managing academic data, classroom activities, assessments, and reporting with access tailored to each role.",
      role:
        "Backend development: API routes, application logic, validation, authorization, data processing, and academic workflows.",
      features: [
        "Role-based API routes for admin, teacher, student, and parent users",
        "School year, classroom, subject, and teaching-assignment management",
        "Materials, assignments, submissions, online tests, and question banks",
        "Attendance, grading, leger processing, and multiple report-card formats",
        "Excel imports, document exports, QR student cards, and activity logging",
      ],
      highlights: [
        "Token-based API authentication with Laravel Sanctum, including access-token refresh",
        "Fine-grained Spatie permissions enforced per controller action, with route groups per role",
        "Thin controllers backed by service classes, Form Request validation, and API Resources for consistent JSON responses",
        "Shared response and pagination helpers so every endpoint returns the same envelope",
        "Scheduled commands that close expired online tests, rotate test PINs, prune activity logs, and run automated backups",
        "Report-card services that generate several curriculum formats from the same grading data",
      ],
    },
  },
  {
    title: "Madina — Student Admission System",
    category: "Admission System",
    description:
      "A student admission and school finance platform built with Laravel and Inertia, covering registration forms, document uploads, admission payments, tuition billing, and admin review.",
    context: "Student admission & finance",
    role: "80% Backend Development",
    techStack: [
      "Laravel 10",
      "PHP 8.1",
      "Inertia.js",
      "Vue 3",
      "MySQL",
      "Midtrans",
    ],
    featured: true,
    image: "./img/portfolio/Madina - Login.webp",
    imageAlt: "Madina Islamic School admission portal welcome page",
    gallery: [
      {
        src: "./img/portfolio/Madina - Menu Utama.webp",
        alt: "Parent payment menu showing admission payment status",
      },
      {
        src: "./img/portfolio/Madina - Login 2.webp",
        alt: "Madina admission system sign-in form",
      },
    ],
    demoUrl: null,
    repoUrl: null,
    published: true,
    details: {
      overview:
        "A new-student admission system with school finance workflows. The Laravel backend lives in the same repository as an Inertia/Vue interface and handles registration data, document uploads, payment callbacks, billing, and administrative review.",
      problem:
        "Digitize the admission journey from initial registration through payment and student placement while giving administrators a single place to review applicants and manage school fees.",
      role:
        "Approximately 80% of my contribution was backend development, focused on application logic, data processing, payments, and integrations. I also contributed to other parts of the application where needed.",
      features: [
        "Multi-step registration covering family, health, education, sibling, and emergency-contact data",
        "Document uploads for applicant requirements",
        "Admission, tuition, and additional-fee billing with invoices and payment callbacks",
        "Midtrans payments and bank virtual-account callback handling",
        "Level quotas, batches, classroom placement, and student promotion",
        "Admin dashboards, announcements, observation schedules, and PDF/Excel exports",
      ],
      highlights: [
        "Midtrans payment notifications verified by signature key before any status change",
        "Idempotent callback handling: repeated notifications for a paid invoice are ignored and duplicate payments are logged",
        "A billing service that syncs transaction status with Midtrans and marks the linked registration, admission, or fee record as paid",
        "Bank virtual-account inquiry and payment endpoints with validated requests and explicit responses for unknown, already-paid, or mismatched bills",
        "Route middleware that separates parent and admin areas and requires a completed profile before registration steps",
      ],
    },
  },
  {
    title: "GOA Career — Recruitment Portal",
    category: "Recruitment Portal",
    description:
      "A recruitment portal built with Laravel and Inertia that manages job listings, custom application forms, applicant review, status history, and interview scheduling.",
    context: "Recruitment platform",
    role: "Backend Development",
    techStack: [
      "Laravel 13",
      "PHP 8.3",
      "Inertia.js",
      "Vue 3",
      "MySQL",
      "Spatie Permission",
    ],
    featured: true,
    image: "./img/portfolio/GOA - Landing Page.webp",
    imageAlt: "GOA Career landing page with job search",
    gallery: [
      {
        src: "./img/portfolio/GOA - Dashboard.webp",
        alt: "HR dashboard with active jobs, applicants, and status breakdown",
      },
      {
        src: "./img/portfolio/GOA - Job 1.webp",
        alt: "Job detail page for a back-end developer opening",
      },
      {
        src: "./img/portfolio/GOA - Job 2.webp",
        alt: "Job detail page for an accounting staff opening",
      },
      {
        src: "./img/portfolio/GOA - Login.webp",
        alt: "GOA Career sign-in page",
      },
    ],
    demoUrl: null,
    repoUrl: null,
    published: true,
    details: {
      overview:
        "A Laravel and Inertia application for publishing career openings and receiving applications. The backend supports vacancy management, dynamic application forms, applicant review, status tracking, and interview records.",
      problem:
        "Support a structured recruitment flow from publishing a vacancy and receiving applications through review, interviews, and a final decision.",
      role:
        "Backend development in a team project. My verified contribution is the core recruitment data model: the database schema, Eloquent models, and enums behind vacancies, application forms, and applications.",
      features: [
        "Job listing management with draft, published, and closed states",
        "Configurable application forms with custom fields and file uploads",
        "Applicant search and filtering by vacancy, department, unit, status, and date",
        "Application status history, review notes, and interview scheduling",
        "Administrator, role, department, and unit configuration",
      ],
      highlights: [
        "Relational schema for departments, units, vacancies, reusable form fields, applications, and per-field answers",
        "Dynamic application forms: a vacancy-to-field pivot stores whether each field is required and its display order",
        "Form-field types and statuses modeled as PHP backed enums and used directly for database enum columns",
        "JSON columns for field options, accepted file types, and per-field upload size limits",
        "UUIDs and unique slugs as public identifiers, with foreign keys between vacancies, units, and departments",
      ],
    },
  },
  {
    title: "E-Commerce Aldistate",
    category: "Website",
    description:
      "An e-commerce web application built as the final project of the Coding Studio Bootcamp using the Laravel 9 framework.",
    context: "Final project · Coding Studio Bootcamp",
    techStack: ["Laravel 9", "PHP"],
    image: "./img/portfolio/1.webp",
    imageAlt: "Screenshot of the E-Commerce Aldistate product listing page",
    demoUrl: null,
    repoUrl: null,
    published: true,
  },
  {
    title: "Blog Aldistate",
    category: "Website",
    description:
      "A blog-based web application for publishing and managing articles, developed with the Laravel 8 framework.",
    techStack: ["Laravel 8", "PHP"],
    image: "./img/portfolio/2.webp",
    imageAlt: "Screenshot of the Aldistate blog post listing page",
    demoUrl: null,
    repoUrl: null,
    published: true,
  },
  {
    title: "Bookshelf API",
    category: "REST API",
    description:
      "A RESTful API built as the final project of the Dicoding Bootcamp using Node.js, including automated test scenarios written and run with Postman.",
    context: "Final project · Dicoding Bootcamp",
    techStack: ["Node.js", "REST API", "Postman"],
    image: "./img/portfolio/3.webp",
    imageAlt: "Illustration for the Bookshelf API project",
    demoUrl: null,
    repoUrl: null,
    published: true,
  },

  // ==================================================
  // TAMBAHKAN PROJECT BARU DI BAWAH INI
  // ==================================================
  // Salin struktur object di atas, lalu ubah seluruh nilainya.
  // Hapus komentar ini dan tanda komentar pada contoh jika dipakai.
  //
  // {
  //   title: "Nama Project Baru",
  //   category: "Website",
  //   description: "Deskripsi singkat mengenai project dan masalah yang diselesaikan.",
  //   context: "Personal project",
  //   role: "Full-stack developer",
  //   techStack: ["Laravel", "MySQL"],
  //   image: "./img/portfolio/nama-project.png",
  //   imageAlt: "Screenshot halaman utama Nama Project Baru",
  //   demoUrl: "https://example.com",
  //   repoUrl: "https://github.com/aldistate/nama-project",
  //   published: true,
  //   // Hapus sub-field yang belum punya data. Jangan mengarang isi.
  //   details: {
  //     overview: "Penjelasan lebih lengkap tentang project ini.",
  //     problem: "Masalah atau kebutuhan yang melatarbelakangi project.",
  //     role: "Peran dan kontribusi konkret Anda.",
  //     features: [
  //       "Fitur utama pertama yang benar-benar tersedia",
  //       "Fitur utama kedua yang benar-benar tersedia",
  //     ],
  //   },
  // },
];
