---
title: "Music"
permalink: /music/
classes: wide
author_profile: true
---

Bands and projects I write, record, and play for.

{% assign music_projects = site.music | sort: "order" %}
<div class="projects-grid">
  {% for p in music_projects %}
    {% include music-project-card.html project=p %}
  {% endfor %}
</div>

## Latest Releases

{% include release-list.html limit=5 %}
