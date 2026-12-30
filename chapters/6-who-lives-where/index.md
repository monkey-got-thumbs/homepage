<!-- Markdown version of https://monkey-got-thumbs.com/chapters/6-who-lives-where/ — generated from the HTML page; the HTML is canonical. -->

Book: Monkey Got Thumbs (https://monkey-got-thumbs.com/contents/)

> Experts with AI build explorables at the core, journeymen with agents build presentations at the edge, and laypeople with AI build signposts in the penumbra.

[Part II · The bubble](https://monkey-got-thumbs.com/contents/#part-2)

# Chapter 6: Who lives where

Experts, journeymen and laypeople, each with AI

## What this chapter claims

Who builds what with AI depends on where the builder stands in a [context bubble](https://monkey-got-thumbs.com/glossary/#context-bubble). An expert with AI, at the [core](https://monkey-got-thumbs.com/glossary/#core), is best placed to build an [explorable](https://monkey-got-thumbs.com/glossary/#explorable): an argument backed by a model that readers can push on, which is what Bret Victor says he meant by the term. A journeyman with an [agent](https://monkey-got-thumbs.com/glossary/#agent), at the [edge](https://monkey-got-thumbs.com/glossary/#edge), builds [presentations](https://monkey-got-thumbs.com/glossary/#presentation). On the way inward a presentation becomes an explorable, at the point where a reader can ask a question its author did not choose, and because information is not scarce there can be many of either. A layperson with AI, in the [penumbra](https://monkey-got-thumbs.com/glossary/#penumbra), builds infographics that work as [signposts](https://monkey-got-thumbs.com/glossary/#signpost), and these reach the most people. AI makes the legwork cheap (some early Distill articles took over 50 hours of editor help each). It does not supply judgement or shared interests. Everyone is an [expert after the fact](https://monkey-got-thumbs.com/glossary/#expert-after-the-fact), value stays subjective, and agents now read all three layers at once.

## In this chapter

1. [One afternoon, three builders](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#one-afternoon-three-builders)Arthur checks a model, Priya gets forty slides in four minutes, and Kiri asks her phone why nobody can say how long.
2. [The expert at the core](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-expert-at-the-core)An expert with AI is best placed to build an explorable, because only someone at the core knows the model, the definitions, the bet and the check.
3. [The journeyman at the edge](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-journeyman-at-the-edge)A journeyman with an agent builds presentations, many of them, because information is plentiful. Bet on one person with AI against a team.
4. [When a deck becomes an explorable](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#when-a-deck-becomes-an-explorable)One queue at five stops: a presentation becomes an explorable when the reader can ask a question the author didn’t choose. Explorable.
5. [The layperson in the penumbra](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-layperson-in-the-penumbra)A layperson with AI builds a signpost that points at the core, and it reaches more people than anything else built that day.
6. [The legwork priced](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-legwork-priced)What explanation used to cost, from Distill’s editor-hours to Licklider’s 85 per cent, and what AI does and doesn’t change. Bet.
7. [Everyone is an expert after the fact](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#everyone-an-expert-after-the-fact)Each builder is an expert after the fact in someone else’s field; who lives where is a fact about a person in a bubble.
8. [Value stays subjective](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#value-stays-subjective)AI makes every builder more powerful and leaves each wanting something different.
9. [Agents live everywhere](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#agents-live-everywhere)Agents read the sign, the deck and the model at once, and can drift between their contexts without noticing.
10. [The sign goes up](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-sign-goes-up)Ruth reads Kiri’s sign in six seconds and makes two corrections, and the sign goes on the waiting-room wall.
11. [Notes](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#notes)Sources for every claim, with links.

*Main entrance · 1:40 p.m. · Week 5*

## One afternoon, three builders

Last week Hora, the AI companion on your phone and laptop, told you that you had been standing in three [context bubbles](https://monkey-got-thumbs.com/glossary/#context-bubble) at once: a formula, the sign-off desk’s own data, and the stories told in the lift. Seen from the formula, the other two lie at its edge and in its penumbra. This Thursday afternoon you walk through all three, one after another, and in each of them somebody is building something with a machine.

Arthur Penhaligon, the retired telephone engineer who volunteers at the main entrance desk, finishes his shift at two. By twenty to, the desk is tidy to his standard: the visitors’ book squared to the edge, the wrapped mints in their bowl, the laminated map of the hospital turned to face the door instead of him. Beside the map lies the book he has lent only once, to you, cloth-bound and green, its corners worn round by thumbs.

“Traffic tables,” he says, before you can ask. “Erlang’s. They gave me this the week I started at the exchange. I was sixteen.” He opens it at a page of small, dense columns. “Nobody at the exchange worked out Erlang’s formula. You took the traffic in the busy hour, ran your finger across to the grade of service you wanted, and the book told you how many lines to put in. The book knew. We knew how to read the book.” He turns a page. “And you never ran a small group of lines near full. Run one full in the busy hour and people get the engaged tone all evening and ring the operator to complain about you. You kept some lines idle. Idle lines were what you paid so that the busy ones worked.”

You open your laptop on the desk and wake Hora. Arthur asked for this on Tuesday, and he has refused, politely, to type. He dictates, the way he must once have dictated work orders, one clause at a time.

“Tell it this. One server: your doctor at the sign-off desk. Discharges arrive at random. A sign-off takes an hour on average and varies the way such things vary. I want the average wait against how busy the server is, from half busy up to ninety-eight in a hundred. A table first. Pictures later, if at all.”

Hora reads it back as a list, because that is what Hora does with a request it means to get right. “One server. Random arrivals. Sign-off times exponential, mean one hour. First come, first served. Output: the average wait at 50, 80, 90, 95 and 98 per cent busy. Correct?”

“Correct.”

The table arrives in eleven seconds: 2 hours, 5, 10, 20, 50. Arthur runs his eye down it and stops at the third row with a small noise in his throat, the noise of a man who has found a wire on the wrong terminal.

“No.” He takes a pencil from his breast pocket and works on the back of a visitor leaflet. “Point nine over point one. Nine. Your machine says ten.”

“You’re right,” Hora says. “I gave the time until a sign-off is finished. You asked for the wait before it starts. They differ by exactly one hour, the sign-off itself. Corrected: 1, 4, 9, 19 and 49 hours. I should have asked which wait you meant.”

“Always ask which wait.” Arthur taps the leaflet with the pencil. “Half the arguments I had at the exchange were two men with two different waits, both right. Now simulate it. A hundred thousand discharges. I want to see the dice agree with the formula.”

“Seed seven,” Hora says, “so you can run it again and get the same dice.” Four seconds. The simulated averages come back as 1.0, 3.9, 8.7, 19.1 and 48.0 hours, against the formula’s 1, 4, 9, 19 and 49.

Arthur reads them twice. “Close enough to trust. Far enough to be honest.” He closes the green book and squares it beside the visitors’ book. “That’s the core. Everything else is decoration until it agrees with that.”

Tomasz Wójcik, the porter, holds the lift for you on the way up to bed management, his trolley folded against the back wall. “Tomorrow’s Friday,” he says, as he says to everyone on a Thursday. “Nobody goes home on a Friday.”

*Bed management · 3:05 p.m.*

Priya Nair is the hospital’s bed manager, and her office used to be a storeroom. It has three monitors and one window, and the window faces a wall. A whiteboard runs the length of the room, ruled into wards and beds in Priya’s small capitals; someone has drawn a cat in the corner of Ward 4, and nobody has rubbed it out. On the middle monitor an agent is writing a board pack: the papers for the next meeting of the hospital board.

“Watch,” she says, and pastes her prompt in again so you can see it.

```
Attached: bed census weeks 1–5, discharges by day,
ED four-hour waits, sign-off log.
Draft the board pack on patient flow for the meeting
in four weeks. 40 slides, our template. Executive
summary first, appendix last. The board likes
everything in.
```

Three minutes and fifty seconds later there are forty slides. A title slide with a stock photograph of a nurse smiling at a tablet. An executive summary with six bullets. Bed occupancy by week. Emergency department waits by hour. Length of stay by specialty. Discharges by weekday, with Fridays low, so Tomasz is partly right. Workforce. Risks. Recommendations. An appendix of tables set so small that they read as texture.

Priya scrolls fast, the way people read their own handwriting. She deletes the photograph without comment. On slide 17 she stops.

“‘National average length of stay, 4.2 days.’” She reads it aloud, flatly. “Where did that come from?”

The agent answers in the side panel: *The figure is illustrative. I could not find a source for it in the attached files.*

“Then it isn’t a figure.” She deletes the slide. “It does that sometimes. Fills a gap with a number that looks right. You learn to look for it, like a typo in your own name.”

She keeps the occupancy charts, which are right, and the weekday chart, which is right and would have cost her a morning. The deck scrolls on past slide 31, a list of operational risks, too fast for you to read, because her phone is ringing. When she comes back she types two more lines: a twelve-slide version for the clinical leads, broken down by specialty, and the quarterly return in the ministry’s template. Eleven minutes later there are three decks in the hospital that weren’t there at lunch.

“There’s no shortage of information in this building,” she says. “There’s a shortage of people with time to read it. The board gets forty slides because the board likes forty slides. Helen will read four.” Helen Marsh is the chief executive, and the ministry letter she passed on asks for senior clinicians’ time to be “95% productively utilised”. Priya rubs her eyes. “And somebody will ask what happens if we hit the ninety-five per cent, and I’ve got a slide that says *waits may increase*.”

“Will they?”

“Increase? Obviously.” She looks at you over the middle monitor. “By how much is the bit I haven’t got.”

*Ward 7 waiting room · 4:40 p.m.*

The family waiting room on Ward 7 has eight chairs, a television showing a cookery programme with the sound off, a fish tank with one fish in it, and a vending machine that hums when you stand too near. There is a poster about handwashing and a rack of leaflets nobody has disturbed since it was filled.

Kiri Halloran is in the corner chair with her knees up and her school bag at her feet, typing with both thumbs faster than you can talk. She is sixteen. Her grandmother is in Bed 12, through the double doors. Mrs Halloran was ready to go home on the Monday of your first week, and has been ready, not ready and ready again since. Two drafts were sent back for correction. A home visit found she couldn’t manage her own stairs. Every time the plan for her carers changes there is a new draft, with a new place at the back of the queue.

“You’re the flow person,” Kiri says, without looking up. Ruth Okafor, the charge nurse, must have pointed you out.

“I am.”

“Then you can tell me how long.” She turns the phone round. She has asked her AI *why can’t anyone at this hospital tell me how long until my gran can go home*, and the answer runs to three screens. *Many factors can affect the timing of a hospital discharge. These may include clinical assessments, review of medicines, transport, and arrangements for care at home.* It closes by suggesting that she speak to the ward staff.

“I speak to the ward staff every day,” Kiri says. “They say soon. It’s not their fault. Gran’s not even in the sign-off column any more. She’s waiting for carers, and nobody knows how long carers take.” She flicks back to the top. “Three screens of *it depends*.”

Then she does something you didn’t expect. She opens her photos and shows you the ward board, taken this afternoon through the glass in the double doors: the column you added in your second week, WAITING FOR SIGN-OFF, and beside it, in Ruth’s square capitals, a 9.

She types again, slower:

```
board says 9 waiting for sign off. one doctor signs
them. about an hour each. how long for the last one
```

The answer comes back in two lines. *About nine hours, if they are signed one at a time in order and nobody is added ahead of them. Longer if some sign-offs take more than an hour.*

Kiri reads it twice. “Nine names, nine hours?”

“Roughly,” you say. “On average.”

“Then why doesn’t anyone just put that on the wall?”

You haven’t got an answer. Hora, in your pocket, says nothing, which you have learned is its way of agreeing with a question.

Kiri is already typing again: *make a poster for the waiting room that explains this so people stop asking the nurses.*

Walking back along the corridor, you count what has been built in Port Hallam since lunch. On your laptop, a model of one desk that agrees with its own dice. In Priya’s office, three decks. In the waiting room, a poster that doesn’t exist yet. One [queue](https://monkey-got-thumbs.com/glossary/#queue), three builders, each with a machine, each standing in a different part of queueing’s bubble. You wonder which of the three anyone will actually see.

---

**Bet 6.1**

Over the four weeks until the board meeting, which of the afternoon’s three artefacts will the most people at Port Hallam actually see?

Arthur’s model is headed for the board meeting. Priya’s decks go to the board, the clinical leads and the ministry. Kiri’s poster, if she finishes it, goes on the waiting-room wall on Ward 7.

- Arthur’s model
- Priya’s decks
- Kiri’s poster (the answer)

**What happened:**

Kiri’s poster, and not by a little. You can count its readers without standing at the door with a clicker, because [Little’s law](https://monkey-got-thumbs.com/glossary/#littles-law), which [Chapter 3 calls the gravity of queues](https://monkey-got-thumbs.com/chapters/3-gravity/#littles-law), links how many people are in a place, how fast they arrive and how long they stay.[^1] Ward 7 has 28 beds and stays full. If the average stay is 5 days, patients pass through at 28 ÷ 5 = 5.6 a day: about 39 a week, about 157 in the four weeks before the board meets. Nearly every one of them has someone who sits in the waiting room and reads its walls.

The board is about a dozen people. The clinical leads are a few dozen more, and the ministry return goes to an inbox. Arthur’s model will be seen in one room. The further out in the bubble an artefact sits, the more people it reaches, which is why the sign at the outside has to be right. [Chapter 7 opens with what the sign does](https://monkey-got-thumbs.com/chapters/7-signposts/#the-sign-in-the-waiting-room).

---

## The expert at the core

An expert working with AI at the core of a context bubble is the person best placed to build an explorable, a model on a page that anyone can push on and get the same answer from. The expert brings what only the core holds: the minimal model, the right definition of each number, the misconception worth betting against, and a check that shows the model is right. The AI brings the legwork that used to need a programmer, a designer and a week.

The core of a context bubble, in [Chapter 5’s account of the core](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-core), is strict: a = 1, one reading. Queueing’s core fits on the back of a visitor leaflet. For one server with random arrivals and variable job times, the average wait before service starts is ρ/(1 − ρ) times the average job, where ρ is the server’s [utilisation](https://monkey-got-thumbs.com/glossary/#utilisation), the share of time it is busy.[^2] With a one-hour sign-off that gives 1 hour at 50% busy, 4 at 80%, 9 at 90%, 19 at 95% and 49 at 98%. Arthur learned the result as a table in a green book long before he met it as a formula, and from either he can tell you where it stops being true.

Herbert Clark, studying how people share a language, noticed in 1996 that the expertise a community holds in common is graded. Some of it is “central”, assumed in every member, and some “only peripheral”. Clark’s communities are defined by “a shared expertise that other communities lack”: ophthalmologists, philatelists, New Zealanders.[^3] The book’s context bubble turns his grading into geography. Experts live at the core, where statements have one reading. Journeymen work the edge, where the same statements come with conditions. Laypeople pass through the penumbra, where those statements arrive as stories. Figure 6.1 puts the builders of one Thursday afternoon where they stand.

[Figure: A half bubble of three rings. Core: an expert with AI builds explorables. Edge: a journeyman with an agent builds presentations. Penumbra: a layperson with AI builds signposts. A dashed line from outside runs through all three rings to the core, for agents reading every layer. An arrow along the base: more readers further out.]

- **Core** (a = 1, one reading): an expert with AI builds explorables. Here, Arthur with Hora.
- **Edge** (a = 1.1, true with its cases): a journeyman with an agent builds presentations, as many as there are audiences. Here, Priya, with forty slides in four minutes.
- **Penumbra** (stories, many readings): a layperson with AI builds infographics that act as signposts. Here, Kiri, with her phone.
- **Agents** (the dashed line) read all three layers at once.

Figure 6.1 Who lives where: the expert builds at the core, the journeyman at the edge and the layperson in the penumbra, each with a machine, and agents read all three. Each ring further out allows more [readings](https://monkey-got-thumbs.com/glossary/#readings) of the same facts and reaches more people. The placement is the author’s model of the context bubble, drawn for this chapter.

### An argument, not a lesson

Bret Victor coined the phrase “explorable explanation” in 2011 for writing that lets readers change the author’s assumptions and see the consequences.[^4] In a postscript added in 2024 he looked at what the phrase had come to mean, “any article with interactive pictures”, and observed that “almost all of these articles are pedagogical”. That was not what he had meant. He had meant “a written argument whose assertions are backed by explorable computational models”, so that a reader who disagreed could change the model and show where the argument broke.

Arthur’s model is that kind of thing. It is not a lesson in queueing for the board. It is an argument with a model attached: the ministry’s target of 95% for senior clinicians’ time, applied to the one person who signs discharges for Ward 7 and the other medical wards, would make a patient like Mrs Halloran wait about 19 hours for her sign-off to start, where today such a patient waits about 9. Here is the model; change it if you think that’s wrong. Only the core can carry an argument like that, because only at the core does everyone who pushes the knob get the same number. [Chapter 9 traces the idea back to Licklider and Taylor’s medium where premises flow into consequences](https://monkey-got-thumbs.com/chapters/9-explorables/#premises-into-consequences).

### Four things only the expert brings

The first is the minimal model. M/M/1, the model Hora ran, assumes one server, arrivals that come at random, job times as variable as their average, and first come, first served. Arthur knows each assumption by name and which will bend first in a hospital. If sign-offs are steadier than the model assumes, real waits are shorter, and with perfectly steady ones and random arrivals exactly half as long.[^5] At night a different doctor covers more of the hospital, so the hour itself grows. That knowledge belongs to the edge, and [Chapter 5 maps queueing’s edge and penumbra](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-queueing-bubble). The expert can build at the core because he knows where the core ends.

The second is the definition of each number. Hora’s first table gave the time until a sign-off is finished, which is the right answer to a different question. Figure 6.2 shows both columns beside the simulation that settled it. The mistake cost Arthur a pencil and ten seconds because he knew which wait he had asked for. On a slide it would have cost a board a wrong number, read with confidence.

| Busy | Until sign-off ends | Until it starts | Simulated | Waiting |
|---|---|---|---|---|
| 50% | 2 h | 1 h | 1.0 h | 0.5 |
| 80% | 5 h | 4 h | 3.9 h | 3.2 |
| 90% | 10 h | 9 h | 8.7 h | 8.1 |
| 95% | 20 h | 19 h | 19.1 h | 18.0 |
| 98% | 50 h | 49 h | 48.0 h | 48.0 |

Figure 6.2 Arthur’s check: the wait before a sign-off starts is exactly one hour shorter than the time until it ends, and a simulation agrees with the formula. Hora’s first table gave the second; Arthur had asked for the first. The columns give the average time until sign-off ends (Hora’s first answer), the average wait until it starts (ρ/(1 − ρ), the answer Arthur wanted), the simulated wait until it starts over 100,000 discharges, and the average number of people waiting. Read across a row: at 90% busy the sign-off is finished after 10 hours on average, starts after 9, and the simulation gives 8.7. Near 98% busy the simulation settles slowly, which is its own warning. Sources: the M/M/1 formulas;[^2] the simulation uses this chapter’s explorable code with a fixed seed (7), so anyone can rerun it and get the same numbers.

The third is the misconception worth betting against. Every explorable needs one belief that most readers hold and the model breaks, which is the first item in [Chapter 9’s anatomy of an explorable](https://monkey-got-thumbs.com/chapters/9-explorables/#anatomy-of-an-explorable). Here it is the belief inside Helen Marsh’s letter: that a desk 95% busy is a desk 95% efficient. Arthur found it with one question. It is what his explorable will ask the board to bet on.

The fourth is a check that readers can run without trusting the builder. Arthur wants the model to agree with dice, and beyond the dice with [Little’s law, which Chapter 3 shows holds for any queue with almost no assumptions](https://monkey-got-thumbs.com/chapters/3-gravity/#littles-law): count the queue at random moments and you should get the arrival rate times the average wait.[^1] A reader who doubts the formula can run that check and see it hold.

Hora offers more than Arthur asked for. “I can add an animation of patients moving to the desk, a dashboard of twelve measures, a heat map by weekday, and a surface plot of the wait against arrival rate and sign-off time.”

Arthur hears out the whole list with his hands folded on the green book. Then he turns to you. “What does the board get wrong?”

“They think ninety-five per cent busy is efficient.”

“Then one knob. How busy. Before anyone touches it they write down a guess, and the guess stays on the screen, so nobody can pretend afterwards. And give them something to check that doesn’t depend on trusting us.”

“Little’s law,” Hora says. “Count the queue at random moments. It should equal arrivals per hour times the average wait.”

“Erlang would have liked you.” On the back of the leaflet he writes *animation, dashboard, heat map, surface* and crosses them out in that order. “We’ll do it properly at a table one evening. Not here.”

### What the AI brings

The AI brings the legwork. In 1962 Douglas Engelbart proposed that the thing to augment was not a person but a system he called H-LAM/T: “Human using Language, Artifacts, Methodology, in which he is Trained”.[^6] Arthur’s language is Erlang’s. His artefacts are a green book and, now, a laptop. His method is the exchange engineer’s habit of checking every number two ways. Hora adds the code, the simulation and, later, the drawing; Arthur has never written a line of JavaScript and will not need to. Two years before Engelbart, J. C. R. Licklider had sketched that division of labour: people set the goals and judge the results, while computers “do the routinizable work that must be done to prepare the way for insights”.[^7] The section on [what the legwork costs](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-legwork-priced) puts numbers on how much work that is.

### The expert’s blind spot

Experts carry one cost into this work. In 1989 Colin Camerer, George Loewenstein and Martin Weber named the [curse of knowledge](https://monkey-got-thumbs.com/glossary/#curse-of-knowledge) after an experiment in which better-informed traders could not keep what they knew out of their prices, even when it cost them money; trading in a market halved the bias without removing it.[^8] [Chapter 1’s tappers](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-tappers) show the effect at a table, and how far it has shrunk on retest. Arthur cannot un-know ρ/(1 − ρ), and a sign he designed for the waiting room would have the formula on it. That is one reason his explorable starts with a [bet](https://monkey-got-thumbs.com/glossary/#bet): a bet is the expert’s way of finding out what the reader believed before the model spoke. It is also why Arthur is not the one who will build the thing that most people see.

## The journeyman at the edge

A journeyman, someone who works with the core every day without having built it, lives at the edge of a context bubble, and with an [agent](https://monkey-got-thumbs.com/glossary/#agent) builds presentations: fixed sequences of slides or pages that carry the edge’s many true and complicated facts to one audience in one order. Information is plentiful and audiences differ, so one subject can carry many presentations. In Priya Nair’s office there are three by teatime.

The word comes from the guilds. An apprentice learned the trade. A journeyman had finished learning it and was paid by the day, the French *journée*. A master owned the shop and took apprentices. Priya is a journeyman in that sense: past the apprenticeship, paid for the daily work, not the owner of the theory. She isn’t a queueing theorist, and she has never needed Erlang. She knows which of Tomasz’s lift stories her spreadsheets bear out and which they don’t, which consultant writes discharge plans on Sunday night, and why Ward 7’s numbers wobble in the week after a bank holiday.

That is the edge, in [Chapter 5’s terms](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-edge): a = 1.1, true but complicated, the place where the core meets cases. A [presentation](https://monkey-got-thumbs.com/glossary/#presentation) suits the edge because the edge is a list. Occupancy by weekday, waits by hour, stays by specialty: each true, each conditional, none of them the whole story. A deck lets a journeyman lay the list out in the order she thinks the audience needs it, then stand beside it and answer questions.

What has changed is the price. A forty-slide pack used to cost Priya most of a week with an analyst. It now costs four minutes and an hour of checking, and the second and third decks cost almost nothing. There is no shortage of information to put in them, so there will be more decks, not fewer, and that is fine as long as each is for someone. The real constraint is the one Priya named herself, readers’ time. When decks are cheap, attention is the scarce thing, and the number that matters can end up anywhere in forty slides. [Chapter 8 shows what that cost NASA when a key number sat in the last bullet of a slide](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#the-last-bullet).

The best evidence so far on how much AI adds to a journeyman’s work comes from a field experiment run inside Procter & Gamble.

---

**Bet 6.2**

At Procter & Gamble, 776 professionals spent a day on real product-development problems. Measured against one person working alone without AI, which did better: a two-person team without AI, or one person with AI?

Solutions were scored for quality and compared in standard deviations above a lone person without AI.

- The two-person team without AI
- They came out about even
- One person with AI (the answer)

**What happened:**

One person with AI. In the pre-registered experiment, two-person teams without AI beat lone individuals without AI by 0.24 standard deviations; individuals with AI beat that baseline by 0.37, and teams with AI by 0.39, statistically the same as one person with AI. People using AI also worked 12 to 16 per cent faster, and teams with AI were about three times as likely to produce a solution in the top 10%.[^9] The result is [contested](https://monkey-got-thumbs.com/glossary/#contested): one firm, one-day tasks, a working paper not yet peer reviewed. The direction is plausible and the design is careful. How large the effect would be for a hospital’s board pack, nobody has measured.

---

The authors read the result as AI supplying part of what a teammate brings. Without AI, research and development staff proposed technical fixes and commercial staff proposed commercial ones; with AI, both wrote proposals with both sides in them.[^9] For Priya, the agent is the analyst who drafts the charts and the designer who lays them out. It is not Arthur. Nothing in her spreadsheets says what happens at 95% busy, and the agent, asked, wrote “waits may increase”, which is true and no use to anyone.

At half past three Priya tries to go faster. She splits the board pack among three agents running side by side, one for the emergency department, one for the wards, one for discharges, and tells each of them to “include waiting times”. Six minutes later she has three sections and three different waits. The emergency department section measures from arrival to a bed. The wards section measures from “medically fit” to leaving the building. The discharge section measures from a finished draft to the end of sign-off. Each is right. Side by side under one heading, they would tell the board three different stories about the same patients.

Priya catches it because she has sat through a meeting about each of those definitions. She settles on one definition, the time from a ready draft to the start of sign-off, because that is the wait controlled by Dr Ellery, the consultant who signs off every discharge from the medical wards, and makes all three agents redo their slides to match. “They’re quick,” she says. “They just don’t talk to each other.”

Her afternoon matches the largest test so far of splitting work among agents. Comparing 260 configurations of single-agent and multi-agent systems on six benchmarks, Yubin Kim and colleagues found that coordination added 80.8% on financial reasoning that splits cleanly into parts and cost 70.0% on sequential planning, with more errors spreading when no central agent checked the others.[^10] The finding comes from a preprint and is [contested](https://monkey-got-thumbs.com/glossary/#contested). Anthropic reported a similar pattern in its own research system: sub-agents given vague tasks duplicated one another’s work, and early versions spawned fifty sub-agents for simple questions.[^11] A deck has both kinds of work in it. The charts split cleanly. The argument doesn’t, because each slide leans on a definition set on an earlier one. Priya was the central checker, and what she checked was the meaning of one word.

Journeymen have always carried an expert’s core into their own field and retold it for their own audience. Gene Kim, Kevin Behr and George Spafford wrote *The Phoenix Project* (2013) as a deliberate homage to Eliyahu Goldratt’s novel *The Goal*, moving its factory floor and its mentor into a company’s IT department; the publisher reports more than 700,000 copies sold.[^12] [Chapter 8 walks Goldratt’s own scout hike](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#the-herbie-hike). Retelling is the journeyman’s craft, and it works because the journeyman knows edge cases the master never met.

Presentations also persuade people who have no time to explore, which is a job explorables don’t do. John Snow’s cholera map of Broad Street is remembered as the picture that found the pump. It wasn’t. Snow had already traced the outbreak by door-to-door inquiry, attacks had “so far diminished” before the pump handle came off, and the map was first shown that December, to persuade people who doubted him.[^13] The popular version is [refuted](https://monkey-got-thumbs.com/glossary/#refuted), and [Chapter 7 sorts the myths about pictures](https://monkey-got-thumbs.com/chapters/7-signposts/#myths-about-pictures). The real version is a fine example of what a presentation is for. The legwork comes first; the deck carries its result to a room that wasn’t there for the legwork.

The journeyman’s risk sits where the craft does. The edge holds many contexts, and a presentation can drift from one to another between slides without anyone noticing, as [Chapter 5 shows with two opposite contexts about one thing](https://monkey-got-thumbs.com/chapters/5-the-bubble/#two-contexts-one-thing). And a presentation answers its author’s questions, in its author’s order. The board will arrive with questions of its own.

## When a deck becomes an explorable

Presentations and explorables are two ends of one continuum, and a presentation becomes an explorable at a definite point: when a reader can ask a question the author did not choose and get the answer from the model instead of from the author. Before that point, clicking only lets readers choose among the author’s answers. After it, readers can argue with the model.

When I first sketched this book I put it in one sentence: somewhere along the way inward, toward the core, a PowerPoint stops being a PowerPoint and becomes an explorable. Figure 6.3 looks for the place. It shows the same queue, the sign-off desk, at five stops. A slide with one number. A chart of five weeks. The same chart with three scenario buttons. One knob over the real model. And the full thing: a bet first, the reader’s guess kept on screen, a check anyone can run, and a plain statement of where the model stops.

At four o’clock Priya asks her agent for scenarios. You paste in Arthur’s formula, with his permission, and the agent adds three buttons to the sign-off chart: 80, 90 and 95 per cent busy, which give 4, 9 and 19 hours. She clicks through them twice. “That’s good. That’s exactly what they’ll ask.”

Then she frowns. “What about ninety-three? The letter says ninety-five, but we’ll never sit on it. We’ll hover.” There is no button for 93. The agent offers to add one. “And ninety-two, and ninety-four,” she says, and stops, because she can see where that goes.

You open the page Hora sketched after Arthur’s shift, rough and unstyled, with its one knob, and turn the laptop towards her. She drags the knob to 93: thirteen hours. She drags it back to 90 and forward to 95, three times, watching the curve climb under her hand.

“Oh,” she says. “It’s not a line.”

From slide to explorable

| Stop | What the reader sees | Numbers | What the reader can do | Who could build it in an afternoon |
|---|---|---|---|---|
| 1. A slide | One slide, one number. | Average wait: 4 hours (80% busy). | Read one number. No what-if, no way to check it, no edge. | Anyone with a phone and an AI, in five minutes. |
| 2. A chart | A chart of fixed numbers: average wait in weeks 1 to 5. | 4.0, 4.9, 6.1, 7.3, 9.0 hours (load rising from 80% to 90% busy). | See a trend and check it against the spreadsheet. No what-if, no why. | A journeyman with an agent, straight from the spreadsheet. |
| 3. Scenarios | The chart with three buttons: 80%, 90%, 95% busy. | 4, 9 and 19 hours. | Ask the three what-ifs the author chose. No button for 93%. | A journeyman with an agent, once someone supplies the formula. |
| 4. One knob | One knob over the real model: wait = ρ ÷ (1 − ρ) hours. | Any load from 50% (1 hour) to 98% (49 hours); 93% gives 13 hours. | Ask any what-if in range, check the formula by hand, see where the curve turns up. The first explorable. | A journeyman with an agent and an expert’s model, or an expert with AI in an hour. |
| 5. Explorable | The knob, a bet first, the reader’s guess kept on screen as a dashed line, a check, and the model’s limits. | At 95% busy: formula 19 hours, simulation 19.1; queue counted at random moments 17.7, arrivals × wait 0.95 × 19.1 = 18.1. | Commit to a guess, push the knob, test the model with Little’s law, read where it stops. | An expert with AI, in an afternoon: Arthur and Hora. |

*The sign-off queue at five stops, from a presentation to an explorable. Numbers from the M/M/1 model with one-hour sign-offs; the check in row 5 from 100,000 simulated discharges (seed 7).*

Figure 6.3 A presentation becomes an explorable when the reader can ask a question its author didn’t choose: here, between stop 3 and stop 4. Drag the stop slider from 1 to 5; at each stop the readouts say what you can now do (ask what if, check the claim, find the edge) and who could build that stop in an afternoon. At stop 5, bet first: set your guess for the wait at 95% busy and lock it in. It stays on screen as a dashed line while you push the knob, and a simulation of 100,000 discharges checks the model with Little’s law (“Run again” changes the seed). The model assumes one doctor, random arrivals and one-hour sign-offs as variable as their average (M/M/1);[^2] perfectly steady ones would halve every wait.[^5] The five weekly averages at stop 2 are computed from the same model with the desk’s load rising from 80% to 90% as the agents came on; they are not data from a real hospital. The check at stop 5 rests on John Little’s 1961 proof.[^1]

Stops 1 and 2 are plainly presentations, because they only report. Stop 3 looks interactive and is still a presentation, because its author chose the three questions, and Priya’s 93 had no button. Stop 4 is the first explorable, the minimal one: the reader’s question gets its answer from the model, and the formula sits there to be checked by hand. Stop 5 adds the parts that make it an argument in Victor’s sense: a bet that records what the reader believed, an invariant that the reader can test without trusting the builder, and a statement of where the model stops being true. [Chapter 9 builds stop 5 for real, with AI, at a kitchen table](https://monkey-got-thumbs.com/chapters/9-explorables/#building-an-explorable-with-ai).

The jump that matters is the one from 3 to 4, and it isn’t a jump in technology. The agent could draw a knob as easily as three buttons. It is a jump in what the builder has to know, because you can only put a knob on a model you trust across its whole range. Each stop further along needs more of the expert and the same amount of the agent. So journeymen build stops 1 to 3, borrowing three numbers at most, and stop 4 appears in Priya’s deck only when someone at the core hands her the model itself.

Not every deck should travel all the way. Five years before he named explorable explanations, Victor wrote a section of *Magic Ink* (2006) titled “Interaction considered harmful”. For information software, he argued, “all interaction is essentially navigation around a data space”; interactivity is “a curse for users and a crutch for designers”; designers should reach for it only after graphic design, history and context have failed.[^14] A board that needs last month’s average wants stop 1, done well. Interaction earns its place only where readers will ask “what if?” and a model can answer.

Where it does earn its place, the main point still mustn’t hide behind a click. Gregor Aisch traced the much-repeated claim that 85% of New York Times readers ignore interactive graphics back to his own count of clicks on one optional button. Readers who never clicked still read the graphic.[^15] The claim as retold is [refuted](https://monkey-got-thumbs.com/glossary/#refuted). A 2020 review in Distill by Fred Hohman and colleagues found the evidence for interactive articles thin and their cost high, with one kind of interaction better supported than the rest: asking readers to predict before they see.[^16] Yea-Seul Kim, Katharina Reinecke and Jessica Hullman found that people who drew their prediction of a dataset, then saw the gap between their guess and the data, recalled and understood it better; it is one study, and [contested](https://monkey-got-thumbs.com/glossary/#contested).[^17] Stop 5 begins with a guess for that reason, and keeps the guess on screen as a ghost line.

There can be many explorables of one queue, as there are many decks. The board’s version starts at the 95% target. A version for the ward might start from tonight’s board. A version for agents is a table of the model’s outputs with its assumptions written beside it, because that is what an agent can read, as the section on [agents in every layer](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#agents-live-everywhere) explains. Between the deck and the explorable sits the [guided sequence](https://monkey-got-thumbs.com/glossary/#guided-sequence), a deck rebuilt so that each step carries the point, which is how [Chapter 8 turns Priya’s forty slides into nine steps](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#from-deck-to-sequence). The recipes at the back of the book cover both moves: [turning a deck into a guided sequence](https://monkey-got-thumbs.com/recipes/#recipe-guided-sequence), and, for the far end of Figure 6.3, [building an explorable](https://monkey-got-thumbs.com/recipes/#recipe-explorable).

## The layperson in the penumbra

A layperson working with AI in the penumbra of a context bubble builds infographics that act as signposts. A [signpost](https://monkey-got-thumbs.com/glossary/#signpost) does not explain the model; it points at the bubble and says which way the core lies. Most people stand in the penumbra, so a signpost usually reaches more readers than any explorable or deck. The arithmetic in [Bet 6.1](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#bet-6-1) puts Kiri’s sign in front of about 157 families in four weeks, against a board of a dozen.

The penumbra is the bubble’s soft outer ring, which [Chapter 5 fills with anecdotes and rules of thumb](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-penumbra). The waiting room on Ward 7 is full of them. Tomasz’s “nobody goes home on a Friday”, which is [hearsay](https://monkey-got-thumbs.com/glossary/#hearsay) with some truth in it. “It’s always slower after lunch.” “They do the discharges in the evening.” Each might be partly true, and none comes with its conditions. The question “how long?” lives here, asked by people with no model and no reason to want one, who need an answer they can plan a lift home around.

Kiri’s qualification for building here is not that she knows queueing. She doesn’t, and doesn’t need to. It is that she has asked the question every day for a month, she knows who else asks it, and she knows how long they will look at a wall: the few seconds between coming through the door and sitting down. Engelbart had a word for building of this kind. His plan for augmenting intellect began with “bootstrapping”: researchers would build “better tools for a class to which they themselves belong”.[^6] Kiri belongs to the waiting room. Priya doesn’t belong to the board she builds for, so she has to guess that it wants forty slides. Arthur doesn’t belong to the waiting room, and his sign would carry a formula.

At ten past five you look into the waiting room again, and Kiri’s phone takes forty seconds over the poster. It is titled *Understanding the Discharge Process*. It has six round icons (a stethoscope, a pill, a clipboard, an ambulance, a house, a clock), a pie chart of “factors affecting discharge time”, about 140 words in four colours, a QR code that leads nowhere, and, in the generated lettering along the bottom, the word *Dischage*.

“Nobody’s reading that,” Kiri says. She deletes it and types: *one rule people can use. readable from the door. no more than 40 words and one picture. the rule is count the names on the board, each one is about an hour.* Then: *why did it get worse when the computers started writing the forms.*

The second answer is plain text she can lay out herself. It explains that a desk’s wait climbs steeply as the desk gets busier, gives her three numbers (about 4 hours at 80% busy, 9 at 90%, 19 at 95%), and offers three shapes for the picture: one big number, a comparison, a scale. She holds the phone out to you. “Are these right?” You show her Arthur’s table. They are.

She picks the comparison: three bars. The AI labels them “utilisation”, and she changes that to *busy 8 hours in 10*, because that is how her gran would say it. There is no pie this time. “You can’t see anything in a pie,” she says.

[Figure: Two posters side by side. Left, the AI’s first draft: a tiny title, six icons, a pie chart, many lines of text, a QR code and a misspelling. Right, Kiri’s cut: a big question as the title, one rule, three bars labelled busy 8 hours in 10, 9 hours in 10 and 19 hours in 20, for about 4, 9 and 19 hours, and one line at the foot.]

Figure 6.4 What the AI made first, and what Kiri kept: one rule and one picture in place of six icons, a pie chart and 140 words. Left, a sketch of the first poster; right, Kiri’s cut before Ruth corrects it in the closing scene. The bars show the M/M/1 waits at 80%, 90% and 95% busy (4, 9 and 19 hours), and Kiri chose bars because length is read more accurately than angle.[^18] Drawn for this book from the story.

Kiri’s cuts were the right ones, and there is evidence for most of them. When Jeffrey Heer and Michael Bostock reran William Cleveland and Robert McGill’s 1984 experiments on how accurately people read charts, paying strangers online five cents a judgement, the ranking held: position along a common scale is read best, then length, with angle and area well behind.[^18] Bars beat the pie. Michelle Borkin and colleagues, tracking where people looked on real charts, found that the title is where the message lives, though their measures of memorability are [contested](https://monkey-got-thumbs.com/glossary/#contested) as measures of understanding.[^19] Kiri’s title is the question she is answering. Decoration is less clear-cut than minimalists say: in one small study, charts embellished in Nigel Holmes’s illustrated style were read as accurately as plain ones and remembered better weeks later.[^20] A sign in a waiting room is read once and then has to be remembered at the bedside, so a little decoration might earn its keep there.

Notice who is doing the explaining. David Graeber argued that in unequal relationships the weaker side does most of the “interpretive labor”, the work of understanding the other side, which lets the powerful “operate oblivious”. It is an argument, not a measurement.[^21] Kiri, the person with least power in the building, is doing the hospital’s interpretive labour for it. Readers who can’t afford the climb to the core stay where they are, which is the cost Chris Olah and Shan Carter called “research debt”, and which [the section on the legwork](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-legwork-priced) prices.[^22] A signpost doesn’t ask anyone to climb. It points. In a high-trust place the people who know should pay for the explanation; AI has made the price low enough that a sixteen-year-old with a phone can pay it.

A sign also does something speech can’t. Herbert Clark and Susan Brennan listed eight constraints that make a medium cheap or costly for reaching [common ground](https://monkey-got-thumbs.com/glossary/#common-ground); two of them are reviewability and revisability.[^23] A nurse’s “soon” vanishes as it is said. A sign stays on the wall, says the same thing to the tenth reader as to the first, and can be corrected with a biro. [Chapter 7 explains what a signpost does for the reader](https://monkey-got-thumbs.com/chapters/7-signposts/#what-a-signpost-does) and [walks through building one with AI](https://monkey-got-thumbs.com/chapters/7-signposts/#building-a-signpost-with-ai); the short version is [the signpost recipe](https://monkey-got-thumbs.com/recipes/#recipe-signpost).

The caveat belongs beside the praise. A signpost is only as good as the core it points to. Kiri’s rule can be trusted because the model behind it is right, and because someone who knows the ward will check it once before anyone else has to trust it, the arrangement [Chapter 2 calls checking done once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream). A sign that points the wrong way travels exactly as far as one that points the right way, which is why [Chapter 7 asks every signpost](https://monkey-got-thumbs.com/chapters/7-signposts/#label-the-rung) to label its [rung](https://monkey-got-thumbs.com/glossary/#rung) honestly.

## The legwork priced

Explanation has always been bought with legwork: the hours of drafting, coding, drawing and checking between what an expert understands and what a reader can use. Until recently those hours were skilled and scarce, which kept explorables rare. AI cuts the price of the legwork. It leaves the price of judgement where it was, and it does nothing about who pays.

The clearest price tag comes from Distill. Chris Olah and Shan Carter’s essay “Research Debt” was one of its founding arguments. Research debt, they wrote, is “the accumulation of missing interpretive labor”: explanation is paid for once, by its author, while understanding is paid for by every reader, so a field short of explainers leaves each newcomer to climb “a mountain of debt” alone.[^22] They called for “research distillers” and for distillation to count as research. Distill was the journal built to pay down that debt: machine-learning research written up as clear, often interactive articles and edited with unusual care.

---

**Bet 6.3**

How many hours of editor help did some of Distill’s early articles take?

Editors’ time only, on top of the authors’ own work, for a single article.

- About 5
- About 15
- More than 50 (the answer)
- More than 500

**What happened:**

More than 50. The editors’ note that paused the journal in July 2021 says some early articles took over 50 hours of editor help each, and names “the amount of effort it takes to produce these articles” as the primary bottleneck.[^24] That was the price of the legwork before AI could draft any of it, and it was paid by volunteers. A finished explanation hides its hours, which is part of what makes it good, and part of why the hours went unpaid.

---

The editors went on. Their volunteers had burned out, and the journal format had added friction without delivering the academic credit it was meant to win, so they now recommended that authors publish on their own sites.[^24] The journal founded to pay down research debt went quiet because paying it cost its editors more hours than anyone would reward them for.

Other price tags agree. Bartosz Ciechanowski, whose long interactive essays rebuild a mechanical watch, a bicycle and GPS from first principles, has published 18 of them since 2019, two to four a year, supported by readers’ donations.[^25] That rate is what one skilled person’s legwork buys. Andy Matuschak and Michael Nielsen argued in 2019 that tools for thought, interactive essays among them, are mostly public goods, so companies and ambitious people underinvest in them; it is an argument with early data, and [contested](https://monkey-got-thumbs.com/glossary/#contested).[^26] Explorables were rare for the reason good maps of little-visited places are rare: the whole cost came first, and the benefit spread thin.

Much of that cost was never judgement. In 1957 J. C. R. Licklider timed his own working days and found that “about 85 per cent of my ‘thinking’ time was spent getting into a position to think”, and that what he chose to attempt was decided “to an embarrassingly great extent by considerations of clerical feasibility”.[^7] He was one man timing himself, and said so. Still, the shape is familiar to anyone who has built an explorable. Most of the hours go on getting the axes right, wiring the slider, handling the cases at the ends of the range and checking the numbers. That is the 85 per cent, and it is the part AI now does in seconds.

Cheap legwork still has to be checked, and the evidence on how much AI speeds up skilled work is mixed. In a randomised trial run by METR in early 2025, sixteen experienced open-source developers took 19% longer on real tasks when allowed AI tools, while believing afterwards that the tools had sped them up by about 20%. A follow-up with newer tools leaned the other way, and METR calls it “very weak evidence”.[^27] In another METR test, an agent’s code passed the maintainers’ tests in about 38% of runs, and on review none of the reviewed runs could be merged as it stood.[^28] Both results are [contested](https://monkey-got-thumbs.com/glossary/#contested): small samples, fast-moving tools. Hora’s first table was legwork that looked finished. Arthur’s pencil was the check.

Put the afternoon in a ledger and the split is plain. Hora drafted Arthur’s table in eleven seconds and ran his simulation in four; Arthur’s share was knowing which wait he meant and what the dice had to agree with, and most of his twenty minutes went on that. Priya’s agent drafted forty slides in under four minutes and two more decks in eleven; her share was one invented benchmark deleted, one stock photograph removed and one word, “wait”, given a single meaning across three sections. Kiri’s phone drafted a poster in forty seconds; her share was cutting 140 words to about 35, choosing bars over a pie and renaming utilisation as “busy 8 hours in 10”. In every line the machine’s part is measured in seconds or minutes and the person’s part in judgement, and none of the judgement could have been skipped.

Two things the price cut leaves alone. The first is the credit that never came, which Distill named as its other bottleneck besides effort. Cheaper legwork lowers the cost of an explorable without making anyone want to read one, or rewarding anyone for making it. Look at who paid for the afternoon. Arthur is a volunteer. Kiri is a visitor, doing it between school and the end of visiting time. Only Priya was paid, and the deck was the smallest part of her day. The legwork got cheap; the judgement was still donated, as Distill’s was.

The second is the judgement itself: [the four things only the expert brings](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-expert-at-the-core), which model, which wait, which bet, which check. No price cut supplies those. Still, the fall in the price of legwork is real at every position in the bubble. Priya’s deck cost minutes; Kiri’s sign cost an hour and the use of a printer. That is the book’s stance in brief: the mechanism is old (experts build [appliances](https://monkey-got-thumbs.com/glossary/#appliance) for everyone else), and AI makes the legwork cheap, as [Chapter 11 argues under the heading “nothing here is new”](https://monkey-got-thumbs.com/chapters/11-edges-move/#nothing-here-is-new).

## Everyone is an expert after the fact

Everyone is an [expert after the fact](https://monkey-got-thumbs.com/glossary/#expert-after-the-fact). Once someone has done the legwork and built an appliance, anyone can work at the expert’s level through it without becoming that expert. On the Thursday afternoon in this chapter’s opening scene, each of the three builders was an expert after the fact in somebody else’s field, and that is the mechanism the whole book runs on.

The phrase is mine, and [Chapter 4 tells the Rust story behind it](https://monkey-got-thumbs.com/chapters/4-appliances/#expert-after-the-fact). I’m not a Rust programmer. Someone built the Rust compiler, a crude explorable of what safe memory looks like, and between me and AI, boom, I’m a Rust programmer. A car is the same thing: you start it with a key, and an engineer’s legwork turns the crank. So is the green book on Arthur’s desk. At sixteen he could size a telephone exchange from Erlang’s tables without deriving a line of Erlang’s mathematics, which is how [Chapter 4 says the queueing formulas became appliances](https://monkey-got-thumbs.com/chapters/4-appliances/#erlangs-exchange) in the first place.

Look at the afternoon again. Arthur is at the core of queueing and in the penumbra of JavaScript. Hora makes him an expert after the fact in code. Priya is at the core of Port Hallam’s bed data and on the edge of chart design and editing; her agent makes her an expert after the fact in both. Kiri is at the core of one thing, what families ask in that room, and nowhere near queueing theory. Her phone makes her an expert after the fact in Erlang’s result. Who lives where is a fact about a person in a particular bubble, not about the person. [Chapter 5 makes the point about structures: each belongs to a position in a bubble](https://monkey-got-thumbs.com/chapters/5-the-bubble/#structure-is-local).

Each of them also borrows a check from someone upstream, and the borrowing is what makes the arrangement safe. Arthur can’t read JavaScript, so he checks Hora’s code by its output, against a formula he can work in pencil. Priya can’t derive ρ/(1 − ρ), so her scenario buttons are only as good as Arthur’s formula, which you asked his leave to paste in. Kiri can’t tell when Erlang’s result fails, so her rule stands on Arthur’s table and, at twenty past six, on Ruth’s corrections. Being an expert after the fact means trusting that someone has done the checking once, upstream, so that you don’t have to do it every time. That is the resolution [Chapter 2 offers between trusting and checking](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream), and it works only if the someone exists.

The other thing an expert after the fact lacks is the edge. Kiri doesn’t know that steadier sign-offs would shorten every wait, and Priya doesn’t know that two doctors sharing one queue would change the shape of the curve. So a good appliance carries its edge with it, in a form the user can’t miss. Don Reinertsen, presenting the queueing curve to product developers in 2011, put it on one slide with a footnote: “Assumes M/M/1/Infinite Queue”.[^29] The footnote is the expert’s edge, packed for travel. Ruth’s “longer at night” does that job on Kiri’s sign.

This is how knowledge has always worked at scale. Friedrich Hayek argued in 1945 that the knowledge an economy runs on “never exists in concentrated or integrated form”, only as dispersed bits held by separate people, and that prices coordinate those bits without anyone holding the whole.[^30] A hospital works like that too. The formula is in Arthur’s head, the data in Priya’s spreadsheets, the question in Kiri’s phone and the night shift in Ruth’s memory. Nobody holds all of it. What joins the pieces, in this book, is structure: a board, a model, a sign, each read the same way by everyone who looks, which is what the book calls [structural salience](https://monkey-got-thumbs.com/glossary/#structural-salience).

Alfred North Whitehead stated the general rule in 1911: “Civilization advances by extending the number of important operations which we can perform without thinking about them.”[^31] [Chapter 4 builds its idea of the appliance on that sentence](https://monkey-got-thumbs.com/chapters/4-appliances/#operations-without-thinking). Leonard Read made the point with a pencil in 1958: cedar from Oregon, graphite from Ceylon, rapeseed oil from the Dutch East Indies, and “not a single person on the face of this earth knows how to make me”.[^32] Matt Ridley brought it up to date in 2010 with a computer mouse: “There is nobody on the planet who knows how to make a computer mouse.”[^33] Michael Muthukrishna and Joseph Henrich call innovation “an emergent property of our species’ cultural learning abilities”, the work of a collective brain more than of lone geniuses; their account is influential and [contested](https://monkey-got-thumbs.com/glossary/#contested) in its details.[^34] Every appliance is compressed [collaboration](https://monkey-got-thumbs.com/glossary/#collaboration), as [Chapter 4’s toaster, a literal appliance built from scratch, shows the hard way](https://monkey-got-thumbs.com/chapters/4-appliances/#the-toaster). AI is the newest appliance and an unusually general one.

The Procter & Gamble experiment in [Bet 6.2](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#bet-6-2) shows the effect inside a company. With AI, research staff wrote proposals with a commercial side and commercial staff wrote proposals with a technical side, as if the missing teammate’s expertise had arrived after the fact.[^9] The limit is just as plain, and [Chapter 4 gives it a section: operating the appliance doesn’t make you a domain expert](https://monkey-got-thumbs.com/chapters/4-appliances/#not-a-domain-expert). Kiri can now state Erlang’s result correctly. She couldn’t tell you when it fails.

## Value stays subjective

AI makes each of the three builders more powerful, and it does not make them want the same thing. Value stays subjective. The new power settles how fast things get built; it leaves open what is worth building and what counts as done.

I’ll put the limit in my own words, because it is my point. Just because I’m a Rust programmer, I’m not a domain expert. The compiler lets me write safe code. It doesn’t tell me what the code is for, or whether anyone wants it. Kiri doesn’t care about Erlang at all. She cares that her grandmother gets home, and that the nurses stop being asked the same question all day. Priya cares that the board isn’t surprised. Arthur, as far as you can tell, cares that the model is right and that building it is a pleasure. Helen Marsh cares about the ministry’s letter and about running a safe hospital, and would tell you those are the same thing. Dr Ellery cares about not signing off a mistake. Every one of these is a good interest. They are not the same interest.

You can watch the interests at work in what each builder kept and threw away, because the machines offered all three much the same menu. Hora offered Arthur an animation, a dashboard of twelve measures, a heat map and a surface plot; he kept one knob, because he values a check over a show. Priya’s agent gave her forty slides; she kept nearly all of them, because she believes the board values completeness and she values not being caught short. Kiri’s phone offered six icons, a pie chart and 140 words; she kept one rule and three bars, because she values the six seconds a tired reader will give her, and the nurses’ time. The menus were alike. The choices weren’t, and the choices are where the value lives.

Ray Kurzweil puts the power side well. In his 2024 TED talk he called humans “the only species that actually creates tools that enhances our intelligence”, described AI as the latest step in a line running “from the very first hominid that created a very primitive tool to Gemini and GPT-4”, and forecast our intelligence expanded “a million-fold by 2045”.[^35] The forecast is [contested](https://monkey-got-thumbs.com/glossary/#contested), and [Chapter 11 sets it against an economist’s estimate of under one per cent](https://monkey-got-thumbs.com/chapters/11-edges-move/#millionfold-or-half-a-percent). In the same talk he says a monkey’s thumb “doesn’t really work very well”, which gave this book half its title. (Wild bearded capuchins have been seen using one stone to work another into a tool, so the monkeys may manage better than he allows; [the preface takes up the monkey and the thumb](https://monkey-got-thumbs.com/preface/#the-monkey-and-the-thumb).)[^36] His list of what we will do with the power ends small and human: “spending more time with family, friends, loving and being loved, all enhanced by AI.”

Here is what I would add. AI will make us powerful, and we will still have our own interests. Nobody I have read, Kurzweil included, says this in so many words, so take it as mine. A millionfold Arthur still wants the model right. A millionfold Kiri still wants her gran home. A millionfold board still has a ministry letter on the table. More power makes each of them faster at what they already wanted, and leaves the wants as separate as they were.

That is why the book keeps saying there is no good output, only the structure. A structure gives people who want different things the same reading. Gravity is the book’s model case: a child on a swing and a builder with a spirit level want quite different things from it, and both get the same answer, as [Chapter 3 shows](https://monkey-got-thumbs.com/chapters/3-gravity/#gravity). Nicholas Bardsley, Judith Mehta, Chris Starmer and Robert Sugden found that people reach a [focal point](https://monkey-got-thumbs.com/glossary/#focal-point) by at least two routes, either predicting what others will instinctively pick or asking what rule their pair should follow, and that the route depended on the task; the mechanism is [contested](https://monkey-got-thumbs.com/glossary/#contested).[^37] Different reasons, same meeting place. Kiri and Helen want different things from the sign-off desk, and a sign that both read the same way is useful to both. [Chapter 3 tells how a single dollar of difference broke one focal point](https://monkey-got-thumbs.com/chapters/3-gravity/#focal-points).

Notice what a shared reading does not promise. Arthur and Helen can push the same knob, see the same 19 hours, and still disagree about what to do, because one weighs a patient’s night in a hospital bed and the other weighs a letter from a ministry. The [same-reading test](https://monkey-got-thumbs.com/glossary/#same-reading-test), which [Chapter 10 sets out](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-same-reading-test), asks only that everyone sees the same outcome, or the same unresolved outcome. It doesn’t ask them to want the same thing. Structure settles what is so. People still decide what to do about it, by their own lights.

Where interests split, the method needs help, and [Chapter 2 shows where good faith needs a fence](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#where-good-faith-needs-a-fence). The 95% target isn’t a split of that kind. Helen isn’t against Kiri. The target is an [imposed ruleset](https://monkey-got-thumbs.com/glossary/#imposed-ruleset), the third of [Chapter 1’s three constraints](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-three-imposed-rules): set from outside, unexplained, unchangeable at her level. The structure’s job at the board meeting will be to make its cost visible to people who all, in good faith, want the hospital to work.

Will more power run us out of problems? I doubt it. Every builder this afternoon finished with a new problem in hand. Arthur’s model needs a table and an evening. Priya needs an answer to “what if?” that isn’t a button. Kiri needs a printer. [Chapter 11 takes the long view: problems are inevitable, and soluble](https://monkey-got-thumbs.com/chapters/11-edges-move/#problems-are-soluble).

## Agents live everywhere

Agents are a new population of readers and builders, and they live in every layer of a context bubble at once. The same agent can read Kiri’s sign, Priya’s deck and Arthur’s model in one pass. That makes agents useful go-betweens, and it exposes them to a risk people rarely run so fast: drifting from one context into another without noticing.

Port Hallam’s agents arrived the week you did. They draft discharge summaries from the notes and flag patients as ready to go. They work in minutes and never tire, and every draft they write lands in the sign-off [queue](https://monkey-got-thumbs.com/glossary/#queue). Since your second week they read the ward board too: the board is the one piece of [common knowledge](https://monkey-got-thumbs.com/glossary/#common-knowledge) that people and agents share, and [Chapter 3 explains why structure is the only common knowledge that scales to agents](https://monkey-got-thumbs.com/chapters/3-gravity/#structure-for-agents). Agents build as well as read. Priya’s agent made three decks, Kiri’s phone made a poster and then the text for a better one, and Hora made Arthur’s simulation. There is an agent at every position in the bubble, working for whoever stands there.

At five to six you ask Hora to read all three things the afternoon made: Arthur’s table, Priya’s board pack and the draft of Kiri’s sign, which she has sent you “for checking”. Then you ask it Kiri’s question. How long will Bed 12 wait?

“Three answers,” Hora says. “Kiri’s sign says count the names on the board: nine names, about nine hours from now. Priya’s deck says the average wait for sign-off in week 5 was nine hours. That is an average over every patient this week so far, not a forecast for one patient today. Arthur’s model says nineteen hours at ninety-five per cent busy. That is a what-if, and the desk isn’t at ninety-five.” A pause. “Read in a different order, and asked faster, I might have told you nineteen.”

“Would you have noticed?”

“Not from the inside. Someone would have needed to ask me which wait. And Bed 12 isn’t in any of the three. She’s waiting for carers, and nobody has given me a model of that queue.”

| Artefact | What it says about the wait | Its context | What a reader who drifts might say |
|---|---|---|---|
| Kiri’s sign | Count the names under “Waiting for sign-off”; each is about an hour. Nine names: about 9 hours. | The desk’s whole queue, from now, read off tonight’s board. | “Every patient waits nine hours”, or the same nine hours at 2 a.m., when the hour is longer. |
| Priya’s deck | Average wait before sign-off in week 5: 9 hours. | This week so far, averaged over every patient. | “Bed 12 will be signed off within nine hours.” |
| Arthur’s model | At 95% busy, about 19 hours. | A what-if under stated assumptions: one doctor, random arrivals, one-hour sign-offs. | “Bed 12 will wait nineteen hours.” |

Figure 6.5 One question, three true answers in three contexts: an agent that reads all three artefacts in one pass has to keep track of which context each answer belongs to. The question is “How long will Bed 12 wait for sign-off?”, asked at 5:55 p.m. in week 5 with nine names on the board. The numbers come from the M/M/1 model with one-hour sign-offs; the right-hand column is the drift Hora describes at five to six.

[Chapter 5 calls this two contexts, one thing](https://monkey-got-thumbs.com/chapters/5-the-bubble/#two-contexts-one-thing): statements about the same object, each true in its own context, that a reader can drift between without noticing. People drift too, but more slowly, and the world helps them notice. Priya’s office and the waiting room look, sound and smell different, and you know which one you are standing in. An agent reading three documents in one pass gets no such help. It meets the deck’s average, the sign’s rule and the model’s what-if as three sentences of equal weight, each about “the wait”.

Agents also read only what reaches them. Anthropic’s documentation for its web fetch tool says the tool returns page text without running JavaScript and cuts off anything beyond a token limit; its own sizing example puts a large documentation page of 100 kB at about 25,000 tokens.[^38] An agent that fetches Priya’s forty slides may stop before the end. An agent that fetches an explorable gets the static part and nothing the script draws. So every number in this book’s explorables is also printed in plain HTML beside them, and [Chapter 10 tests pages on agents as well as people](https://monkey-got-thumbs.com/chapters/10-did-it-land/#testing-with-agents).

Agents can’t fix drift by messaging one another more. Ariel Rubinstein’s electronic mail game and Joseph Halpern and Yoram Moses’s coordinated-attack problem show that no finite chain of confirmations, over a channel that can lose messages, produces common knowledge.[^39] Every “got it?” needs a “got your got-it?”. What works for agents, as for people, is a public basis that everyone can point to, which is what Herbert Clark said common ground rests on,[^3] and what the ward board supplies. The more agents read the same board, sign or model, the less they need to say to each other. That is the second of [Chapter 1’s three constraints, common knowledge](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-two-common-knowledge), eased by structure.

The study of automation has an answer to how far you should trust what agents bring back. John Lee and Katrina See call it “appropriate reliance”: trust calibrated to what the system can actually do.[^40] People get the calibration wrong in both directions. Berkeley Dietvorst and colleagues found that people who watched a forecasting algorithm make a mistake avoided it afterwards, even after seeing it beat a human forecaster; Jennifer Logg and colleagues found lay people preferring advice they were told came from an algorithm. Both findings are [contested](https://monkey-got-thumbs.com/glossary/#contested).[^41] The fix Dietvorst’s team found is this book’s argument in small: people would use an imperfect algorithm if they could adjust its output, even slightly. Give readers a handle on the structure and trust can follow. Kiri’s sign gives one, since anyone can count the names on the board, and Arthur’s model gives another, since anyone can run the check. What the [benefit of the doubt](https://monkey-got-thumbs.com/glossary/#benefit-of-the-doubt) should look like for agents is the subject of [Chapter 2’s section on trusting agents](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#trusting-agents); [Chapter 9 lets agents push on the model themselves](https://monkey-got-thumbs.com/chapters/9-explorables/#agents-can-explore-too) and get the outcome a person gets.

*Ward 7 · 6:20 p.m. · Week 5*

## The sign goes up

Ruth Okafor is twenty minutes from the end of a twelve-hour day when Kiri comes through the double doors with her phone held out in front of her like a ticket.

“Can I use your printer?”

Ruth looks at the phone, then at you, then back at the phone. She has made her views on flow people with clipboards clear since your first week, and you have never carried a clipboard, which has helped. “What is it?”

“A sign. For the waiting room. So people stop asking you how long.”

“Read it out.”

“No,” Kiri says. “Read it yourself. I’m timing you.”

Ruth takes the phone. You watch her eyes go across and down: the question at the top, the rule in its box, the three bars, the line at the foot. She hands it back.

“Six seconds,” Kiri says. “That’s the point.”

“It’s wrong,” Ruth says.

Kiri’s face does something complicated. Ruth takes the phone again and puts a fingertip on the line that says *Dr Ellery signs everyone out, one at a time*. “Not at night. At night it’s whoever’s on, and whoever’s on is covering half the hospital. Put ‘the doctor on duty’.” She moves her finger up to the rule. “And nights are slower. Somebody’s son will be standing in that room at two in the morning with your sign, counting names, and he’ll hold you to it.”

“Does that break the rule?”

“It changes the hour.”

Kiri edits with her thumbs: *the doctor on duty*, and after the rule, in brackets, *longer at night*. She shows Ruth. Ruth reads it again, slower this time, and nods once. You know the nod. It is the one she gave the ward board in your second week, when the sign-off column first went up.

The printer at the nurses’ station is old and takes a full minute to warm up. Ruth sends the page to it herself, two copies, landscape, and while it grinds she finds a roll of white tape in her tunic pocket and tears four strips onto the back of her hand.

Kiri watches the first copy come through, then looks at you. “The numbers you showed me. Four, nine, nineteen. The man who made them. Does he want his formula on my sign?”

You think of the visitor leaflet with ρ over one minus ρ in pencil on the back. “He’d want it right.”

“It is right.” She turns the phone so you can see the bars again. “It’s just not on it.”

Dr Ellery comes past with a tablet held close, reading a draft as they walk. They stop because the printer tray is in the way, read the warm page upside down, and turn it the right way up.

“That’s about right,” they say. Then, looking past you at the board: “Nine. It was seven at lunch.” They go back to the tablet. While you stand there, the column shrinks by one name, and a minute later an agent’s draft lands and it grows by one again.

The waiting room hasn’t changed since the afternoon: the cookery programme, the fish, the hum. Kiri chooses the wall opposite the door, at eye height, beside the handwashing poster, because that is where your eyes land when you come in. She tapes the sign up with Ruth’s four strips and smooths each one twice.

[Figure: Kiri’s sign. Title: How long until they can go home? Rule: count the names under Waiting for sign-off on the ward board; each name is about an hour, longer at night. Three bars: busy 8 hours in 10, about 4 hours; 9 in 10, about 9 hours; 19 in 20, about 19 hours. Footer: the doctor on duty signs everyone out, one at a time. Nobody is being slow.]

Figure 6.6 Kiri’s sign as it went up: one rule and one picture, both consistent with Little’s law. Count every name in the column, including the one being signed; at about one sign-off an hour, each name is about an hour, so nine names mean about nine hours. The bars agree with the rule: in the M/M/1 model with one-hour sign-offs, the average number of names on the board equals the average wait in hours (4 at 80% busy, 9 at 90%, 19 at 95%).[^2] Ruth’s two corrections are in it: “the doctor on duty”, and “longer at night”. Drawn for this book from the story.

For a while nobody comes. Then a man in a work jacket with paint on the cuffs comes in, looks round for someone to ask, and reads the wall instead. He turns to the glass in the double doors, finds the board, and counts under his breath, one finger moving in small steps. He sits down. He doesn’t go to the desk.

A woman in a raincoat photographs the sign. “For my sister,” she says, to nobody in particular. “She texts me every hour.” She sends it, and while she waits for a reply she asks her own phone whether the sign is right. You can read the answer from where you stand. *If one doctor signs about one person an hour, nine names means roughly nine hours. It may take longer at night, as the sign says.*

“See,” Kiri says to you.

Hora speaks quietly from your pocket. “The discharge agents read the ward board. They’ll never see this wall.” A pause. “The one on her phone just did, and read it the way the man with the paint did.”

Kiri photographs the sign on the wall and goes through to Bed 12 to show her grandmother. Through the half-open door you hear Mrs Halloran’s voice, clear and amused: “Your letters are crooked.” “They’re straight on the phone,” Kiri says.

You stay in the waiting room a little longer. Downstairs, three decks sit in three inboxes, forty slides and twelve and a ministry template, with a list of risks on slide 31 that nobody has read to the end. On your laptop, Arthur’s one knob waits for a table and an evening. On the wall, Kiri’s sign says the same thing to everyone who comes through the door, every time.

At the nurses’ station the phone rings. Ruth answers, listens, and says, “When you come in, there’s a sign in the waiting room. Count the names.” She puts the receiver down and looks at it, then at you.

“We’ll see,” she says.

## Notes

[^1]: John D. C. Little, *“A Proof for the Queuing Formula: L = λW”*, *Operations Research* 9(3), 1961, pp. 383–387; and Little, *“Little’s Law as Viewed on Its 50th Anniversary”*, *Operations Research* 59(3), 2011, pp. 536–549, [people.cs.umass.edu/…/Littles-Law-50-Years-Later.pdf](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf). The 1961 proof is known through the 2011 retrospective, which was read in full. The ward arithmetic (28 beds, an average stay of 5 days) is the book’s story setting, not data from a real hospital.

[^2]: Leonard Kleinrock, *Queueing Systems, Volume 1: Theory*, Wiley, 1975, the standard statement of the single-server queue with random arrivals and exponential service times (M/M/1); see also [en.wikipedia.org/wiki/M/M/1_queue](https://en.wikipedia.org/wiki/M/M/1_queue). With a one-hour average sign-off, the average wait before sign-off starts is ρ/(1 − ρ) hours and the average number waiting is ρ²/(1 − ρ). The figures in this chapter were computed for it; the book’s research also checked 4, 9 and 19 hours by a 400,000-customer simulation. Textbook statement reported; the arithmetic is verified.

[^3]: Herbert H. Clark, *Using Language*, Cambridge University Press, 1996, ch. 4, “Common Ground”, [web.stanford.edu/~clark/…/Clark.Ch4.Using Language.96.pdf](https://web.stanford.edu/~clark/1990s/Using%20language/Clark.Ch4.Using%20Language.96.pdf).

[^4]: Bret Victor, *“Explorable Explanations”*, worrydream.com, 10 March 2011, with a postscript added in February 2024, [worrydream.com/ExplorableExplanations](http://worrydream.com/ExplorableExplanations/). The phrases about pedagogy and “a written argument whose assertions are backed by explorable computational models” are from the 2024 postscript.

[^5]: J. F. C. Kingman, *“The single server queue in heavy traffic”*, *Proceedings of the Cambridge Philosophical Society* 57(4), 1961, pp. 902–904, [doi.org/10.1017/S0305004100036094](https://doi.org/10.1017/S0305004100036094). The original is paywalled and its content is reported via secondary sources; the form with (ca² + cs²)/2 is Hopp and Spearman’s modern restatement. With random arrivals and perfectly steady sign-offs the wait is exactly half the M/M/1 wait (the Pollaczek–Khinchine formula), which the book’s research checked by calculation.

[^6]: Douglas C. Engelbart, *Augmenting Human Intellect: A Conceptual Framework*, SRI Summary Report AFOSR-3223, Stanford Research Institute, October 1962, [dougengelbart.org/content/view/138](https://www.dougengelbart.org/content/view/138). The H-LAM/T passage and the bootstrapping section were read.

[^7]: J. C. R. Licklider, *“Man-Computer Symbiosis”*, *IRE Transactions on Human Factors in Electronics* HFE-1, March 1960, pp. 4–11, [groups.csail.mit.edu/medg/people/psz/Licklider.html](https://groups.csail.mit.edu/medg/people/psz/Licklider.html). The time study is Licklider’s informal record of his own working days, anecdotal by his own account.

[^8]: Colin Camerer, George Loewenstein and Martin Weber, *“The Curse of Knowledge in Economic Settings: An Experimental Analysis”*, *Journal of Political Economy* 97(5), 1989, pp. 1232–1254, [cmu.edu/…/CurseknowledgeEconSet.pdf](https://www.cmu.edu/dietrich/sds/docs/loewenstein/CurseknowledgeEconSet.pdf). A footnote credits the term to Robin Hogarth. The halving by market trading comes from this one study, and the curse of knowledge has shrunk on some retests (Chapter 1).

[^9]: Fabrizio Dell’Acqua, Charles Ayoubi, Hila Lifshitz, Raffaella Sadun, Ethan Mollick, Lilach Mollick, Yi Han, Jeff Goldman, Hari Nair, Stewart Taub and Karim R. Lakhani, *“The Cybernetic Teammate: A Field Experiment on Generative AI Reshaping Teamwork and Expertise”*, NBER Working Paper 33641, April 2025, [nber.org/papers/w33641](https://www.nber.org/papers/w33641). Contested: one firm and one-day tasks, in a working paper not yet peer reviewed; the experiment was pre-registered and the results text was read.

[^10]: Yubin Kim, Ken Gu, Chanwoo Park et al. (Google Research, Google DeepMind and MIT), *“Towards a Science of Scaling Agent Systems: When and Why Agent Systems Work”*, arXiv 2512.08296, December 2025, revised April 2026, [arxiv.org/abs/2512.08296](https://arxiv.org/abs/2512.08296). Contested: a preprint from one research group, read at the level of the abstract; consistent with Brooks’s law.

[^11]: Jeremy Hadfield, Barry Zhang, Kenneth Lien, Florian Scholz, Jeremy Fox and Daniel Ford, *“How we built our multi-agent research system”*, Anthropic Engineering, 13 June 2025, [anthropic.com/engineering/multi-agent-research-system](https://www.anthropic.com/engineering/multi-agent-research-system). A company’s account of its own system and internal evaluation, not independently replicated.

[^12]: Gene Kim, *“Beyond The Phoenix Project: the making of the book, Goldratt and Deming”*, IT Revolution, 27 February 2018, [itrevolution.com/articles/beyond-phoenix-project-making-book-goldratt-deming](https://itrevolution.com/articles/beyond-phoenix-project-making-book-goldratt-deming). The homage is the author’s own account; the sales figure is the publisher’s claim and was not checked.

[^13]: H. Brody, M. R. Rip, P. Vinten-Johansen, N. Paneth and S. Rachman, *“Map-making and myth-making in Broad Street: the London cholera epidemic, 1854”*, *The Lancet* 356(9223), 2000, pp. 64–68, [doi.org/10.1016/S0140-6736(00)02442-9](https://doi.org/10.1016/S0140-6736(00)02442-9); Snow’s letter as presented by the John Snow Archive, [johnsnow.matrix.msu.edu/broadstpump/snow-the-pump-handle](https://johnsnow.matrix.msu.edu/broadstpump/snow-the-pump-handle/). The pump handle came off on 8 September 1854 and the map was first shown on 4 December 1854. Snow’s wording and the dates were checked via the archive; Brody and colleagues’ argument is reported from the abstract. Refuted: the popular version in which the map found the pump and ended the epidemic.

[^14]: Bret Victor, *“Magic Ink: Information Software and the Graphical Interface”*, draft dated 15 March 2006, [worrydream.com/MagicInk](http://worrydream.com/MagicInk/), especially the section “Interaction considered harmful”.

[^15]: Gregor Aisch, *“In Defense of Interactive Graphics”*, vis4.net, 31 March 2017, [vis4.net/blog/in-defense-of-interactive-graphics](https://www.vis4.net/blog/in-defense-of-interactive-graphics/). Refuted: the retold claim that 85% of readers ignore interactive graphics. The narrower finding stands: most readers did not click one optional button.

[^16]: Fred Hohman, Matthew Conlen, Jeffrey Heer and Duen Horng (Polo) Chau, *“Communicating with Interactive Articles”*, Distill, 11 September 2020, [distill.pub/2020/communicating-with-interactive-articles](https://distill.pub/2020/communicating-with-interactive-articles/). Contested: the field’s own summary of evidence that is promising and thin.

[^17]: Yea-Seul Kim, Katharina Reinecke and Jessica Hullman, *“Explaining the Gap: Visualizing One’s Predictions Improves Recall and Comprehension of Data”*, CHI 2017, Denver, [users.eecs.northwestern.edu/~jhullman/explaining_the_gap.pdf](https://users.eecs.northwestern.edu/~jhullman/explaining_the_gap.pdf). Contested: a single study with online participants, consistent with wider work on prediction, and not independently replicated in this book’s checks.

[^18]: Jeffrey Heer and Michael Bostock, *“Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design”*, CHI 2010, [homes.cs.washington.edu/~jheer/files/2010-MTurk-CHI.pdf](https://homes.cs.washington.edu/~jheer/files/2010-MTurk-CHI.pdf), replicating William S. Cleveland and Robert McGill, *“Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods”*, *Journal of the American Statistical Association* 79(387), 1984, pp. 531–554. Cleveland and McGill are reported via Heer and Bostock.

[^19]: Michelle A. Borkin, Zoya Bylinskii, Nam Wook Kim et al., *“Beyond Memorability: Visualization Recognition and Recall”*, *IEEE Transactions on Visualization and Computer Graphics*, 2015, [vcg.seas.harvard.edu/publications/…beyond-memorability…](https://vcg.seas.harvard.edu/publications/20150101-beyond-memorability-visualization-recognition-and-recall). Contested: memorability measures recognition, not whether a chart was read correctly.

[^20]: Scott Bateman, Regan L. Mandryk, Carl Gutwin, Aaron Genest, David McDine and Christopher Brooks, *“Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts”*, CHI 2010, [vis.csail.mit.edu/…/Bateman-UsefulJunk.pdf](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf). Contested: a small study of fourteen charts by one designer, criticised by Stephen Few (2011). Reported from the abstract and commentary.

[^21]: David Graeber, *“Dead zones of the imagination: On violence, bureaucracy, and interpretive labor”*, *HAU: Journal of Ethnographic Theory* 2(2), 2012, pp. 105–128, [doi.org/10.14318/hau2.2.007](https://doi.org/10.14318/hau2.2.007). Contested: an influential anthropological argument, not a measured result. Only the abstract was read.

[^22]: Chris Olah and Shan Carter, *“Research Debt”*, Distill, 22 March 2017, [distill.pub/2017/research-debt](https://distill.pub/2017/research-debt/). An argument, widely cited, not an empirical study.

[^23]: Herbert H. Clark and Susan E. Brennan, *“Grounding in Communication”*, in L. B. Resnick, J. M. Levine and S. D. Teasley (eds), *Perspectives on Socially Shared Cognition*, American Psychological Association, 1991, pp. 127–149, [web.stanford.edu/~clark/…/Grounding in communication_1991.pdf](https://web.stanford.edu/~clark/1990s/Clark,%20H.H.%20_%20Brennan,%20S.E.%20_Grounding%20in%20communication_%201991.pdf).

[^24]: Distill Editorial Team (drafted by Chris Olah, Nick Cammarata, Sam Greydanus and Janelle Tam), *“Distill Hiatus”*, Distill, 2 July 2021, [distill.pub/2021/distill-hiatus](https://distill.pub/2021/distill-hiatus/).

[^25]: Bartosz Ciechanowski, *“Archives”*, ciechanow.ski, read in 2026, [ciechanow.ski/archives](https://ciechanow.ski/archives/). The article list and dates were checked; how long each article took was not found.

[^26]: Andy Matuschak and Michael Nielsen, *“How can we develop transformative tools for thought?”*, October 2019, [numinous.productions/ttft](https://numinous.productions/ttft/). Contested: an essay with preliminary in-house data.

[^27]: METR, *“Measuring the impact of early-2025 AI on experienced open-source developer productivity”*, 10 July 2025, [metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/); and METR, *“Uplift update”*, 24 February 2026, [metr.org/blog/2026-02-24-uplift-update](https://metr.org/blog/2026-02-24-uplift-update/). Contested: small samples, selection effects and fast-moving tools; METR calls the follow-up, which leans towards a speed-up, “very weak evidence”.

[^28]: METR, *“Research update: Towards reconciling slowdown with time horizons”*, 13 August 2025, [metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons](https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/). Contested: eighteen issues from two mature repositories and a basic agent scaffold, as METR itself says.

[^29]: Don Reinertsen, *“Understanding the Magic of Lean Product Development”*, slides, QCon San Francisco, 2011, [qconsf.com/sf2011/…/DonReinertsen_UnderstandingTheMagicOfLeanProductDevelopment.pdf](https://qconsf.com/sf2011/dl/qcon-sanfran-2011/slides/DonReinertsen_UnderstandingTheMagicOfLeanProductDevelopment.pdf). The slides were read for this book.

[^30]: F. A. Hayek, *“The Use of Knowledge in Society”*, *American Economic Review* 35(4), 1945, pp. 519–530, [econlib.org/library/Essays/hykKnw.html](https://www.econlib.org/library/Essays/hykKnw.html). Established as a foundational argument; how far it reaches beyond markets is argued over.

[^31]: Alfred North Whitehead, *An Introduction to Mathematics*, Williams & Norgate, 1911, ch. 5, “The Symbolism of Mathematics”, p. 46 in the Project Gutenberg scan, [gutenberg.org/ebooks/41568](https://www.gutenberg.org/ebooks/41568). The wording, with its American spelling, was checked in the 1911 text.

[^32]: Leonard E. Read, *“I, Pencil: My Family Tree as told to Leonard E. Read”*, *The Freeman*, December 1958, [fee.org/resources/i-pencil](https://fee.org/resources/i-pencil/). The description of distributed knowledge is established; Read’s free-market moral is his own framing.

[^33]: Matt Ridley, *“When ideas have sex”*, TEDGlobal, July 2010, transcript at [ted.com/talks/matt_ridley_when_ideas_have_sex/transcript](https://www.ted.com/talks/matt_ridley_when_ideas_have_sex/transcript). Ridley credits Read’s pencil; his optimism and some of his examples are contested (Chapter 5 has one).

[^34]: Michael Muthukrishna and Joseph Henrich, *“Innovation in the collective brain”*, *Philosophical Transactions of the Royal Society B* 371(1690), 2016, 20150192, [pmc.ncbi.nlm.nih.gov/articles/PMC4780534](https://pmc.ncbi.nlm.nih.gov/articles/PMC4780534). Contested: an influential synthesis whose population-size argument is disputed (Vaesen and colleagues, *PNAS*, 2016).

[^35]: Ray Kurzweil, *“The last 6 decades of AI, and what comes next”*, TED2024, April 2024, transcript at [ted.com/talks/ray_kurzweil_the_last_6_decades_of_ai_and_what_comes_next/transcript](https://www.ted.com/talks/ray_kurzweil_the_last_6_decades_of_ai_and_what_comes_next/transcript). The quotations were checked against the transcript; the forecasts are contested. The point that we will keep our own interests is the author’s: no source read for this book has Kurzweil saying it.

[^36]: M. Mannu and E. B. Ottoni, *“The enhanced tool-kit of two groups of wild bearded capuchin monkeys in the Caatinga: tool making, associative use, and secondary tools”*, *American Journal of Primatology* 71(3), 2009, pp. 242–251, as summarised in [en.wikipedia.org/wiki/Tool_use_by_animals](https://en.wikipedia.org/wiki/Tool_use_by_animals). Reported via that summary; the paper was not read. How far these observations count as tools made with tools, in Kurzweil’s sense, is contested.

[^37]: Nicholas Bardsley, Judith Mehta, Chris Starmer and Robert Sugden, *“Explaining Focal Points: Cognitive Hierarchy Theory versus Team Reasoning”*, *Economic Journal* 120(543), 2010, pp. 40–79, [ueaeprints.uea.ac.uk/id/eprint/19354](https://ueaeprints.uea.ac.uk/id/eprint/19354/). Contested (the mechanism is argued over; the effect is not), and reported from the abstract.

[^38]: Anthropic, *“Web fetch tool”*, Claude Platform documentation (tool versions web_fetch_20250910 to web_fetch_20260318), read 16 October 2026, [platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool). One vendor’s documentation; other assistants’ limits differ or are not published.

[^39]: Ariel Rubinstein, *“The Electronic Mail Game: Strategic Behavior Under ‘Almost Common Knowledge’”*, *American Economic Review* 79(3), 1989, pp. 385–391, [jstor.org/stable/1806851](https://www.jstor.org/stable/1806851) (reported from the abstract); Joseph Y. Halpern and Yoram Moses, *“Knowledge and Common Knowledge in a Distributed Environment”*, *Journal of the ACM* 37(3), 1990, pp. 549–587, [arxiv.org/abs/cs/0006009](https://arxiv.org/abs/cs/0006009). Established as theorems; how tightly they bind real behaviour is contested, since people coordinate on near-certainty (Chapter 3).

[^40]: John D. Lee and Katrina A. See, *“Trust in Automation: Designing for Appropriate Reliance”*, *Human Factors* 46(1), 2004, pp. 50–80, [journals.sagepub.com/doi/10.1518/hfes.46.1.50_30392](https://journals.sagepub.com/doi/10.1518/hfes.46.1.50_30392). Reported via the abstract and citing papers; the full text was not read.

[^41]: Berkeley J. Dietvorst, Joseph P. Simmons and Cade Massey, *“Algorithm Aversion: People Erroneously Avoid Algorithms after Seeing Them Err”*, *Journal of Experimental Psychology: General*, 2015, [faculty.wharton.upenn.edu/…/20-Dietvorst-Simmons-Massey-2015.pdf](https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/20-Dietvorst-Simmons-Massey-2015.pdf), and *“Overcoming Algorithm Aversion: People Will Use Imperfect Algorithms If They Can (Even Slightly) Modify Them”*, *Management Science* 64(3), 2018, pp. 1155–1170; Jennifer M. Logg, Julia A. Minson and Don A. Moore, *“Algorithm appreciation: People prefer algorithmic to human judgment”*, *Organizational Behavior and Human Decision Processes* 151, 2019, pp. 90–103, [ideas.repec.org/a/eee/jobhdp/v151y2019icp90-103.html](https://ideas.repec.org/a/eee/jobhdp/v151y2019icp90-103.html). Contested, and reported from the abstracts.
