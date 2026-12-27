---
title: "Kutztown University Game"
published: true   # draft: remove this line to publish (preview with `bundle exec jekyll serve --unpublished`)
featured: true
date: 2019-12-15
# writeup: false   # hide "Blog post coming soon" here. Blog posts link to this page with `project: <this file name>`
project_type: [game]
status: complete   # in-development, complete, or on-hold (values from _data/project_statuses.yml)
excerpt: "A virtual recreation and tour of the Kutztown University student experience."
header:
   teaser: /assets/images/games/ku-game_logo.jpg
gallery:
  - url: /assets/images/games/ku-game_new_title.PNG
    image_path: /assets/images/games/ku-game_new_title.PNG
    alt: "Title screen with the main menu, a welcome note, and credits"
  - url: /assets/images/games/ku-game_avalanche.PNG
    image_path: /assets/images/games/ku-game_avalanche.PNG
    alt: "Avalanche, the golden bear mascot, welcoming the player to the game"
  - url: /assets/images/games/ku-game_conversation.PNG
    image_path: /assets/images/games/ku-game_conversation.PNG
    alt: "Choosing a dialogue option while talking to a guide"
  - url: /assets/images/games/ku-game_outside.jpg
    image_path: /assets/images/games/ku-game_outside.jpg
    alt: "Overhead view of the front entrance of Old Main and its gardens"
  - url: /assets/images/games/ku-game_outside_low_angle.PNG
    image_path: /assets/images/games/ku-game_outside_low_angle.PNG
    alt: "Low-angle view of the front of Old Main"
  - url: /assets/images/games/ku-game_old_main.PNG
    image_path: /assets/images/games/ku-game_old_main.PNG
    alt: "Inside Old Main, with the in-game phone showing the time"
  - url: /assets/images/games/ku-game_logo.jpg
    image_path: /assets/images/games/ku-game_logo.jpg
    alt: "Kutztown University: The Game logo"
---

Kutztown University: The Game was a 4 year student-led effort to recreate Kutztown University and its student experience as a video game. With stylized recreations of its campus buildings and award-winning landscaping, the KU Game provided a safe and colorful way for prospective and current students to get a feel for the campus. Student guides are scattered around the campus, ready to answer questions about the university and its programs, or share some student insider tips.

While the KU Game never came to full fruition, it was the longest project I've ever contributed to, and it stands as the summary of my education and goals as a game developer.

## My role

I was the creator, lead programmer, game designer, 3D model artist, level artist, and pseudo-director for the KU Game.

## Context

The KU Game is a pretty loaded topic for me. What started as a 2D game prototype of an idea hatched through side conversations with professors later blossomed into a 3D project that had me recruiting students, flying drones to recreate buildings, tracing the university in satellite images, and performing presentations in front of high schools and the Kutztown University board of trustees. It was a wild experience that I'll do a much longer formal writeup on in the future.

{% include image.html src="games/old-ku-game_outside.png" alt="Isometric pixel art campus with colorful cone-shaped students, a brick building, and a class schedule for Intro to Ethics" caption="The original 2D prototype, complete with a class schedule to keep" size="medium" %}

The goal was to recreate the student experience in a gamified, stylized way - made by students, for students. The intent was to rally the different majors, especially computer science, around a large student-made project that would both advertise the university's proficiency in educating its students while also providing new and current students an educational (or at the very least, fun) experience running around a recreation of their university. This project would be continually maintained and upgraded with new content, giving new students opportunities to learn from an existing codebase and game and leave their mark on it.

## Design

The final version of the project landed on a bird's eye view 3D exploration game. Players could wander a low-poly campus that is more-or-less to scale with the actual university, complete with recreations of the university's iconic buildings.

{% include image.html src="games/ku-game_outside.jpg" alt="Bird's eye view of the columned entrance to Old Main, with low-poly gardens and guides standing along the walkways" caption="The front of Old Main from above, with guides waiting to chat" size="medium" %}

As players wander the campus, they will find guides that they can converse with. Guides offer information about the university and its programs in a RPG-like conversation tree.

{% include image.html src="games/ku-game_conversation.PNG" alt="The player facing a guide outside Old Main, with a list of dialogue options to choose from" caption="Choosing a response while talking to a guide" size="medium" %}

Players may enter the university's buildings and explore its halls.

{% include image.html src="games/ku-game_old_main.PNG" alt="Cutaway view of a room inside Old Main with wooden tables, stone floors, and an in-game phone showing the time" caption="Inside Old Main" size="medium" %}

One of the last features was a unique minigame that was representative of the different majors. For computer science, the minigame was like an old dungeon crawler. To navigate the dungeon, you had to build instructions step-by-step, similar to programming. 

## Development

The game was developed in Unity engine, primarily by me.

Music was composed by a music student, and some of the 2D art in the game created by an art student.

Development took place over 4 years over multiple iterations, initially created as a 2D game then progressively morphing into the final 3D version. I used multiple courses as excuses to continually contribute features to the game. At times it enabled me to bring in students and friends to help add additional features and resolve bugs. 

Modeling the university was a multi-faceted challenge. I took a number of reference photos and videos of every place of the exterior of the university that I could. I also took drone photos and videos to see rooftops and other parts of the buildings more clearly. I would then pull up satellite images of the campus, trace each segment of the outlines of the buildings to get their length, and recreate the buildings in Sketchup to their approximated dimensions. I would then sculpt and texture details onto the buildings using my previous reference photos and videos to recreate the buildings as best as I could. The result was a number of models that felt like they were realistic, albeit very approximated and stylized.

{% include image.html src="games/ku-game_outside_low_angle.PNG" alt="Low-angle view of Old Main's brick facade, arched windows, and columned entrance" caption="The finished model of Old Main" size="medium" %}

## What I learned

The project was a deeply educational experience in such a huge variety of areas for me. A significant amount of this project was learning-as-I-went. If I had an idea or feature that I wanted, it was up to me and me alone to figure out how to make it happen and execute it.

Again, I'll save the bulk of this for a writeup because it truly was a journey.

<!-- TODO: add a play link once there is one -->

{% include gallery caption="Click an image to enlarge." %}
