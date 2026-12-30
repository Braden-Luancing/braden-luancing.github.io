---
title: "Planetarium Panic"
published: true   # draft: remove this line to publish (preview with `bundle exec jekyll serve --unpublished`)
featured: true    # true also shows it under Project Highlights on the Home page
date: 2016-10-31   # sorts the Projects page, newest first; a future date stays hidden
project_type: [game]   # game, software, or both (values from _data/project_types.yml)
status: complete   # in-development, complete, or on-hold (values from _data/project_statuses.yml)
excerpt: "Swiftly play minigames to defuse a bomb before the timer ends."
writeup: false   # uncomment to hide the "coming soon" note if you won't write a blog post
# Images go in assets/images/projects/<slug>/. Uncomment what you have.
header:
  teaser: /assets/images/games/planetarium-panic_logo.png   # card image
gallery:
  - url: /assets/images/games/planetarium-panic_title.PNG
    image_path: /assets/images/games/planetarium-panic_title.PNG
    alt: "Planetarium Panic Title Screen"
  - url: /assets/images/games/planetarium-panic_timer.PNG
    image_path: /assets/images/games/planetarium-panic_timer.PNG
    alt: "Planetarium Panic Timer Screen"
  - url: /assets/images/games/planetarium-panic_flappy_bomb.PNG
    image_path: /assets/images/games/planetarium-panic_flappy_bomb.PNG
    alt: "Planetarium Panic Flappy Bomb Minigame"
  - url: /assets/images/games/planetarium-panic_falling_bomb.PNG
    image_path: /assets/images/games/planetarium-panic_falling_bomb.PNG
    alt: "Planetarium Panic Bomb Catch Minigame"
  - url: /assets/images/games/planetarium-panic_memory.PNG
    image_path: /assets/images/games/planetarium-panic_memory.PNG
    alt: "Planetarium Panic Memory Sequence Minigame"
  - url: /assets/images/games/planetarium-panic_match.PNG
    image_path: /assets/images/games/planetarium-panic_match.PNG
    alt: "Planetarium Panic Card Memory Match Minigame"
---

Time is ticking as a bomb threatens to destroy your local planetarium, and only you can save the day by playing 4 (oddly bomb-themed) minigames to defuse it!

## My role

I was the main programmer, composer, and proposer of this idea for our development team. I made the code for 2 of the 4 minigames, as well as the main game managers and menus.

## Context

Planetarium Panic was created as part of a university course project specifically meant to be played on a planetarium projector pointed towards the ceiling. The timer and fuses were sent to a second display hooked up to the projector, and you had to solve puzzles on your computer screen in front of you. The idea was to make the player have to ignore the timer and urgency while trying to finish the games on their main display.

I worked alongside one artist and one programmer to build the game. Our artist specialized in vector art, and had never worked on a video game before. Our programmer was a year ahead of me, though he also hadn't worked on video games. We spent two months swiftly building out the game and art before debuting it to the whole class.

At one point, these projects, including our game, were displayed like an open art exhibit for anyone to come play and check out. Since we couldn't migrate the planetarium to a small art exhibition room, we simply used a second monitor. This also meant we had to be prepared for any random person to walk up, figure out, and play our game during this exhibition window.

## Design

The idea for the project first started with the decision to leverage the planetarium in some way. My professor at the time was conducting sonic research in the planetarium, and he was actively encouraging students in the class to make a project involving use of its projector. I knew I wanted to use the planetarium, but I didn't want to make something that was merely projected and you looked at the ceiling the whole time to play.

I arrived at the idea of using the projector as a second display, with most of the game's action taking place on the primary monitor. I wanted the user to have to look up on occasion but not necessarily watch the ceiling the whole time. I had the idea of placing a game timer and fuses on the ceiling, since those didn't have to be constantly monitored. This then led, naturally, to a game about defusing a bomb. Probably a poor choice for a public university space.

{% include image.html src="games/planetarium-panic_timer.PNG" alt="A briefcase bomb with a digital timer reading 01:27 and four colored fuses running out from it" caption="The timer and fuses, shown on the planetarium ceiling" size="small" %}

Next up was a core gameplay loop for defusing the bomb. I couldn't arrive at a singular game for the defusal; none of the ideas I conjured felt like they had the potential for a longer runtime while keeping things interesting. Thus I fell back on the classic narrative-frame-around-a-bunch-of-minigames approach. The idea was that there was a main defusal screen where you could choose which fuse you wanted to defuse.

This imposed some requirements for the minigames:
1. Minigames should be completable in a minute or less.
2. Minigames should be quickly and easily understood.

{% include image.html src="games/planetarium-panic_flappy_bomb.PNG" alt="A bomb flying between pipes, with a counter reading 3 of 10 obstacles dodged" caption="Flappy...Bomb?" size="medium" %}

Four minigames were hatched, split between reaction and memory type games. On the reaction side: a Flappy Bird-like, and a game about catching falling objects in a basket. On the memory side: the classic flip-and-match card pairs, and memorizing and recreating a sequence. The idea was that these would be easily recognizable upon first viewing, which matters when the player is timed and viewing the game for likely the first time. It also reduced development complexity on our end because the game was already known and we just had to recreate mechanics and adapt visuals.

{% include image.html src="games/planetarium-panic_memory.PNG" alt="A sequence of six bomb icons above five bomb buttons, with the message Incorrect Response" caption="Recreating a sequence from memory, unsuccessfully" size="medium" %}

