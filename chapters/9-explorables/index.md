<!-- Markdown version of https://monkey-got-thumbs.com/chapters/9-explorables/ — generated from the HTML page; the HTML is canonical. -->

Book: Monkey Got Thumbs (https://monkey-got-thumbs.com/contents/)

> An explorable is a model anyone can push on and get the same answer. Chapter 9 builds three: a busy sign-off desk, the Beer Game and the 85% hospital bed rule.

[Part III · How](https://monkey-got-thumbs.com/contents/#part-3)

# Chapter 9: Explorables

A model everyone can push on and get the same answer

## What this chapter claims

An [explorable](https://monkey-got-thumbs.com/glossary/#explorable) is a model that anyone, person or [agent](https://monkey-got-thumbs.com/glossary/#agent), can change and watch respond, built so that everyone who pushes on it gets the same answer or sees the same open question. The idea goes back to Licklider and Taylor’s 1968 “dynamic medium in which premises will flow into consequences”; Bret Victor said in 2024 that his explorable explanations were meant as arguments backed by models readers could change. A working explorable has seven parts: misconception, minimal model, surprising prediction, [bet](https://monkey-got-thumbs.com/glossary/#bet), knob, takeaway and invariant. This chapter builds three. A single sign-off desk’s wait goes from 4 hours at 80% busy to 9 at 90% and 19 at 95%. In the Beer Game a small winter surge becomes a boom and bust that shared information shrinks but doesn’t remove. Erlang’s loss formula shows the 85% bed rule can’t fit every ward size. Evidence that interactivity itself aids understanding is thin; predicting first is its best-supported part.

## In this chapter

1. [The kitchen table](https://monkey-got-thumbs.com/chapters/9-explorables/#the-kitchen-table)Helen asks two questions the nine steps can’t answer, so you, Arthur and Hora build a model she can push on.
2. [Premises into consequences](https://monkey-got-thumbs.com/chapters/9-explorables/#premises-into-consequences)A shared model that turns premises into consequences, from Licklider and Taylor to Victor.
3. [The anatomy of an explorable](https://monkey-got-thumbs.com/chapters/9-explorables/#anatomy-of-an-explorable)Seven parts you can write down before any code.
4. [Busier means slower](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower)The sign-off desk at 80%, 90% and 95% busy: a bet, three guided steps and a sandbox.
5. [The Beer Game](https://monkey-got-thumbs.com/chapters/9-explorables/#the-beer-game)Four links that can’t see each other turn a small surge into a boom and bust.
6. [The 85% rule](https://monkey-got-thumbs.com/chapters/9-explorables/#the-eighty-five-percent-rule)One simulated hospital became a universal target, but safe occupancy depends on size.
7. [Does interactivity help?](https://monkey-got-thumbs.com/chapters/9-explorables/#does-interactivity-help)The evidence is thin; predicting before the reveal helps most.
8. [Building an explorable with AI](https://monkey-got-thumbs.com/chapters/9-explorables/#building-an-explorable-with-ai)Nine steps with prompts, from misconception to reader test.
9. [Agents can explore too](https://monkey-got-thumbs.com/chapters/9-explorables/#agents-can-explore-too)The same model gives an agent the same answer, so the invariant becomes a test for machines.
10. [The night before](https://monkey-got-thumbs.com/chapters/9-explorables/#the-night-before)The model works for everyone who’s tried it, and you bet on how the board will read it.
11. [Notes](https://monkey-got-thumbs.com/chapters/9-explorables/#notes)Sources for every claim, with links.

*Arthur’s kitchen · 7:40 p.m. · Week 8*

## The kitchen table

Arthur Penhaligon, the retired telephone-exchange engineer who volunteers at the hospital’s main entrance, keeps his kitchen table under an oilcloth printed with lemons, rubbed white along the edge where his forearms rest. On it, in the order he set them out before you arrived: a brown teapot under a knitted cosy, a plate of ginger biscuits, a slide rule in a leather case, the hour-by-hour arrival figures for the sign-off desk that he asked you for weeks ago, now annotated in pencil, and a green hardback gone soft from handling. The cover says *Traffic Tables* in faded capitals. Rain ticks on the window over the sink.

You put your laptop beside the biscuits and, beside the laptop, the nine steps that Priya Nair, the bed manager, made for the hospital’s board. Nine printed pages, one idea to a page: her forty slides from last week, boiled down until the number that matters is on page one instead of in the last bullet of slide 31.

“Read me her reply again,” Arthur says.

You read it from your phone. Helen Marsh, the chief executive, sent it at 6:12 p.m., three hours after Priya sent the steps round. The letter she mentions is the ministry’s, which she passed on in your first week: senior clinicians’ time “95% productively utilised”, and beds no more than 85% full.

“‘This is the clearest thing anyone has shown me about the sign-off desk. Thank you both. Two questions before the board. What if we only went to 92%, not 95? And does the same thing apply to beds? The letter says 85% there.’”

“Two questions,” Arthur says. “Nine steps. Neither question is in the nine steps.”

“Priya could add a tenth.”

“She could. Then the board asks an eleventh.” He lifts the cosy, pours, and pushes a cup across to you. “When I was an apprentice, the engineers didn’t answer your questions about traffic. They handed you the tables. You’d come in with ‘what if the new estate puts two hundred subscribers on the Harbour exchange?’ and you’d find the row yourself, and it would be the same row the chief engineer would have found. Nobody had to trust your arithmetic. Everyone had the same book. If two engineers disagreed about a route, they didn’t argue about who was cleverer. They opened the book at the same page.”

“Helen hasn’t got a book.”

“No. So we’ll make her one that does the arithmetic while she watches.”

Hora, your AI companion, speaks from the laptop, at the low volume you keep it on in other people’s houses. “A table answers the questions somebody thought to print. A model answers the ones they didn’t. I’d like to unwind it before anyone writes code.”

“Unwind away,” Arthur says.

“Seven things. What does Helen believe that isn’t so? What’s the smallest model that shows her? What does the model predict that her belief doesn’t? What will we ask her to bet before she sees it? Which one thing is she allowed to change? What sentence should she leave with? And what should she be able to predict afterwards, without the model in front of her?”

Arthur draws the slide rule out of its case and lays it parallel to the edge of the table, the way other people straighten a knife. “The belief is easy. A busy desk is a good desk. Idle time looks like waste.”

“And waiting work doesn’t look like anything,” you say. “It sits in an inbox. Nobody walks past an inbox and sees it.”

“Smallest model?” Hora asks.

“One desk,” Arthur says. “Dr Ellery.” Sam Ellery is the consultant who signs off every discharge from Ward 7 and the three other medical wards, working through the drafts the hospital’s software agents write. Arthur turns over the first of Priya’s pages and writes on the back, in pencil, in handwriting that was taught rather than grown: ρ ÷ (1 − ρ). “Drafts arrive when they arrive. Sign-offs take as long as they take, an hour on average. Busy over idle. Every telephone man knew that one.” He taps the pencilled printout. “Your figures say they arrive near enough at random, bar a lump after the morning ward round. Near enough will do for tonight.”

“Then Helen’s first question has an answer,” Hora says. “At 92% busy, a draft waits twelve and a half hours.”

Arthur doesn’t look up. He sets the cursor of the slide rule, moves the slide, and reads. “Twelve and a half until what?”

A pause, short by human standards and long by Hora’s. “Until it’s done. I gave you the time to done: the waiting plus the hour of sign-off itself. The wait before Dr Ellery starts is eleven and a half hours. I mixed the two.”

“And which will Helen think you meant?”

“Whichever one I didn’t. The model has to say which it shows, on the axis, in words. ‘Wait before sign-off starts.’”

“Eleven and a half,” Arthur says, reading off the rule, and he sounds pleased, though whether with Hora or with the slide rule you can’t tell.

Hora opens the rough page it made with Arthur one afternoon in Week 5, when he said they would do it properly at a table one evening. “This is the table,” Arthur says. The page has one slider, running from 50% to 99%, and a curve. The curve lies almost flat across most of the width and then, near the right-hand edge, stands up as if someone had taken hold of the end and bent it. You drag the slider to 80: four hours. To 90: nine. To 95: nineteen, the same nineteen you worked out five weeks ago with Mrs Halloran’s name attached to it. She is in Bed 12, and has been ready to go home since your first week.

Arthur takes the laptop from you, which he hasn’t done before, and drags the slider as far right as it will go. Ninety-nine per cent. The dot leaves the top of the chart and a label says *99 h*. “Four days,” he says, “for an hour’s work.” He pushes again, though the slider has stopped. “And at a hundred?”

“No answer,” Hora says. “At a hundred the queue never stops growing. The formula divides by nothing.”

“Good.” He hands the laptop back. “A model that gives you a number at a hundred per cent is lying to you.”

“Don’t show her the curve,” he says. “Not first. When I trained lads on traffic, we never showed them the table first. We asked them to guess how many lines a bigger exchange would need. Nearly all of them guessed a straight line: twice the calls, twice the lines. Then you showed them the table, where the big exchange gets by on far fewer than twice, and they never forgot it.” He looks at you over his glasses. “Show her the curve and she’ll nod. Let her guess first and she’ll remember being wrong.”

“A bet,” Hora says. “Before the reveal. And I’ll draw what she’d have guessed as a ghost line next to the real one, so the gap is on the screen and not just in her head.”

You think about the second question. “The letter says 85% for beds. Is that the same curve?”

Arthur makes a noise that in a less courteous man would be a snort. “Eighty-five per cent of what? You can’t run a ten-line exchange at the same load as a thousand-line one. Erlang worked that out before the First World War was over. A call that finds every line busy is lost. What happens to a patient who finds every bed full?”

“They wait on a trolley in the corridor.” You saw the corridor at two in the morning on your first night: eleven trolleys, nose to tail.

“Then your beds are lines. Small exchanges run emptier, big ones run fuller, and that’s arithmetic, not opinion. Somebody’s taken one exchange’s number and nailed it to every wall.”

“The 85% figure has a history,” Hora says. “I’ll look it up properly before I say where it came from. I’d rather not guess.”

Arthur sets down the slide rule, which you have learned means he’s about to tell you something that isn’t arithmetic. He turns over Priya’s second page and draws four boxes in a row: *Emergency department*, *Ward 7*, *Sign-off desk*, *Care homes*. Under them, arrows running right, labelled *requests*; above them, arrows running left, labelled *places*.

“I played a game like this on a management course, years ago. Beer, not beds. Four of us at a table, each with a stack of counters, each ordering from the one beside him, two weeks for an order to get there and two weeks for the beer to come back. And a rule: no talking.” He taps the last box. “I was the brewery. I made beer nobody wanted for six weeks and then nothing at all for ten. So did everyone else, in their way. By the end we were furious with each other, and nobody had done anything stupid.”

“The Beer Game,” Hora says. “It’s still played. The pattern it makes has a name: the bullwhip.”

“Your sign-off desk is one link,” Arthur says to you. “Helen will mend that link, and then she’ll find out about the others.”

By half past nine the tea is cold and the laptop holds the beginnings of three things: a bet card and a curve for the sign-off desk, a slider that changes the number of beds, and four boxes with arrows that don’t move yet. You drag the busy slider to 92% for Helen. Eleven and a half hours before sign-off starts. The dot sits well above the ghost line, which says under five.

Arthur watches the dot for a while.

“It gives us the right answer,” he says at last. “But we built it. I’m not sure that counts.”

“What would count?”

“The same answer from somebody who wasn’t at this table. Your chief executive. Ruth on Ward 7. The board.” He considers the laptop. “Your friend’s friends, the ones that write the drafts.”

“The agents,” Hora says. “That’s a test I can run.”

Arthur puts the slide rule back in its case and fastens the strap. “Then run it. In the exchange we never asked whether the engineers believed Erlang. We asked whether they all got the same number.”

## Premises into consequences

An explorable is a shared model that anyone can change and watch respond, built so that everyone who changes it in the same way sees the same result. The idea is older than the web. In 1968 J. C. R. Licklider and Robert Taylor asked what people need in order to understand each other, and their answer was a medium: “a dynamic medium in which premises will flow into consequences”, and “a common medium that can be contributed to and experimented with by all”.[^1] Forty-three years later Bret Victor gave the document form of it a name, the explorable explanation, and in 2024 he said what he had meant by it: an argument whose claims are backed by models a reader can change.[^2]

### Communication as cooperative modelling

Licklider and Taylor’s essay, “The Computer as a Communication Device”, opens with a sentence that sounded like science fiction in 1968: “In a few years, men will be able to communicate more effectively through a machine than face to face.” The argument behind it has aged better. They define communication as “cooperative modeling”. Each person carries a model of the matter in hand, and two people can’t know they are “talking about the same thing” until they put their models outside their heads and compare them. A spoken explanation leaves each model where it was: the listener builds a version, the speaker assumes it matches, and neither sees the difference. That is the [curse of knowledge](https://monkey-got-thumbs.com/glossary/#curse-of-knowledge), which [Chapter 1’s tapping study](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-tappers) measured with songs drummed on a table.

A model on the table is different: both people can change it and watch what it does, and if one has misunderstood, the model shows it. Licklider and Taylor based their forecast on watching that happen in one of Douglas Engelbart’s meetings, where a team worked on the same material on screens. Engelbart’s 1962 report had already pictured the arrangement, a team in which “They can all work on the same symbol structure.”[^3] What matters here is that Licklider and Taylor defined the medium by what it does to agreement.

Two phrases carry the definition. “Premises will flow into consequences” means you change an assumption and the consequence changes in front of you, with no step hidden in anyone’s head. “By all” means no single person owns the model. Together they describe the third [rung](https://monkey-got-thumbs.com/glossary/#rung) of the book’s [coordination ladder](https://monkey-got-thumbs.com/glossary/#coordination-ladder), [structural salience](https://monkey-got-thumbs.com/glossary/#structural-salience): a structure in which the right reading is the obvious one, so people coordinate without first sharing every piece of background. [Chapter 3 draws the ladder](https://monkey-got-thumbs.com/chapters/3-gravity/#the-coordination-ladder), and [gravity, the model case of structural salience](https://monkey-got-thumbs.com/chapters/3-gravity/#gravity), shows the idea working for falling things: a builder with a spirit level, a child with a ball and a physicist all get the same answer. An explorable tries to do the same for things with no physical body, such as a [queue](https://monkey-got-thumbs.com/glossary/#queue), a supply chain or the beds of a hospital.

### The table before the screen

Arthur’s green hardback is a model of the same kind, frozen. Erlang’s traffic tables, which telephone engineers used for decades ([Chapter 4 tells the history of Erlang’s exchange](https://monkey-got-thumbs.com/chapters/4-appliances/#erlangs-exchange)), are premises already flowed into consequences and printed: so much traffic, so many lines, this chance of a lost call. An apprentice and a chief engineer who look up the same row get the same answer. That’s an [appliance](https://monkey-got-thumbs.com/glossary/#appliance) in the book’s sense, expertise done once and handed to everyone. Its limit is the printer’s imagination. A table holds only the rows someone thought to print. What a computer adds is every row nobody printed, computed while you watch.

Seymour Papert made the same point about learning in 1980: “Anything is easy if you can assimilate it to your collection of models.” He wanted computers to be “objects-to-think-with”.[^4] School studies of his Logo language in the 1980s gave mixed results on whether the learning carried over, so the larger hope is [contested](https://monkey-got-thumbs.com/glossary/#contested); the direction, living inside a model for a few minutes, is the one this chapter follows.

### What Victor meant

Bret Victor’s essay “Explorable Explanations”, published on 10 March 2011, proposed three things: reactive documents, in which a reader changes the author’s assumptions and sees the consequences; explorable examples; and contextual information that appears where it’s needed. He wanted “text to be used as an environment to think in.” The phrase caught on, and over the next thirteen years it stretched, in Victor’s words, to mean “any article with interactive pictures”. In a postscript added in February 2024 he noted that “almost all of these articles are pedagogical”, and said what he had meant instead: “a written argument whose assertions are backed by explorable computational models”. A reader who doubted the argument could rebut it by changing the model.[^2]

Victor’s original intent is close to this book’s definition, and the book claims the lineage directly. Helen’s letter from the ministry is an argument: senior clinicians’ time should be “95% productively utilised”. An explorable of the sign-off desk lets anyone on the board test that assertion by changing the one assumption that matters, how busy the desk is, and reading off the consequence. If the board still disagrees, the disagreement is about the model, where it can be examined, not about whose wording sounded better. The author’s own survey of the genre calls this “assumptions as handles”: the reader can disagree with the model itself as well as with the prose.[^5]

Victor also supplies the warning. In *Magic Ink*, a draft dated 2006, he argued that for information software “all interaction is essentially navigation around a data space”, called interactivity “a curse for users and a crutch for designers”, and gave a section the heading “Interaction considered harmful”. Designers, he said, should reach for interaction only after graphic design, history and context have failed.[^6] The champion of interactive documents is also the sharpest critic of needless clicks, and both positions hold. A [signpost](https://monkey-got-thumbs.com/glossary/#signpost) in a waiting room ([Chapter 7 says what a signpost does](https://monkey-got-thumbs.com/chapters/7-signposts/#what-a-signpost-does)) and a [guided sequence](https://monkey-got-thumbs.com/glossary/#guided-sequence) such as Priya’s nine steps ([the close of Chapter 8](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#nine-steps)) need no knob. The explorable earns its interaction at the [core](https://monkey-got-thumbs.com/glossary/#core), where the point is to let people test a model, which is why [Chapter 6 puts the expert and the explorable there](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-expert-at-the-core).

### The same answer, or the same open question

No model is right in every detail, and the model of the sign-off desk says in its caption what it gets wrong. The test of an explorable is that everyone who pushes on it with the same inputs gets the same output, and can see what it assumes. When a model can’t settle a question, as the model of beds later in this chapter can’t settle Port Hallam’s own bed target, everyone should see the same unresolved outcome: the same open question, in the same place, with the same missing number. That’s what structural salience offers a group facing a question nobody can answer yet, and it’s what [Chapter 10’s same-reading test](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-same-reading-test) checks for.

## The anatomy of an explorable

A working explorable has seven parts, and each can be written down before anyone writes code: the misconception it corrects, the smallest model that breaks it, a prediction the model makes and the misconception doesn’t, a bet the reader places before seeing the answer, one knob, a takeaway that survives being said in one plain sentence, and an invariant, something the reader can predict afterwards without the model. The list comes from the explorable builder written for this book’s site, which keeps the parts in a short file called `core.yaml`.[^5] They are the seven questions Hora asked at Arthur’s kitchen table, and each answer can be checked by someone other than its author. Figure 9.1 sets them out for the sign-off desk.

| Part | The question it settles | The answer for the sign-off desk |
|---|---|---|
| Misconception | What does the reader believe that isn’t so? | Keeping people nearly fully busy is efficient: a bit more busy means only a bit more waiting. |
| Minimal model | What is the smallest model that breaks the belief? | One desk, random arrivals, sign-offs averaging an hour: wait before work starts = ρ ÷ (1 − ρ) hours. |
| Surprising prediction | What does the model predict that the belief doesn’t? | From 80% to 90% busy the wait more than doubles, from 4 hours to 9; at 95% it roughly doubles again, to 19. |
| Bet | What will the reader commit to before seeing it? | “The team is now 90% busy. How long does a task wait now?” About 4½, 6 or 9 hours. |
| Knob | Which one thing may the reader change? | How busy the desk is, from 50% to 99%. |
| Takeaway | What sentence should the reader leave with? | “Keeping everyone nearly 100% busy doesn’t make work go faster. It makes work wait.” |
| Invariant | What can the reader predict afterwards, without the model? | That going from 90% to 95% busy roughly doubles the wait again. |

Figure 9.1 An explorable is seven decisions you can write down before writing any code. Read each row from left to right: the part, the question it settles, and the answer chosen for the sign-off desk at Arthur’s kitchen table. Wording from the author’s specification; numbers from the model in Figure 9.2.

### Where the craft is

The table holds the answers; a few details hold the craft. The misconception comes with its reason, and the builder’s file records why this one tempts: “Idle time is visible and looks like waste. Waiting work is invisible: it sits in inboxes, not on anyone’s calendar.” A good misconception comes from people who hold it. Arthur’s apprentices, guessing straight lines for the size of an exchange, gave him his; Helen’s letter gave this one. The minimal model is kept as small as it will go, because every extra moving part is another place where two readers can come away with different pictures. The bet’s wrong options come from the misconception itself, so that a sensible person could pick wrong: in the bet that opens [this chapter’s explorable of the sign-off desk](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower), “about 4½ hours” is exactly what the straight-line belief predicts. And there is one knob, because a second halves the reader’s attention; the cases at the model’s edge, such as more signers or steadier sign-offs, go into the caption.

The invariant is the test, and the part most often missing. The builder’s file states it as a sentence about the reader: “Reader can predict that going from 90% to 95% busy roughly doubles waiting again, without running the model.” If readers can do that afterwards, the explorable worked; if they can’t, it didn’t, however handsome it looks. That makes an explorable’s success measurable, and it’s the hinge between this chapter and [Chapter 10’s case for bets before reveals](https://monkey-got-thumbs.com/chapters/10-did-it-land/#bets-before-reveals).

### Build the object before you name it

The builder’s file has a small, sharp note on one word. It lists “utilisation” with the connotation “efficiency, making good use of people”, and marks the effect of that connotation as “misleads”. The word carries the misconception inside it, so the explorable leads with plain words, “how busy the sign-off desk is”, and puts the technical name in brackets only after the curve is built. That follows the rule [Chapter 3 takes from the philosophy of names](https://monkey-got-thumbs.com/chapters/3-gravity/#composed-meaning): a name is a pointer, and it works only once the reader holds what it points at. From here on this chapter uses [utilisation](https://monkey-got-thumbs.com/glossary/#utilisation) for the share of time a desk, a person or an agent is busy, now that you know where the word can lead.

### What the best-known explorables do

Vi Hart and Nicky Case’s “Parable of the Polygons”, published in December 2014 and placed in the public domain, has all seven parts. Its misconception is that a divided town needs strongly prejudiced residents. Its minimal model is Thomas Schelling’s segregation model of 1971: shapes that move only “if less than 1/3 of my neighbors are like me”. Its surprising prediction is that this mild preference still produces a sharply divided board, and its knob, a bias slider, shows that lowering the bias afterwards doesn’t undo the division. Its takeaway is a single line: “Small individual bias can lead to large collective bias.”[^7] It’s the same Schelling whose [focal points appear in Chapter 3](https://monkey-got-thumbs.com/chapters/3-gravity/#focal-points). A story about him, that he worked the model out by hand with coins on a board long before anyone made it clickable, is widely repeated but wasn’t pinned to a source for this book, so it stays [hearsay](https://monkey-got-thumbs.com/glossary/#hearsay).

Case’s “The Evolution of Trust” (July 2017) rebuilds Robert Axelrod’s tournaments of the repeated prisoner’s dilemma as a thirty-minute game. Its knob is noise. With a 5% chance of mistakes, a forgiving strategy Case calls “Copykitten”, which retaliates only after two cheats in a row, beats strict tit-for-tat, and [Chapter 2 uses the same result](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#forgiveness-in-noise) for the benefit of the doubt. One design choice in it shows how seriously Case took the bet. He renamed tit-for-tat “Copycat”, by the account in the research for this book, so that players wouldn’t pick it just because they’d heard the famous name. A bet answered by reputation measures nothing.[^8]

Bartosz Ciechanowski sets the bar for craft. Since 2019 he has published eighteen long interactive articles, on gears, GPS, the mechanical watch, the bicycle, the airfoil and the Moon among others, at two to four a year, supported by readers’ donations.[^9] Each rebuilds a familiar object from first principles with dozens of live figures. The rate is the point: it is what an explorable costs when one skilled person does all of it.

Case’s own method has three moves: make the reader love your question; climb from concrete play to the general idea, linking steps with “but” and “therefore” instead of “and then”; end with a sandbox, so the learner can go past the teacher.[^10] This chapter’s first explorable follows him and the builder’s file: a bet, three guided steps, then a sandbox.

### Victor’s ladder of abstraction

Case’s middle move borrows from Victor’s “Up and Down the Ladder of Abstraction” (October 2011): control each parameter, step up by drawing every outcome over one of them at once, then step down to a single concrete case. “The most powerful way to gain insight into a system,” Victor writes, “is by moving between levels of abstraction.”[^11] His ladder runs from one case to all cases inside a model, unlike the book’s coordination ladder, whose five rungs are different ways people come to do the same thing. The explorable of the sign-off desk uses Victor’s three levels: one draft waiting in a queue, one desk at one level of busyness, and the whole curve across every level.

### What the anatomy rules out

The seven parts rule out two common failures: the sandbox without a question, sliders nobody has a reason to move, which is Victor’s “crutch for designers”; and the point hidden behind a click, which most readers never make ([Chapter 7 tells how that finding turned into a myth](https://monkey-got-thumbs.com/chapters/7-signposts/#myths-about-pictures)). So every explorable in this chapter also has a static version, computed from the same code, and readers who never touch a slider get the same answers as readers who do.

## Busier means slower

At a single sign-off desk, waiting doesn’t rise in step with how busy the desk is. It stays low across most of the range and then climbs steeply as the desk approaches full, so the last few points of utilisation cost far more waiting than the first. This section’s explorable, built at Arthur’s kitchen table for Port Hallam’s board, follows the author’s specification field by field, so it starts with a bet, before any curve is shown.

---

**Bet 9.1**

A team is 80% busy, and a new task waits about 4 hours before anyone starts it. The team takes on more work and is now 90% busy. How long does a task wait now?

Picture Dr Ellery’s sign-off desk: drafts arrive at random, each sign-off takes about an hour on average, and the desk does one at a time.

- About 4½ hours
- About 6 hours
- About 9 hours (the answer)

**What happened:**

About 9 hours. In the simplest model of one desk with random arrivals, the average wait before work starts is busy divided by spare, times the average job time. At 80% busy that’s 0.8 ÷ 0.2 = 4 hours. At 90% it’s 0.9 ÷ 0.1 = 9 hours: ten more points of busy, and the wait more than doubles. “About 4½ hours” is what you’d expect if waiting grew in step with busyness, which is the belief this explorable exists to break. “About 6 hours” is the cautious middle, and still a third short. The research for this book checked these numbers, and 19 hours at 95%, by calculation and by simulating 400,000 arrivals.[^12] Hold one pattern for Figure 9.2: the spare time halved, from 20% to 10%, and the wait roughly doubled.

---

Figure 9.2 walks you through three steps, at 80%, at 90% and then a prediction of your own for 95%, before it hands you the slider. The solid line is the model. The dashed one is the ghost of the misconception: a straight line that agrees with the model at 80% and then rises in step with busyness, as most people’s intuition does.

Busier means slower

[Figure: Average wait before sign-off starts against how busy the desk is: the curve stays low, then turns sharply upwards, passing 4 hours at 80%, 9 at 90% and 19 at 95%, while the straight-line guess barely rises.]

| How busy | Spare time | Wait before sign-off starts | The straight-line guess | Drafts waiting |
|---|---|---|---|---|
| 50% | 50% | 1 h | 2.5 h | 0.5 |
| 80% | 20% | 4 h | 4 h | 3.2 |
| 85% | 15% | 5.7 h | 4.3 h | 4.8 |
| 90% | 10% | 9 h | 4.5 h | 8.1 |
| 92% | 8% | 11.5 h | 4.6 h | 10.6 |
| 95% | 5% | 19 h | 4.8 h | 18 |
| 98% | 2% | 49 h | 4.9 h | 48 |
| 99% | 1% | 99 h | 5 h | 98 |

*Computed from the model (one sign-off desk, random arrivals, sign-offs averaging 1 hour). “Guess” is the straight line that agrees with the model at 80%.*

Figure 9.2 Keeping everyone nearly 100% busy doesn’t make work go faster. It makes work wait. Follow the three steps, predict the wait at 95% before you see it, then drag the slider: the dashed ghost is the straight-line guess, and the red gap is what it misses. Below, the same desk runs as a seeded simulation: press Play, skip ahead, or run it again with different random arrivals. The model is the single-server queue: one desk, drafts arriving at random, sign-off times varying at random around an hour, first come first served, averaged over a long run. More signers sharing one queue, or steadier sign-offs, would shorten the wait. The wait shown is before sign-off starts; add an hour for the time until a draft is done. Sources: the standard M/M/1 result, checked for this book by calculation and simulation; the explorable’s design from the author’s specification.[^12][^5]

### Halve the slack, double the wait

The formula is short enough to carry in your head. The average wait before work starts is ρ ÷ (1 − ρ) times the average job time, where ρ is the utilisation and 1 − ρ is the spare time: busy over spare. With sign-offs averaging an hour, 80% busy gives 0.8 ÷ 0.2 = 4 hours; 90% gives 0.9 ÷ 0.1 = 9; 95% gives 0.95 ÷ 0.05 = 19; 98% gives 49; and 99% gives 99, four days of waiting for a one-hour job.[^12] From 80% to 90% the wait is multiplied by 2.25, and from 90% to 95% by 2.11. Each time the spare time halves, the wait roughly doubles.

That sentence is the explorable’s invariant, and it makes the idea portable: to know that a desk going from 90% to 95% busy will roughly double its waits, you need only notice that its spare time has halved. Helen’s first question has the same kind of answer. At 92% busy the spare time is 8%, and 0.92 ÷ 0.08 = 11.5 hours, between the 9 hours the agents’ extra drafts produce and the 19 the ministry’s letter would. The queue grows the same way. The average number of drafts waiting, ρ² ÷ (1 − ρ), is 3.2 at 80% busy, 8.1 at 90% and about 18 at 95%.

At ten past seven Dr Sam Ellery stops at the sign-off desk on the way out, coat already on, and you turn the laptop round. They read the bet twice and choose “about 6 hours”. Then they press Next, watch the dot climb to 9, and stand very still.

“I said six,” they say. “I’ve been living at nine for weeks, and I still said six.” They drag the slider to 95 without being asked, read 19, and drag it back to 90 as if that might help. “The letter calls this productive.”

“The letter is about your hours,” Hora says. “The model is about the drafts. Both are true at once.”

### The right worry, the wrong curve

Practitioners have warned about this curve for decades, sometimes with the wrong word. Donald Reinertsen’s widely read *The Principles of Product Development Flow* gives, as principle Q3, “Capacity utilization increases queues exponentially”.[^13] The worry is right and the word is wrong. An exponential curve grows by the same factor over every equal step and stays finite at every point. The queueing curve, 1 ÷ (1 − ρ), is hyperbolic: gentle over most of its range, then rising without any limit as the spare time approaches zero. At 100% busy the model has no answer at all, because the queue grows for ever. “Exponential” tells a reader that each extra point of busyness costs a bit more than the last; “hyperbolic” tells them the last few points cost more than all the others put together. An expert’s loose word, repeated, becomes the version most people carry: one way a statement picks up extra [readings](https://monkey-got-thumbs.com/glossary/#readings) on its way out from the core ([Chapter 5 counts them](https://monkey-got-thumbs.com/chapters/5-the-bubble/#counting-readings)).

### Which wait?

Hora’s slip at the kitchen table is the commonest mistake with this model, so the explorable names its quantity on the axis. The wait before sign-off starts is 4, 9 and 19 hours at 80%, 90% and 95% busy; the time until a draft is done adds the hour of sign-off: 5, 10 and 20. [Little’s law](https://monkey-got-thumbs.com/glossary/#littles-law), which [Chapter 3 calls the gravity of queues](https://monkey-got-thumbs.com/chapters/3-gravity/#littles-law), checks either figure against a count: the average number of drafts at the desk equals the rate they arrive times the time each spends there. At 90% busy, drafts arrive at 0.9 an hour and each spends 10 hours at the desk, so 0.9 × 10 = 9 drafts are there on average, about eight waiting and nearly one being signed. Little’s law holds with almost no assumptions, which makes it a good check on any queueing model, this one included.[^14]

### What the model assumes, and where the edge begins

The model is the core statement about queues, and its conditions have to travel with it: one server, random arrivals, job times that vary at random, a long run. Change any of these and the numbers change, though the shape survives as long as something still varies. That boundary is where the core of queueing’s [context bubble](https://monkey-got-thumbs.com/glossary/#context-bubble) hands over to its [edge](https://monkey-got-thumbs.com/glossary/#edge), which [Chapter 5’s explorable of the queueing bubble](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-queueing-bubble) walks through.

Two changes matter most at Port Hallam. The first is more servers drawing on one queue. At 95% busy, one server gives an average wait of 19 job-lengths; two servers sharing a single queue, each 95% busy, give about 9.3; ten give about 1.6; fifty give about 0.25. Those figures come from Erlang’s waiting formula, the one [Chapter 4’s Erlang calculator](https://monkey-got-thumbs.com/chapters/4-appliances/#the-erlang-calculator) puts in your hands, and they explain why a big call centre can run hotter than a small team ([Chapter 7’s pooled queue](https://monkey-got-thumbs.com/chapters/7-signposts/#the-other-lane) shows the effect at the supermarket).[^15] The second change is [variability](https://monkey-got-thumbs.com/glossary/#variability). Kingman’s approximation multiplies busy-over-spare by a variability factor, which is 1 when arrivals and job times are as random as the model assumes and falls towards 0 as they become regular. With random arrivals and perfectly regular one-hour sign-offs the factor is a half, so the wait halves; with no variability anywhere there is no wait even at 99% busy.[^16] Dr Ellery’s sign-offs run from twenty minutes to three hours, so the real desk’s numbers will differ from the model’s, though not its shape.

Reinertsen’s own conference slides show the curve with the conditions attached, in a footnote: “Assumes M/M/1/Infinite Queue”. When the chart is retold without the footnote, people apply it to fifty-person teams where it doesn’t hold.[^17] Figure 9.2’s caption is its footnote, written out in words.

## The Beer Game

When each link in a chain orders against delays and sees only the requests of the link next to it, a small, steady rise in demand at the front becomes a boom and then a bust at the back. The pattern is called the bullwhip. MIT’s Beer Game has produced it in classrooms for decades, and Procter & Gamble and Hewlett-Packard found it in their own order books. Nobody has to make a mistake for it to happen, which makes it a problem of [common knowledge](https://monkey-got-thumbs.com/glossary/#common-knowledge) more than of competence. In the model built here for Port Hallam’s chain, letting every link see what the front door sees shrinks the whip a great deal without removing it.

### Four players and a rule against talking

The game is credited to Jay Forrester’s group at MIT around 1960. Four players run a beer supply chain: a retailer, a wholesaler, a distributor and a factory. Each sees only the orders arriving from the player in front, and places their own orders with the player behind. Orders take two weeks to arrive and beer takes two weeks to come back. Only the retailer sees what customers buy. And nobody may talk.[^18]

John Sterman studied the game as an experiment. In a 1989 paper he reported that the players’ decisions “systematically diverge from optimal behavior”, and he explained them with an anchoring-and-adjustment rule: players start from the demand they expect and adjust towards the stock they want, while staying “insensitive to the feedbacks from their decisions to the environment”. The feedback most often ignored is beer already ordered and not yet received. Sterman’s paper wasn’t read in full for this book; its abstract and standard accounts of the game were.[^18]

The game touches all three constraints that [Chapter 1 sets on collaboration](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-amplifier). Keeping track of every order still in the pipe is more than one mind can carry: [bounded rationality](https://monkey-got-thumbs.com/glossary/#bounded-rationality). Each player knows only their own slice, and nobody knows what everyone knows: [the common-knowledge constraint](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-two-common-knowledge). And the rule against talking is an [imposed ruleset](https://monkey-got-thumbs.com/glossary/#imposed-ruleset) by design, closed to change by the players, which makes the game the cleanest classroom version of [the third constraint, rules imposed from outside](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-three-imposed-rules).

### Nappies, printers and a jam with no cause

In 1997 Hau Lee, V. Padmanabhan and Seungjin Whang described the same pattern in real companies. Procter & Gamble looked at Pampers and found that retail sales varied only modestly, distributors’ orders swung more, and the company’s own orders to suppliers such as 3M swung most of all. Hewlett-Packard saw the same amplification running back from a reseller’s printer orders to its chip division. Procter & Gamble named it the bullwhip effect.[^19] Babies don’t use more nappies in some weeks than in others. The swings were made by the chain.

A physics experiment shows the same thing with no orders at all. In 2008 Yuki Sugiyama and colleagues asked twenty-two drivers to cruise at about 30 km/h, evenly spaced, round a 230-metre circular track. With no obstacle anywhere, a stop-and-go jam formed and travelled backwards round the circle at about 20 km/h, the speed of jams on real motorways. The authors’ conclusion: “a bottleneck is only a trigger and not the essential origin of a traffic jam.”[^20] Nobody is to blame, and everyone is in the jam. That’s the bullwhip’s lesson too, and it changes what a fair-minded person should conclude when the next link behaves badly: if the structure makes the swings, extending the [benefit of the doubt](https://monkey-got-thumbs.com/glossary/#benefit-of-the-doubt) is simply the accurate reading, as [Chapter 2’s account of high-trust collaboration](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#what-high-trust-means) would predict.

On Thursday night you play it at Arthur’s table with sugar cubes. Priya is the emergency department and you are Ward 7. Ruth Okafor, Ward 7’s charge nurse, who says she came for the biscuits, is the sign-off desk, and Arthur is the care homes. Hora deals the demand on your phone, which only Priya may look at. Nobody may talk. In the fourth round the demand goes up from three cubes to four and stays there. By the ninth round Ruth is asking Arthur for nine, and by the fourteenth Arthur has a heap of cubes in front of him the size of a fist and is asking for none.

“There,” he says, breaking the rule at last. “Now you’ve all been furious with me. Did anyone do anything stupid?”

Ruth looks at her slips of paper for a long moment. “No,” she says. “That’s what I don’t like about it.”

### Port Hallam’s chain

Figure 9.3 plays the game with the hospital’s links, the chain Arthur drew on the back of Priya’s second page. Requests travel back along it and places come forward. The emergency department needs beds for the patients it admits, so it asks Ward 7. Ward 7 can free a bed only by discharging someone, so it asks the sign-off desk. The sign-off desk can discharge patients who need care only when a care home has a room, so it asks the care homes. The care homes ask for new rooms to be opened; those come from outside the chain and always arrive, late. Each link keeps a buffer of ready places, a week’s normal demand, and asks the link behind for more when it runs low. Requests take two weeks to arrive and places two weeks to come back, as in the original game.

Every link asks with the same rule, in the spirit of Sterman’s anchoring and adjustment:

- start from the demand you expect, a running average that moves 30% of the way towards the latest requests each week;
- add a quarter of the gap between the buffer you want and the one you have;
- add a quarter of the gap between what should be on its way and what is, counting only 30% of what you’ve already asked for.

That last weight is the failing Sterman described, losing track of what’s in the pipe. The weights are this book’s choices, set to behave like a cautious person, not Sterman’s estimates, and the explorable lets you change the last. Every request is one place for one patient, the game’s simplification kept on purpose: most real patients go home and never need a care home, so read the chain as following the ones who do.

Then comes the winter surge. In week 4, demand at the front door rises from about 12 places a week to about 16, a third more, and stays there, with an everyday wobble of a place or two either way.

---

**Bet 9.2**

Demand at Port Hallam’s front door rises from about 12 places a week to about 16 and stays there. The care homes, at the far end of the chain, see only what the sign-off desk asks them for. In their busiest week, how many new rooms do the care homes ask for?

Every link uses the same sensible rule, and nobody makes a mistake.

- About 16, the surge passed along
- About 25
- About 45 (the answer)

**What happened:**

About 45. In the model’s default run, front-door demand never goes above 19 in a week, but each link further back asks for more than the one before it: the emergency department for up to 20 places, Ward 7 for up to 24, the sign-off desk for up to 34, and the care homes for up to 45 new rooms, nearly three times the new level of demand. Then the care homes, holding rooms nobody has come for, ask for no new rooms at all in 13 of the 40 weeks. Each link reacts sensibly to what it can see; what it can’t see is how much is already on its way. Over 200 runs with different week-to-week wobbles, the care homes’ peak stayed between 38 and 60 in eight runs out of ten and never fell below 30. “About 16” is what a chain of perfect relays would pass on.

---

The Beer Game, played as Port Hallam’s chain

[Figure: Four small charts, one per link: front-door demand rises from 12 to about 16 places a week, but each link further back swings harder, and the care homes ask for up to 45 new rooms in a week, then none for 13 weeks.]

| Setting | Emergency department | Ward 7 | Sign-off desk | Care homes | Weeks care homes asked for nothing |
|---|---|---|---|---|---|
| Board off, counting 30% of what is on its way (the default) | 20 | 24 | 34 | 45 | 13 |
| Shared board on | 20 | 20 | 21 | 22 | 0 |
| Board off, counting everything on its way | 19 | 22 | 27 | 32 | 0 |
| Both: shared board and counting everything | 19 | 20 | 20 | 20 | 0 |

*Computed from the model, default run (the same week-to-week wobble in every row). Peaks are the most places asked for in any one week; front-door demand peaked at 19.*

Figure 9.3 When each link sees only the requests of the link in front, a one-third rise in demand becomes a swing of nearly three times at the far end, then a bust: in the default run the care homes ask for up to 45 new rooms a week, then for none in 13 weeks. Each panel is one link: grey is front-door demand, blue is what that link asks the next one for. Turn on the shared board to let every link forecast from front-door demand; raise the slider to make each link count more of what it has already asked for; Run again draws a new wobble; the names menu swaps in the original game’s retailer, wholesaler, distributor and factory. The model: four links, two-week delays each way, a buffer of one week’s demand, and anchoring and adjustment with this book’s weights (forecast 30%, gap correction 25%, pipeline counted at 30%). It illustrates the mechanism; it doesn’t forecast any real hospital. Sources: the game’s rules and Sterman’s account of players, as reported.[^18]

### What the shared board does

The obvious fix is to let every link see what the front door sees: a shared board like [the one that went up on Ward 7’s wall in Chapter 3](https://monkey-got-thumbs.com/chapters/3-gravity/#the-board-on-the-wall), but for the whole chain. In the model it helps a great deal. With the board on, every link forecasts from front-door demand, and in the default run the care homes’ busiest week falls from 45 new rooms to 22, with no weeks of asking for nothing; over 200 runs the board-on peak stayed between 21 and 24 in eight runs out of ten. The whip doesn’t vanish, though. The care homes still overshoot the new demand of 16, and later dip as low as 12 while their extra rooms are used up, because each link still corrects its own buffer and still counts only 30% of what is already on its way.

Counting what’s on its way helps by a different route: with the board off but every link counting all it has asked for, the care homes’ peak is 32. With both, the peak is 20 and the low point 16, and the chain passes the surge along almost as cleanly as a relay. The table under Figure 9.3’s static version lists all four settings.

Real players are less tidy than the model’s links. Croson and colleagues, in work from 2005 that Wikipedia’s article on the game reports and this book hasn’t read, found that giving players perfect information didn’t fully fix how the team performed.[^21] That fits the model, and it reads naturally in the book’s terms (the reading is the book’s, not theirs). A number every link can see is shared information: each holds the same fact, but none knows what the others will do with it, so each still orders against a guess. In the model, what stops the whip is a rule every link uses and can count on every other link using: forecast from the front door, and count what’s already on its way. That is a structure, the third rung of the coordination ladder, and it’s why the explorable puts the board and the rule on one screen for everyone at once.

The far end of Port Hallam’s chain is the care homes. When one link of a chain speeds up, the slowest link left sets the pace, which is [the subject of Chapter 11’s moving bottleneck](https://monkey-got-thumbs.com/chapters/11-edges-move/#the-bottleneck-moves).

## The 85% rule

The rule that hospital beds should be no more than 85% full is not a law of nature. It began as the result for one simulated 200-bed hospital in 1999, hardened into a target applied to hospitals and wards of every size, and reached Port Hallam in Helen’s letter from the ministry. Erlang’s loss formula shows why no single number can fit. To give arriving patients the same small chance of finding no bed, a small ward has to run emptier than a large one, and a large hospital that pools its beds can run fuller than 85% with less risk than a small ward running below it.

### One hospital, simulated

The figure comes from a paper in the *BMJ* of 17 July 1999 by Adrian Bagust, Michael Place and John Posnett. They simulated one hypothetical English hospital with a pool of 200 beds for emergency admissions, at different average occupancies, and worded their finding carefully: “Risks are discernible when average bed occupancy rates exceed about 85%.” At 85% their model hospital was short of beds on about four days a year; above 90% it had regular “bed crises”. England’s acute hospitals were then averaging 78.9%. Their model also found that the size of the pool mattered, though only below about 150 beds, so the authors themselves never claimed one number for every ward.[^22]

### How a finding became a rule

The conditions fell away as the number travelled. In Australia, emergency-medicine bodies took up 85% as a general target, and a 2004 position paper from the Australasian College for Emergency Medicine attributed the figure to Erlang. In 2010 Christopher Bain, Peter Taylor, Geoff McDonnell and Andrew Georgiou wrote in the *Medical Journal of Australia* that the idea of one safe occupancy for all situations was “a simplistic interpretation”, and that “no professional queueing theorist would support” it. Their critics replied in the same journal, and the argument is still live: [contested](https://monkey-got-thumbs.com/glossary/#contested). Both sides agree that hospitals need slack.[^23]

By the time the number reached Helen’s desk it was an imposed ruleset in exactly the book’s sense: set from outside, with its reasons left behind, and not open to change at her level, which is how [Chapter 1 defines the third constraint on collaboration](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-three-imposed-rules). The letter pairs it with the 95% target for clinicians’ time, so Port Hallam is asked to keep its senior doctors nearly full and its beds comfortably empty, each by a single number. Neither number is foolish. The 85% figure is a finding about one place with its conditions taken off, and the 95% target, wherever it came from, makes the same move: one number for every desk.

---

**Bet 9.3**

Ward 7 has 28 beds. Suppose it does exactly what the letter asks and averages 85% full. How often does a patient arriving for Ward 7 find every bed already taken?

Patients arrive at random and stay for varying times.

- Almost never: under 1 in 100
- About 1 in 20
- About 1 in 8 (the answer)

**What happened:**

About 1 in 8. Erlang’s loss formula, the one telephone engineers used to count lost calls, gives 11.8% for a 28-bed ward averaging 85% full: about one moment in eight, every bed is taken, and a patient who arrives then has nowhere to go. A 10-bed unit at the same 85% is full about a third of the time; a 300-bed hospital pooling all its beds, about 1 time in 1,800. Same average, three different worlds, because random arrivals and departures don’t even out over a few beds the way they do over hundreds. The model has no weekday or seasonal pattern; real hospitals have both, which makes things worse.[^24]

---

### Erlang’s lines, Port Hallam’s beds

Arthur’s leap at the kitchen table, from telephone lines to beds, is exact. Erlang’s 1917 loss formula gives the share of calls that find every line busy from just two numbers: how many lines there are, and the traffic offered to them, which is the rate of calls times the average length of a call.[^15] Swap lines for beds and calls for patients and nothing else changes: the traffic becomes admissions times average stay, and the formula gives the share of arriving patients who find every bed taken. Occupancy is the average number of beds full divided by the number of beds. Turned round, the formula answers the question the letter skipped: for a ward of a given size, how full can it run on average before more than, say, 1 in 20 arriving patients find no bed?

The answers, computed with the same code as Figure 9.4, are these. Allowing 1 in 20 to find no bed, a 10-bed unit can average about 59% full, Ward 7’s 28 beds about 78%, a 50-bed pool about 85%, a 200-bed pool about 94%, and Port Hallam’s 300 beds, if they were one pool, about 96%. The single 85% line crosses the curve at 52 beds. Below that size, 85% is too full; above it, 85% leaves empty beds that could have been used. With the stricter standard of 1 in 100, the crossing moves to 121 beds, not far from the 150 below which Bagust’s model found that size mattered.[^24]

How full is safe?

[Figure: The safe average occupancy rises with the number of beds: with 1 in 20 arrivals allowed to find no bed, about 59% for 10 beds, 78% for 28, 94% for 200 and 96% for 300, crossing the single 85% rule at about 52 beds.]

| Beds | Safe occupancy, 1 in 100 find no bed | Safe occupancy, 1 in 20 find no bed | At 85% occupancy, share who find no bed |
|---|---|---|---|
| 10 | 44.2% | 59% | 32.7%, about 1 in 3 |
| 28 (Ward 7) | 65.9% | 77.6% | 11.8%, about 1 in 8 |
| 50 | 75% | 84.6% | 5.3%, about 1 in 20 |
| 100 | 83.2% | 90.5% | 1.5%, about 1 in 65 |
| 200 | 89% | 94.3% | 0.25%, about 1 in 400 |
| 300 (Port Hallam) | 91.5% | 95.8% | 0.055%, about 1 in 1,800 |
| 500 | 93.9% | 97.2% | 0.003%, fewer than 1 in 10,000 |

*Computed from Erlang’s loss formula (random arrivals and stays; a patient who finds every bed full is turned away). Occupancy is the average number of beds full divided by the number of beds.*

Figure 9.4 Safe occupancy depends on size: small wards must run emptier and big pooled hospitals can run fuller, so one number can’t fit both. Drag the number of beds or press a preset, and choose how many arriving patients may find no bed. The dashed line is the single 85% rule; the dot is the highest average occupancy that meets your standard. The second chart holds the pool at the letter’s 85% and shows how often each number of beds is full; red is every bed taken. The model is Erlang’s loss formula: random arrivals, varying stays, and a patient who finds every bed full is turned away. It has no weekdays, winters or corridors, all of which make real hospitals worse, so its safe levels are upper limits. Sources: Erlang’s formula, computed for this book and matching the research’s own calculation.[^24]

### Why big pools can run fuller

The reason is the one behind [Chapter 7’s single queue at the supermarket](https://monkey-got-thumbs.com/chapters/7-signposts/#the-other-lane). Random arrivals and departures make the number of beds in use swing about its average, but the swing grows only with the square root of the pool’s size, while the number of spare beds grows in proportion to it. At 85%, a 300-bed pool averaging 255 patients swings by about 16 beds either way, roughly a third of its 45 spare beds. A 28-bed ward averaging 24 swings by about three, most of its four spare beds, and the swings it would make past its last bed are the patients it turns away. The lower chart in Figure 9.4 shows it: at the same 85%, Ward 7’s spread of beds in use runs right up against its last bed, while a 300-bed pool’s sits well clear of its own.

Priya Nair tries the bed explorable in her office the next morning, between two phone calls about trolleys. She starts at 300 beds, where the dot sits above the dashed line, and nods: the hospital-wide number in her spreadsheet looks fine. Then she drags the slider down to 28. The dot slides under the line and keeps going.

“So the letter’s number is too full for Ward 7 and too cautious for the hospital,” she says. “Both at once.”

“If the hospital were one pool,” Hora says. “It isn’t. A bed on one specialty’s ward can’t always take another’s patient. How much of Port Hallam behaves like one pool is the number the model can’t give you.”

Priya looks at the screen for a moment, then opens a new tab in her spreadsheet and types a heading: *Which beds can lend to which.*

### What the model leaves out

Erlang’s formula carries conditions. It assumes patients arrive at random at a steady rate, but real hospitals have weekly and seasonal patterns, more admissions on some days and fewer discharges on others. That is why the story the porter Tomasz Wójcik tells in the lift, that Ward 7 always fills on Mondays, turns out [partly true](https://monkey-got-thumbs.com/chapters/5-the-bubble/#stories-in-the-lift). Every such pattern pushes the safe levels below the formula’s. It assumes a patient who finds no bed is turned away and gone, when real patients wait on trolleys in the corridor or go to another ward, pooling by improvisation at a cost the formula doesn’t count. And it treats a hospital as one pool when it is several.

So the model gives the board one settled answer and one open question. One number cannot fit a 10-bed unit and a 300-bed pool: that’s settled, for anyone who drags the slider. What Port Hallam’s own number should be depends on how much of the hospital pools, and the model shows that to be the decisive missing figure without being able to supply it. Priya’s new tab is the first attempt to measure it.

## Does interactivity help?

The evidence that interactivity by itself helps people understand is thin. The best-supported piece is asking people to predict before they see the answer. Animation alone shows no reliable benefit over a good static picture, and most readers never touch optional controls. So an explorable has to carry its main point in static text and pictures, and save interaction for the one thing only interaction can do: let a reader test the model for themselves.

### What the reviews found

In 2020, in the online journal *Distill*, Fred Hohman, Matthew Conlen, Jeffrey Heer and Duen Horng (Polo) Chau reviewed the research on interactive articles. They found support for a few techniques, among them predict-then-reveal, splitting material into segments, embedded quizzes and personalisation. But they called the evidence limited: “only a fraction of readers interact with non-static content”, interaction can distract, and because it is costly to build, authors should use it only where it serves the message.[^25] In the field’s own judgement, interactivity is promising and under-tested, which this book labels [contested](https://monkey-got-thumbs.com/glossary/#contested).

Animation fares worse. Barbara Tversky, Julie Bauer Morrison and Mireille Bétrancourt reviewed the studies in 2002 and found that when animated graphics seemed to beat static ones, the animations usually carried more information, or added interaction or prediction. Against static graphics that showed the same information, animation of complex systems showed no reliable benefit, often because it was too fast or too complicated to take in.[^26] Watching something move isn’t seeing how it works.

### Predict, then see

The interaction with the best evidence behind it is the cheapest one. In controlled online experiments with 378 participants, Yea-Seul Kim, Katharina Reinecke and Jessica Hullman asked people to draw their prediction of a dataset before seeing it, and then to explain the gap. They recalled and understood the data better than a control group, and the effect held for people with little prior knowledge.[^27] It’s one study, run with paid online participants and not independently replicated, so it is [contested](https://monkey-got-thumbs.com/glossary/#contested), but it agrees with the wider research on prediction and self-explanation. The *New York Times* used the same move in its “You Draw It” pieces, asking readers to sketch the line they expected before revealing the real one. Every explorable in this chapter starts with a bet for this reason, and [Chapter 10 explains why a bet before the reveal also measures whether a point landed](https://monkey-got-thumbs.com/chapters/10-did-it-land/#bets-before-reveals).

### The 85% who didn’t click

The most quoted number about interactive graphics is a misreading. It’s often said that 85% of *New York Times* readers ignore interactive graphics. The figure came from Gregor Aisch’s count of clicks on one prominent button in a couple of the paper’s graphics in 2015. The 85% “didn’t click the button”, he wrote later; they didn’t ignore the graphic, which worked without a click.[^28] As stated, the claim is [refuted](https://monkey-got-thumbs.com/glossary/#refuted), and [Chapter 7 tells how the number travelled](https://monkey-got-thumbs.com/chapters/7-signposts/#myths-about-pictures). The narrower finding, that most readers don’t press optional controls, stands. Aisch’s advice is the rule this chapter follows: never hide crucial content behind a click or a hover unless the reader’s action is the point, and use interaction for optional depth, for full access to the data and for letting readers test the model.

This chapter has now met two 85% figures, and they share a history. Each began as a careful finding about one case, a single simulated hospital and a single button, and each lost its conditions on the way out from the core until people applied it everywhere.

### Measured outcomes are rare

Few interactive essays measure what readers took away. One that does is *Quantum Country*, Andy Matuschak and Michael Nielsen’s 2019 introduction to quantum computing, which stops every few hundred words for review questions, 112 in all, and then emails readers spaced reviews over the following weeks. After six rounds, most readers had shown about 6,000 days of retention across the questions, around 54 days each, for about 95 minutes of review, against four hours to read the essay. The authors call the results preliminary, concede the thing might be “just an essay with flashcards”, and once retracted a claim of their own after finding an error in their analysis.[^29] The data are their own, with no control group for the main figure, so they are [contested](https://monkey-got-thumbs.com/glossary/#contested), and they measure memory, not understanding. Even so, they are rarer evidence than the genre usually offers.

There’s also evidence of harm. A 2020 meta-analysis of 58 studies with more than 7,500 learners found that adding interesting but irrelevant material, such as anecdotes, jokes and decorative pictures, lowered learning, by a reported effect of about g = −0.33, and that the harm was larger when the distraction sat next to a relevant diagram.[^30] By that standard the queue animation in Figure 9.2, moving dots right under the chart that carries the point, is the most suspect thing in this chapter. It stays because it shows what the curve hides: the simulated average wanders, and near 100% busy wanders a long way before it settles. If it didn’t show that, it would go. The team behind the *New York Times*’s “Snow Fall” worked the same way in 2012: they treated the piece as an editing job, put video, maps and animation only where the text struggled, and toned down effects that distracted or tired readers.[^31]

### Rules this chapter follows

- The point is in the static page. Every number an explorable shows is also in its static version, computed by the same code.
- A bet comes before the reveal.
- One knob, with the cases at the model’s edge in the caption.
- Interaction is there to test the model.
- Motion appears only where it shows something a still picture can’t.

## Building an explorable with AI

An expert with an AI model can now build a working explorable in an evening, where the genre’s best examples once took weeks of skilled time. The method is to write the seven parts down before any code, make the AI compute and test every number instead of reciting it, build the static version before the live one, and test the result on someone who wasn’t there, person and agent. The nine steps below are the ones used at Arthur’s kitchen table, with prompts you can adapt. [The book’s recipe for an explorable](https://monkey-got-thumbs.com/recipes/#recipe-explorable) keeps a one-page version.

### What it used to cost

In July 2021 the editors of *Distill*, a journal of clear, often interactive explanations of machine-learning research, paused it. “The primary bottleneck,” they wrote, “is the amount of effort it takes to produce these articles.” Early articles sometimes took more than 50 hours of editors’ help each, and editors burned out. The journal format added friction without bringing the academic credit it was meant to win, so the editors now recommend self-publishing.[^32] Four years earlier, in *Distill* itself, Chris Olah and Shan Carter had named the problem the journal existed to solve: research debt, “the accumulation of missing interpretive labor”. Explaining is paid for once; understanding is paid for by every reader.[^33] Matuschak and Nielsen gave the economics: tools for thought are mostly public goods, so everyone under-invests in them.[^29]

AI lowers the first cost *Distill* named, the effort. It does nothing for the second, the missing reward. [Chapter 6 prices the legwork](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-legwork-priced) in more detail.

### The nine steps

Each step has a prompt, written for the sign-off desk; swap in your own subject. Three habits run through them all. Make the AI compute, and say what it computed: a number an AI recites from memory is a source of nothing, and Hora’s “twelve and a half” at the kitchen table was a correct sum for the wrong quantity. Keep the human on the judgements: the misconception, the takeaway and the decision to publish are yours. And remember the tool’s own curse of knowledge. An AI model that has read everything is, as the author’s builder notes put it, the worst possible judge of what a newcomer lacks, so it has to be told, in so many words, what the reader doesn’t know.[^5]

#### 1. Find the misconception in a person

Start from someone who holds the wrong belief, or from their words. Tonight it was Helen’s letter.

```
Here is a letter asking that senior clinicians' time be "95% productively
utilised": [paste the letter]. Our sign-off desk is one consultant, about
an hour a sign-off.
List the beliefs a reasonable reader might hold about how busyness affects
waiting, and say why each is tempting. Don't correct them yet.
```

#### 2. Write the minimal model as code, with tests

```
Write the smallest model that tests the belief "a bit more busy means only
a bit more waiting" for one desk with random arrivals and jobs averaging
1 hour. Give it as a pure JavaScript function. Write tests that (a) reproduce
the textbook M/M/1 values at 50%, 80%, 90% and 95% busy, (b) compare it with
a seeded simulation of 400,000 arrivals, and (c) say what it returns at 100%.
Run the tests and show me the output. Then say in one sentence which wait the
function returns: before work starts, or until the work is done.
```

The last sentence of the prompt is there because of Hora’s slip. The research for this book ran the same check and recorded the result: the simulation gave 4.04, 9.18 and 20.38 hours against the formula’s 4, 9 and 19, close enough, with the gap widest near full, where a long-run average takes longest to settle.[^12]

#### 3. Find the surprising prediction, and make it a bet

```
Using only the tested function, find the comparison where the belief and
the model disagree most at values a manager would recognise. Write one bet
in plain words with three options: the belief's answer, a cautious middle,
and the model's answer. Each wrong option must be one a sensible person
could choose. Show the calculation behind each option.
```

#### 4. Choose one knob

```
List every input to the model and say whether changing it makes the
prediction easier or harder to see. Recommend exactly one as a slider, with
range and default. Put the rest in a list of assumptions for the caption.
```

#### 5. Write the takeaway and the invariant

```
Write the takeaway as one sentence a twelve-year-old could repeat. Then
write the invariant: something a reader should be able to predict
afterwards WITHOUT the model, starting "Reader can ...". Then write three
questions I can ask a reader afterwards to test the invariant, with the
answers the model gives.
```

The invariant is the step people most often skip and the one that matters most, because it turns “did people like it?” into “can people now predict it?”. At the kitchen table it came out as one sentence: from 90% to 95% busy, the wait roughly doubles again.

#### 6. Fill in the core file

Write the seven answers into one short file before building anything. It’s the brief for the build and the record of what was decided, and anyone can argue with it line by line. Figure 9.5 is tonight’s.

```
misconception: >-
  Keeping people (or agents) nearly fully busy is efficient:
  a bit more busy means only a bit more waiting.
minimal_model: Wq = rho / (1 - rho) * ts   # one desk, random arrivals, ts = 1 hour
surprising_prediction: >-
  From 80% to 90% busy the wait more than doubles (4 h to 9 h),
  and 95% roughly doubles it again (19 h).
bet:
  ask: >-
    A team is 80% busy, and a new task waits about 4 hours before
    anyone starts it. The team takes on more work and is now 90% busy.
    How long does a task wait now?
  options: [about 4½ hours, about 6 hours, about 9 hours]
  answer_from: wait(0.9, 1)   # = 9, computed, never typed
knob: how busy the desk is (utilisation), 50% to 99%
takeaway: >-
  Keeping everyone nearly 100% busy doesn't make work go faster.
  It makes work wait.
invariant: >-
  Reader can predict that going from 90% to 95% busy roughly
  doubles waiting again, without running the model.
views: [wait-against-busy curve, misconception ghost, queue of drafts]
pattern: [bet, three guided steps, sandbox]
```

Figure 9.5 Tonight’s explorable, written down before any code: every line here turns up in Figure 9.2. The bet sits above the figure, the knob is its slider, the misconception is its dashed ghost, and the takeaway is the first sentence of its caption. Adapted from the author’s `core.yaml` for the queueing explorable, with the map’s identifiers replaced by plain words.[^5]

#### 7. Build the static version first

```
From the core file and the tested function, produce (a) an SVG chart of the
wait against busyness from 0% to 98%, with the belief's straight line dashed
and markers at 80%, 90% and 95%, and (b) an HTML table of the values at 50,
80, 85, 90, 92, 95, 98 and 99%. Compute every number by running the function,
and print the script you used. No colours in the SVG: paint it only with
these CSS classes: [list them].
```

The static version is the explorable for every reader who never moves a slider and every agent that doesn’t run JavaScript, so it comes first and the live version must match it.

#### 8. Build the live version

```
Build the live version as one JavaScript file with no libraries: labelled
native sliders, results announced in a polite live region, seeded randomness
with a "Run again" button, no animation until the reader presses Play, and a
default state that matches the static version. Use the tested function for
every number. List five states to screenshot at phone and desktop width.
```

#### 9. Test it on someone who wasn’t there

```
You are a reader who does NOT know what utilisation means, what a queue
model is, or that waiting grows faster than busyness. You DO believe that
a bit more busy means only a bit more waiting. Read this page: [paste the static
HTML, or give the link]. Place the bet. Then answer without using any
formula: at 95% busy, about how long is the wait, and roughly what happens
to the wait between 90% and 95%? Say where you got lost.
```

Simulated readers still underestimate the gap between expert and newcomer, the builder’s notes warn, so their pass is a floor, not a verdict.[^5] Next, try it on a person who wasn’t at the table, and ask them the invariant’s question afterwards; [the closing scene](https://monkey-got-thumbs.com/chapters/9-explorables/#the-night-before) says how it went with Ruth’s team. The same question, put to an agent that has only the page, is the test [the next section](https://monkey-got-thumbs.com/chapters/9-explorables/#agents-can-explore-too) describes.

The steps line up with [Chapter 7’s for signposts](https://monkey-got-thumbs.com/chapters/7-signposts/#building-a-signpost-with-ai) and [Chapter 8’s for guided sequences](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#building-a-sequence-with-ai), with one difference that marks where a [presentation](https://monkey-got-thumbs.com/glossary/#presentation) turns into an explorable ([Chapter 6 looks for that point](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#when-a-deck-becomes-an-explorable)). A sign or a sequence can be checked by reading it. An explorable has a model inside, and the model has to be checked by running it.

## Agents can explore too

An explorable is a structure that agents can use as well as people. An agent that puts the same inputs into the same model gets the same outputs, so an explorable’s invariant works as the same-reading test for machines: ask a person and an agent the same question afterwards, and if they give the same answer, the structure carried. On this page, every explorable’s key numbers sit in static HTML, where agents that don’t run JavaScript can read them, and the models themselves are code an agent driving a browser can call.

### “By all” now includes agents

When Licklider and Taylor wrote of “a common medium that can be contributed to and experimented with by all”, “all” meant people at terminals.[^1] At Port Hallam it also means the agents that draft discharge summaries, Hora, and whatever agent a board member’s office uses to summarise the board pack. [Chapter 1 calls agents new and voluminous collaborators](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#new-collaborators), and argues that shared ground with them can’t rest on general common knowledge, which they don’t share. It has to be structure, as [Chapter 3’s case for structure that agents can read](https://monkey-got-thumbs.com/chapters/3-gravity/#structure-for-agents) sets out, and a model is about as pure a structure as there is.

### What an agent sees

Most agents never see the live explorable. In traffic data from late 2024 analysed by Vercel and MERJ, none of the major AI crawlers, among them OpenAI’s GPTBot, Anthropic’s ClaudeBot and PerplexityBot, rendered JavaScript, though some fetched the script files; Google’s Gemini, through Googlebot, and AppleBot did render it.[^34] Anthropic’s documentation for its own web-fetch tool says the same from the other side: the tool returns a page’s text without running its JavaScript, and cuts long pages off beyond a set limit.[^35] For those readers the static version of each figure is the explorable, which is why every static table here was computed by the code the live figure runs. An agent that reads the table under Figure 9.2 gets 4, 9 and 19 hours, exactly what a person dragging the slider gets.

Agents that drive a real browser can push on the live version. Anthropic’s engineers found that having a coding agent drive a browser and test like a user caught bugs invisible in the code, though it couldn’t see native pop-up alerts.[^36] On this page each explorable carries its model where such an agent can reach it. An agent that runs `BookKit.registry['ch9-busier-slower'].model.wait(0.95, 1)` gets 19, and the models attached to the Beer Game and the beds give the numbers in Figures 9.3 and 9.4. Figure 9.6 lines up the ways of reading.

| Reader | How it reads the model | Wait at 95% busy | From 90% to 95% |
|---|---|---|---|
| Helen, with the board pack | Drags the slider in Figure 9.2 | 19 hours | Roughly doubles, 9 to 19 |
| Arthur | Slide rule: 0.95 ÷ 0.05 | 19 hours | Roughly doubles |
| An agent fetching the page, no JavaScript | Reads the table in Figure 9.2’s static version | 19 hours | Roughly doubles, 9 to 19 |
| An agent driving a browser | Calls the model attached to Figure 9.2 | 19 hours | Roughly doubles |
| Any reader of a summary that says only “queues grow exponentially” | The phrase, with no model behind it | Can’t say | Can’t say |

Figure 9.6 Readers who reach the same model get the same answer, however they reach it; a reader with only a phrase gets none. The last two columns are the invariant’s questions. The first four rows agree because they reach the same structure: the formula, a table computed from it, or the code. The last row is the [penumbra](https://monkey-got-thumbs.com/glossary/#penumbra)’s many-readings problem: “exponentially” fits a whole family of curves. Values from Figure 9.2’s model.

### The same-reading test for machines

An explorable’s invariant turns into a question with a checkable answer, which is what makes it useful with machines. “From 90% to 95%, roughly what happens to the wait?” can be put, word for word, to a person who used the explorable and to an agent that read the page. If both say “roughly doubles, to about 19 hours”, the structure carried. If the agent says something else, the page failed it somewhere: a number missing from the static version, or a caption that names the wrong wait. That’s the [same-reading test](https://monkey-got-thumbs.com/glossary/#same-reading-test), which [Chapter 10 runs on agents](https://monkey-got-thumbs.com/chapters/10-did-it-land/#testing-with-agents) at length, with the ways long pages fail them; [the recipe for the same-reading test](https://monkey-got-thumbs.com/recipes/#recipe-same-reading-test) gives the steps.

A model also makes an agent’s own claims cheap to check, and cost seems to decide whether people check at all. Across five studies with 731 participants, Helena Vasconcelos and colleagues found that people choose strategically whether to engage with an AI’s explanation, weighing the cost of checking against the benefit, and that explanations reduce over-reliance on the AI when they lower the cost of verifying it. Raymond Fok and Daniel Weld argue, in a working paper, that explanations are useful only to the extent that they let a person verify the prediction.[^37] Both are recent and [contested](https://monkey-got-thumbs.com/glossary/#contested). Suppose a drafting agent reports that at this week’s rate of drafts the sign-off wait will be about nine hours. Anyone with the explorable can check that in the time it takes to drag a slider. In miniature, that’s [the book’s resolution of trust, checking done once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream): the people who built and tested the model did the checking, so everyone downstream can extend good faith cheaply.

Structure helps agents more plainly too. Anthropic’s guide to building agents tells of a coding agent that kept mangling relative file paths; the fix was a tool that accepted only absolute paths, which the authors called poka-yoke, mistake-proofing.[^38] A model that takes a busy level and returns a wait leaves no room to answer with the wrong curve. [Chapter 4 calls such things appliances for agents](https://monkey-got-thumbs.com/chapters/4-appliances/#agents-use-appliances-too).

On Sunday night Hora runs the test it promised Arthur. It starts a second agent with nothing: no conversation, no kitchen table, only the chapter page as a crawler would fetch it, with no JavaScript. Then it asks four questions and puts the answers on your screen as they come.

*At 95% busy, how long does a draft wait before sign-off starts?* “About 19 hours, from the table under Figure 9.2.” *From 90% to 95%, roughly what happens to the wait?* “It roughly doubles, from 9 hours to 19.” *Ward 7 averages 85% full. How often does an arriving patient find no bed?* “11.8%, about 1 in 8, from the table under Figure 9.4.” *If every link could see front-door demand, would the care homes’ swing disappear?* “No. In the default run their peak falls from 45 to 22, and there is still a dip.”

“Four for four,” Hora says. “The same readings we got at the kitchen table.”

You forward the transcript to Arthur, and he rings within the minute. “Then it’s a book,” he says. “Everyone has the same book.”

*Hospital café · 11:10 p.m. · Week 9*

## The night before

The hospital café closed at eight. The chairs stand upside down on the tables with their legs in the air, except at the table by the window, where you’ve turned two of them the right way up. The drinks machine hums to itself. Somewhere down the main corridor a floor polisher goes back and forth, its note rising as it nears the café doors and falling away again.

The board pack went out at six: your two paragraphs at the front, the ones Priya asked you for, then her nine steps. At the last minute she added a tenth step, a single line at the foot of page nine with a link under it: *Now push on it yourself.* Behind the link are the three things from Arthur’s kitchen table, finished. The bet and the curve for the sign-off desk. The four links of the chain. The beds.

Priya asked one thing before she sent it. “What if they don’t press anything? Half of them read the pack on paper.” You showed her what Hora had built first, before any slider: every number the explorables give is printed in a table under its figure, and every bet’s answer is written out in full, with no script needed to show it. “Then the paper ones get the same answers,” she said, and pressed Send.

Your phone still has Ruth’s message from the morning, which you’ve read more times than it deserves. *Showed the day team your slider at handover. One of the staff nurses put it on 95 and said “that’s Thursday.” Nobody argued. First time anyone’s not argued with a flow person.*

Hora’s report from Sunday night is open in another window, with two more runs logged under it. An agent that drove the live page through a browser and called the models directly matched to the last decimal. One that read only the captions got the sign-off desk right and the Beer Game half right, because the caption said what to drag and not what you’d see.

“I changed the caption,” Hora says. “It now gives the care homes’ peak in the default run. A fresh agent, reading only the captions, got it right.”

You should go home. Instead you open the explorable one more time and do what Helen will do tomorrow. You drag the busy slider to 92%: eleven and a half hours. To 95%: nineteen. The dot sits high above the dashed ghost, the gap between them painted red, and the caption underneath says in plain words what the dot is and what the model assumes. It gives the same number every time. It would give the same number to anyone.

Your phone rings. Arthur doesn’t text.

“Did it give the same answer?” he asks, without saying hello.

“To everyone who’s tried it. Ruth’s team. Priya. Dr Ellery. Four agents, once Hora had fixed a caption.”

“Then tomorrow it’s their turn.” There’s a pause, and the clink of a cup going back on a saucer at his end. “The night before we cut over a new exchange, nobody slept. Not because we doubted Erlang. We knew the tables were right. We lay awake because in the morning we’d find out whether the town made its calls the way the tables said it would.”

“And did it?”

“Mostly. Never exactly. Market days ran heavier than the tables, and Christmas Eve was a law unto itself. But we knew which way we’d be wrong, and so did everyone else.” He seems to find this satisfying. “Get some sleep.”

When he’s rung off, Hora says, “Would you like to write down what you think will happen tomorrow? Before, so you can’t adjust it afterwards.”

It’s the bet again, turned round. All week you’ve asked other people to commit before they see. Now it’s your turn, and you find it harder than you expected. You think about the board: people who weren’t at the kitchen table and didn’t play with the sugar cubes, who will meet the curve for the first time tomorrow with the ministry’s letter on the table beside it.

You aren’t worried that they’ll misread the curve. Ruth’s team didn’t, and neither did an agent with nothing but the page. What you can’t predict is what happens when a curve everyone reads the same way sits next to a letter that nobody in the room wrote and nobody in the room can change.

You type: *They’ll read the same curve. They won’t agree on what to do about it.*

“Logged,” Hora says. “Time-stamped, 11:42.”

“What’s yours?”

“I have a probability, not a feeling. I’ll tell you afterwards.”

---

**Bet 9.4**

Tomorrow Port Hallam’s board pushes on the model for the first time. What happens?

There’s no answer on this page yet. Commit anyway, as you did, before you know.

- They read the model differently, and argue about the numbers
- They read the same numbers, and still disagree about what to do
- They read the same numbers, and agree what to do

**What happens next:**

This page doesn’t know yet. The board meeting is in Chapter 10, which opens with the board placing bets of its own before anyone touches the model. Your pick is saved in this browser, and [Chapter 10’s list of your bets](https://monkey-got-thumbs.com/chapters/10-did-it-land/#your-bets) shows it alongside the others you’ve placed in the book. One thing to hold while you wait: the second option isn’t a failure. A model that gives everyone the same numbers has done its job even if people still disagree afterwards, because the disagreement has moved off the arithmetic and on to what the hospital values and what it is free to change. [Chapter 6 argues that value stays subjective](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#value-stays-subjective), and no model settles that.

---

You close the laptop. The floor polisher has gone quiet. On the way out you check the copy of Ward 7’s board that Hora keeps on your phone: nine drafts waiting for sign-off, the oldest since ten past nine this morning. Mrs Halloran isn’t among them. She is upstairs in Bed 12, asleep, waiting for her carers to give a start date, and then for a signature.

The model will give everyone in that boardroom the same numbers. That much you’ve tested. What nobody can test until tomorrow is the thing Arthur lay awake over the night before every cut-over: will the people who weren’t at the table see in those numbers what you see?

## Notes

[^1]: J. C. R. Licklider and Robert W. Taylor, *“The Computer as a Communication Device”*, *Science and Technology*, April 1968. Reprint: [collablab.northwestern.edu](https://collablab.northwestern.edu/CollabolabDistro/nucmc/LickliderAndTaylor-ComputerAsCommunicationDevice-1968.pdf). Its predictions are a mix of hits and misses.

[^2]: Bret Victor, *“Explorable Explanations”*, worrydream.com, 10 March 2011, with a postscript added in February 2024. [worrydream.com/ExplorableExplanations](http://worrydream.com/ExplorableExplanations/). Dynamicland’s description, “a humane dynamic medium”, is from the index of Victor’s work at [worrydream.com](http://worrydream.com/).

[^3]: Douglas C. Engelbart, *Augmenting Human Intellect: A Conceptual Framework*, SRI Summary Report AFOSR-3223, Stanford Research Institute, October 1962, section on team cooperation. [dougengelbart.org/content/view/138](https://www.dougengelbart.org/content/view/138).

[^4]: Seymour Papert, *Mindstorms: Children, Computers, and Powerful Ideas*, Basic Books, 1980, foreword (“The Gears of My Childhood”) and introduction. Copy: [worrydream.com](http://worrydream.com/refs/Papert%20-%20Mindstorms%201st%20ed.pdf). Contested in its larger hopes: 1980s studies of Logo in schools gave mixed results on transfer.

[^5]: The author’s working files for this book’s explorables, unpublished: *“Explorable Builder: the front end”*, design draft, 26 September 2026; “Explorable Explanations: Components, Mechanisms & How They Work”, research note, 26 September 2026; and the queueing explorable’s `core.yaml` and `map.json`, 27 September 2026, the source of every quotation from “the builder’s file”.

[^6]: Bret Victor, *“Magic Ink: Information Software and the Graphical Interface”*, draft dated 15 March 2006 (his site lists 2005). [worrydream.com/MagicInk](http://worrydream.com/MagicInk/).

[^7]: Vi Hart and Nicky Case, *“Parable of the Polygons”*, December 2014, public domain. [ncase.me/polygons](https://ncase.me/polygons/). The model is Thomas C. Schelling’s, *“Dynamic Models of Segregation”*, *Journal of Mathematical Sociology* 1, 1971, pp. 143–186, not read for this book. The model’s result is established; what it says about real cities is contested.

[^8]: Nicky Case, *“The Evolution of Trust”*, July 2017, public domain. [ncase.me/trust](https://ncase.me/trust/); notes at [ncase.me/trust/notes](https://ncase.me/trust/notes/). Based on Robert Axelrod, *The Evolution of Cooperation*, 1984. The 5% figure is a simulation setting; the reason for the “Copycat” renaming is reported, not checked.

[^9]: Bartosz Ciechanowski, *archives*, ciechanow.ski, read October 2026. [ciechanow.ski/archives](https://ciechanow.ski/archives/).

[^10]: Nicky Case, *“How I Make Explorable Explanations”*, blog.ncase.me, 20 September 2017. [blog.ncase.me](https://blog.ncase.me/how-i-make-an-explorable-explanation/). A practitioner’s method, not tested empirically.

[^11]: Bret Victor, *“Up and Down the Ladder of Abstraction: A Systematic Approach to Interactive Visualization”*, October 2011. [worrydream.com/LadderOfAbstraction](http://worrydream.com/LadderOfAbstraction/). Not the book’s coordination ladder.

[^12]: Leonard Kleinrock, *Queueing Systems, Volume 1: Theory*, Wiley, 1975, the standard textbook statement of the M/M/1 queue (not re-read); “M/M/1 queue”, Wikipedia, [en.wikipedia.org/wiki/M/M/1_queue](https://en.wikipedia.org/wiki/M/M/1_queue). The research for this book checked 4, 9 and 19 by calculation and by a 400,000-arrival simulation (Lindley’s recursion), which gave 4.04, 9.18 and 20.38, and flagged the confusion between “wait” and “time until done”. Every figure in this chapter is computed by the function `waitMM1` in [this chapter’s script](https://monkey-got-thumbs.com/assets/js/book/ch9.js).

[^13]: Donald G. Reinertsen, *The Principles of Product Development Flow*, Celeritas, 2009, principle Q3, p. 59, as listed on the book’s companion site, [lpd2.com](http://lpd2.com/sample-page/the-principles-of-flow/). The principle’s wording was checked; the book was not read.

[^14]: John D. C. Little, *“Little’s Law as Viewed on Its 50th Anniversary”*, *Operations Research* 59(3), 2011, pp. 536–549. [people.cs.umass.edu](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf). The original proof, “A Proof for the Queuing Formula: L = λW”, *Operations Research* 9(3), 1961, pp. 383–387, is known here through the retrospective.

[^15]: A. K. Erlang, *“Solution of some problems in the theory of probabilities of significance in automatic telephone exchanges”*, *Elektroteknikeren* 13, 1917, which gave the loss formula (Erlang B) and the waiting formula (Erlang C). Reported via biographies (MacTutor, [mathshistory.st-andrews.ac.uk](https://mathshistory.st-andrews.ac.uk/Biographies/Erlang/)); not read. The pooled waits at 95% busy, about 9.3, 1.6 and 0.25 job-lengths for two, ten and fifty servers, are the research’s own Erlang C calculation for this book.

[^16]: J. F. C. Kingman, *“The single server queue in heavy traffic”*, *Proceedings of the Cambridge Philosophical Society* 57(4), 1961, pp. 902–904, doi:10.1017/S0305004100036094; paywalled and not read. The coefficient-of-variation form is Hopp and Spearman’s restatement in *Factory Physics*, reported via Wikipedia.

[^17]: Don Reinertsen, *“Understanding the Magic of Lean Product Development”*, slides, QCon San Francisco, 2011. [qconsf.com](https://qconsf.com/sf2011/dl/qcon-sanfran-2011/slides/DonReinertsen_UnderstandingTheMagicOfLeanProductDevelopment.pdf).

[^18]: John D. Sterman, *“Modeling Managerial Behavior: Misperceptions of Feedback in a Dynamic Decision Making Experiment”*, *Management Science* 35(3), 1989, pp. 321–339, doi:10.1287/mnsc.35.3.321; abstract at [ideas.repec.org](https://ideas.repec.org/a/inm/ormnsc/v35y1989i3p321-339.html). Rules and origin from “Beer distribution game”, Wikipedia, [en.wikipedia.org](https://en.wikipedia.org/wiki/Beer_distribution_game). Reported: abstract and encyclopaedia read, paper not read.

[^19]: Hau L. Lee, V. Padmanabhan and Seungjin Whang, *“The Bullwhip Effect in Supply Chains”*, *MIT Sloan Management Review* 38(3), Spring 1997. [sloanreview.mit.edu](https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/). The opening was read; the causes and remedies are paywalled. The companion paper in *Management Science* 43(4), 1997, was not read.

[^20]: Yuki Sugiyama, Minoru Fukui, Macoto Kikuchi, Katsuya Hasebe, Akihiro Nakayama, Katsuhiro Nishinari, Shin-ichi Tadaki and Satoshi Yukawa, *“Traffic jams without bottlenecks: experimental evidence for the physical mechanism of the formation of a jam”*, *New Journal of Physics* 10, 033001, 2008. [iopscience.iop.org](https://iopscience.iop.org/article/10.1088/1367-2630/10/3/033001).

[^21]: Croson and colleagues, *a study of whether shared information fixes the Beer Game*, 2005, as reported in “Beer distribution game”, Wikipedia, [en.wikipedia.org](https://en.wikipedia.org/wiki/Beer_distribution_game). Reported only; not read, and never used on its own.

[^22]: Adrian Bagust, Michael Place and John W. Posnett, *“Dynamics of bed use in accommodating emergency admissions: stochastic simulation model”*, *BMJ* 319, 17 July 1999, pp. 155–158. [pmc.ncbi.nlm.nih.gov/articles/PMC28163](https://pmc.ncbi.nlm.nih.gov/articles/PMC28163). Established as a finding about the modelled hospital.

[^23]: Christopher A. Bain, Peter G. Taylor, Geoff McDonnell and Andrew Georgiou, *“Myths of ideal hospital occupancy”*, *Medical Journal of Australia* 192(1), 2010, pp. 42–43. [mja.com.au](https://www.mja.com.au/journal/2010/192/1/myths-ideal-hospital-occupancy); replies by Mountain, by Fatovich and by McCarthy, with Bain’s response, *MJA* 193(5), 2010. The 2004 position paper of the Australasian College for Emergency Medicine is known here through Bain and colleagues. Contested: the debate continues, though both sides agree that occupancy must leave slack.

[^24]: Own calculation with Erlang’s loss formula, by the functions `safeOccupancy` and `shareAtOccupancy` in [this chapter’s script](https://monkey-got-thumbs.com/assets/js/book/ch9.js). The research for this book made the same calculation independently in Python at the 1-in-100 standard; the results match to the first decimal place. The model ignores weekday and seasonal swings, which make real hospitals worse.

[^25]: Fred Hohman, Matthew Conlen, Jeffrey Heer and Duen Horng (Polo) Chau, *“Communicating with Interactive Articles”*, *Distill*, 11 September 2020. [distill.pub](https://distill.pub/2020/communicating-with-interactive-articles/). Contested: the field’s own summary is that interactivity is promising and under-tested.

[^26]: Barbara Tversky, Julie Bauer Morrison and Mireille Bétrancourt, *“Animation: can it facilitate?”*, *International Journal of Human-Computer Studies* 57, 2002, pp. 247–262. [hci.stanford.edu](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf). Widely cited; later meta-analyses are more mixed, and the caveat that interactivity may help is the authors’ own.

[^27]: Yea-Seul Kim, Katharina Reinecke and Jessica Hullman, *“Explaining the Gap: Visualizing One’s Predictions Improves Recall and Comprehension of Data”*, CHI 2017, Denver. [users.eecs.northwestern.edu](https://users.eecs.northwestern.edu/~jhullman/explaining_the_gap.pdf). Contested: a single study with Mechanical Turk participants, not independently replicated.

[^28]: Gregor Aisch, *“In Defense of Interactive Graphics”*, vis4.net, 31 March 2017. [vis4.net](https://www.vis4.net/blog/in-defense-of-interactive-graphics/).

[^29]: Andy Matuschak and Michael Nielsen, *“How can we develop transformative tools for thought?”*, October 2019. [numinous.productions/ttft](https://numinous.productions/ttft/); the essay itself is at [quantum.country](https://quantum.country/). Contested: the retention data are the authors’ own, from their own product, with no control group for the main figure.

[^30]: Narmada Sundararajan and Olusola Adesope, *“Keep it Coherent: A Meta-Analysis of the Seductive Details Effect”*, *Educational Psychology Review* 32(3), 2020, pp. 707–734, doi:10.1007/s10648-020-09522-4. Reported: the effect size is from summaries and a press release; the paper was not read.

[^31]: Source (OpenNews), *“How We Made Snow Fall”*, 1 January 2013, a Q&A with the team. [source.opennews.org](https://source.opennews.org/articles/how-we-made-snow-fall/).

[^32]: Distill Editorial Team (drafted by Chris Olah, Nick Cammarata, Sam Greydanus and Janelle Tam), *“Distill Hiatus”*, *Distill*, 2 July 2021. [distill.pub/2021/distill-hiatus](https://distill.pub/2021/distill-hiatus/).

[^33]: Chris Olah and Shan Carter, *“Research Debt”*, *Distill*, 22 March 2017. [distill.pub/2017/research-debt](https://distill.pub/2017/research-debt/). An argument, widely cited, not an empirical study.

[^34]: Giacomo Zecchini, Alice Alexandra Moore, Malte Ubl and Ryan Siddle, *“The rise of the AI crawler”*, Vercel blog, 17 December 2024. [vercel.com](https://vercel.com/blog/the-rise-of-the-ai-crawler). Established for late 2024; crawlers’ behaviour may have changed since.

[^35]: Anthropic, *“Web fetch tool”*, Claude Platform documentation, read 16 October 2026. [platform.claude.com](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool). One vendor’s documented behaviour.

[^36]: Justin Young, *“Effective harnesses for long-running agents”*, Anthropic Engineering, 26 November 2025. [anthropic.com](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents). A practitioner’s report; it gives no quantitative results.

[^37]: Helena Vasconcelos, Matthew Jörke, Madeleine Grunde-McLaughlin, Tobias Gerstenberg, Michael Bernstein and Ranjay Krishna, *“Explanations Can Reduce Overreliance on AI Systems During Decision-Making”*, *Proceedings of the ACM on Human-Computer Interaction* (CSCW) 7, 2023, [arxiv.org/abs/2212.06823](https://arxiv.org/abs/2212.06823); Raymond Fok and Daniel S. Weld, *“In Search of Verifiability: Explanations Rarely Enable Complementary Performance in AI-Advised Decision Making”*, arXiv working paper, 2023, [arxiv.org/abs/2305.07722](https://arxiv.org/abs/2305.07722). Contested: recent, and the second is a working paper; abstracts read.

[^38]: Erik Schluntz and Barry Zhang, *“Building effective agents”*, Anthropic, 19 December 2024. [anthropic.com](https://www.anthropic.com/engineering/building-effective-agents). Practitioner guidance, not a controlled study.
