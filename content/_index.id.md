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
        text: Unduh CV
        url: https://m-rozy.github.io/uploads/resume.pdf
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
          <a href="#experience" class="x-row"><b>Bimbingan olimpiade internasional</b><span>Latihan pemecahan masalah intensif untuk HKIMO, AMO, SASMO, SEAMO, JISMO, dan kompetisi matematika nasional</span></a>
          <a href="#experience" class="x-row"><b>Kurikulum sekolah dan Cambridge</b><span>Pendalaman konsep dan persiapan ujian sesuai kebutuhan siswa, untuk kurikulum nasional dan internasional</span></a>
          <a href="/id/projects/" class="x-row"><b>Modul dan kumpulan soal</b><span>Lembar latihan bertingkat, diagram geometri TikZ, dan handout kompetisi pilihan untuk belajar bertahap</span></a>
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
      title: Pengalaman Mengajar
      username: me
    design:
      columns: "1"

  - block: collection
    id: resources
    content:
      title: Modul & Latihan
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
      title: Simulasi CBT Interaktif
      subtitle: Contoh Simulasi Ujian Olimpiade Matematika Berbasis Web
      text: |-
        Orang tua dan siswa dapat mencoba langsung simulasi ujian (*Computer-Based Test*) interaktif, lengkap dengan penghitung waktu dan kunci jawaban. Pilih tryout FISO, Copernicus, OMSI, JISMO, atau latihan sekolah di [halaman Proyek](/id/projects/).

    design:
      columns: '1'
  - block: collection
    id: papers
    content:
      title: Publikasi Pilihan
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 2
---