I had the idea of making a frame of a television, with a strip along the bottom of the screen that would provide contextual updates about the game/minigame state. This typing text would let you know about your minigame progress so you know how close you are to completion. I'm pretty sure I adapted this idea from another game, but I struggle to remember what.

Ultimately the main game mode became beating these 4 minigames as fast as possible, which are likened to 'snipping' the fuses on the bomb and disabling it. Completion times would be recorded in an arcade-like high-score leaderboard. I thought this sort of leaderboard would lend itself well to the public art display period, since people would naturally feel compelled to get the fastest times and highest scores.

In the midst of development, I also had a separate idea of an alternative game mode. Rather than simply beating the minigames once and disabling the bomb, we added a 'survival mode' where the fuses kept continuously ticking down. Completing a minigame would temporarily roll back its fuse a certain amount of time, but never truly solve it. This would create a cycle of rotating between minigames and managing their fuse length for as long as possible. This was more of an afterthought, and I didn't really add any mechanics to support that beyond the fuses working differently.

## Development

The game was developed in Unity engine over the course of two months. Since we were all juggling work for other courses, this wasn't our sole time sink, so the true amount of man-hours was certainly less than two normal months would allow.

To prevent Thomas and me from stepping on each other's feet, we split up work on the minigames. I took over the development of the menus, game management (like the fuse tracking, timers), and two of the minigames; Thomas took over the remaining two games. I was more experienced with game development from solo projects than he was, so I was able to take on the greater load. I might have also worked a few too many extra hours on weekends and weeknights for this project...but that happens when you're making something you really enjoy.

We would basically make vague requests to our artist of assets that we'd need. Menu items, sprites, backgrounds - and she would throw it together in Adobe Illustrator as vector art that we'd grab .png exports of. Since she had no idea how to use Git (and we barely did, either), she would email me the art sources and I'd make the commits myself of the assets before integration.

I took it upon myself to compose some original music for the game as well. At this time, I was getting more into composing through my exploration of metal music writing. I grabbed a chiptune emulator VST and started cooking up some fun music to go along with the game.

I don't recall us having much of a crunch leading up to the end of this project. I think it finished on time and with decent success with all the features we wanted.

## Lessons Learned

This game was a lot of firsts for me. First time I had the opportunity to make a game for a university course (I hadn't even taken the game development course at my university yet). First time I've ever worked on a game with a team. First time I've ever used Unity engine. First time I've presented a game to strangers. It was a lot to learn and get used to but it all came together in the end pretty much how I envisioned.

That said, there's plenty of room for improvement on this in a lot of ways. 

The game needed more "juice" as they say now, which is something I never even considered back then. A lot of animations are lacking and there's not much spice or style to the way things move and react in the game. Unity didn't have built-in tween support at the time, and having the littlest animations for things would make the whole experience a lot better. However, I think if I did know about that requirement back then, I wouldn't have been able to finish the game in time. Too easy to get lost in those details, and I know I would have made that mistake back then when I was so new to development.

Implementation surely could have used more work. This boiled down to a lack of programming experience and Unity experience. I didn't really know how to best structure code, and I wasn't aware of the more common design patterns used to solve certain things. I also wasn't aware of most of the capabilities of Unity at the time. While these games were simple enough to not require a ton of tricks, development time and maintainability would surely have benefitted from having more experience. 

The idea to look back and forth between the main screen and secondary timer/fuse display was solid in theory I think, but the execution wasn't there. The main game mode was a rush to finish each game as fast as possible, so the player would be focused entirely on the main screen. There's no reason to ever glance up at the projected timer/fuses, since all that mattered was solving the games quickly. Survival mode had more incentive to monitor the fuses, since you needed to identify which fuses were lowest to choose the most urgent game to complete. But even then, all fuses ticked down at the same rate, so in theory as long as you were completing games within approximately the same amount of time, you could keep a standard rotation of games and never even glance at the fuses as you were certain the fuses were maintained and nowhere near causing a game over. 

If I had to make changes to this, I'd focus on adding more urgency/throwing wrenches into the user's game plan for survival mode. Fuses could tick at potentially different rates, possibly altering on completion of the game. Fuses might suddenly go into 'alert' mode, where a sound plays and now the fuse is ticking down significantly faster, moving up its priority. There could be modifiers or blockers to the user's current game, where, randomly, the game will scramble part of their game plan. E.g., for the memory sequence game, the order might be changed while the user is trying to solve it. These sorts of changes would have to be carefully implemented though to avoid frustrating the player while increasing urgency.

Another thing I'd consider, if I were to return to this game, is more minigame variety. Maybe not restricting them only to 2D games, and also adding an even greater variety of games that could be randomly selected to solve the bomb. I feel the game is very predictable and flat as is. It can be fun to try to master a specific set of games, like speedrunners do, but I think it'd be fun to have more to the game than this. I could see this becoming more of a party game with enough changes. 

Overall, I'm really happy with how this game came out as my first team project, first leadership experience, and first Unity game. It was a really exciting challenge that encouraged me to swiftly learn a ton of things in a short time, and it cemented how much I wanted to keep making games going forward.

<i>Link TBA. Need to just find the old executable first, if anything! Or perhaps, a sequel is in order...</i>

{% if page.gallery %}{% include gallery caption="Click an image to enlarge." %}{% endif %}
