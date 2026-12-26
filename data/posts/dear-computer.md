---
title: "Dear Computer"
slug: "dear-computer"
publishedAt: "2026-12-24"
status: "published"
description: "They showed us the mouse in 1968, and in 2022 we all went back to typing. Every AI product defaults to being a chat, even though there are more efficient ways to show what you mean at a much higher resolution."
---

They showed us the mouse in 1968, and in 2022 we all went back to typing.

Every AI product defaults to being a chat, even though there are more efficient ways to show what you mean at a much higher resolution.

In 1985, [Playboy asked Steve Jobs](https://archive.org/details/jobs-playboy/page/n1/mode/2up): *"Why the mouse?"*

<media src="/posts/dear-computer/jobs-quote.webp" size="1184x666" alt="Two clippings from Playboy’s 1985 interview with Steve Jobs. In the text, Playboy asks: Why the mouse? Jobs answers: If I want to tell you there is a spot on your shirt, I’m not going to do it linguistically: “There’s a spot on your shirt 14 centimeters down from the collar and three centimeters to the left of your button.” If you have a spot, “There!” (he points), I’ll point to it. Next to it is a black-and-white photo of a young Jobs in a bow tie and suspenders, by Baron Wolman."></media>

And here we are, 41 years later, sending + reading walls of text back and forth to agents, attempting to *linguistically* describe how to fix slides, edit images, center divs, do research, and create what we want.

For most of the mouse’s life, the computer knew exactly where you were pointing and had no idea what you meant, so a click did whatever the button under it did à la CRUD.

<media src="/posts/dear-computer/table-for-two.mp4" size="1080x1080" dark="true" alt="A small label says: Maps, Sturehof. It grows into a message box, and the message is: table for two at 8? The box opens into a small chat, where Grok Bot answers: Booked for 8, by the window. Then it’s the label again."></media>

Then, with AI, computers learned to read, and everybody went back to typing. It made sense; words scale and *work* for describing almost anything, and if it isn’t clear what you mean, the computer can ask. 

So AI *became a chat*, and since then it’s been verbose prompts and messages back and forth: what, how, where, why, a bit more, make no mistakes, no, less, stop.

Long prompts written to make up for agents who (most of the time) can’t see what you see, and don't know what you know.

<media src="/posts/dear-computer/letter.webp" size="1184x666" dark="true" alt="A blue message bubble with a long letter to a computer in it, pulled together by a black pointer."></media>

An all in all inefficient way to frame instructions because a lot of (most?) things get lost in translation and are hard to explain with *just words*. 

Which leads us to where we are today, a meta where agents most of the time default and fill the gaps with average (global maximum) decisions, assumptions, and opinions defined by the model (aka slop).

> The bottleneck isn’t the models anymore, it’s the interface.
> — Ryo Lu

## Intent resolution

So now we have the opposite problem. The computer finally understands words, but has no idea where you’re pointing.

The gap between intent and output is where momentum dies. To describe what you want with *just words* is generally not surgical, precise, and efficient enough to create something great. 

Underspecification does not make agents fail; it makes them guess and drift away from *what you really want*.

Intent resolution is how precise and detailed an intent is defined, i.e. how accurately an agent can tell what you mean (from everything else you could have meant).

Basically, how little an agent has to guess and ask.

<media src="/posts/dear-computer/teapot-inter.webp" size="1184x666" dark="true" alt="Three gray shapes in a row, with “intent resolution” as the title and an arrow below them. Above “message”, there’s a cut stone with a few flat facets, and it could be anything. Above “+ context”, the facets have a rough spout and a handle, and you start to see a teapot. Above “+ point”, it’s smooth and shaded, with a lid, and it’s clearly a teapot."></media>

A prompt can be broken down into three parts: the message, the context, and the point. A chat box only asks for one (sometimes two) of them.

<media src="/posts/dear-computer/prompt-inter.webp" size="1184x666" dark="true" alt="Three tiles side by side, with “prompt” above all of them. Your message is empty, except for a “foo”. Your context has stripes, with “bar” in the middle and the blue Grok Bot in the corner. Your point has dots, with a “y” in the middle and the blue pointer in the corner."></media>

On its own, a short message is often underspecified, i.e. it fits a whole set of possible intents.

Context rules out the ones that don’t fit. It starts with what linguists call [common ground](https://web.stanford.edu/~clark/1990s/Clark.Brennan.91.pdf), i.e. everything you both know, and know that the other one knows. It’s why people who know each other well get away with terrible prompts. “Did she?” “Same place?” “The usual.” Between them, it’s a bit of an efficient hive mind.

The point settles the referent, i.e. which thing you mean. Words like “this” and “there” are [deictic](https://arxiv.org/abs/1912.06449), i.e. they’re only complete with a point.

Information theory measures what’s still open as [entropy](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf), i.e. the uncertainty about what you mean, in bits. Every bit of information halves the number of possible intents. The more of them are left, the more an agent has to sample (guess) or ask.

<media src="/posts/dear-computer/curve-inter.webp" size="1184x666" dark="true" alt="A curve that rises from left to right, with “intent resolution” on the vertical axis. The area below it has three layers: a low empty one for the message, a striped one for the context, and a dotted one for the point at the top. A scale next to it goes from vague at the bottom to precise at the top."></media>

Words alone can theoretically carry all of those bits, but then you have to type or voice it all out. A better model doesn’t fix that, without just converging to the norm, because what’s missing isn’t in the prompt.

It takes both context and a point to resolve the ambiguity. With only context, it’s open which thing you mean, and with only a point, it’s open what you want with it.

High intent resolution shrinks the distance between what you *see, mean, and want* to what the agent understands and creates.

<media src="/posts/dear-computer/cloth-inter.mp4" size="1184x666" dark="true" alt="A sheet drawn with thin lines, with point along one side, context along the other, and intent resolution as its height. It rises to one high corner, where both are complete. Small gray shapes cover it: rough cut stones at the low corner, and clearer teapots the higher they are. The blue pointer and the blue Grok Bot travel over the sheet, and a scale from vague to precise follows how high they are."></media>

## In practice

So far, agents have been locked into windows and chat boxes, while the work + output most of the time was happening somewhere else.

Every AI product defaults to just being a chat convo, despite there being interaction models that can transfer intent at much higher resolution.

<media src="/posts/dear-computer/bot-and-cursor.mp4" size="1080x1080" dark="true" alt="A round blue bot flies over to a black pointer and stays next to it, and the pointer turns blue. Then the bot flies back, and the pointer turns black again."></media>

Having the thing you are working on in front of both of you is called [physical co-presence](https://web.stanford.edu/~clark/1980s/Clark,%20H.H.%20_%20Marshall,%20C.%20_Definite%20reference%20and%20mutual%20knowledge_%201981.pdf), and it’s the strongest evidence of common ground that people have. 

On a computer, the closest you get to that is the cursor, so that’s where the agent should be.

> The harder something is to describe, the more helpful it is to just point at it.
> — Benji Taylor

## The ambient agent

With your full agent context available anywhere, you can put agents to work with short prompts from where you are without switching apps.

Press ⌥ + Space, point at anything on your screen, and say what you want while staying in flow. 

<media src="/posts/dear-computer/boating-party.mp4" size="1080x1080" dark="true" alt="Renoir’s painting Luncheon of the Boating Party, with a crowd around a table. A pointer with the blue Grok Bot next to it is on a woman in a flowered hat, and a small label says: Preview, Person. After a click, the label grows into a message box, and the message is: Who? The box opens into a small chat above her, where Grok Bot answers: Aline Charigot, who later married Renoir. She’s also in the print in your hallway. Then the chat folds away, and it’s the label again."></media>

It’s available as a layer on top of your existing apps and workflows; meeting you where you are, seeing what you see.

<media src="/posts/dear-computer/song.mp4" size="1080x1080" dark="true" alt="The cover of Måndagsbarn by Veronica Maggio is selected in Apple Music, and the message typed next to it is: Who sent me this? The message box opens into a small chat, where Grok Bot answers: Ryo, in January. He asked what it means."></media>

So instead of Temu versions of every app inside the chat, the agent comes closer, as an overlay to the apps you already love. You have all of your agents at your cursor, and can kick off several of them without having to context switch.

<media src="/posts/dear-computer/map.mp4" size="1080x1080" dark="true" alt="A map of Stockholm. The pointer draws a box around five restaurants on Södermalm, and the message is: Dinner for four in here? The message box opens into a small chat, where Grok Bot answers: Gullregn has a table outside at 7:30. Shall I book it? Then the pointer goes to Gullregn on the map, and its card opens, with a photo of the tables outside."></media>

The element selection comes from the native AX tree (the same layer screen readers and e.g. VoiceOver uses), so the agent knows what you’re pointing at + can see it just like you do.

<media src="/posts/dear-computer/melon.mp4" size="1080x1080" dark="true" alt="A watermelon with a blue cap on it, next to a basketball in a glass bowl. The pointer selects the watermelon and then the basketball, and the message is: Swap these. The message box opens into a small chat, and the two trade places: the basketball gets the cap, and the watermelon lands in the bowl. Grok Bot answers: Done. Then they trade back."></media>

Pointing then works as a key to the rest of the context. An agent with access to your mail, chats, docs, and code can look up everything that’s known about it, so none of that has to be typed.

<media src="/posts/dear-computer/floor-plan.mp4" size="1080x1080" dark="true" alt="In a Slack channel called new-studio, Samantha asks if someone can bring the floor plan. Her message is selected, and the message to Grok Bot is: Send it to her. The message box folds away, and then there’s a new message from Erik Nilsson in the channel: here’s the floor plan."></media>

Not having to point with words makes intents cheaper to express. Words are still needed, for what should happen and why. But messages get a lot shorter when they don’t have to explain where the subject is.

<media src="/posts/dear-computer/three-paintings.mp4" size="1080x1080" dark="true" alt="Six framed paintings by Hilma af Klint in two rows. The pointer selects three of them one after the other, starting with the blue one, and its small label says: Photos, Childhood, No. 2. The message is: These above the sofa? The message box opens into a small chat, where Grok Bot answers: Yes, with blue on the left."></media>

It goes the other way, too. From inside a chat box, a response usually can’t point at anything, so it starts with directions to something you’re already looking at (or a copy of it). Next to the thing itself, the answer can just be the answer.

<media src="/posts/dear-computer/calendar.mp4" size="1080x1080" dark="true" alt="The pointer stops on “Jam with Emerson” in a calendar, and the message typed next to it is: Export + share my latest demos. The message box folds back into Grok Bot, and the pointer goes straight on to “Drinks with Ryo”, with the message: Let’s go somewhere new."></media>

Not having to *verbally point* makes intents cheaper to express. Words are still needed, for what should happen and why. But messages get a lot shorter when they don't have to explain *where* the subject is.

<media src="/posts/dear-computer/lamp.mp4" size="1080x1080" dark="true" alt="A pointer with the blue Grok Bot next to it is on a rose PH 5 lamp by Louis Poulsen, and a small label says: Safari, PH 5. After a click, the label grows into a message box, and the message is: Right for my table? The box opens into a small chat over the lamp, where Grok Bot answers: Yes. It’s 50 cm wide, and your table is 120. Then it’s the label again."></media>

With your full agent context available anywhere, you can put agents to work with short prompts from where you are without switching apps.

<media src="/posts/dear-computer/code.mp4" size="1080x1080" dark="true" alt="A function called fixFooter is selected in some code. The comment above it says: Don’t touch. Nobody knows why this works. In the message box, the bot is switched from Grok Bot to Codebase, and everything blue turns green. The message is: Does anyone still need this? The box opens into a small chat, where Codebase answers: Nobody. The last page that used it came down in March."></media>

## Still early

> We made painting feel like typing, but we should have made typing feel like painting.
> — Amelia Wattenberger

For decades, we had the point without the words. Since 2022, we've had the words without the point.

The era of exclusively writing + reading long chat messages to give and receive context is coming to an end. What's in front of us changes all the time, so it makes more and more sense to point agents to the same things and let the context on the screen fill in the rest.

The more agents can do on their own, the more human agency comes down to surgical precision. What to make, what great looks like, and which detail is off are still your calls, and they should reach the output exactly as you meant them (with world class tools to do so).

We're still early, and none of this is meant as a final answer. A lot (if not most) of it will change as we keep building and learn from how people use it.

At SpaceXSI, we train the models, build the inference, and design the products all the way down to the cursor.

If this sounds exciting, we'd love to [hear from you](https://spacex.com/careers).

<media src="/posts/dear-computer/logo.mp4" size="1080x1080" dark="true" alt="The Cursor logo, a pointer inside a box. The box grows until it fills the whole picture and only the pointer is left, and then it closes around the pointer again.">The views here are my own.</media>
