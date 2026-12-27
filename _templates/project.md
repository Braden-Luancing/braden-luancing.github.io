---
title: "Project Title"
published: false   # draft: remove this line to publish (preview with `bundle exec jekyll serve --unpublished`)
featured: false    # true also shows it under Project Highlights on the Home page
date: 2026-01-31   # sorts the Projects page, newest first; a future date stays hidden
project_type: [game]   # game, software, or both (values from _data/project_types.yml)
status: in-development   # in-development, complete, or on-hold (values from _data/project_statuses.yml)
excerpt: "TODO: one or two sentence summary for the Projects card."
# writeup: false   # uncomment to hide the "coming soon" note if you won't write a blog post
# Images go in assets/images/projects/<slug>/. Uncomment what you have.
# header:
#   teaser: /assets/images/projects/my-project/cover.png   # card image, also shown at the top of the project page
#   teaser_alt: "Describe the image"   # optional, defaults to the title
# gallery:
#   - url: /assets/images/projects/my-project/shot-1.png
#     image_path: /assets/images/projects/my-project/shot-1.png
#     alt: "Describe the screenshot"
---

Intro: what it is, the pitch in a sentence or two.


My role: what you were responsible for on the project.


Context: jam, class, or personal project; team; timeframe; tools and engine.


{% comment %}
Break up long text with images (caption and size are optional; size is small or medium):
{% include image.html src="projects/my-project/shot-1.png" alt="Describe the image" caption="Optional caption" size="medium" %}
{% endcomment %}

What you built, what was hard, what you learned.


[Play on itch.io](https://bordinpls.itch.io/my-project){: .btn .btn--primary}

[View on GitLab](https://gitlab.com/BordinPls/my-project){: .btn .btn--primary}

{% if page.gallery %}{% include gallery caption="Click an image to enlarge." %}{% endif %}
