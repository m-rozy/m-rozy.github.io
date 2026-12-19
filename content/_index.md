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
          <a href="/jadwal-les/" class="x-row x-schedule"><b>Private math lesson schedule →</b><span>See which hours are still open for private math, olympiad, and SNBT lessons, then pick a time that suits you. The schedule page is in Indonesian.</span></a>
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
      subtitle: Sample web-based math olympiad exams
      text: |-
        Parents and students can try an interactive computer-based test right away, with a timer and an answer key. Choose a FISO, Copernicus, OMSI, JISMO, or school practice test on the [Projects page](/projects/).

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
