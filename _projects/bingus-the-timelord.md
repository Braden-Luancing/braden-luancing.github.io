---
title: "Bingus the Timelord"
published: true   # draft: remove this line to publish (preview with `bundle exec jekyll serve --unpublished`)
featured: true
date: 2026-07-26
writeup: false   # hide "Blog post coming soon" here. Blog posts link to this page with `project: <this file name>`
project_type: [game]
status: complete   # in-development, complete, or on-hold (values from _data/project_statuses.yml)
excerpt: "Game Jam entry about using timing to defeat foes."
header:
  teaser: /assets/images/games/bingus-1.png
gallery:
  - url: /assets/images/games/bingus-1.png
    image_path: /assets/images/games/bingus-1.png
    alt: "Bingus the Timelord screenshot"
---

Bingus the Timelord finds his castle besieged by monstrous foes once again. Using his magical pocketwatch, Bingus blasts enemies away by clicking it when the hand falls within the correct region and color to harm his enemies.

## My role

I was composer and one of two programmers on this game.

## Context

Bingus the Timelord (Bingus, for short) was conceived as part of the Game Maker's Toolkit (GMTK) Game Jam of 2026 with the theme "Count Down". The jam took place over 96 hours from theme reveal to time's up. Our team was composed of myself, another programmer, two artists, and one game designer.

Bingus was the second game jam entry ever for myself and two of our team members. For our other members, it was their first jam (and for one of them [my partner!], it was their first time ever working on a game in an engine). We are far from professionals, just friends from different backgrounds making a game together, but everyone brought great enthusiasm and spirit.

## Design

We approached the theme "Countdown" from a number of different angles. Eventually we felt really strongly about the idea of using a pocketwatch as a combat mechanic. We wanted to stop it at specific times to damage enemies, and the idea of multicolored regions that were placed on the watch fell into place. 

We made some specific choices about how to use the stop-on-the-regions mechanics to keep things interesting. We realized early that placing regions that are equally valid around the pocketwatch would get stale quickly. To solve this, we added multiple colors to the regions, and matched those regions to enemy health "colors" in their health sequence (life bar). As you're battling an enemy, this caused a moving target of where you're trying to trigger the watch. 

We deliberately made the enemy health bars and pocketwatch regions deterministic. For one, this would reduce implementation complexity and testing for our short turnaround time. But secondarily, it allowed our game designer to make conscious decisions about difficulty and create interesting encounters. For example, making the last hit point of an enemy correspond to a minute sliver of a region for tension's sake. While this would technically reduce the replayability of the game, we figured most people would be playing this game one and done anyway, and making their first experience memorable with certainty was crucial.  

One of our artists was interested in learning 3D modeling, so we decided to use 3D for the world space. However, we didn't have time to make 3D enemy models, so we went with 2D sprites projected in 3D environment.

## Development

Development took place in the Godot engine, since it was easy to get to the rest of the team and most of us already had experience with it. 

Now that I had some more experience under my belt with Godot, I was more confident about leaning into data-driven design within Godot's architecture. I set up the regions of the pocketwatch and the enemy health to be easily edited and data driven in one single section of the inspector. While the field editing of the pocketwatch regions could have been more user friendly and intuitive, my partner, who had neither worked in a game engine before nor done any game design, was able to swiftly learn how to design encounters and put together our game's entire list of monster encounters on her own.  

Music was composed in Reaper using a few libraries I've collected for various beats and sounds. I pretty hastily put the music together, but it turned out as a simple and enjoyable loop.

We submitted the game truly at the very last second. One thing we failed to include was some extra voice lines that our artist recorded for Bingus, which surely would have enhanced the comedy of the game. 

## Lessons learned

One huge lesson we learned was always export to HTML for game jams. We believe this deeply increased the chances of someone playing your game in a jam due to convenience. After all, even we were reluctant to try out an entry in the jam if we had to download an executable due to the extra steps (and safety concerns) of doing so. It was too late for us to change our export target by the time we realized this, but now we know going forward. [The page was later updated to se the HTML export.]

I think Bingus the Timelord could actually be really fun and interesting given more development time. There's a lot more we could do with the mechanics and complexity of the game, so I'd like to revisit it in the future.

[Play on itch.io](https://bordinpls.itch.io/bingus-the-timelord){: .btn .btn--primary}

## Screenshots

{% include gallery caption="Click an image to enlarge." %}
