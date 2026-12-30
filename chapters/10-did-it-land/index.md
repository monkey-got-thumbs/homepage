<!-- Markdown version of https://monkey-got-thumbs.com/chapters/10-did-it-land/ — generated from the HTML page; the HTML is canonical. -->

Book: Monkey Got Thumbs (https://monkey-got-thumbs.com/contents/)

> A structure has landed when everyone who explores it, people and agents alike, reports the same outcome. Bets, grounding and cheap checks show if it has.

[Part III · How](https://monkey-got-thumbs.com/contents/#part-3)

# Chapter 10: Did it land?

The same-reading test

## What this chapter claims

A structure has landed when everyone who explores it reports the same outcome, or the same unresolved outcome. That is the [same-reading test](https://monkey-got-thumbs.com/glossary/#same-reading-test), and it applies to [agents](https://monkey-got-thumbs.com/glossary/#agent) as well as people. Writers can’t run it in their heads: in Elizabeth Newton’s 1990 tapping study, tappers expected half their tunes to be named and listeners named 3 of 120. You run it by asking for a [bet](https://monkey-got-thumbs.com/glossary/#bet) before the reveal and the outcome in each reader’s words after it, then repairing the structure where readings split (Herbert Clark’s grounding). Stories help (Mar and colleagues, 2021: g = 0.55 across 33,078 people) only when they carry the point. A 2026 preprint argues that busy reviewers rationally check AI drafts less; this chapter’s model shows the errors that slip past coming back as rework that can tip the queue. Explanations reduce overreliance only when they make checking cheap. Machine readers truncate, chunk and lose the middle, so every section must pass alone.

## In this chapter

1. [The board meeting](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-board-meeting)The board bets before it sees the model, reads one curve two ways, and hears Dr Ellery say what a long queue does to checking.
2. [The same-reading test](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-same-reading-test)A structure has landed when everyone who explores it reports the same outcome, or the same unresolved one.
3. [Bets before reveals](https://monkey-got-thumbs.com/chapters/10-did-it-land/#bets-before-reveals)A prediction made before the reveal records a reader’s reading before the structure can overwrite it.
4. [Grounding: showing you understood](https://monkey-got-thumbs.com/chapters/10-did-it-land/#grounding)Clark’s grounding: understanding is shown, not assumed, to a standard set by the purpose in hand.
5. [When stories help, and when they don’t](https://monkey-got-thumbs.com/chapters/10-did-it-land/#when-stories-help)Stories beat essays for understanding and memory, but only when the story carries the point. Bet.
6. [Enjoyed but missed](https://monkey-got-thumbs.com/chapters/10-did-it-land/#enjoyed-but-missed)Hofstadter’s delighted readers, Galileo’s Simplicio, and numbers that drift while points survive.
7. [Busy reviewers and the rework loop](https://monkey-got-thumbs.com/chapters/10-did-it-land/#busy-reviewers)Busy reviewers check AI output less; errors that slip past return as rework and can tip the queue. Explorable.
8. [Checking made cheap](https://monkey-got-thumbs.com/chapters/10-did-it-land/#checking-made-cheap)Explanations reduce overreliance only when they make checking cheap, so build the check into the draft.
9. [Testing with agents as readers](https://monkey-got-thumbs.com/chapters/10-did-it-land/#testing-with-agents)Crawlers skip JavaScript, fetch tools truncate, models lose the middle and retrieval cuts pages up: the test for machines.
10. [Your bets across the book](https://monkey-got-thumbs.com/chapters/10-did-it-land/#your-bets)Every bet you placed in this book, read back from this browser and set beside the answers. Explorable.
11. [The vote](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-vote)The board drops the 95% target for the desk and asks for a second signer; the ministry letter still stands; Mrs Halloran goes home.
12. [Notes](https://monkey-got-thumbs.com/chapters/10-did-it-land/#notes)Sources for every claim, with links.

*Boardroom · 2:00 p.m. · Week 9*

## The board meeting

The boardroom is on the top floor of the old wing, and it is the one room in Port Hallam Hospital where the radiators work too well. Twelve chairs stand round a long table. At every place a board pack is squared to the table’s edge: ninety-one pages, the ministry letter behind tab 4, and behind tab 7 the first item you have brought as the hospital’s patient flow coordinator. Someone has opened a window an inch. The projector fan has a tick in it.

You sit at the far end, between Priya and Arthur. Priya Nair, the hospital’s bed manager, has the nine steps open on her laptop, the ones that used to be forty slides, and on the stairs she told you she had rehearsed them twice to the bathroom mirror. Arthur Penhaligon, the retired telephone engineer who volunteers at the entrance desk, has [the model you finished with him the night before](https://monkey-got-thumbs.com/chapters/9-explorables/#the-night-before) open on a laptop older than most of the junior doctors, with a sticker of a telephone dial on the lid. Ruth Okafor, the charge nurse on Ward 7, sits opposite with her arms folded and her reading glasses pushed up into her hair. Dr Sam Ellery, the consultant who signs off discharges for Ward 7 and the three medical wards beside it, comes in last, bleep on their belt, and takes the chair nearest the door.

Helen Marsh, the chief executive, chairs. She gets through an apology for absence, the last meeting’s minutes and the finance report in eleven minutes flat, then puts down her pen.

“Item seven. Discharge sign-off and the agents.” She finds you down the table. “You asked to do something unusual.”

“Before anyone sees the model,” you say, “I’d like everyone to write down a guess.”

A small stir goes round the table. The finance director, a tall man who writes with a fountain pen, raises an eyebrow, but he takes the index card Priya slides along to him.

“Here’s what we know,” you say. “Today the sign-off desk is busy about 90% of the time. That’s Dr Ellery’s hour: fifty-four minutes of every sixty spent on sign-offs, most of them for summaries drafted by the software agents that went live in my first week. A patient who’s ready to go waits about nine hours, on average, before sign-off even starts. That number comes off the ward board.” Ruth gives one short nod. The board was her wall before it was anyone’s evidence. “The letter behind tab 4 asks for 95%. On your card, please: at 95%, how long would the average patient wait?”

---

**Bet 10.1**

Today the sign-off desk is about 90% busy and a patient waits about 9 hours for sign-off to start. At the ministry’s 95%, about how long would the average patient wait?

The board writes its guesses before seeing the model; write yours too. The model is the simplest [queue](https://monkey-got-thumbs.com/glossary/#queue): one signer, drafts arriving at random, sign-offs of about an hour that vary in length.

- About 10 hours
- About 14 hours
- About 19 hours (the answer)

**What the model says:**

About 19 hours. In the simplest queueing model, known as M/M/1 (one server, random arrivals, sign-off times that vary around an hour), the average wait before service starts is ρ/(1 − ρ) hours, where ρ, the desk’s [utilisation](https://monkey-got-thumbs.com/glossary/#utilisation), is the share of each hour it is busy. At today’s 90% that is 0.9/0.1 = 9 hours; at the letter’s 95%, 0.95/0.05 = 19 hours. Most people draw a straight line from today instead: 9 hours × 95/90 = 9½ hours. The straight line misses because going from 90% to 95% busy halves the desk’s idle time, from six minutes an hour to three, and idle time is what soaks up the moments when drafts bunch together. Halve the slack and the wait roughly doubles: the same halving, from 80% to 90%, took the desk from about 4 hours in the week the agents went live to the 9 it has now. [Chapter 9’s explorable on why busier means slower](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower) lets you drag along the curve, and [Chapter 5’s map of the queueing bubble](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-queueing-bubble) shows how real [variability](https://monkey-got-thumbs.com/glossary/#variability) moves these numbers without removing the bend.

---

Pens scratch. Helen writes a number, crosses it out and writes another. Ruth looks at her card for a long moment, then writes fast and turns it face down. Arthur writes a single number and folds the card in half, which you suspect is cheating, since he built the model.

Priya collects the cards and reads them out, because that was the agreement: no names. “Nine and a half. Ten. Nine and a half. Ten. Twelve. Nine and a half. Ten. Nineteen.” She turns over the last one. “And one that just says *too long*.”

“Mine,” says Ruth.

Helen almost smiles. “Let’s see it.”

Arthur plugs in. The curve comes up on the wall: a line that lies nearly flat along the bottom, bends, and climbs almost straight up at the right-hand edge. Under it is a slider, and on the curve sits a dot at 90% labelled *9 hours*. He drags the dot to 95%.

The readout says **19 hours**.

Nobody speaks. The projector fan ticks.

“That can’t be right,” says the finance director, pleasantly. “It’s five points busier. It can’t be double the wait.”

“It isn’t five points more work,” Arthur says. “It’s half the slack gone. At 90% the desk has six idle minutes in every hour to soak up the times when three drafts land at once. At 95% it has three. Halve the slack and the wait doubles. It’s done it once already, when the agents took the desk from 80 to 90: four hours to nine.” He nudges the slider. “At 98%, forty-nine.”

“So it’s exponential,” says the finance director.

“Exponential would be kinder. This one goes to infinity at a hundred.”

Helen leans forward, the way she does before every question that matters. “What if we held it at 85?”

Arthur drags the dot back. “Just under six hours.” He takes his hand off the mouse. “Ask it anything you like. It gives everyone the same answer.”

The finance director has been turning pages. He finds what he wants and holds it up: page twelve, the monthly occupancy report, a line chart with a dashed red line across it for the ministry’s target. “Then I’m afraid it’s given me a wrong one. We ran at ninety-two per cent last month. By your curve that’s”—he squints at the wall—“eleven and a half hours. We didn’t see eleven and a half hours. Waits went up, yes. Not like that.”

You feel the meeting tilt. Two of the non-executive directors look at Arthur. Helen looks at you. One plausible objection, and the model becomes *Arthur’s chart*, a thing some volunteers made, and the board goes back to the letter behind tab 4.

Your phone, face down by your elbow, buzzes once. You turn it over. Hora, your AI companion, has written: *He and Arthur are reading different things off the same axis. Ask each of them: 90% of what?*

“Can I ask everyone a question?” you say. “One sentence each. When the chart says 90%, ninety per cent of what?”

“Of Dr Ellery’s hour,” says Arthur.

“Of our beds,” says the finance director. “Obviously.”

Helen hesitates. “I’d assumed beds as well, if I’m honest.”

Down the table one non-executive says “the hospital” and another says “staff time”. Then Priya, very quietly: “The axis only says *utilisation*.” She turns her laptop round so the table can see two charts side by side. “Page twelve says *occupancy*. Both charts mark the ministry’s target with the same dashed red line. Same colour, same dashes.” She swallows. “I styled both. That’s on me.”

“It’s a label,” Helen says. “It’s nobody’s fault. Fix it.”

Arthur fixes it while the room watches. The axis now reads *How busy the sign-off desk is (share of each hour Dr Ellery spends signing)*, and beside the dot at 90% he types *Today*. The finance director reads it twice. His lips move slightly.

“So this is one doctor,” he says. “Not the building.”

“One doctor,” says Arthur. “One desk. Every discharge from Ward 7 and the other three medical wards goes through it.”

“Then I withdraw my eleven and a half hours.” He makes a note with the fountain pen. “I’d like it minuted that I was right about the label.”

“Minuted,” says Helen.

Ruth unfolds her arms. “Nine hours is most of a shift,” she says. “That’s a bed nobody else can use, with somebody sitting on it in their coat. Mrs Halloran in Bed 12 waited seven weeks for her carers. They rang this morning with a start date, her draft went in at lunchtime, and she’s had her coat on since.”

Helen turns to the chair by the door. “Sam. Every one of those drafts comes to you. When the queue is long, do you check them as carefully as when it’s short?”

---

**Bet 10.2**

When a reviewer’s queue of AI drafts is long, does the reviewer check each draft more carefully, about as carefully, or less carefully than when the queue is short?

Bet before Dr Ellery answers. The research behind the reveal is a model in a 2026 preprint, and it is labelled as such.

- More carefully
- About as carefully
- Less carefully (the answer)

**What the research suggests:**

Less carefully, according to the one source in this book’s research that addresses the question directly, and that source is a model rather than a measurement. Silvia Bartolucci and Pierpaolo Vivo’s 2026 preprint “Queue & AI” treats a human reviewer as the server in a queue of AI-assisted work and argues that under congestion the reviewer rationally raises the threshold for checking AI output, because each minute spent checking one draft adds a minute to every wait behind it.[^1] Its status is [contested](https://monkey-got-thumbs.com/glossary/#contested): one new preprint, with an illustrative calibration that its authors say is not yet fitted to data. Lab experiments point the same way from another angle: in five maze-task studies, people decided whether to engage with an AI’s explanation by weighing the cost of checking against the benefit.[^2] Nobody in this research measured busy hospital reviewers. Dr Ellery’s answer belongs to the story; [the rework loop in the busy-reviewers section](https://monkey-got-thumbs.com/chapters/10-did-it-land/#busy-reviewers) works out what follows from it.

---

Dr Ellery takes a moment. Their hand goes to the bleep on their belt, as if they would like it to go off. It doesn’t.

“No,” they say. “When there are eight waiting, I read the medicines list and the first paragraph, and I trust the rest. When there are two, I read every line.” They look at the table, not at Helen. “I haven’t said that out loud before. It isn’t a policy. It’s what four o’clock in the afternoon does.”

The silence is a different kind now. The finance director has stopped writing. A non-executive who used to be a solicitor opens his mouth and closes it again. You realise that what Dr Ellery has just said will go into the minutes, and that they knew it would when they said it.

Helen doesn’t look away from them. “Thank you,” she says. “That’s the most useful thing anyone has said in this room this year.”

Arthur has already turned his laptop back towards himself and started typing. “Then nineteen hours is the good news,” he says, without looking up. “Whatever slips past at four o’clock comes back. And when it comes back, it joins the queue.”

Helen looks at the clock over the door. “Fifteen minutes,” she says. “When we come back, I want to know exactly what we’re voting on.”

## The same-reading test

The same-reading test asks one question of any structure, whether it is a chart, a model, a sign or a chapter: does everyone who explores it come away with the same outcome, or the same unresolved outcome? If they do, the structure has landed. If they don’t, the place where their [readings](https://monkey-got-thumbs.com/glossary/#readings) split is the place to repair, and it is usually in the structure rather than in the reader. This book uses the test as its working measure of [structural salience](https://monkey-got-thumbs.com/glossary/#structural-salience), [rung](https://monkey-got-thumbs.com/glossary/#rung) 3 of the [coordination ladder](https://monkey-got-thumbs.com/glossary/#coordination-ladder): a shape whose intended reading is the obvious one for whoever meets it. Because the test asks only what a reader reports, it applies unchanged to an agent reading a page.

The idea is old. In 1968 J. C. R. Licklider and Robert Taylor defined communication as cooperative modeling: people have to put their models outside their heads and compare them, because that is the only way to know they are talking about the same thing.[^3] Thomas Schelling, writing in 1960, reported informal versions of the test run on small groups. Asked to meet a stranger somewhere in New York with no way to talk, most chose the information booth at Grand Central Station at noon; in his other puzzles 16 of 22 people called “heads”, and 36 of 40 split $100 down the middle.[^4] Nothing made the booth a better place to meet. Everyone expected everyone else to read the city the same way, and they did. [Chapter 3 calls that a focal point](https://monkey-got-thumbs.com/chapters/3-gravity/#focal-points), and a [focal point](https://monkey-got-thumbs.com/glossary/#focal-point) is a structure that passes the same-reading test with nobody saying a word.

Judith Mehta, Chris Starmer and Robert Sugden later put money on the table. Asked simply to name a flower, people’s answers scattered; asked to name the flower a partner would also name, they bunched.[^5] A structure is built to answer that second question for its readers: you make something everyone will see the same way, and then you check that they do.

[Chapter 3 makes gravity the model case](https://monkey-got-thumbs.com/chapters/3-gravity/#gravity). A child dropping a spoon, a builder holding up a plumb line and a physicist all get the same answer, whatever each of them knows. A queueing curve is not like that yet. The board in [the opening scene](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-board-meeting) read one curve two ways inside five minutes, and neither reader knew the other was reading something else until someone asked.

### Why you can’t run it in your head

The author of a structure is the worst person to run the test, because the author already knows the outcome. In 1990 Elizabeth Newton asked 40 Stanford students to tap out well-known tunes on a table for a listener. The tappers predicted that about half would be named. The listeners named 3 of 120, or 2.5%, below every single tapper’s estimate.[^6] The tapper hears the melody; the listener hears knocking. [Chapter 1’s account of the tappers](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-tappers) has the details, including a caution: the [curse of knowledge](https://monkey-got-thumbs.com/glossary/#curse-of-knowledge) behind the result is smaller in careful retests than its fame suggests. Seven experiments with 3,074 people found one version of it at d ≈ 0.20, less than half the original estimate.[^7] The effect is strongest where Newton found it, when someone performs a message they already know: a tune, a sarcastic email, a chart they drew themselves.

Imagining the reader doesn’t fix it. Across 25 experiments, Tal Eyal, Mary Steffel and Nicholas Epley found that telling people to take another person’s perspective did not make them more accurate about that person, sometimes made them less accurate, and raised their confidence either way. What improved accuracy was getting the perspective, by asking.[^8] Steven Pinker, in a lecture on *The Sense of Style* reported by the *APS Observer*, gives writers the same advice: show the draft to real readers, because empathy alone won’t find the gaps.[^9] The same-reading test is perspective-getting made into a habit.

### Same outcome, or the same unresolved outcome

Two refinements keep the test honest. The first is that readers must report the same outcome, not the same words. “Nineteen hours”, “most of a day” and “about twice today’s wait” are one reading. The second is that a structure can land on an open question. Whether the next lane on a congested road really moves faster has two expert answers. Donald Redelmeier and Robert Tibshirani simulated two identical lanes and found that drivers spend longer being overtaken than overtaking, so the other lane feels faster than it is; Nick Bostrom replied that slow lanes are denser, so a randomly chosen driver is more likely to be sitting in the slower one, and the other lane often really is faster.[^10] Both mechanisms are real and both can be computed. A structure that shows them both has landed if everyone who explores it says “it depends on how dense the lanes are, and here is how”, even though nobody can tell you which lane to choose. That is the same unresolved outcome, and it is a pass. [Chapter 7’s explorable on the other lane](https://monkey-got-thumbs.com/chapters/7-signposts/#the-other-lane) works the queueing version.

Game theory has a sharp version of why readings ought to converge. Robert Aumann proved in 1976 that two people who start from the same prior beliefs, and whose conclusions are [common knowledge](https://monkey-got-thumbs.com/glossary/#common-knowledge) between them, cannot agree to disagree: their conclusions must be equal.[^11] Whether real people share priors is a separate and [contested](https://monkey-got-thumbs.com/glossary/#contested) question, but the theorem gives the test a diagnosis. When two readers of one structure report different outcomes, either they started from different places or the reading is not yet common knowledge between them. The boardroom had both at once: the finance director started from beds, and an axis labelled only “utilisation” let him stay there.

[Figure: The same waiting-time curve twice. Left, with the axis labelled only “Utilisation”, it allows two readings: A, 90% of Dr Ellery’s hour, giving 9 hours; B, 92% of the beds, giving 11½ hours. Right, with the axis naming the sign-off desk, it allows one: today 9 hours, and 19 hours at 95%.]

1. Arthur’s reading: 90% of Dr Ellery’s hour, a 9-hour wait, which matches the ward board.
2. The finance director’s reading: 92% of the hospital’s beds, last month’s occupancy, which gives 11½ hours that nobody saw.

Figure 10.1 One unlabelled axis allowed two readings; naming the server left one. Left: the curve the board saw, its axis labelled only “Utilisation”, read two ways. Right: the same curve with the axis naming the desk, where every reader gets 9 hours today and 19 hours at the ministry’s 95%. The curve is the one-server model’s average wait before sign-off, ρ/(1 − ρ) hours for a one-hour sign-off. The boardroom is fiction; the curve is computed.

### What the test does not measure

The test measures landing, not truth. In *Thinking, Fast and Slow* (2011) Daniel Kahneman told readers that they had no choice but to accept the findings on behavioural priming, and a great many readers read that chapter the same way. In 2017 a replicability analysis of the 31 studies the chapter cites gave it an R-Index, a rough estimate of how likely its results are to replicate, of about 14%, and Kahneman accepted the conclusion in public: I placed too much faith in underpowered studies.[^12] The large, dependable priming effects that chapter described are now [refuted](https://monkey-got-thumbs.com/glossary/#refuted), though the claim had landed perfectly. Checking whether a claim is true is the job of the [core](https://monkey-got-thumbs.com/glossary/#core), with its proofs and replications, which [Chapter 5 describes](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-core). The same-reading test asks only whether a structure carries whatever it carries to everyone in the same shape.

Nor is it a test of how sure readers feel. In METR’s 2025 trial, experienced developers using early-2025 AI tools took 19% longer on real tasks and afterwards believed they had been about 20% faster.[^13] The samples were small and the tools have changed since, so the result is contested; the gap between feeling and measurement is the point. A reader who says “I get it” has reported a feeling. A reader who says “nineteen hours, because the idle time halves” has reported a reading.

### Repair the structure, in front of the readers

When readings split, the repair goes into the structure, and it works best where the readers can watch. Bret Victor, who coined the term “[explorable](https://monkey-got-thumbs.com/glossary/#explorable) explanation” in 2011, wrote in a 2024 postscript that he had meant a written argument whose assertions are backed by explorable computational models, an argument a reader could rebut by changing the model.[^14] The board did a small version of that. Nobody argued the finance director out of his reading. Arthur changed the label while everyone watched, and the reading changed with it. As a routine, the test runs like this:

1. Ask for a bet before the reveal, in writing, without names.
2. Let each reader explore the structure.
3. Ask for the outcome in one sentence, in the reader’s own words.
4. Compare the sentences. If they agree, or agree on what is still unknown, the structure has landed.
5. If they don’t, find the word, label or step where the readings part, fix it in the structure, and run the test again with readers who haven’t seen it.
6. Run it on an agent as well, in the ways [machine readers actually read](https://monkey-got-thumbs.com/chapters/10-did-it-land/#testing-with-agents).

The same steps, written so you can hand them to someone else, are the [recipe for the same-reading test](https://monkey-got-thumbs.com/recipes/#recipe-same-reading-test).

## Bets before reveals

A bet placed before a reveal is the cheapest same-reading test there is, because it records what a reader thinks before the structure has a chance to change it. After a reveal it is easy to believe you knew all along; the cards collected in the boardroom before the model went up mostly said nine and a half or ten hours. A second round of bets, taken after readers have explored the structure, measures the structure itself: if the second answers converge where the first ones scattered, it landed.

The most direct evidence comes from data visualisation. Yea-Seul Kim, Katharina Reinecke and Jessica Hullman asked people to draw their prediction of a dataset before seeing it, and then to explain the gap between their line and the real one. In online experiments, with 378 participants recruited for the main study, people who drew and explained their predictions recalled and understood the data better than people who only looked at it, and the benefit held for people who knew little about the topic to begin with.[^15] It is a single study run on Mechanical Turk, so it is contested, but it agrees with a wider literature on prediction and self-explanation. The *New York Times* had already built the move into its “You Draw It” pieces: sketch your guess, then see the real line.

The review of interactive articles that Fred Hohman and colleagues wrote for *Distill* in 2020 is cautious about interactivity in general. The evidence is thin, and only a fraction of readers touch interactive controls at all. Predict-then-reveal is among the few techniques it lists with support.[^16] An older review by Barbara Tversky, Julie Morrison and Mireille Bétrancourt found that animated graphics rarely beat an equivalent static picture; where animation seemed to help, it usually carried extra information or added interactivity or prediction.[^17] On this evidence, watching a curve climb teaches less than committing to a number and finding it wrong. [Chapter 9 weighs what the evidence on interactivity does and doesn’t show](https://monkey-got-thumbs.com/chapters/9-explorables/#does-interactivity-help).

There is a deeper reason bets work. Daniel Kahneman, a sceptic of intuition, and Gary Klein, a champion of it, set out to find where they disagreed, and found little. Their joint conclusion was that intuition deserves trust only in environments where cues reliably predict outcomes, and only after prolonged practice and feedback that is both rapid and unequivocal.[^18] Most of what anyone believes about busy systems was learned without that feedback. Few people have ever been told, a second after guessing, that taking a desk from 90% to 95% busy doubles the wait. A bet followed at once by its reveal is a small dose of exactly the feedback intuition lacks.

Andy Matuschak and Michael Nielsen built the idea into a whole essay. *Quantum Country*, their primer on quantum computing, stops every few hundred words for review questions, 112 in all, and sends them back to readers over the following weeks; they report that about 95 minutes of review over six repetitions bought most readers around 6,000 days of demonstrated retention across the questions.[^19] The data are their own, with no control group for the main figure, and they say so. Their conclusion is the useful part: reading something once is not the same as knowing it.

### Where the bets miss is where the structure must work

Bets also show where a structure has to carry its weight. The board’s cards bunched at nine and a half and ten hours because nearly everyone draws a straight line from today’s number: nine hours at 90% busy, so nine and a half at 95%. Figure 10.2 puts that line beside the queueing curve. The two agree at today’s point and part company at once. The gap between a bet and its reveal tells you which feature of the structure has to be impossible to miss. Here it is the bend, which is why [Chapter 9’s utilisation explorable](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower) puts its slider on that stretch of the curve.

[Figure: Average wait for sign-off against how busy the desk is: a straight-line guess through today’s 9 hours at 90% predicts 9½ hours at the ministry’s 95%; the queueing model gives 19, twice today’s wait, just as 80% to 90% took it from 4 hours to 9.]

Figure 10.2 Most people extend a straight line; the queue bends. The dashed line is the guess most of the board made, a wait in proportion to how busy the desk is: it passes through today’s point (90% busy, a 9-hour wait) and gives about 9½ hours at the ministry’s 95%. The solid curve is the one-server model’s average wait before sign-off, ρ/(1 − ρ) hours for a one-hour sign-off: 19 hours at 95%. Each halving of the idle time roughly doubles the wait, as it did between Week 1 (80%, 4 hours) and today. Both lines are computed; the assumptions behind the curve (random arrivals, varying sign-off times, one signer) are set out in Chapter 5’s queueing bubble.

A good bet has two to four options, one of them the answer a reasonable person gives before reading on, and it asks about an outcome rather than a definition. Its reveal has to stand on its own. Gregor Aisch traced a much-repeated statistic, that 85% of *New York Times* readers ignore interactive graphics, back to his own count of readers who didn’t click one button; his advice was never to hide the main point behind a click unless the reader’s action is the point.[^20] Bets are the case where the action is the point, so every bet in this book keeps its full explanation in the page’s plain text, where a reader who skips the bet, a screen reader and a crawler all get it. [Chapter 7 follows the 85% figure through its retellings](https://monkey-got-thumbs.com/chapters/7-signposts/#myths-about-pictures).

## Grounding: showing you understood

Grounding is the psycholinguist Herbert Clark’s name for the work two people do to reach a mutual belief that they have understood each other to a criterion sufficient for current purposes. The same-reading test is grounding applied to a structure. Each reader shows what they understood, and the structure is repaired until the showings agree as closely as the decision in front of them needs.

Clark and Susan Brennan open their 1991 paper on grounding with the Marx Brothers. Groucho: Ravelli, I want you to meet Mr. Jones. Chico: Awright, where should I meet him? Saying a sentence doesn’t guarantee that you have done what you meant by it. In their account a contribution to a conversation has two phases. The speaker puts something forward; then comes an acceptance phase, in which the partner shows, by a nod, a reply or a puzzled question, what they took it to mean. The contribution isn’t finished until both believe the meaning has got across well enough for the purpose.[^21]

“Sufficient for current purposes” does a lot of work. The board didn’t need to understand queueing theory. It needed everyone to agree that 95% busy means about nineteen hours, not nine and a half, and that the percentage is a share of one doctor’s hour, not of the hospital’s beds. Once the second round of cards said so, the board was grounded enough to vote. A ward needs more than that, and [the 7 a.m. handover in Chapter 2](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#handover) needs more still. Clark and Brennan add a principle of least collaborative effort: people do as little grounding as they can get away with. A chart projected on a wall invites exactly that, because nodding costs less than asking.

They also list eight ways a medium changes the cost of grounding: copresence, visibility, audibility, cotemporality, simultaneity, sequentiality, reviewability and revisability.[^21] A board meeting has nearly all of them. A deck emailed the night before keeps reviewability and loses most of the rest, including the chance to see a puzzled face. A model on a wall adds revisability in public: Arthur could change its label while everyone looked on. A crawler reading a web page has none of the conversational ones, which is why [the section on agents as readers](https://monkey-got-thumbs.com/chapters/10-did-it-land/#testing-with-agents) treats the page as the only turn its writer gets.

Grounding also builds the [common ground](https://monkey-got-thumbs.com/glossary/#common-ground) that lets later talk get short. In Clark and Deanna Wilkes-Gibbs’s tangram study, pairs describing abstract figures went from 41 words a figure on their first trial to 8 on their sixth, as “a person who’s ice skating, except they’re sticking two arms out in front” became “the ice skater”.[^22] [Chapter 3 tells how common ground shrinks words](https://monkey-got-thumbs.com/chapters/3-gravity/#common-ground-shrinks-words). The private name is a warning as well as an achievement, because “the ice skater” means nothing to a third person. A board that has spent an hour with a model has words for it that the people who read the minutes won’t share.

Understanding has to be shown, because both sides of a misreading feel fine. Justin Kruger and colleagues had students send serious and sarcastic messages by email. Senders expected 97% of them to be read correctly, and 84% were; in a later study, receivers believed they had understood 89% of messages and had understood 63%.[^23] The samples were small and the studies are from before psychology’s replication reforms, so treat the numbers as contested, though the direction is widely accepted. “Did you get that?” followed by “Yes” is not an acceptance phase. “Say it back” is.

At the tea urn in the corridor, the finance director finds himself next to Ruth. He passes her the milk.

“Your read-back thing,” he says. “At handover. Priya mentioned it.”

“You tell me Bed 12 is going home,” says Ruth. “I tell you Bed 12 is going home after sign-off and after pharmacy. If I can’t say it back, you haven’t told me anything.”

“And if you can say it back?”

“Then you’ve told me.” She takes her tea. “Doesn’t mean you were right.”

Readers also add meaning nobody wrote. Paul Grice’s best-known example is a reference letter for a philosophy job: Mr. X’s command of English is excellent, and his attendance at tutorials has been regular. Everyone reads it as “he is no good at philosophy”, precisely because they assume the writer is cooperating and would have said more if there were more to say.[^24] Charts carry implicatures too. The finance director read a dashed red target line on a percentage chart as the same kind of thing as the dashed red target line on page twelve, because in his context that was the cooperative reading. Agents parse what they’re given the same way, by assuming the writer is cooperating, which is why an agent’s misreading is usually a reasonable reading of an ambiguous structure.

Grounding never reaches certainty, and doesn’t need to. [Chapter 3 shows that common knowledge is never quite common](https://monkey-got-thumbs.com/chapters/3-gravity/#never-quite-common): in the logician’s strict sense it is never reached, and people coordinate on near-certainty instead. The same-reading test inherits that modesty. It asks whether readings agree well enough to act on, and whether everyone knows which part is still open.

## When stories help, and when they don’t

Stories beat essays for understanding and memory, by a medium-sized margin, in the largest meta-analysis of the question. The condition attached matters as much as the result: a story helps when it carries the point, and interesting material set beside the point lowers learning. A scene in this book passes its own same-reading test only if deleting it would change what readers conclude.

---

**Bet 10.3**

When researchers give people the same material as a story or as an essay, which version do people understand and remember better?

The evidence is a 2021 meta-analysis of 78 samples. Bet before you read it.

- The story, by a medium margin (the answer)
- No real difference once the content is the same
- The essay, because stories distract

**What the meta-analysis found:**

The story, by a medium margin. Raymond Mar and colleagues pooled 37 articles, 78 samples and 33,078 participants. Narrative texts beat expository ones on memory (Hedges’ g = 0.72) and comprehension (g = 0.48), pooled g = 0.55, and the advantage held whether or not the studies matched the content of the two versions, which rules out the middle option.[^25] The third option describes a real effect in a different setting: when a story or joke sits beside the lesson instead of carrying it, learning falls. A meta-analysis of 58 studies of such “seductive details” reports an effect of about g = −0.33, a figure this book has only second-hand.[^26] Both results are explained in the rest of this section.

---

The meta-analysis by Raymond Mar, Jingyuan Li, Anh Nguyen and Cindy Ta is the strongest evidence on the question, and its details matter.[^25] The advantage held whether or not studies matched the content of the two versions, for readers and for listeners, and on immediate and delayed tests. On the usual reading of the pooled g of 0.55, the average reader of the story version scored higher than about 71% of the readers of the essay. The authors flag possible publication bias in the memory studies, say plainly that their analysis doesn’t show why stories work, and warn against forcing all teaching material into narrative form.

Daniel Willingham’s explanation is that stories are psychologically privileged. Their four Cs (causality, conflict, complications and character) set up expectations that make each new sentence easier to place. He cites work by Arthur Graesser and colleagues in which narrativity was the biggest single predictor of reading speed and readers recalled about 50% more from stories; those original studies were not read for this book.[^27] His practical advice to teachers is to open a unit by setting up a conflict for ten or fifteen minutes before the material arrives. This book opens every chapter on a problem you face for the same reason.

The counterweight is the seductive-details effect. Narmada Sundararajan and Olusola Adesope’s meta-analysis of 58 studies with more than 7,500 learners found that adding interesting but irrelevant material, such as anecdotes, jokes and decorative pictures, lowered learning. The reported size is about g = −0.33, and that figure reached this book second-hand, through abstract-level summaries and a press release.[^26] The harm was larger when the distraction sat next to a relevant diagram or stayed on screen throughout. Most of the studies used lessons of six to twelve minutes, so the finding says more about a page than about a novel. Both results hold at once: a story that is the lesson helps, and a story beside the lesson distracts.

[Figure: Stories beat essays on memory (g = 0.72), comprehension (g = 0.48) and pooled (g = 0.55) in Mar and colleagues’ 2021 meta-analysis; interesting but irrelevant details lowered learning (g about −0.33, a second-hand figure).]

Figure 10.3 Stories that carry the point beat essays; details that don’t carry it cost learning. Bars show standardised effect sizes (Hedges’ g). Top three bars: Mar and colleagues (2021), narrative against expository texts, 78 samples and 33,078 people; the pooled 0.55 means the average story reader scored higher than about 71% of essay readers. Bottom bar: Sundararajan and Adesope (2020), lessons with interesting but irrelevant “seductive details” added; the −0.33 is a second-hand figure, so its bar is drawn dashed.

[Chapter 5’s dragon](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-dragon) is the book’s name for a story that states a core fact exactly yet allows many readings, so it sits far from the core although it is true: the reader still has to know which reading to take. The board meeting is a [dragon](https://monkey-got-thumbs.com/glossary/#dragon) of that kind. It could be read as a story about a kind chief executive or an awkward finance director, so its details are chosen to point at one reading, this chapter’s argument. The anonymous cards carry bets before reveals. The finance director’s page twelve carries two contexts drifting together without anyone noticing. Dr Ellery’s four o’clock carries the rework loop. Arthur’s sticker of a telephone dial carries nothing at all and could go.

That gives a working test for any story in an explanation, including your own. Delete the detail and ask whether any reader’s outcome would change. If none would, the detail was decoration, and on the evidence above decoration isn’t free. If the outcome would change, the story is doing the explaining, and Mar’s medium-sized advantage is on your side.

## Enjoyed but missed

Enjoying a book is weak evidence that its point landed. Douglas Hofstadter’s *Gödel, Escher, Bach* won the 1980 Pulitzer Prize for General Nonfiction and delighted a very large readership, and twenty years later its author complained that readers had missed its central idea. Pleasure can work like a seductive detail at the scale of a whole book, and the same-reading test has to ask about the point, never about the pleasure.

Hofstadter’s book alternates chapters with dialogues between Achilles and the Tortoise, two characters he borrowed from Lewis Carroll’s 1895 “What the Tortoise Said to Achilles”, and the dialogues perform their ideas: the “Crab Canon” reads the same forwards and backwards. In the preface to the twentieth-anniversary edition, Hofstadter wrote that readers had missed the theme he cared about most, strange loops, the way a system can come to refer to itself. He wrote another book, *I Am a Strange Loop* (2007), to say it directly (this account comes through a summary of that preface).[^28] A survey of whether readers enjoyed the book would have scored it near the top. A same-reading test asking them to state its central claim in one sentence would have told its author, early and cheaply, what he found out over two decades.

Galileo’s *Dialogue Concerning the Two Chief World Systems* (1632) failed in a different way. Written in Italian for lay readers, it gives its arguments to three characters: Salviati speaks for Galileo, Sagredo is the open-minded listener, and Simplicio defends Aristotle. Historians widely report that a favourite argument of Pope Urban VIII, Galileo’s former friend and patron, went into Simplicio’s mouth, and that this helped turn the Pope against him before the trial of 1633. Whether Urban was in fact offended, and whether Simplicio is really mocked, is still argued; the story is [contested](https://monkey-got-thumbs.com/glossary/#contested).[^29] It marks the risk that matters here even so. A dialogue is tested by its hardest reader, and a reader who sees himself in the fool will not reach the author’s intended reading however clear the argument is.

The board meeting avoided Simplicio, narrowly. The finance director’s misreading could have been played for a laugh at his expense. Instead the room treated it as information about the chart, which it was, and his correction went into the minutes with his name on it. That is the [benefit of the doubt](https://monkey-got-thumbs.com/glossary/#benefit-of-the-doubt) extended to a reader, and it is cheap to extend when the structure can be fixed in front of everyone.

Telling a story at the [edge](https://monkey-got-thumbs.com/glossary/#edge) of a subject carries a further risk: the hook can become the thing readers remember. *Logicomix* (2009), a graphic novel about Bertrand Russell’s search for the foundations of mathematics, reached the top of the *New York Times* graphic-novel list. The philosopher Paolo Mancosu liked it but objected to its constant refrain of the alleged causal link between logic and madness.[^30] A reader who closes the book believing that logic drives people mad has a reading, shared with many other readers, that the subject does not support. Dramatising the edge can plant a myth in the [penumbra](https://monkey-got-thumbs.com/glossary/#penumbra).

Even studies about misreading get misread. The tapping study now travels with “Happy Birthday” as an example tune and 1991 as its date. Newton’s dissertation, from June 1990, lists 25 songs, and “Happy Birthday” isn’t among them; the date and the song came in with retellings, including a 2007 radio interview with the authors of *Made to Stick*.[^31] The core result, about half predicted and 2.5% named, has survived every retelling. The decoration drifted.

The reverse happens too: the point lands though a number is wrong. Herbert Simon’s two watchmakers, Hora and Tempus, carried his argument about stable sub-assemblies for decades with a headline ratio of about 4,000 to one, roughly double the correct figure. An MIT reading guide puts it near 1,973 and calls it a credit to Simon’s intuition that the answer is off by only a factor of two.[^32] Readers came away with the right reading of the structure and the wrong number, and [Chapter 1 gives the watchmakers with the corrected arithmetic](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-two-watchmakers). Florence Nightingale, who may have been the first to use statistical graphics to argue for change, drew an early diagram that scaled each wedge’s radius to the death rate, which exaggerates the areas. She caught it, issued an erratum and redrew the wedges with their areas true.[^33] An expert ran the same-reading test on her own chart and fixed what she found.

## Busy reviewers and the rework loop

When the queue in front of a reviewer is long, the reviewer checks each piece of AI output less carefully. A 2026 preprint argues from a queueing model that this is the rational response to congestion, and in this book it is what Dr Ellery told the board. The danger is a loop: errors that slip past come back later as rework, rework adds arrivals, more arrivals lengthen the queue, and a longer queue means less checking.

Silvia Bartolucci and Pierpaolo Vivo’s preprint, “Queue & AI: When Faster Tasks Slow Down the Workflow”, models a human reviewer as the single server in a queue of AI-assisted tasks.[^1] Its first finding is about averages that mislead. An AI draft can cut the mean time a task takes and still lengthen the wait, because the rare errors that escape review come back as costly rework and make task times far more variable. In the authors’ illustrative calibration, a manual task takes an hour and varies little, while an AI-assisted one takes 0.85 hours on average and varies a lot. On those numbers AI makes the queue slower below about 76% load and faster above it, which runs against the common guess that AI help speeds up every queue; the crossover checks out with the Pollaczek–Khinchine formula for a single queue, which puts it at 0.761. The second finding is the one Dr Ellery confessed to. Under congestion, a reviewer rationally raises the threshold for checking AI output, because every minute spent on one draft is a minute added to everyone else’s wait.

It is one new preprint, with a calibration its authors call illustrative and not yet fitted to data, so this book labels it [contested](https://monkey-got-thumbs.com/glossary/#contested). It also carries a lesson about provenance. The notes behind the author’s own queueing explorable once marked the paper as read when only its abstract had been; the research for this chapter caught the mismatch and summarised the full text instead.[^34] Footnotes need a same-reading test too.

In hospital terms the agents draft discharge summaries in minutes and never tire, and every draft still needs Dr Ellery’s signature. With two drafts waiting, twenty extra minutes on one draft delays two patients. With eight waiting, it delays eight. Skimming looks like a personal failing; it is better described as the desk’s arithmetic acting on a conscientious person. [Chapter 2’s account of trusting agents](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#trusting-agents) argues for extending them the benefit of the doubt, and this is how that benefit gets extended without anyone deciding to: the busier the reviewer, the less checked the trust.

In the break Arthur doesn’t touch his tea. He is adding a second box to the model, and Dr Ellery is standing behind him, reading over his shoulder.

“I need a number from you,” Arthur says. “Ten drafts with something wrong in them. With nothing else waiting, how many do you catch? With eight waiting?”

Dr Ellery thinks about it honestly, which takes a while. “With nothing waiting, nine. With eight…” They rub their eyes. “Half. On a bad afternoon.”

“That’s one person’s estimate of one kind of afternoon,” Hora says from your phone. “I’ll label it as an assumption, not a measurement.”

“Label it,” says Dr Ellery. “I’d rather be an assumption than a measurement.”

Arthur types it in. “At the exchange, when the lines were busy, people rang again,” he says. “Every retry was another call. The busier we were, the more calls we got.”

Figure 10.4 is the loop Arthur built, as an explorable. It is a model with stated assumptions, not a measurement of any hospital. New drafts arrive at a steady average rate. Some share of them carry an error. The reviewer catches 9 errors in 10 when nothing else is waiting, and fewer as the pile grows. Every error that slips past comes back later as one more draft to sign, which can itself carry an error. Sign-off takes an hour on average, as everywhere in this book, and the pile’s size comes from the same one-server model as [Chapter 9’s curve](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower). Before you move anything, make a private bet: if one draft in five carried an error instead of one in ten, would the desk get a little busier, or would something worse happen?

The rework loop

[Figure: How busy the sign-off desk gets, round by round, as escaped errors return as rework: at the book’s settings it settles at 89%; if checking never slips, at 86%; with 20% of drafts carrying an error it passes 100% and runs away.]

| Case | Settings | Desk busy | Average wait | Escaped errors a week | Loop |
|---|---|---|---|---|---|
| Fewer drafts | 0.80 · 10% · 50% | 83% | 5 h | 5 | Settles |
| The book’s settings | 0.85 · 10% · 50% | 89% | 8.5 h | 7 | Settles |
| Checking never slips | 0.85 · 10% · 90% | 86% | 6 h | 1 | Settles |
| Checking slips sharply | 0.85 · 10% · 30% | 92% | 11 h | 12 | Settles |
| Fewer errors | 0.85 · 5% · 50% | 87% | 6.5 h | 3 | Settles |
| More errors | 0.85 · 20% · 50% | over 99% | grows | grows | Runs away |
| More errors, checking never slips | 0.85 · 20% · 90% | 87% | 6.5 h | 3 | Settles |
| More drafts | 0.88 · 10% · 50% | 94% | 16 h | 10 | Settles |
| More drafts still | 0.90 · 10% · 50% | over 99% | grows | grows | Runs away |
| The letter’s 95% | 0.95 · 10% · 50% | over 99% | grows | grows | Runs away |

*Each row is solved as a fixed point of the loop. Settings: new drafts an hour · share of drafts with an error · share of errors caught with 8 drafts waiting. “Runs away” means the model finds no resting point below 99% busy.*

Figure 10.4 Rework that comes back can tip a busy desk from settling to running away. Change the new drafts arriving each hour, the share with an error, and how many errors the reviewer still catches with 8 drafts waiting (the average pile at 90% busy). Round 0 counts new drafts alone; each later round adds back the rework the round before let through, and recomputes the catch rate for the bigger pile. Where the rounds stop changing is the resting point the readouts report; with no resting point below 99% busy, the loop has run away. Notice what doubling the error rate does with checking that slips, and with checking that doesn’t. Assumptions: one signer; sign-offs averaging an hour, with the one-server model’s variability; 9 errors in 10 caught when nothing is waiting, falling smoothly as the pile grows, to the third slider’s rate at 8 waiting; each escaped error returns as exactly one more draft; checking less saves no time; the desk works all 168 hours of the week. That checking slips as the pile grows is an assumption suggested by Bartolucci and Vivo’s contested preprint, not a measurement. Solved as a fixed point on averages; the text below compares it with a simulation.

The loop doesn’t move the curve; it moves the desk along it. At the book’s settings, new drafts alone would keep the desk 85% busy, with an average wait just under six hours. The drafts coming back add about four points, and the wait settles near eight and a half hours, with about seven errors a week getting past the desk. The runaway isn’t gradual. Raise the error rate from one draft in ten to one in five and the rounds don’t settle a little higher; they climb past 100% by the fourth round. At 0.90 new drafts an hour the rounds creep past 99% busy, where the average wait is over four days, and never settle; at the letter’s 95% the first round of rework is already over the top. Notice what stops it. Holding the catch rate up, whether by keeping the pile short or by making each check cheaper, settles the loop even when one draft in five is wrong. Two of the board’s three motions in [the closing scene](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-vote), dropping the 95% target and adding a second signer when the pile builds, keep the pile short.

Solving the loop as a fixed point treats the pile as if it always sat at its average. A seeded simulation of the same assumptions, four runs of 1.5 million drafts with rework coming back about a day later, agreed with the fixed point to within a point on how busy the desk gets (about 88½% against 89%) and differed in an instructive direction on the rest. Waits were longer, about 9½ hours against 8½, and escapes fewer, about 6 a week against 7. The pile swings, rework arrives in clumps when the pile is already long, and averages hide both. That is variability at work, which [Chapter 5 places at the edge](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-edge) of the queueing [context bubble](https://monkey-got-thumbs.com/glossary/#context-bubble).

If the board wants to know where Port Hallam actually sits on these sliders, it has to count the drafts that come back, and the first count will mislead. Amy Edmondson, studying drug-administration errors across eight units of one hospital, found that the units with the best-regarded leadership had the highest detected error rates; her reading was that open units reported their errors and closed ones hid them.[^35] Eight units make that a hypothesis rather than a proof, but the warning holds. When people start looking, the number goes up.

A utilisation target also changes what it measures. France’s door-and-window tax, abolished in 1917, taxed what an assessor could count from the street, and people built and rebuilt houses with as few openings as they could; James Scott calls it a fiscal Heisenberg principle.[^36] A target of 95% busy taxes idle time, the one thing that lets a desk absorb a bunch of arrivals. It reads as one number to the ministry and as nineteen hours to a patient in Bed 12. That is the [imposed ruleset](https://monkey-got-thumbs.com/glossary/#imposed-ruleset) of [Chapter 1’s third constraint](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-three-imposed-rules) in its plainest form: set from outside, unexplained, and unchangeable by the people it binds.

The loop has one more exit, which the model leaves out. Relieve the sign-off desk and the work doesn’t vanish; it reaches the next server downstream sooner. Where it goes next is the subject of [Chapter 11, which opens in winter](https://monkey-got-thumbs.com/chapters/11-edges-move/#winter).

## Checking made cheap

Explanations from an AI reduce overreliance on it only when they make checking cheap. In experiments by Helena Vasconcelos and colleagues, people chose whether to engage with an AI’s explanation by weighing the cost of checking against the benefit, and explanations that lowered the cost of verifying the AI’s answer reduced overreliance. For anyone who reviews agents’ work, the design job is to make each check smaller. Asking reviewers to try harder leaves the arithmetic of the busy desk exactly where it was.

Vasconcelos, Matthew Jörke, Madeleine Grunde-McLaughlin, Tobias Gerstenberg, Michael Bernstein and Ranjay Krishna ran five studies with 731 people solving mazes with an AI’s help. Their participants, in the paper’s words, strategically choose whether or not to engage with an AI explanation. When an explanation made it easy to see whether the AI was right, people relied on it less blindly.[^2] Raymond Fok and Daniel Weld reach the same place from the other side: explanations are useful only to the extent that they let a person verify the prediction.[^37] Both are recent, and Fok and Weld’s is a working paper, so the finding is contested, but it agrees with the preprint in [the busy-reviewers section](https://monkey-got-thumbs.com/chapters/10-did-it-land/#busy-reviewers): checking is a cost, and people pay it when it is low.

Onora O’Neill argued in her 2002 Reith Lectures that well-placed trust grows out of active inquiry rather than blind acceptance, and that what lets people place trust beyond face-to-face relationships is being able to check.[^38] This book’s way of squaring that with trust as an unquestioning attitude is set out in [Chapter 2’s section on checking done once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream): experts and structure do the checking once, so that everyone downstream can hold the unquestioning attitude. For the sign-off desk, upstream is the draft itself. A draft built so that its claims can be checked in two minutes moves most of the checking into the structure, where it is done once, for every reader.

Herbert Simon gave the mechanism its best image in 1962. A safe with ten dials of 100 settings each has 10010 combinations, so blind search would take about fifty billion billion tries. If the safe clicks whenever any one dial is right, each dial can be solved alone, and the whole job takes about 10 × 50 = 500 tries.[^39] A check that confirms one step is a click. A discharge draft that lists each change at the top, each with the line of the notes it came from, turns “is this draft right?” into a handful of small questions that each click. [Chapter 1 sets the clicking safe beside Simon’s watchmakers](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-two-watchmakers), which come from the same paper.

Cheap checks check only what they encode. Zheng Gao, Christian Bird and Earl Barr took 400 public bugs from JavaScript projects, bugs that had already survived testing and review, and found that adding type annotations would have flagged about 15% of them; most of the rest were errors in the specification, which no type checker can see.[^40] METR’s review of an AI coding agent on 18 real issues found the same gap in larger pieces of work. The agent passed the maintainers’ tests in about 38% of runs, yet on manual review none of its changes could be merged as they stood, and fixing them took an estimated 42 minutes on average.[^41] The sample was small and METR says so, which makes the result contested. A test suite is a partial description of “done”. It leaves out what nobody wrote down: documentation and style in code, and in a discharge summary the things the ward knows that the notes don’t say. That is common knowledge, and no check encodes it.

Halfway through the break Hora puts a draft on your laptop and you turn the screen towards Dr Ellery. It is Mrs Halloran’s, rebuilt: three short lines at the top under the heading *What changed*, each with a link to the line in the notes it came from, and the usual prose below.

Dr Ellery reads the three lines, clicks two of the links, and looks up. “That’s two minutes,” they say. “Not twenty.”

“If every draft looked like that?” you ask.

“Then I’d check every one. Eight waiting or not.”

Arthur, who has been listening, does the sum out loud. “Shorter checks, shorter pile. Shorter pile, better catching. Fewer coming back.”

“The same loop,” says Hora. “Running the other way.”

The arithmetic favours the reversal. Every minute taken off a check comes off the desk’s busy-ness, and [Chapter 9’s curve](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower) is already steep where the desk sits, so small savings there buy large cuts in the wait. Agents can build much of the structure themselves: the agent that drafts a summary can also set out what changed and where each change came from, which puts the reviewer’s attention where it is needed and makes the benefit of the doubt cheap to extend.

## Testing with agents as readers

Agents now read the pages people write, and the same-reading test applies to them unchanged: give an agent the page and check that it reports the outcome a careful human reader would. Four facts about machine readers decide whether it can. The major AI crawlers don’t run JavaScript. Agents’ fetch tools truncate long pages. Language models make the least use of the middle of a long input. Retrieval systems cut pages into chunks and read only some of them.

In traffic data published by Vercel and MERJ in December 2024, none of the major AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Meta-ExternalAgent and Bytespider) rendered JavaScript; Google’s Gemini, through Googlebot, and AppleBot did.[^42] Crawlers change, so treat that as a finding about late 2024. For those readers a page whose meaning appears only after a script runs has no meaning, and an explorable built only in JavaScript fails the same-reading test before it starts.

Agents that fetch a page in the middle of a task do something similar. Anthropic’s documentation for its web fetch tool says the tool returns a page’s text without running JavaScript, can truncate content beyond a token limit the caller sets, and in newer versions lets the model run code to filter a page down to the parts that look relevant. Its own sizing examples put an average 10 kB page at about 2,500 tokens and a “large documentation page” of 100 kB at about 25,000.[^43] That is one vendor’s documentation; most assistants don’t publish their limits. The research for this book ran into the problem directly. The fetch tool it used returned pages in windows of 100,000 characters, and Google’s 2009 advice on structuring long pages with named anchors sat behind about 200,000 characters of navigation, in the third window. The first two reads reported that the article wasn’t there.[^44]

Reading a whole page doesn’t mean reading it evenly. Nelson Liu and colleagues found that language models answer questions best when the passage they need sits at the beginning or the end of a long input, and markedly worse when it sits in the middle, even when the models are built for long contexts.[^45] How far newer models have narrowed that gap varies by model and was not checked for this book. A 2025 technical report from the company Chroma found accuracy on simple tasks falling as inputs grew, across 18 models, with passages on the same topic distracting more than unrelated text.[^46] It is a vendor’s report, not peer reviewed, and so contested. Even so, a long chapter on one subject is the kind of haystack it describes.

Retrieval systems don’t read the page in the human sense at all. They cut it into chunks, judge each for relevance and hand a few to a model. Microsoft’s guidance for appearing in AI search answers says so plainly: AI assistants don’t read a page top to bottom like a person would.[^47] One 2026 preprint on chunking for question answering found no benefit from overlapping chunks and a drop in answer quality once the retrieved context passed about 2,500 tokens; it used one dataset and one model, so it is contested.[^48] Either way, a section that makes sense only after the one before it fails when it is lifted out alone.

### Context collapse, for machines

That last failure has a name in the study of social media. C. Thi Nguyen, building on Ted Cohen’s account of jokes, argues that jokes are high-context speech: they work only if the audience already shares the background, which is why every joke is a trust fall.[^49] A retweet carries the joke to people who don’t share the background, the problem Alice Marwick and danah boyd described as context collapse.[^50] Jeffrey Kaplan, explaining Nguyen’s argument, puts it in seven words: there is no such thing as Twitter. There are many communities, each sharing a context, and a tweet ripped out of one is misread by the rest.[^51] A chunk of a chapter is a retweet. It arrives without the paragraph that told the reader which context it belongs to, and the reader, human or machine, supplies one. [Chapter 8’s section on trust falls and jokes](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#trust-falls-and-jokes) tells the human side of that story, and [Chapter 5 describes the drift between two contexts](https://monkey-got-thumbs.com/chapters/5-the-bubble/#two-contexts-one-thing) that a lifted passage invites.

Near the end of the break Priya swears softly at her laptop. The board’s papers go out with summaries written by an agent, and she has just asked it, as a test, to summarise the model page Arthur put on the shared drive.

“Listen to this,” she says, and reads: “*Raising hospital occupancy from 90% to 95% roughly doubles waiting times, to about nineteen hours.*” She looks at you. “It did what the finance director did.”

Hora has the page open too. “It read the chart and the slider without the paragraph above them,” it says. “The paragraph says which desk. The chart on the drive still has the old label.”

Priya moves one sentence to the top of the page, the one that names the sign-off desk and Dr Ellery’s hour, and puts the same words in the chart’s caption. She runs the agent again.

“*Raising the sign-off desk from 90% to 95% busy roughly doubles the average wait for sign-off, from about nine hours to about nineteen.*” She reads it twice. “That’s what the cards will say.”

### The same-reading test for machines

The test for machines is the human test with the reader swapped. Give an agent the page, ask it for the outcome in one sentence, and compare that sentence with what careful human readers reported. Then make it harder in the ways real machine readers will: fetch the page with JavaScript off, give the agent one section lifted out on its own, ask about something from the middle of the page, and cap the input so the end is cut off. If the outcome survives all four, the structure has landed for machines as well as people. [Chapter 9 shows agents pushing on the same model](https://monkey-got-thumbs.com/chapters/9-explorables/#agents-can-explore-too) as people and getting the same answer, and [Chapter 6 argues that agents read every layer at once](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#agents-live-everywhere), which is why a structure has to say which layer it is on.

This book was built to pass that test. Each chapter opens with a summary an agent could cite on its own and a contents list that gives every section’s claim in a line. Each section’s first paragraph states its claim in full names, so a chunk lifted out still says which desk, which study and which context it belongs to. The story, the bets and their reveals are plain HTML, so a crawler that runs no JavaScript reads the whole novel and every answer, and each explorable sits on a static figure or table with the same numbers. Each chapter also has a Markdown twin for agents that prefer plain text; the [colophon explains how the book was made](https://monkey-got-thumbs.com/colophon/#how). None of it relies on special files for machines. In 2025 Google’s John Mueller said no AI system was using the proposed llms.txt site map and compared it to the old keywords meta tag;[^52] the HTML itself has to carry the meaning.

[Figure: Five bars for this page and what four machine readers get from it: a crawler gets all of the static text; a fetch tool with a 100,000-character window gets about 72% in one read; a long-context model uses the start and end best; a retrieval system cuts the text into about 9 chunks and passes on only a few.]

- **This page:** about 139,000 characters of HTML; the ticks mark its sections.
- **Crawler** that runs no JavaScript: every word, every bet’s reveal, and the static versions of the explorables, which carry the same numbers as the live ones.
- **Fetch tool** with a 100,000-character window: about 72% in one read, stopping in “Your bets across the book”, so one read misses everything after it, including the closing scene and the notes.
- **Long-context model** given the whole page: it uses the start and the end best. This shading is schematic, after Liu and colleagues, not a measurement of this page.
- **Retrieval system:** cuts the text, about 23,000 tokens, into chunks of 2,500 tokens, about 9 of them, and may pass a model only a few.

Figure 10.5 Four machine readers get four different views of this chapter. Each bar stands for the whole page; the bright parts are what each reader gets, or uses best. Tokens are estimated at four characters each, in line with Anthropic’s sizing.

## Your bets across the book

The bets you placed across this book are a same-reading test run on you. Each one recorded your reading of a question before a structure had the chance to change it, and its reveal recorded what the structure says. Figure 10.6 reads your bets back from this browser and sets each beside its answer, with a link to the chapter where it sits.

Every chapter has a few bets, including Chapter 11, which comes after this one. If you skipped some, read on another device or cleared your browser, the table will be short: it shows only what this browser kept, in local storage, and nothing is sent anywhere.

Read your misses as information about the book as much as about you. A missed bet marks a place where your first reading differed from the structure’s, which is where a structure has to do its work; the boardroom’s nine-and-a-half-hour cards were misses of that kind. The book’s test is your second reading. Pick a bet you missed, look away from the page, and say its answer out loud in one sentence, with the reason. Then open the chapter and compare your sentence with the reveal. If they match, the structure landed on you, whatever your first bet said. That is [grounding](https://monkey-got-thumbs.com/chapters/10-did-it-land/#grounding) with yourself as the partner, and it is the move the board makes in [the closing scene](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-vote).

Your bets

This figure reads the bets you placed across the book from this browser and lists each question, your pick and the answer. It needs JavaScript and the bets you have already placed. Without them, the bets are in the chapters themselves, each with its reveal in plain text:

- [Chapter 1: Collaboration is the amplifier](https://monkey-got-thumbs.com/chapters/1-the-amplifier/)
- [Chapter 2: The benefit of the doubt](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/)
- [Chapter 3: Gravity](https://monkey-got-thumbs.com/chapters/3-gravity/)
- [Chapter 4: Appliances](https://monkey-got-thumbs.com/chapters/4-appliances/)
- [Chapter 5: Core, edge, penumbra, and the dragon](https://monkey-got-thumbs.com/chapters/5-the-bubble/)
- [Chapter 6: Who lives where](https://monkey-got-thumbs.com/chapters/6-who-lives-where/)
- [Chapter 7: Signposts](https://monkey-got-thumbs.com/chapters/7-signposts/)
- [Chapter 8: Guided sequences](https://monkey-got-thumbs.com/chapters/8-guided-sequences/)
- [Chapter 9: Explorables](https://monkey-got-thumbs.com/chapters/9-explorables/)
- [Chapter 10: Did it land? (this chapter, from the opening scene)](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-board-meeting)
- [Chapter 11: Edges move](https://monkey-got-thumbs.com/chapters/11-edges-move/)

Figure 10.6 Your first readings, set beside the structures’ answers. Each row gives a bet’s question, your pick and the answer where there is one, with a link to the chapter it comes from; the summary counts the bets you placed and the ones you called. A bet you skipped is listed and counted separately. Nothing here is sent anywhere: the bets live only in this browser, and the button below the table clears them if you want a fresh read. Bets you place on this page join the table as you place them.

*Boardroom, then Ward 7 · 3:40 p.m. · Week 9*

## The vote

When the board comes back, the model on the wall has a second box. Its rounds step up from 85% and flatten out at 89%, and underneath, in Hora’s wording, a line of small print says *Catch rate with eight waiting: one clinician’s estimate, not a measurement.* The model’s page on the shared drive has a new first sentence. The finance director has a fresh index card in front of him before Priya can hand him one.

Helen doesn’t sit down. “Before we vote, the cards again,” she says. “Same question. At 95% busy, how long?”

Priya reads them out faster this time. “Nineteen. Nineteen. About nineteen. Nineteen hours. Twenty, near enough. Nineteen. Nineteen. Nineteen.” She stops at Ruth’s. “*Nineteen. Nine was already too long.*”

“Second question,” says Helen. “If Sam checks less when the pile is long, what happens to the errors?”

The answers to this one are all worded differently. *More come back.* *Don’t know how many.* *Depends on the error rate, which nobody has measured.* *Rework, size unknown.* Dr Ellery’s card says *Count them.* Arthur reads them over Priya’s shoulder and looks the way he looks when a formula balances.

“That’s a pass,” he says. “Everyone knows the same thing. And everyone knows the same thing they don’t know.”

The non-executive who used to be a solicitor clears his throat. “Before we vote, there’s the other matter.” He doesn’t look at Dr Ellery. “What we heard before the break is in the minutes. A consultant has told the board that drafts are not always read in full. I think we have to ask whether that needs reporting.”

The room goes still. Dr Ellery sits very upright. Ruth puts her cup down without a sound.

“Report what?” says Helen. “That someone told us how our process behaves at four in the afternoon?” Her voice stays level. “If we treat that as a confession, the next person won’t tell us, and we’ll be running the same desk with less information. The minutes will say what it was: evidence about the desk, given in good faith, by the person best placed to give it.”

“I’d say it again,” says Dr Ellery.

The solicitor looks at them for a moment, then nods once and writes something down. “Then minute it that way.”

Helen reads the motions from her pad. “One. The board withdraws the 95% utilisation target as it applies to the discharge sign-off desk. Two. The board asks for a second signer at peak times, the hours when the ward board shows the pile building, as soon as the rota allows. Three. We count the drafts that come back.” She looks at Ruth, then at Dr Ellery. “And we expect that count to go up before it comes down, because for the first time we’ll be looking.”

The finance director uncaps his pen. “What does a second signer cost?”

“Less than nine hours a patient,” says Ruth.

“With two signers sharing the same drafts,” says Arthur, “the average wait falls to about a quarter of an hour. Erlang worked that out for the telephone operators in Copenhagen. You don’t need two all day. You need two when the bunches come.”

He says it to the finance director rather than the room, and the finance director writes it down.

The vote is by hands. All but one go up at once. The finance director’s goes up last, after he has looked at the relabelled axis one more time. “For the minutes,” he says, “I’m voting for the axis as much as the motions.”

“Carried,” says Helen. Then, instead of moving on, she takes tab 4 out of her pack and lays the ministry letter flat on the table, crest uppermost, where everyone can see it.

“Before anyone leaves happy,” she says. “This still stands. Senior clinicians’ time ninety-five per cent productively utilised. Bed occupancy at or under eighty-five. I can’t withdraw it from this table, and I won’t pretend I can. What we’ve just voted on is how we run our own desk. I’ll send the ministry this model, with Arthur’s label on it, and ask where ninety-five came from. Until they answer, we report against their letter, and we put our own numbers beside it.”

“And if they don’t answer?” says Dr Ellery.

“Then we send it again.” Helen caps her pen. “Thank you, all of you. Item eight.”

At a quarter past six Ward 7 smells of floor cleaner and toast. Helen didn’t wait for the rota: by four o’clock a consultant from the admissions unit was at the sign-off desk beside Dr Ellery, and the pile has come down the way Arthur said it would. The board on the wall has two names in the sign-off column instead of seven. Mrs Halloran’s name has a green tick beside it: Dr Ellery signed her draft at half past five, with two drafts in the pile, and you watched them read every line.

Mrs June Halloran is sitting on the edge of Bed 12 in her coat, handbag on her knees, exactly as Ruth described her to the board. “Is that it, then?” she asks.

“That’s it,” says Ruth.

Kiri, Mrs Halloran’s sixteen-year-old granddaughter, comes through the double doors with a holdall over one shoulder and her phone in her hand. She hugs her grandmother, briefly and hard, and starts folding a cardigan into the bag. Tomasz Wójcik, the porter, arrives with a wheelchair whose front wheel squeaks.

“Thursday,” he says, with satisfaction, as Mrs Halloran lowers herself into it. “Good day for it. Never discharge on a Friday.”

Kiri looks up. “Is that actually true?”

Tomasz, who has a story for every day of the week, considers it. “Partly,” he says.

On the way out Kiri stops in front of the ward board and reads it the way she reads everything, fast and suspiciously. Below the sign-off column there is another, headed WAITING: CARE HOME, with three names in it.

“Who are they?”

“Signed off,” says Ruth. “Nowhere to go yet.”

“So you fixed the queue and it moved,” Kiri says. It isn’t a question, and nobody answers it. She pushes her grandmother out through the double doors, and the squeak of the wheel goes away down the corridor towards the lifts.

You stand at the board for a while. Three names, and no number beside any of them for how long.

“Hora,” you say. “Where does it go now?”

“Downstream,” says Hora. “The next server is care-home placements. There’s no board for it, so nobody knows how busy it is.”

“And when winter comes?”

“I don’t know,” Hora says. “Nobody does yet.” A pause. “But everyone who reads that column sees the same three names and the same blank where a number should be. That’s a shared reading too, even if it’s an open one.”

Through the window at the end of the ward the car-park lights have come on. Down below, Kiri is helping her grandmother into the back of a small red car, and Tomasz is folding the wheelchair. It’s the first evening cold enough for their breath to show under the lights. Somewhere past the edge of the board, a queue nobody is measuring has started to grow.

## Notes

[^1]: Silvia Bartolucci and Pierpaolo Vivo, *“Queue & AI: When Faster Tasks Slow Down the Workflow”*, arXiv:2605.27202, 26 May 2026. [arxiv.org/…](https://arxiv.org/html/2605.27202v1). Contested: a single new preprint whose calibration (manual task 1 hour with squared coefficient of variation 0.10; AI-assisted task 0.85 hours with 1.25) the authors call illustrative and not yet fitted to data. The full text was read in summary for this book; the crossover at about 76% load was re-derived with the Pollaczek–Khinchine formula (0.761).

[^2]: Helena Vasconcelos, Matthew Jörke, Madeleine Grunde-McLaughlin, Tobias Gerstenberg, Michael Bernstein and Ranjay Krishna, *“Explanations Can Reduce Overreliance on AI Systems During Decision-Making”*, *Proceedings of the ACM on Human-Computer Interaction* 7 (CSCW), 2023; five studies, N = 731. [arxiv.org/…](https://arxiv.org/abs/2212.06823). Contested: recent, and tested on maze tasks rather than real work; consistent with Fok and Weld (2023). Abstract read for this book.

[^3]: J. C. R. Licklider and Robert W. Taylor, *“The Computer as a Communication Device”*, *Science and Technology*, April 1968. [collablab.northwestern.edu/…](https://collablab.northwestern.edu/CollabolabDistro/nucmc/LickliderAndTaylor-ComputerAsCommunicationDevice-1968.pdf). Read in a reprint; the paper’s predictions are a mix of hits and misses.

[^4]: Thomas C. Schelling, *The Strategy of Conflict*, Harvard University Press, 1960, ch. 3, pp. 54–58. Counts as tabulated in Wikipedia, “Focal point (game theory)”, [en.wikipedia.org/…](https://en.wikipedia.org/wiki/Focal_point_(game_theory)). Reported: the book was not read directly for this one; Schelling’s samples were small, informal and unpaid, though the effect has since been replicated.

[^5]: Judith Mehta, Chris Starmer and Robert Sugden, *“The Nature of Salience: An Experimental Investigation of Pure Coordination Games”*, *American Economic Review* 84(3), 1994, pp. 658–673. [ideas.repec.org/…](https://ideas.repec.org/a/aea/aecrev/v84y1994i3p658-73.html). Reported from the abstract and secondary descriptions; the per-question percentages are on this book’s re-check list and are not given.

[^6]: Elizabeth Louise Newton, *The Rocky Road from Actions to Intentions*, PhD dissertation, Department of Psychology, Stanford University, June 1990, ch. 2 and Tables 1–3. Scanned copy: [gwern.net/…](https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1990-newton.pdf). Read in the original. Never formally published and not directly replicated; the dissertation itself gives both 120 and 150 tunes in different places, and Table 1 confirms 40 tappers × 3 tunes = 120.

[^7]: Rachel A. Ryskin and Sarah Brown-Schmidt, *“Do Adults Show a Curse of Knowledge in False-Belief Reasoning? A Robust Estimate of the True Effect Size”*, *PLOS ONE* 9(3), e92406, 2014. [journals.plos.org/…](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0092406). The original estimate (d ≈ 0.47) is from Susan A. J. Birch and Paul Bloom, *“The Curse of Knowledge in Reasoning About False Beliefs”*, *Psychological Science* 18(5), 2007, pp. 382–386 (reported). The effect survives at a smaller size; its original size is refuted.

[^8]: Tal Eyal, Mary Steffel and Nicholas Epley, *“Perspective Mistaking: Accurately Understanding the Mind of Another Requires Getting Perspective, Not Taking Perspective”*, *Journal of Personality and Social Psychology* 114(4), 2018, pp. 547–571. [cris.bgu.ac.il/…](https://cris.bgu.ac.il/en/publications/perspective-mistaking-accurately-understanding-the-mind-of-anothe/). Reported: abstract only read for this book.

[^9]: Steven Pinker, *The Sense of Style*, Viking, 2014, ch. 3; as described in Scott Sleek, *“The Curse of Knowledge: Pinker Describes a Key Cause of Bad Writing”*, *APS Observer*, July/August 2015. [psychologicalscience.org/…](https://www.psychologicalscience.org/observer/the-curse-of-knowledge-pinker-describes-a-key-cause-of-bad-writing). Reported: the book was not read; the lecture report was.

[^10]: Donald A. Redelmeier and Robert J. Tibshirani, *“Why cars in the next lane seem to go faster”*, *Nature* 401, 1999, p. 35 (reported via secondary coverage; its figures are on this book’s re-check list and are not given); Nick Bostrom, *“Cars in the next lane really do go faster”*, *Plus Magazine*, 2000, [plus.maths.org/…](https://plus.maths.org/content/cars-next-lane-really-do-go-faster) (read). Contested: two expert explanations of one everyday belief.

[^11]: Robert J. Aumann, *“Agreeing to Disagree”*, *Annals of Statistics* 4(6), 1976, pp. 1236–1239; summarised in Peter Vanderschraaf and Giacomo Sillari, *“Common Knowledge”*, *Stanford Encyclopedia of Philosophy*, [plato.stanford.edu/…](https://plato.stanford.edu/entries/common-knowledge/). The theorem is established; whether real people share common priors is contested. Reported via the encyclopedia entry.

[^12]: Ulrich Schimmack, Moritz Heene and Kamini Kesavan, *“Reconstruction of a Train Wreck: How Priming Research Went off the Rails”*, Replicability-Index, 2 February 2017, with Daniel Kahneman’s comment of 14 February 2017. [replicationindex.com/…](https://replicationindex.com/2017/02/02/reconstruction-of-a-train-wreck-how-priming-research-went-of-the-rails/comment-page-1/). The chapter is ch. 4 of Daniel Kahneman, *Thinking, Fast and Slow*, Farrar, Straus and Giroux, 2011. Refuted: the large behavioural-priming effects as that chapter presented them; the rest of the book is not refuted by this.

[^13]: METR, *“Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity”*, 10 July 2025, [metr.org/…](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/): 16 developers, 246 issues. A late-2025 follow-up with agentic tools (METR, 24 February 2026) estimated a likely speed-up instead, which METR calls very weak evidence. Contested: small samples, selection effects and fast-moving tools.

[^14]: Bret Victor, *“Explorable Explanations”*, 10 March 2011, with a postscript added in February 2024. [worrydream.com/…](http://worrydream.com/ExplorableExplanations/). Read in the original.

[^15]: Yea-Seul Kim, Katharina Reinecke and Jessica Hullman, *“Explaining the Gap: Visualizing One’s Predictions Improves Recall and Comprehension of Data”*, *Proceedings of CHI 2017*, Denver. [users.eecs.northwestern.edu/…](https://users.eecs.northwestern.edu/~jhullman/explaining_the_gap.pdf). Contested: a single study with Mechanical Turk participants, consistent with the wider prediction literature but not independently replicated in this book’s checks.

[^16]: Fred Hohman, Matthew Conlen, Jeffrey Heer and Duen Horng (Polo) Chau, *“Communicating with Interactive Articles”*, *Distill*, 11 September 2020. [distill.pub/…](https://distill.pub/2020/communicating-with-interactive-articles/). Contested, in the review’s own honest summary: promising and under-tested.

[^17]: Barbara Tversky, Julie Bauer Morrison and Mireille Bétrancourt, *“Animation: Can It Facilitate?”*, *International Journal of Human-Computer Studies* 57, 2002, pp. 247–262. [hci.stanford.edu/…](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf). Later meta-analyses are more mixed.

[^18]: Daniel Kahneman and Gary Klein, *“Conditions for Intuitive Expertise: A Failure to Disagree”*, *American Psychologist* 64(6), 2009, pp. 515–526, doi:10.1037/a0016755. [doi.org/…](https://doi.org/10.1037/a0016755). Read in full.

[^19]: Andy Matuschak and Michael Nielsen, *“How Can We Develop Transformative Tools for Thought?”*, October 2019. [numinous.productions/…](https://numinous.productions/ttft/); the essay is at [quantum.country](https://quantum.country/). Contested: self-reported data from the authors’ own product, with no control group for the main figure; the authors call the results preliminary.

[^20]: Gregor Aisch, *“In Defense of Interactive Graphics”*, vis4.net, 31 March 2017. [vis4.net/…](https://www.vis4.net/blog/in-defense-of-interactive-graphics/). The claim that 85% of readers ignore interactive graphics is refuted as stated; the narrower finding, that most readers don’t click optional controls, stands.

[^21]: Herbert H. Clark and Susan E. Brennan, *“Grounding in Communication”*, in L. B. Resnick, J. M. Levine and S. D. Teasley (eds), *Perspectives on Socially Shared Cognition*, American Psychological Association, 1991, pp. 127–149. [web.stanford.edu/…](https://web.stanford.edu/~clark/1990s/Clark,%20H.H.%20_%20Brennan,%20S.E.%20_Grounding%20in%20communication_%201991.pdf). Read in full.

[^22]: Herbert H. Clark and Deanna Wilkes-Gibbs, *“Referring as a Collaborative Process”*, *Cognition* 22(1), 1986, pp. 1–39. [web.stanford.edu/…](https://web.stanford.edu/~clark/1980s/Clark,%20H.H.%20_%20Wilkes-Gibbs,%20D.%20_Referring%20as%20a%20collaborative%20process_%201986.pdf). Read in full; eight pairs, twelve figures, six trials.

[^23]: Justin Kruger, Nicholas Epley, Jason Parker and Zhi-Wen Ng, *“Egocentrism Over E-Mail: Can We Communicate as Well as We Think?”*, *Journal of Personality and Social Psychology* 89(6), 2005, pp. 925–936. [web.archive.org/…](http://web.archive.org/web/2016/http://faculty.chicagobooth.edu/nicholas.epley/krugeretal05.pdf). The 97% and 84% are from Study 1 (12 students); the 89% and 63% are from Study 3 (about 154). Contested: small samples, before 2015, no direct replication found.

[^24]: H. P. Grice, *“Logic and Conversation”*, in P. Cole and J. Morgan (eds), *Syntax and Semantics 3*, 1975; reprinted in *Studies in the Way of Words*, 1989. As presented in Richard E. Grandy and Richard Warner, *“Paul Grice”*, *Stanford Encyclopedia of Philosophy*, [plato.stanford.edu/…](https://plato.stanford.edu/entries/grice/), and lecture notes quoting Grice’s examples, [faculty.washington.edu/…](https://faculty.washington.edu/smcohen/453/GriceLogicDisplay.pdf). The original essay was not read.

[^25]: Raymond A. Mar, Jingyuan Li, Anh T. P. Nguyen and Cindy P. Ta, *“Memory and Comprehension of Narrative versus Expository Texts: A Meta-Analysis”*, *Psychonomic Bulletin & Review*, 2021, doi:10.3758/s13423-020-01853-1. [pmc.ncbi.nlm.nih.gov/…](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577/). Read in full. The percentile reading of g assumes normally distributed scores with equal spread in both groups.

[^26]: Narmada Sundararajan (Kripa Sundar) and Olusola Adesope, *“Keep It Coherent: A Meta-Analysis of the Seductive Details Effect”*, *Educational Psychology Review* 32(3), 2020, pp. 707–734, doi:10.1007/s10648-020-09522-4; Washington State University press release, 19 March 2020, [news.wsu.edu/…](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning). The direction is established (also in Rey 2012); the effect size is reported second-hand, from abstract-level summaries and the press release, because the full paper was not read.

[^27]: Daniel T. Willingham, *“Ask the Cognitive Scientist: The Privileged Status of Story”*, *American Educator*, Summer 2004. [aft.org/…](https://www.aft.org/periodical/american-educator/summer-2004/ask-cognitive-scientist). The column was read; the Graesser and colleagues studies it cites were not.

[^28]: Douglas Hofstadter, *Gödel, Escher, Bach: An Eternal Golden Braid*, Basic Books, 1979; twentieth-anniversary edition with a new preface, 1999; and *I Am a Strange Loop*, Basic Books, 2007. Reported via the summary in Wikipedia, “Gödel, Escher, Bach”, [en.wikipedia.org/…](https://en.wikipedia.org/wiki/G%C3%B6del,_Escher,_Bach); the 1999 preface itself was not read for this book.

[^29]: David Marshall Miller, *“Galileo Galilei”*, *Stanford Encyclopedia of Philosophy*, revision of 17 December 2025, [plato.stanford.edu/…](https://plato.stanford.edu/entries/galileo/), which confirms the friendship with Urban VIII and describes Simplicio as “the ever-astounded Aristotelian”; Maurice A. Finocchiaro, *Retrying Galileo, 1633–1992*, University of California Press, 2005 (reported from search summaries; not read). Contested: the Simplicio story is widely told, and its part in the trial is disputed.

[^30]: Apostolos Doxiadis and Christos Papadimitriou, art by Alecos Papadatos, colour by Annie Di Donna, *Logicomix: An Epic Search for Truth*, Bloomsbury, 2009. Paolo Mancosu’s objection as summarised in Wikipedia, “Logicomix”, [en.wikipedia.org/…](https://en.wikipedia.org/wiki/Logicomix). Reported; the reviewers’ accuracy criticisms are contested.

[^31]: Elizabeth Louise Newton, *The Rocky Road from Actions to Intentions*, Stanford University, June 1990, abstract, ch. 2 and Appendix A (the 25-song list), cited above; Chip Heath and Dan Heath, interview on NPR, 19 February 2007, *“The Secret Behind Why Ideas Stick”*, [wusf.org/…](https://www.wusf.org/2007-02-19/the-secret-behind-why-ideas-stick). The popular details (a 1991 date, “Happy Birthday” as a tune) are refuted by the dissertation; the core result stands.

[^32]: J. H. Saltzer, *reading guide to Simon’s “The Architecture of Complexity”*, MIT 6.033, 1996, updated 2003, crediting Nancy Lynch for spotting the error and Tom Leighton for the analysis. [web.mit.edu/…](https://web.mit.edu/saltzer/www/publications/recguides/Simon.html). The qualitative result is established; the exact multiplier is contested, and an independent derivation (arXiv:1006.5471) reaches “a few thousand times”.

[^33]: Hugh Small, *“Florence Nightingale’s Statistical Diagrams”*, Stats & Lamps Research Conference, Florence Nightingale Museum, 18 March 1998. [york.ac.uk/…](https://www.york.ac.uk/depts/maths/histstat/small.htm). Read in the original. Small also shows that she did not invent the statistical chart and that “coxcomb” was not her name for the diagram.

[^34]: The author’s queueing explorable notes (`map.json`, source `s:queue-and-ai`), checked against Bartolucci and Vivo 2026 (cited above) during this book’s research. An internal inconsistency, now corrected; not a published source.

[^35]: Amy C. Edmondson, *“Learning from Mistakes Is Easier Said Than Done: Group and Organizational Influences on the Detection and Correction of Human Error”*, *Journal of Applied Behavioral Science* 32(1), 1996, pp. 5–28; as told in Craig Lambert, *“Secret Errors Kill”*, *Harvard Magazine*, March–April 2001, [harvardmagazine.com/…](https://www.harvardmagazine.com/print/542?page=all). Eight units of one hospital, so a hypothesis rather than a proof; the paper itself was not read, and the “ten times” figure in some retellings is unverified and not used.

[^36]: James C. Scott, *Seeing Like a State*, Yale University Press, 1998, pp. 47–48. [libcom.org/…](https://libcom.org/article/seeing-state-james-c-scott). The tax is documented; Scott’s claim that its health effects lasted more than a century rests on his own note and was not checked.

[^37]: Raymond Fok and Daniel S. Weld, *“In Search of Verifiability: Explanations Rarely Enable Complementary Performance in AI-Advised Decision Making”*, arXiv working paper, 2023. [arxiv.org/…](https://arxiv.org/abs/2305.07722). Contested: a working paper; abstract read.

[^38]: Onora O’Neill, *A Question of Trust*, BBC Reith Lectures 2002 (Cambridge University Press, 2002), lectures 3–5. Transcript of lecture 4: [milhouse.langcen.ucl.ac.uk/…](https://milhouse.langcen.ucl.ac.uk/sac-resources-pleasechangemewhenyoudeploy/English/PDFs/radio-recordings/RLA_2002_4_Trust_and_Transparency.pdf). An influential argument rather than data; the relevant passages were read.

[^39]: Herbert A. Simon, *“The Architecture of Complexity”*, *Proceedings of the American Philosophical Society* 106(6), 1962, pp. 467–482, at p. 472 and note 13, which credits the example to “D. P. Simon”. Scan: [faculty.sites.iastate.edu/…](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ArchitectureOfComplexity.HSimon1962.pdf) (JSTOR 985254). The arithmetic is straightforward and established.

[^40]: Zheng Gao, Christian Bird and Earl T. Barr, *“To Type or Not to Type: Quantifying Detectable Bugs in JavaScript”*, *ICSE 2017*. [earlbarr.com/…](https://earlbarr.com/publications/typestudy.pdf). About 15% (95% CI 11.5–18.5%) for both Flow and TypeScript; a conservative lower bound for public bugs in one language.

[^41]: METR, *“Research Update: Towards Reconciling Slowdown with Time Horizons”*, 13 August 2025. [metr.org/…](https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/). An agent using Claude 3.7 Sonnet on 18 issues from two mature repositories; fixing took about 26 minutes on average for the runs that passed the tests. Contested: small sample and basic scaffold, as METR says.

[^42]: Giacomo Zecchini, Alice Alexandra Moore, Malte Ubl and Ryan Siddle, *“The Rise of the AI Crawler”*, Vercel blog, 17 December 2024. [vercel.com/…](https://vercel.com/blog/the-rise-of-the-ai-crawler). Established for late 2024; crawler behaviour may have changed since.

[^43]: Anthropic, *“Web fetch tool”*, Claude Platform documentation (tool versions web_fetch_20250910 to web_fetch_20260318), read 16 October 2026. [platform.claude.com/…](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool). Official documentation for one vendor; other assistants’ limits are undocumented or differ.

[^44]: Observed during this book’s research on 16 October 2026, fetching Raj Krishnan, *“Using Named Anchors to Identify Sections on Your Pages”*, Google Webmaster Central Blog, 25 September 2009, [developers.google.com/…](https://developers.google.com/search/blog/2009/09/using-named-anchors-to-identify). An observation of one tool on one day, not a general measurement.

[^45]: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni and Percy Liang, *“Lost in the Middle: How Language Models Use Long Contexts”*, *Transactions of the Association for Computational Linguistics*, 2024 (arXiv 2023). [arxiv.org/…](https://arxiv.org/abs/2307.03172). Established and widely cited; the size of the effect varies by model. Abstract read.

[^46]: Kelly Hong, Anton Troynikov and Jeff Huber, *“Context Rot: How Increasing Input Tokens Impacts LLM Performance”*, Chroma technical report, 14 July 2025. [trychroma.com/…](https://www.trychroma.com/research/context-rot). Contested: a vendor report, not peer reviewed, though consistent with Liu and colleagues.

[^47]: Krishna Madhavan, *“Optimizing Your Content for Inclusion in AI Search Answers”*, Microsoft Advertising blog, 8 October 2025. [about.ads.microsoft.com/…](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers). Official vendor guidance, mostly restating long-standing practice.

[^48]: Sofia Bennani and Charles Moslonka, *“A Systematic Analysis of Chunking Strategies for Reliable Question Answering”*, arXiv:2601.14123, January 2026. [arxiv.org/…](https://arxiv.org/abs/2601.14123). Contested: a single preprint, one dataset, one generator model; abstract read.

[^49]: C. Thi Nguyen, *“Twitter, the Intimacy Machine”*, *The Raven: A Magazine of Original Philosophy*, issue 1, Fall 2021. [ravenmagazine.org/…](https://ravenmagazine.org/magazine/twitter-the-intimacy-machine/). Read in the original. The line is “Every joke is a trust fall”; the common version with “tweet” is a paraphrase. Contested as a philosophical argument.

[^50]: Alice E. Marwick and danah boyd, *“I Tweet Honestly, I Tweet Passionately: Twitter Users, Context Collapse, and the Imagined Audience”*, *New Media & Society* 13(1), 2011, pp. 114–133. [tiara.org/…](http://www.tiara.org/wp-content/uploads/2018/05/Marwick_boyd_TweetHonestly.pdf). The term was in use from about 2008.

[^51]: Jeffrey Kaplan, *“This philosopher’s work explains Twitter Addiction”*, YouTube, 7 October 2022. [youtube.com/…](https://www.youtube.com/watch?v=4g6WPFPImcg). A secondary explainer of Nguyen’s essay; the video paraphrases Nguyen as “every tweet is a trust fall” before quoting his actual line.

[^52]: Barry Schwartz, *“Google: No AI System Currently Uses LLMs.txt”*, Search Engine Roundtable, 18 June 2025. [seroundtable.com/…](https://seroundtable.com/google-ai-llms-txt-39607.html). Mueller’s statement is verified; later adoption and log figures are reported second-hand and not used here.
