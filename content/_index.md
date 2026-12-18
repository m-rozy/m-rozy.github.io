---
title: ""
summary: ""
date: "2022-10-24"
type: "landing"
sections:
  - block: resume-biography-3
    id: about
    content:
      username: me
      text: ""
      button:
        text: Download CV
        url: uploads/resume.pdf
      headings:
        about: ""
        education: ""
        interests: ""
    design:
      background:
        gradient_mesh:
          enable: false
      name:
        size: md
      avatar:
        size: medium
        shape: circle

  - block: markdown
    content:
      title: ""
      subtitle: ""
      text: |-
        <div class="x-wrap not-prose">
          <p class="x-record">Students coached to 10+ gold, 10+ silver and 20+ bronze medals, from primary to senior high</p>
          <a href="#experience" class="x-row"><b>International olympiad coaching</b><span>Intensive problem-solving training for HKIMO, AMO, SASMO, SEAMO, JISMO, and national mathematics competitions</span></a>
          <a href="#experience" class="x-row"><b>School and Cambridge curricula</b><span>Personalized concept mastery and exam preparation across national and international school mathematics syllabi</span></a>
          <a href="/projects/" class="x-row"><b>Modules and past paper sets</b><span>Tiered worksheets, geometric TikZ diagrams, and curated competition handouts built for structured learning</span></a>
        </div>

    design:
      columns: "1"

  - block: markdown
    id: les-privat
    content:
      title: ""
      subtitle: ""
      text: |-
        <div class="x-wrap not-prose">
          <a href="/jadwal-les/" class="x-row x-schedule"><b>Jadwal Les Privat Matematika →</b><span>Lihat jam yang masih tersedia untuk les privat matematika, olimpiade, dan persiapan SNBT, lalu pilih waktu yang cocok untuk Anda.</span></a>
        </div>
    design:
      columns: "1"

  - block: resume-experience
    id: experience
    content:
      title: Teaching Experience
      username: me
    design:
      columns: "1"

  - block: collection
    id: resources
    content:
      title: Modules & Resources
      text: ""
      filters:
        folders:
          - projects
    design:
      view: article-grid
      columns: 2
  - block: markdown
    id: cbt-demo
    content:
      title: Interactive CBT Simulation
      subtitle: Contoh Simulasi Ujian Olimpiade Matematika Berbasis Web
      text: |-
        Orang tua dan siswa dapat mencoba langsung simulasi ujian (*Computer-Based Test*) interaktif, lengkap dengan penghitung waktu dan pembahasan otomatis. Pilih tryout FISO, Copernicus, OMSI, dan latihan sekolah di [halaman Projects](/projects/).

    design:
      columns: '1'
  - block: collection
    id: papers
    content:
      title: Featured Publications
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 2
---
