---
permalink: /
title: ""
description: "Bo Cao is a Ph.D. student at Fuwai Hospital working on multimodal learning for cardiac MRI and clinical reporting."
excerpt: ""
author_profile: false
body_class: "home-page"
redirect_from:
  - /about/
  - /about.html
---

<div class="home-shell">
  <header class="home-hero" id="about">
    <h1><span lang="en">Bo Cao</span> <span lang="zh-CN">曹波</span></h1>
    <button type="button" class="portrait-stack" disabled>
      <img src="{{ '/images/bo-cao-lake.webp' | relative_url }}" alt="Bo Cao on a boat on a mountain lake" width="768" height="1152" draggable="false" fetchpriority="high">
      <img src="{{ '/images/bo-cao-city.webp' | relative_url }}" alt="Bo Cao in a city square" width="512" height="512" draggable="false">
    </button>

    <div class="home-intro">
      <p>
        I am a Ph.D. student in Biomedical Engineering at Fuwai&nbsp;Hospital,
        Peking&nbsp;Union Medical College and the Chinese Academy of Medical Sciences,
        advised by Prof.&nbsp;Minjie&nbsp;Lu.
      </p>
      <p>
        My research focuses on <strong>multimodal medical&nbsp;AI</strong>, particularly vision-language
        alignment, visual question answering, and quantitatively grounded report
        generation for cardiac&nbsp;MRI. Previously, I studied AI in carotid&nbsp;MRI and
        atherosclerosis at Xuanwu&nbsp;Hospital under the supervision of Prof.&nbsp;Jie&nbsp;Lu.
      </p>
    </div>

    <nav class="profile-links" aria-label="Profile links">
      <a href="https://scholar.google.com/citations?user=dolRmMkAAAAJ">Google Scholar</a>
      <a href="https://github.com/init-cb">GitHub</a>
    </nav>
  </header>

  <section class="home-section" id="selected-work">
    <div class="section-heading">
      <h2>Selected work</h2>
    </div>

    <article class="work-item">
      <h3>Agentic Tool-Augmented Foundation Model for Quantitatively Grounded Cardiac MRI Report Generation</h3>
      <p class="work-meta">RSNA 2026</p>
      <p class="work-authors"><strong>Bo Cao</strong>, Yining&nbsp;Wang, Tingting&nbsp;Zheng, Jing&nbsp;Xu, Di&nbsp;Zhou, Minjie&nbsp;Lu</p>
      <p class="work-summary">
        We study whether tool-augmented foundation models can produce cardiac MRI
        reports that are both fluent and quantitatively grounded.
      </p>
      <img class="work-figure"
        src="https://github.com/user-attachments/assets/3713e61e-cce9-45ec-a60b-58c346c36fa9"
        alt="Overview of the agentic cardiac MRI report generation framework"
        loading="lazy"
      >
    </article>

    <article class="work-item">
      <h3>
        <a href="https://arxiv.org/abs/2509.11924">
          Enriched text-guided variational multimodal knowledge distillation network (VMD) for automated diagnosis of plaque vulnerability in 3D carotid artery MRI
        </a>
      </h3>
      <p class="work-meta">arXiv 2025</p>
      <p class="work-authors"><strong>Bo Cao</strong>, F.&nbsp;Yu, M.&nbsp;Feng, S.&nbsp;Zhang, X.&nbsp;Meng, Y.&nbsp;Zhang, Z.&nbsp;Qian, J.&nbsp;Lu</p>
      <p class="work-summary">
        Clinical reports provide privileged semantic guidance to an image-only
        model for automated assessment of plaque vulnerability in 3D carotid MRI.
      </p>
      <img class="work-figure"
        src="https://github.com/user-attachments/assets/9b54a466-cdfe-4457-b91e-e56b125cf70d"
        alt="Overview of multimodal knowledge distillation for carotid MRI"
        loading="lazy"
      >
    </article>

    <article class="work-item">
      <h3>
        <a href="https://papers.miccai.org/miccai-2026/0459-Paper2578.html">Hierarchical Cross-Modal Fusion with Modality-Specific Training Paradigms for High-Precision Non-Invasive Aging Assessment</a>
      </h3>
      <p class="work-meta">MICCAI 2026</p>
      <p class="work-authors">Yihang&nbsp;Wu, Junnan&nbsp;Xu, Guocong&nbsp;Li, Shuaihan&nbsp;Huang, <strong>Bo Cao</strong>, Yiwen&nbsp;Zhang</p>
    </article>

    <article class="work-item">
      <h3>
        <a href="https://www.ajnr.org/content/47/5/1212">
          Deep Learning Radiomics Signature from Multicontrast MRI for Automated Identification of Symptomatic Carotid Plaques: A Multicenter Study
        </a>
      </h3>
      <p class="work-meta">American Journal of Neuroradiology, 2026</p>
      <p class="work-authors">Q.&nbsp;Gai<sup>†</sup>, J.&nbsp;Zhou<sup>†</sup>, Y.&nbsp;Zhang<sup>†</sup>, <strong>Bo Cao</strong>, F.&nbsp;Yu, M.&nbsp;Feng, J.&nbsp;Lu</p>
    </article>

    <article class="work-item">
      <h3>
        <a href="https://adsmi-miccai.github.io/">
          Variational Multimodal Distillation for Diagnosing Plaque Vulnerability in Carotid 3D MRI
        </a>
      </h3>
      <p class="work-meta">MICCAI Workshop 2024</p>
      <p class="work-authors"><strong>Bo Cao</strong>, F.&nbsp;Yu, M.&nbsp;Feng, Z.&nbsp;Qian, J.&nbsp;Lu</p>
    </article>
  </section>

  <section class="home-section" id="experience" aria-labelledby="experience-heading">
    <div class="section-heading">
      <h2 id="experience-heading">Experience</h2>
    </div>
    <!-- The supplied PNGs have 50% maximum opacity. Restore their ink on white. -->
    <svg width="0" height="0" aria-hidden="true" style="position:absolute">
      <filter id="logo-opacity">
        <feComponentTransfer><feFuncA type="linear" slope="2" /></feComponentTransfer>
      </filter>
    </svg>
    {% assign internships = site.data.resume | where: 'id', 'internships' | first %}
    {% for internship in internships.items %}
      <article class="experience-item">
        <div class="experience-heading">
          <h3>{{ internship.home.company }}</h3>
          <span>{{ internship.home.role }}</span>
        </div>
        <img class="company-logo company-logo--{{ internship.home.logo }}" src="{{ '/images/companies/' | append: internship.home.logo | append: '.png' | relative_url }}" alt="" loading="lazy">
        <span class="experience-date">{{ internship.date }}</span>
        <p>{{ internship.home.focus }}</p>
      </article>
    {% endfor %}
  </section>

  <section class="home-section" id="education" aria-labelledby="education-heading">
    <div class="section-heading">
      <h2 id="education-heading">Education</h2>
    </div>
    {% assign education = site.data.resume | where: 'id', 'education' | first %}
    {% include resume-entries.html section=education lang="en" %}
  </section>

  <footer class="home-footer">
    <a class="back-to-top" href="#about">Back to top</a>
  </footer>
</div>
