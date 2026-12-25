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
    <img
      class="home-portrait"
      src="{{ '/images/android-chrome-512x512.png' | relative_url }}"
      alt="Portrait of Bo Cao"
      width="176"
      height="212"
    >

    <div class="home-intro">
      <p>
        I am a Ph.D. student in Biomedical Engineering at <strong>Fuwai Hospital</strong>,
        Peking Union Medical College and the Chinese Academy of Medical Sciences,
        advised by Prof. Minjie Lu.
      </p>
      <p>
        My research focuses on <strong>multimodal medical AI</strong>, particularly vision-language
        alignment, visual question answering, and quantitatively grounded report
        generation for <strong>cardiac MRI</strong>. Previously, I studied AI in carotid MRI and
        atherosclerosis at Xuanwu Hospital under the supervision of Prof. Jie Lu.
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

    <article class="work-item work-item--featured">
      <div class="work-item__media">
        <img
          src="https://github.com/user-attachments/assets/3713e61e-cce9-45ec-a60b-58c346c36fa9"
          alt="Overview of the agentic cardiac MRI report generation framework"
          loading="lazy"
        >
      </div>
      <div class="work-item__content">
        <h3>Agentic Tool-Augmented Foundation Model for Quantitatively Grounded Cardiac MRI Report Generation</h3>
        <p class="work-meta">RSNA 2026</p>
        <p class="work-authors"><strong>Bo Cao</strong>, Yining Wang, Tingting Zheng, Jing Xu, Di Zhou, Minjie Lu</p>
        <p class="work-summary">
          We study whether tool-augmented foundation models can produce cardiac MRI
          reports that are both fluent and quantitatively grounded.
        </p>
      </div>
    </article>

    <article class="work-item work-item--featured">
      <div class="work-item__media">
        <img
          src="https://github.com/user-attachments/assets/9b54a466-cdfe-4457-b91e-e56b125cf70d"
          alt="Overview of multimodal knowledge distillation for carotid MRI"
          loading="lazy"
        >
      </div>
      <div class="work-item__content">
        <h3>
          <a href="https://arxiv.org/abs/2509.11924">
            Enriched text-guided variational multimodal knowledge distillation network (VMD) for automated diagnosis of plaque vulnerability in 3D carotid artery MRI
          </a>
        </h3>
        <p class="work-meta">arXiv 2025</p>
        <p class="work-authors"><strong>Bo Cao</strong>, F. Yu, M. Feng, S. Zhang, X. Meng, Y. Zhang, Z. Qian, J. Lu</p>
        <p class="work-summary">
          Clinical reports provide privileged semantic guidance to an image-only
          model for automated assessment of plaque vulnerability in 3D carotid MRI.
        </p>
      </div>
    </article>

    <article class="work-item">
      <div class="work-item__content">
        <h3>
          <a href="https://papers.miccai.org/miccai-2026/0459-Paper2578.html">Hierarchical Cross-Modal Fusion with Modality-Specific Training Paradigms for High-Precision Non-Invasive Aging Assessment</a>
        </h3>
        <p class="work-meta">MICCAI 2026</p>
        <p class="work-authors">Yihang Wu, Junnan Xu, Guocong Li, Shuaihan Huang, <strong>Bo Cao</strong>, Yiwen Zhang</p>
      </div>
    </article>

    <article class="work-item">
      <div class="work-item__content">
        <h3>
          <a href="https://www.ajnr.org/content/47/5/1212">
            Deep Learning Radiomics Signature from Multicontrast MRI for Automated Identification of Symptomatic Carotid Plaques: A Multicenter Study
          </a>
        </h3>
        <p class="work-meta">American Journal of Neuroradiology, 2026</p>
        <p class="work-authors">Q. Gai<sup>†</sup>, J. Zhou<sup>†</sup>, Y. Zhang<sup>†</sup>, <strong>Bo Cao</strong>, F. Yu, M. Feng, J. Lu</p>
      </div>
    </article>

    <article class="work-item">
      <div class="work-item__content">
        <h3>
          <a href="https://adsmi-miccai.github.io/">
            Variational Multimodal Distillation for Diagnosing Plaque Vulnerability in Carotid 3D MRI
          </a>
        </h3>
        <p class="work-meta">MICCAI Workshop 2024</p>
        <p class="work-authors"><strong>Bo Cao</strong>, F. Yu, M. Feng, Z. Qian, J. Lu</p>
      </div>
    </article>
  </section>

  <section class="home-section" id="experience" aria-labelledby="experience-heading">
    <div class="section-heading">
      <h2 id="experience-heading">Experience</h2>
    </div>
    {% assign internships = site.data.resume | where: 'id', 'internships' | first %}
    {% for internship in internships.items %}
      <article class="experience-item">
        <h3>{{ internship.home.company }} <span>{{ internship.home.role }}</span></h3>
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
