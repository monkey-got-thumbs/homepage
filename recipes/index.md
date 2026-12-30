<!-- Markdown version of https://monkey-got-thumbs.com/recipes/ — generated from the HTML page; the HTML is canonical. -->

Book: Monkey Got Thumbs (https://monkey-got-thumbs.com/contents/)

> Step-by-step methods with example AI prompts for unwinding a task, making a signpost, a guided sequence and an explorable, and testing whether it landed.

[Back matter](https://monkey-got-thumbs.com/contents/#back-matter)

# Recipes

Step-by-step methods, with example prompts, for building structures people and agents read the same way

## How to use these recipes

Each recipe is a method you can follow with an AI assistant at your elbow. The example prompts are starting points: replace the parts in square brackets, keep the structure, and read what comes back with the same suspicion you would bring to a confident new colleague. Every recipe ends with a check, because a structure that hasn’t been tested on a reader is a guess. The chapters show each method worked through on one example, the discharge queue at Port Hallam Hospital, and each recipe links to its chapter.

The recipes run in the order you’ll usually need them: unwind the task, then point, walk or push depending on who the reader is and where they stand in the [context bubble](https://monkey-got-thumbs.com/glossary/#context-bubble), then test, and label your evidence honestly throughout.

## Recipe 1: Unwind a task into stable steps

**Use it when** a task is too big to hold in your head, or when you are about to hand it to an agent. Complex tasks are two tasks: unwinding into steps, then doing the steps. Do the first one on purpose. The idea comes from Herbert Simon’s two watchmakers, told in [Chapter 1, the two watchmakers](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-two-watchmakers): the one who built in stable sub-assemblies finished his watches; the one who built all at once kept losing his work to interruptions.

1. Write the goal as one sentence that says what “done” looks like.
2. Ask for the steps, and for each step: what done looks like, what it depends on, and how you’d check it.
3. Group the steps into small, stable sub-assemblies, each ending in something you could save, show or hand over.
4. Mark every step whose result you can’t check cheaply. Those are where an error will hide.
5. Do the groups in order, checking each before starting the next.

Prompt

```
I need to [goal, in one sentence that says what done looks like].
Before doing anything, unwind it into steps. For each step give:
  - what done looks like for that step
  - what it depends on
  - how I would check it, and how long checking would take
Group the steps into small, stable sub-assemblies of a few
steps, each ending in something I could save or show someone, so
that an interruption only costs the current group.
Flag any step whose result I could not check cheaply.
Do not start the work yet.
```

**Check:** could someone else pick up the work after any group and carry on? If not, the groups aren’t stable yet. If an agent is doing the work, give it the groups one at a time and check each result yourself; agents are now better at unwinding than at verifying ([Chapter 1, agents and harnesses](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#agents-and-harnesses)).

## Recipe 2: Make a signpost

**Use it when** people need to know which way the answer lies, not why: a waiting room, a team channel, a shop window, a page an agent will skim. A [signpost](https://monkey-got-thumbs.com/glossary/#signpost) points at a bubble without explaining it. The worked example is Kiri’s waiting-room sign in [Chapter 7, building a signpost with AI](https://monkey-got-thumbs.com/chapters/7-signposts/#building-a-signpost-with-ai).

1. Name the one fact at the core that your readers need, and where it comes from (a model, your data, a rule).
2. Name the reader: where they stand, what they already know, how long they will look.
3. Pick the shape from the idea’s shape: a single number, a comparison, a scale, an arrow, a before and after ([Chapter 7, shapes that point](https://monkey-got-thumbs.com/chapters/7-signposts/#shapes-that-point)).
4. Ask for three versions with different shapes; keep the one where the point jumps out at a glance.
5. Say where the number comes from and how sure it is, in a few words ([Recipe 6](https://monkey-got-thumbs.com/recipes/#recipe-label-the-rung)).
6. Put it where everyone can see it and can see that everyone else sees it. A signpost in a private inbox is a note.

Prompt

```
Here is a fact and where it comes from:
  fact: [e.g. the average wait for discharge sign-off is about 4 hours]
  source: [e.g. the ward board: 3 patients waiting, about 0.8 signed off an hour]
  how sure: [established / contested / an estimate]
The readers are [who], standing [where], who already know [what],
and will look for about [how long].
Design a sign that points them to this fact in under 25 words plus
one number or small picture. Give me three versions with different
shapes (one big number, a comparison, a scale). For each, tell me
what a tired reader could misread it as.
```

**Check:** show it to three people who weren’t involved, and to an agent, and ask each “what does this tell you?” If their one-sentence answers match yours, it works. If not, change the sign, not the readers.

## Recipe 3: Turn a deck into a guided sequence

**Use it when** you have a presentation that contains the point but doesn’t deliver it. A [guided sequence](https://monkey-got-thumbs.com/glossary/#guided-sequence) carries the reader to the point in an order that builds it. The worked example is Priya’s forty-slide board deck in [Chapter 8, building a sequence with an agent](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#building-a-sequence-with-ai), and the cautionary tale is the Columbia slide in [Chapter 8, the last bullet](https://monkey-got-thumbs.com/chapters/8-guided-sequences/#the-last-bullet).

1. Find the one claim the audience must leave with, and where it sits in the deck now.
2. Make that claim the headline of the step where it lands, written as a sentence, not a topic.
3. Work backwards: what must the reader already hold for that step to land? Each answer is an earlier step. Stop at about nine.
4. Give each step one point, one picture and one line of evidence.
5. Put a [bet](https://monkey-got-thumbs.com/glossary/#bet) before the key step, so readers commit before they see the answer.
6. Move everything that doesn’t carry the point to an appendix, however interesting, and cut pure decoration, because decorative detail lowers learning.

Prompt for an agent

```
Here is a deck: [attach or paste].
1. Find the single claim the audience must leave with, and tell me
   which slide it is on now and where on the slide.
2. Propose a sequence of at most nine steps that leads to it. For
   each step give: a headline that states the step's point as a
   full sentence, the one figure it needs, and what the reader must
   already know for it to land.
3. Before the key step, add one question for the reader to answer
   before seeing it, with three options, one of them the common
   mistake.
4. List everything you moved to the appendix or cut, and why.
Do not invent numbers: use only figures in the deck, and say which
slide each comes from.
```

**Check:** give the sequence to someone who wasn’t at any meeting about it. Ask them to tell you the claim and the one number that supports it. If they can’t, find the step where they lost the thread.

## Recipe 4: Build an explorable

**Use it when** readers will ask “what if?”, and the answer comes from a model you can compute. An [explorable](https://monkey-got-thumbs.com/glossary/#explorable) is a model everyone can push on and get the same outcome from. The worked example is the sign-off model built at a kitchen table in [Chapter 9, building an explorable with AI](https://monkey-got-thumbs.com/chapters/9-explorables/#building-an-explorable-with-ai).

1. Fill in seven fields before writing any code:
   - **Misconception:** what most readers believe.
   - **Minimal model:** the smallest computable model that shows the truth.
   - **Surprising prediction:** one result the model gets right and the misconception gets wrong.
   - **Bet:** a question with three options, one of them the misconception’s answer.
   - **Knob:** the one control that matters most.
   - **Takeaway:** one sentence.
   - **Invariant:** what a reader should be able to predict afterwards without the model.
2. Check the model’s numbers with code before building any interface.
3. Build the static version first: a chart or table of the key results, readable with scripts off and by agents.
4. Then add the bet, the knob and the live chart, with every number computed by the model.
5. State the model’s assumptions next to it, where readers will see them.

Prompt, part 1: the fields

```
I want to build an explorable about [idea] for [reader].
Before any code, help me fill in these fields:
  misconception, minimal model, surprising prediction,
  bet (question + three options, one from the misconception),
  knob (one control), takeaway (one sentence),
  invariant (what a reader can predict afterwards without the model).
Then write a short script that computes the model's key numbers,
run it, and show me the numbers so I can check them.
```

Prompt, part 2: the page

```
Build it as one HTML page with its script in a separate file and no
external libraries. Put a static table of the key results in the
HTML first. Then: the bet, which hides its answer until the reader
picks; one native slider for the knob; a chart that redraws from the
model; a one-line readout. Compute every number from the model.
List the model's assumptions under the chart.
```

**Check:** the invariant is the test. After five minutes with the explorable, can a reader predict the next case without touching the knob? Can an agent, given only the page, state the same prediction?

## Recipe 5: Run the same-reading test

**Use it when** you think a structure is finished. The [same-reading test](https://monkey-got-thumbs.com/glossary/#same-reading-test) asks whether everyone who explores it, human or agent, sees the same outcome, or the same unresolved outcome. The worked example is the board meeting in [Chapter 10, the same-reading test](https://monkey-got-thumbs.com/chapters/10-did-it-land/#the-same-reading-test).

1. Before: ask three to five readers the bet question, and write down their answers.
2. Let them explore the structure, without coaching.
3. After: ask the same question, then a new case they haven’t seen.
4. Ask each reader for one sentence: “what does it show?” Put the sentences side by side.
5. Do the same with an agent: give it the page, or its Markdown, and ask the same questions.
6. Where the readings split, find the step where they diverged, and fix the structure there.

Prompt for an agent reader

```
Read this page: [URL, or paste the text].
Use no other source. Answer:
  1. What does the page claim? One sentence.
  2. [the bet question, with its options]
  3. [a new case the page does not show directly]
For each answer, quote the sentence or figure caption you relied on.
If the page does not settle a question, say so instead of guessing.
```

**Check:** if every reader’s sentence says the same thing in different words, the structure landed. If they agree that the question is open, that counts too: the same unresolved outcome is a shared reading.

## Recipe 6: Label your evidence honestly

**Use it when** you put any claim in front of other people. Readers extend you the benefit of the doubt; labelling is how you keep it safe for them. Two labels do the work. The first says why people agree: which [rung](https://monkey-got-thumbs.com/glossary/#rung) of the [coordination ladder in Chapter 3](https://monkey-got-thumbs.com/chapters/3-gravity/#the-coordination-ladder) the claim stands on (shared belief, common knowledge, structural salience, precedent or imposition). The second says how solid it is: [established](https://monkey-got-thumbs.com/glossary/#established), [contested](https://monkey-got-thumbs.com/glossary/#contested), [hearsay](https://monkey-got-thumbs.com/glossary/#hearsay) or [refuted](https://monkey-got-thumbs.com/glossary/#refuted), and whether you read the source or only saw it cited.

1. List every claim on your sign, deck or page.
2. For each, write where it comes from: a model, data, a rule, a habit, a story.
3. Give it both labels, the rung it stands on and its status, and note whether you read the source yourself.
4. Don’t dress precedent (“it’s how we do it”) up as common knowledge (“everybody knows”), or a rule from outside up as a law of nature.
5. Rewrite anything presented as more certain than its source allows, keeping it short.

Prompt

```
Here are the claims on my [sign / deck / page]: [list].
For each claim tell me:
  - where it comes from: a model, data, a rule, a habit, or a story
  - why people agree with it: shared belief, common knowledge, the
    shape of the problem, precedent, or a rule imposed from outside
  - which status label fits: established, contested, hearsay, or refuted
  - whether it is presented as more certain than its source allows
Then suggest wording that is honest about each claim and still short.
If you don't know a claim's source, say so; don't guess one.
```

**Check:** could a reader who followed your labels decide for themselves which claims to rely on without asking you? That is what makes trusting you cheap and safe, which is the point of [Chapter 2, checking done once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream).
