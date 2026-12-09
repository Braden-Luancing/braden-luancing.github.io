---
title: "Projects"
layout: archive
permalink: /projects/
classes: wide
author_profile: true
---

<div class="project-filters" role="group" aria-label="Filter projects">
  <button type="button" class="btn btn--primary" data-filter="all" aria-pressed="true">All</button>
  {% for t in site.data.project_types %}
  <button type="button" class="btn btn--inverse" data-filter="{{ t.value }}" aria-pressed="false">{{ t.label }}</button>
  {% endfor %}
</div>

{% assign projects = site.projects | sort: "date" | reverse %}
<div class="projects-grid">
  {% for p in projects %}
    {% include project-card.html project=p %}
  {% endfor %}
</div>

<script src="{{ '/assets/js/project-filter.js' | relative_url }}" defer></script>
