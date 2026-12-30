<!-- Markdown version of https://monkey-got-thumbs.com/chapters/4-appliances/ — generated from the HTML page; the HTML is canonical. -->

Book: Monkey Got Thumbs (https://monkey-got-thumbs.com/contents/)

> Experts build appliances so others can use their work: Hopper's compiler, Rust, and Erlang's formula, which puts a 95%-busy sign-off desk at a 19-hour wait.

[Part I · The old mechanism](https://monkey-got-thumbs.com/contents/#part-1)

# Chapter 4: Appliances

Experts after the fact

## What this chapter claims

An [appliance](https://monkey-got-thumbs.com/glossary/#appliance) is an expert’s legwork, done once and built into a tool, a table or a formula, so that everyone else gets the result without the expertise. Alfred North Whitehead stated the principle in 1911: civilisation advances by extending the number of important operations we can perform without thinking about them. Grace Hopper built what she called the first compiler in 1952 by watching herself assemble a program and making the computer do what she did. Google reports that memory-safety flaws fell from 76% of Android’s vulnerabilities in 2019 to 24% in 2024 as new code moved to memory-safe languages such as Rust. Queueing theory began the same way: Agner Krarup Erlang’s 1917 formulas for the Copenhagen telephone exchange, applied to a hospital’s one-person sign-off [queue](https://monkey-got-thumbs.com/glossary/#queue), put the average wait before sign-off at about 4 hours at 80% [utilisation](https://monkey-got-thumbs.com/glossary/#utilisation) and about 19 at 95%. Using an appliance makes you an [expert after the fact](https://monkey-got-thumbs.com/glossary/#expert-after-the-fact), not a domain expert: the appliance carries its assumptions with it, and it cannot say what a wait is worth.

## In this chapter

1. [The volunteer](https://monkey-got-thumbs.com/chapters/4-appliances/#the-volunteer)Week 3. Arthur Penhaligon at the entrance desk looks at a photo of your ward board and says one word: Erlang.
2. [Operations without thinking](https://monkey-got-thumbs.com/chapters/4-appliances/#operations-without-thinking)Whitehead, 1911: civilisation advances by extending what we can do without thinking. An appliance is how.
3. [The compiler](https://monkey-got-thumbs.com/chapters/4-appliances/#the-compiler)Hopper watched herself program and made the machine do it; Holberton was ahead of her; FORTRAN arrived unlabelled in the post.
4. [The toaster](https://monkey-got-thumbs.com/chapters/4-appliances/#the-toaster)Thwaites spent £1,187.54 copying a £3.94 toaster: what an appliance compresses.
5. [Expert after the fact](https://monkey-got-thumbs.com/chapters/4-appliances/#expert-after-the-fact)The author’s Rust story, Android’s memory-safety numbers, and the car. Bet.
6. [Erlang’s exchange](https://monkey-got-thumbs.com/chapters/4-appliances/#erlangs-exchange)Queueing began as an appliance for the Copenhagen telephone exchange. Figure.
7. [Little’s proof](https://monkey-got-thumbs.com/chapters/4-appliances/#littles-proof)Little proved L = λW because a student dared him, then left queueing for 43 years; Kingman says engineers had his formula first.
8. [The Erlang calculator](https://monkey-got-thumbs.com/chapters/4-appliances/#the-erlang-calculator)The appliance in your hands: signers, arrivals, sign-off time, and the wait. Explorable and bet.
9. [Not a domain expert](https://monkey-got-thumbs.com/chapters/4-appliances/#not-a-domain-expert)Using the appliance doesn’t make you an expert in its domain, and it can’t say what a wait is worth.
10. [Agents use appliances too](https://monkey-got-thumbs.com/chapters/4-appliances/#agents-use-appliances-too)Compilers, type checkers, tests and formulas work for agents as far as they worked for people, and no further. Bet.
11. [Nineteen hours](https://monkey-got-thumbs.com/chapters/4-appliances/#nineteen-hours)You and Arthur run the numbers: at 95% busy, about 19 hours. Priya Nair, the bed manager, says the hospital board won’t read formulas.
12. [Notes](https://monkey-got-thumbs.com/chapters/4-appliances/#notes)Sources for every claim, with links.

*Main entrance · 8:50 a.m. · Week 3, Tuesday*

## The volunteer

The main doors at Port Hallam open a beat after you reach them, as if they’re thinking about it. Wind off the harbour comes in with you and lifts the corner of every leaflet in the rack. The coffee kiosk is grinding beans for a queue of five, the floor smells of whatever the night cleaners use, and somebody’s wet umbrella has left a trail of drops from the doors to the lifts.

You have the photo open on your phone. You took it last week, after you and Hora put the sign-off queue on the board of Ward 7, the general medical ward. Hora is the AI companion you set up on your phone the day you took this job. The new column runs down the right-hand side, headed WAITING FOR SIGN-OFF, with a name and bed number on each line and the time that patient became ready written beside it. The square capitals are Ruth Okafor’s now, not yours; she is the ward’s charge nurse. Bed 12 is at the top: Mrs Halloran, eighty-four, ready to go home since before you started. It has been at the top all week, although since the occupational therapist’s home visit what she is really waiting for is carers and a rail on her stairs, and the column has nowhere to say so. The column is popular. The agency nurses read it, the pharmacists read it, and so do the hospital’s new [agents](https://monkey-got-thumbs.com/glossary/#agent), the software that drafts discharge summaries and flags patients as ready. It has already outgrown its corner, and Ruth, who checked its sums on the back of her hand on its first afternoon and then wanted to know why the wait had grown, has asked whether you could at least get her a bigger board.

Bigger boards come from estates. Estates have an extension number that nobody on Ward 7 can remember. The main entrance desk has the internal directory.

The man behind the desk is helping a woman with a walking frame find X-ray. “Follow the blue line on the floor,” he says. “Not the green. The green goes to the car park and it doesn’t apologise.” He’s somewhere in his late seventies, in a tweed jacket with a volunteer’s lanyard over it and reading glasses on a cord. A propelling pencil sits squared up beside the visitors’ book, exactly parallel to its spine. His badge says *Arthur*.

When it’s your turn you hold out the phone. “Sorry, quick one. I need something like this, but about twice the size. Is there a number for estates?”

Arthur takes the phone. He pulls the glasses up from the cord, settles them, and looks at the photo for longer than the question deserves. He spreads two fingers on the screen and the column swells: bed numbers, times, the red magnet on Bed 12.

“Erlang,” he says.

“Is that someone in estates?”

“Agner Krarup Erlang. A Dane. He worked for the Copenhagen Telephone Company from before the First World War.” He turns the phone round so you can both see it, the way a doctor turns an X-ray. “That’s a telephone exchange you’ve drawn.”

“It’s a ward board.”

“It’s a ward board with an exchange on it. Look.” His fingernail touches the column. “Calls come in when they like. Nobody books them. They wait for an operator, and the operator takes them one at a time, and some calls are short and some are long. How many operators have you got?”

“Operators?”

“Whoever clears these.” He taps the heading.

“Dr Ellery, the consultant. Every discharge needs their sign-off. And whoever’s on at night.”

“One position,” Arthur says, and he sounds like a man hearing that a bridge has one pillar. “And how long does a sign-off take?”

You know this one. “About an hour. Twenty minutes for the easy ones. Three hours for the hard ones.”

“And how many become ready? Per hour.”

You don’t know this one. Your phone does. Hora’s voice comes out of it, quietly, because it’s a hospital: “From the board and the sign-off log over the last fortnight, about 0.8 an hour. Higher this week. It has been rising since the agents started flagging patients as ready.”

Arthur looks at the phone with open delight, as if it has just done a card trick. “Your telephone talks.”

“That’s Hora. It’s an AI. It works with me.”

“Hora,” he repeats, filing it. “Well, Hora, that’s point eight erlangs on one position.” He turns back to you. “An erlang is a unit. One line busy all the time is one erlang. Point eight means your doctor is busy four-fifths of the time. On my exchange we’d have called that a busy line.”

“Your exchange?”

“Harbour Road. Forty-four years with the telephone company, man and boy.” He puts the phone down on the visitors’ book, screen up, so the column keeps looking at both of you. “I started at sixteen as an apprentice. The first week, the engineer I was put with gave me a book of tables and told me never to lend it to anyone. Down the side, the traffic in erlangs. Across the top, how many calls in a hundred you could afford to turn away. In the middle, how many lines you needed. You looked it up and you ordered the lines. We sized every exchange in this part of the coast out of that book, and not one of us apprentices could have told you where the numbers came from.”

“Did it matter?”

“Not to the callers. The numbers were right. I was thirty before I could derive them, and when I did, I got the same numbers as the book.” He seems pleased about it still, decades later.

A man in a hi-vis jacket arrives at the desk with a parcel. Arthur signs for it without looking away from you for more than a second, writes the time in the book, and puts the parcel on the shelf behind him in the gap that was obviously waiting for it.

“When I started, the board at Harbour Road was still a manual board,” he goes on. “Cords and plugs. Every caller waiting was a little lamp. You came on shift at nine and you looked at the board and you knew what sort of morning it was going to be before you’d taken your coat off. The shops opening, the solicitors ringing each other, every lamp lit. You didn’t count the lamps. You looked.” He nods at the phone. “Your column’s a row of lamps.”

“Ruth says it shows the queue but not why.”

“Why is the easy bit,” Arthur says. “Why is because your doctor’s busy.”

“Dr Ellery isn’t slow. They’re careful.”

“I didn’t say slow. I said busy. Those are different words.” He picks up a leaflet from the rack, a guide to the car park charges, turns it over to the blank side, and clicks the propelling pencil twice. “Busy is most of the reason. The rest is how uneven things are, and we’ll come to that. I’ll show you.”

He writes. It takes him perhaps a minute, and he doesn’t hesitate once: a fraction with a smaller fraction inside it, an exclamation mark that you know from school means something other than surprise, a capital sigma with little numbers above and below it. Underneath he writes *a = λS* and underlines it. Then he draws a box round the whole thing, which gives it the look of a museum exhibit.

“That’s Erlang’s waiting formula,” he says. “People call it Erlang C. It tells you the chance a caller has to wait at all, and from that, how long they wait on average. Put in how many operators, how often the calls come, how long each one takes. Out comes the wait.”

You look at the box. You recognise perhaps three of the symbols.

“I don’t understand it,” you say.

“You don’t need to. Not yet.” He slides the leaflet across. “I didn’t, for fourteen years. I used it every week.”

Hora speaks again. “It’s the standard Erlang C formula. It’s [established](https://monkey-got-thumbs.com/glossary/#established). Telephone companies were using it within a few years of 1917, and call centres still use it. With one operator it collapses to a much shorter expression, the single-server result.” A small pause, the kind it leaves when it has a second thing to say and wants you to notice it’s a second thing. “Whether your desk behaves like Arthur’s exchange is a separate question.”

Arthur laughs, a short, surprised bark. “It’s a good question. Most people don’t ask it until the exchange is on fire.” He taps the leaflet. “Here’s what you do. Bring me your real numbers on Thursday. I’m on Tuesdays and Thursdays. Not what people tell you about the desk. What the log says. How many patients became ready in each hour, and how long each sign-off took, start to finish. And bring Hora.”

“What will you do with them?”

“Nothing clever. Put them in the box.” He hands you back the phone. “Your Mr Erlang did the clever part in 1917. All I ever did was use it.”

The woman with the walking frame is back. She has followed the green line. Arthur stands up to point her the right way, and you step aside with the phone in one hand and the car park leaflet in the other.

On the way to the lifts you read the box again. A formula from Copenhagen, written in pencil on the back of a list of parking charges by a man who learned Erlang’s tables at sixteen from a book he was told never to lend. You couldn’t have said what an erlang was ten minutes ago. By Thursday you’re going to put numbers into it and get an answer that, if Arthur’s right, will be the same answer anyone would get.

“Hora,” you say, as the lift doors close. “Can you check his formula?”

“Already have. It’s right. He wrote it from memory without a single error.”

“And can I use it without understanding it?”

“You’re about to find out. Most people already do that with almost everything they own.”

The lift hums upward. Halfway up you realise you never got the number for estates.

## Operations without thinking

An appliance, in this book, is an expert’s legwork done once and built into something that other people can use without repeating it: a symbol, a table, a machine, a recipe, a program. The principle is old and has a famous sentence. In 1911 the mathematician Alfred North Whitehead wrote that “Civilization advances by extending the number of important operations which we can perform without thinking about them.”[^1] The sentence is usually quoted alone, as a slogan. In Whitehead’s book it is an argument about where thinking should go, and it is the best short description of what an appliance is for.

Whitehead was defending mathematical symbols. Write out the laws of algebra in words, he says, and you will see what the symbols save: with them “we can make transitions in reasoning almost mechanically by the eye, which otherwise would call into play the higher faculties of the brain.” Then he picks a fight with the school copy-books:

> It is a profoundly erroneous truism, repeated by all copy-books and by eminent people when they are making speeches, that we should cultivate the habit of thinking of what we are doing. The precise opposite is the case. Civilization advances by extending the number of important operations which we can perform without thinking about them. Operations of thought are like cavalry charges in a battle—they are strictly limited in number, they require fresh horses, and must only be made at decisive moments.

The cavalry is the important part. Whitehead isn’t against thinking. He is rationing it, because there is very little of it. That is [bounded rationality](https://monkey-got-thumbs.com/glossary/#bounded-rationality), written up as a military metaphor decades before Herbert Simon gave it a name; Chapter 1 explains it as the fact that [one mind can’t carry a thousand steps](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-one-bounded-rationality). If a mind gets only a few charges a day, every operation it can hand to a symbol, a table or a machine is a charge saved for a decisive moment.

### What makes something an appliance

The word is chosen to be domestic. An appliance is the kind of thing you plug in and use. Three features make something one in the book’s sense. Someone ahead of the pack did the thinking once, carefully, and built it in. It gives everyone who uses it properly the same result, the way gravity gives everyone the same fall: the property Chapter 3 calls [structure everyone reads the same way](https://monkey-got-thumbs.com/chapters/3-gravity/#gravity). And you can use it without being able to rebuild it. A pocket calculator has all three. So do a recipe, a printed table of tide times, a spell-checker, the column on Ward 7’s board, and the formula Arthur Penhaligon wrote on the back of a car park leaflet.

Donald Norman’s account of everyday design describes the same move from the user’s side: much of the knowledge we act on is held in the world rather than in the head, in constraints, labels and the shapes of things, so precise behaviour can come from imprecise knowledge.[^2] An appliance is the expert’s knowledge moved out of one head and into the world, where anyone can pick it up.

The idea has been noticed many times because it keeps happening. In 1945 the economist Friedrich Hayek quoted Whitehead’s sentence in “The Use of Knowledge in Society”, his essay on how prices coordinate people who never meet: when tin becomes scarce, the people who use it cut back without knowing why, and the price alone has told them what to do.[^3] Half a century earlier, in 1896, Sakichi Toyoda had built a loom with a device that stopped it automatically when a thread broke, so nobody had to stand and watch for broken threads. Toyota traces *jidoka*, its principle of “automation with a human touch”, to that device.[^4] Its modern descendant is the cord that any worker can pull to stop the line, which Chapter 2 describes as [structure that makes good faith cheap](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#good-faith-made-cheap). The weaver’s attention had been built into the machine once, and every loom after that carried it.

On Wednesday morning you stand beside Ruth at the board while she finishes the handover notes. She doesn’t count the column. You watch her not count it. Her eyes go to the bottom of it, the way you’d glance at a fuel gauge, and then to Bed 12 at the top, and then back to her notes. “Six,” she says, to nobody. “Long morning.” A week ago that number lived in four people’s heads and a spreadsheet. Now it is a length on a wall that she reads without thinking, and her thinking has gone somewhere else.

### Using without questioning

An appliance asks for a particular kind of trust. The philosopher C. Thi Nguyen argues that trust is less a belief than an unquestioning attitude: to trust something is to stop questioning it and let it into your own agency, the way a climber stops worrying about the rope once they trust it.[^5] Nguyen’s view is [contested](https://monkey-got-thumbs.com/glossary/#contested), and this book relies on summaries of it rather than the full paper, but it describes exactly how people use appliances. Nobody re-derives the calculator’s square root. Arthur, at sixteen, did not re-derive the tables.

The unquestioning attitude is only safe when someone, somewhere, did question. Chapter 2’s resolution of the argument between Nguyen and Onora O’Neill is that [experts and structure do the checking once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream), so that everyone downstream can extend the [benefit of the doubt](https://monkey-got-thumbs.com/glossary/#benefit-of-the-doubt). An appliance is that arrangement made into an object. The apprentices at Harbour Road could trust the book of tables because the people who compiled it could derive every number in it, and because years of exchanges that didn’t jam had checked it again in use.

This is also where Whitehead’s sentence can be misread. Operations performed without thinking are only as good as the thinking someone did first. The checking moved upstream. It didn’t disappear. The clearest twentieth-century case of that upstream thinking begins with a woman who disliked doing anything twice.

## The compiler

The compiler is the cleanest case of experts building an appliance for everyone else. Grace Hopper wrote what she called the first one, A-0, in 1952, and by her own account she did it by watching herself put a program together and making the computer do what she did.[^6] She credited Betty Holberton with an earlier step, the first program that wrote a program. Five years later John Backus’s team at IBM delivered FORTRAN, which let scientists who were not programming specialists write formulas and get programs that ran almost as fast as hand-made ones.

### Hopper: “make the computer do what I did”

In December 1980 Hopper, then a captain in the US Navy, gave a long oral history to Angeline Pantages; the transcript is now held by the Computer History Museum. Her account of the compiler is short, practical and a little impatient. In 1951, working on the UNIVAC I, she was asked to collect the team’s pieces of code into a library of subroutines that everyone could use. The Cambridge team that built the EDSAC computer (Maurice Wilkes, David Wheeler and Stanley Gill) had just published a textbook with their own family of subroutines, and she had it to hand.

There were two problems, and neither was intellectual. The first was copying: “I sure found out fast that programmers can not copy things correctly.” On the UNIVAC a careless delta, used to mark a space, looked like a 4, and a B could come out as a 13. The second was arithmetic. Each subroutine was written as if it started at address zero, so to drop one into a new program you had to add the right amount to every address in it. “Programmers could not add.”

> There sat that beautiful big machine whose sole job was to copy things and do addition. Why not make the computer do it? That’s why I sat down and wrote the first compiler. It was very stupid. What I did was watch myself put together a program and make the computer do what I did.

The last sentence is the recipe for every appliance in this chapter. Watch the expert work, then build what the expert did into something that does it for everyone. Hopper’s “very stupid” compiler had one clever trick, a way of handling jumps forward to code it hadn’t reached yet, which she called the “neutral corner”, a name she said she took from basketball. It let the compiler run through a program once without going back.

She refused the word genius for any of it. “Everything I’ve ever done was not genius effect. It was all straightforward common sense at the time: how can you get this done?” The compiler, she said, was “the most common sense thing I ever heard of”, and “if I hadn’t done it, somebody else was bound to sooner or later.” Her motive was a dislike of repetition that Whitehead would have recognised: “I’ve always objected to doing anything over again if I had already done it once.”

Other people’s acceptance came slowly. “It takes five to 10 years for a new idea to get across and get used,” she told Pantages. “It did for the compilers, it did for COBOL.” A sharper line is often attributed to her, that she had a running compiler and nobody would touch it. It isn’t in the 1980 interview, and the research for this book found no source for it, so it belongs among the stories people tell: [hearsay](https://monkey-got-thumbs.com/glossary/#hearsay).

### Holberton: the program that wrote a program

Hopper went out of her way in the interview to give credit to someone else. When she joined the UNIVAC programming group, Betty Holberton was there. “Betty has never received the credit for the work she did and should have received long since,” Hopper said. “Everybody’s forgotten that she wrote the first program that wrote a program.” Holberton’s sort-merge generator took a description of the data and its sort keys and produced a sort program for that particular data. “That’s the first time to my knowledge that anyone used the computer to write a program.” Then Hopper added the sentence that turns a solo story into a relay: “I’m not sure that I would necessarily have gotten done what I did get done if she hadn’t been ahead of me, so to speak.”

Claims to be first in early computing are always arguable, and this one is Hopper’s testimony rather than a settled ruling. Its shape is what matters here. A program that writes a program is a tool that makes tools, and that is precisely the ability Ray Kurzweil used in a 2024 TED talk to separate us from monkeys. Monkeys, he said, “have a thumb, but it doesn’t really work very well”, so they can make a first tool but “can’t use that tool to create another set of tools”.[^7] The Preface tells how [the book took its title from that line](https://monkey-got-thumbs.com/preface/#the-monkey-and-the-thumb). As biology the line is contested: wild bearded capuchin monkeys have been recorded using small stones to loosen quartz pebbles that they then use as tools.[^8]

I think the first compilers suggest a different answer to what sets us apart. A-0 wasn’t one person’s good thumb. Hopper built on Holberton and on a textbook from Cambridge, and the result needed five to ten years of other people before it took. The anthropologist Joseph Henrich argues that what sets humans apart is a “collective brain”, know-how accumulated and copied across many people and generations, more than any one person’s cleverness.[^9] His wider argument is contested in its details. The compiler story fits its central claim. The thumb was never enough on its own; the multiplier was other people, the [collaboration](https://monkey-got-thumbs.com/glossary/#collaboration) that Chapter 1 calls [the amplifier of human productivity](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-amplifier).

### Backus: the deck that arrived without a label

Programming in the early 1950s was expensive in a way that is hard to picture now. Looking back in 1978, John Backus recalled that programming and debugging cost “as much as three quarters of the cost of operating a computer”.[^10] His team’s bet was that a program could translate mathematical formulas into machine code, and that scientists would accept it only if its output was “almost as efficient as hand coded ones”. The team’s preliminary report of November 1954 went further and promised that FORTRAN “should virtually eliminate coding and debugging”. Backus quoted that line against himself in 1978 with a “[!]” after it.

The delivery was low-tech. In April 1957 the team set out to punch copies of the system onto binary decks of about 2,000 cards each, meaning to send thirty or forty of them to IBM 704 installations. Punching was so error-prone that after a whole night they had one or two decks. One of them, it seems, went to the Westinghouse Bettis laboratory with no label and no instructions. A puzzled group there, led by Herbert S. Bright, suspected it might be the long-awaited FORTRAN and set about, in Backus’s words, “entirely by guesswork”, getting it to compile a test program. The first diagnostic it printed reported that a comma was missing in one statement. Once the comma was in, the program printed 28 pages of correct results, with a few formatting errors. The date was 20 April 1957.

That is an expert after the fact in its purest form. Bright’s group had no manual and didn’t know for certain what was in the box. The appliance told them about a comma, and then it gave them 28 pages of right answers. By the autumn of 1958 some 60 installations had about 66 IBM 704s between them, and FORTRAN was producing more than half of the machine instructions those machines ran.

| When, and who did the legwork | What the appliance did | Who used it afterwards |
|---|---|---|
| **1951** · Wilkes, Wheeler and Gill, Cambridge | A textbook with ready-made subroutines for the EDSAC | Programmers elsewhere, including Hopper’s UNIVAC library |
| **Before 1952** · Betty Holberton, UNIVAC I | Describe the data and keys, and it writes the sort program | Anyone needing a sort, and Hopper, who says Holberton was “ahead of me” |
| **1952** · Grace Hopper | A-0: the machine copies the subroutines and adds the addresses | Programmers who could no longer misread a careless delta as a 4 |
| **1954** · John Backus’s group, IBM | A promise to “virtually eliminate coding and debugging” | Nobody yet; in 1978 Backus adds “[!]” |
| **20 April 1957** · the same group | An unlabelled FORTRAN deck compiles once a comma is added | Herbert Bright’s group at Westinghouse Bettis, “entirely by guesswork” |
| **Autumn 1958** · the same group | More than half the machine instructions on about 66 IBM 704s | Scientists and engineers at some 60 installations |

*Sources: Hopper’s 1980 oral history (note 6) and Backus’s 1978 history of FORTRAN (note 10).*

Figure 4.1 Each appliance in the first decade of programming was built on someone else’s: a textbook, a generator, a compiler, a language. Read down the first column for the experts and down the last for the people who used their work without needing to repeat it. The 1954 row is the promise; the debugging it promised to eliminate moved up a level instead.

The 1954 promise didn’t come true, and the way it failed is instructive. Debugging didn’t disappear. It moved up a level: people stopped hunting for wrong addresses in machine code and started hunting for wrong formulas in FORTRAN. The appliance absorbed one layer of expertise and exposed the next. Chapter 11 follows that pattern into the present, where [today’s edge becomes tomorrow’s core and appliance](https://monkey-got-thumbs.com/chapters/11-edges-move/#edges-become-cores), and the problems never run out. In the book’s terms, set out in Chapter 5, the [edge](https://monkey-got-thumbs.com/glossary/#edge) of a subject is where things are true but complicated, and its [core](https://monkey-got-thumbs.com/glossary/#core) is where they are strict and simple.

## The toaster

Thomas Thwaites’s Toaster Project put a price on what an appliance compresses. In 2009 the designer took apart a £3.94 Argos toaster and tried to build one himself from raw materials he gathered in Britain. His direct spending came to £1,187.54, about 301 times the shop price, and that bill leaves out his time and everything he borrowed along the way.[^11] The shop toaster is cheap because thousands of people did the legwork once and the cost is shared across every toaster sold. Thwaites had to stand in for all of them.

A word about the word, because two meanings meet here. Thwaites’s toaster is an appliance in the plain, literal sense: the subtitle of his book calls it “a simple electric appliance”. This book uses “appliance” as a metaphor for any expert’s work packaged so that others can use it. The literal toaster turns out to explain the metaphor better than anything abstract could.

### From rock to toast

The Victoria and Albert Museum, which holds the result in its collection, lists where the materials came from. The iron came from ore dug in the Forest of Dean. The copper came out of acidic water draining from a mine on Anglesey. The mica, which holds the heating wire, came from the west coast of Scotland. The plastic case was moulded in a form Thwaites carved from wood. To smelt the iron he used a furnace, in the museum’s words, “made of hairdryers and a chimney pot”.

That furnace is the detail worth stopping on. Even a project designed to start from nothing couldn’t. The hairdryers were appliances, each one carrying someone else’s motors, wiring and safety testing, and Thwaites needed them to make a toaster without appliances. Nobody starts from scratch. The question is only how far back down the chain you choose to walk.

Retellings of the project add more: a count of the shop toaster’s parts, the miles he travelled, and a sad ending at the plug socket. None of those details could be confirmed for this book, so they stay out. They are a small example of how a true story collects extra detail as it travels away from its source, out towards the [penumbra](https://monkey-got-thumbs.com/glossary/#penumbra), which Chapter 5 describes as [the place where anecdotes live unpinned](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-penumbra).

[Figure: Two horizontal bars: the shop toaster at £3.94 is a sliver; Thwaites’s home-made toaster at £1,187.54 fills the width, about 301 times as long.]

Figure 4.2 Making a toaster alone cost about 301 times the shop price. The thin grey bar is the £3.94 Argos toaster; the long bar is what Thwaites spent building one from raw materials. The comparison counts only his direct spending, so the real gap is wider. Source: the V&A collection record (note 11).

### Compressed collaboration

The Toaster Project is a modern version of a famous essay. In 1958 Leonard Read wrote “I, Pencil” in the voice of an ordinary pencil whose cedar came from northern California and Oregon, its graphite from Ceylon, its clay from Mississippi and its eraser’s rapeseed oil from the Dutch East Indies, and which announced that “not a single person on the face of this earth knows how to make me.”[^12] Read drew a free-market moral from it, which is his own framing; the description of knowledge spread across thousands of people is the part that has lasted. In 2010 the writer Matt Ridley set a stone hand axe beside a computer mouse of about the same size and said that “There is nobody on the planet who knows how to make a computer mouse.”[^13] Chapter 1 uses both to show that [collaboration is how human productivity scales](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-amplifier). Thwaites added the receipt.

Read, Ridley and Thwaites are describing the same thing from the user’s end: an appliance is compressed [collaboration](https://monkey-got-thumbs.com/glossary/#collaboration). The person making toast is collaborating with miners, chemists, electrical engineers and safety inspectors, almost all of them strangers and many of them dead, without needing to know that any of them existed. The price on the box is their legwork divided by the number of boxes.

The researchers Chris Olah and Shan Carter gave the economics a name in 2017. They called it research debt: “the accumulation of missing interpretive labor”. Explaining an idea well is a cost paid once; understanding a badly explained idea is a cost paid again by every reader, so a field’s unexplained ideas get more expensive the bigger the field grows. They pictured the frontier of a field as the top of a mountain that each newcomer has to climb, and called the climb “a mountain of debt”.[^14] An appliance pays the debt down. Someone climbs once and builds a lift. Chapter 6 counts what that climb has cost the people who build explorables, in its section on [the legwork, priced](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-legwork-priced).

Vannevar Bush saw the same debt piling up in 1945. “The investigator is staggered by the findings and conclusions of thousands of other workers,” he wrote in “As We May Think”, and he pointed out that Mendel’s work on heredity “was lost to the world for a generation” because it never reached the few people who could have built on it. His proposal was the memex, a desk that would store a person’s records and let them lay associative trails through it, trails that could be copied and handed to colleagues. He predicted “a new profession of trail blazers” to make them, and imagined that what a master handed on would include “the entire scaffolding” of the work, not only its conclusions.[^15] A trail is a climb done once for the people behind. So is an appliance.

The formula on Arthur’s car park leaflet is a £3.94 toaster. To build it from raw materials you would need Erlang’s measurements in the streets of Copenhagen, the probability theory he drew on, and the telephone engineers who put his numbers to work in real exchanges. You get all of that for the price of reading one line, as long as you remember that someone, a long way up the chain, did walk all the way back to the ore.

## Expert after the fact

Using an appliance makes you an expert after the fact. You get an expert’s results without the expert’s training, because someone ahead of you built the expertise into the tool and you can push on it until it gives you what you need. The phrase and the first example are mine, and I’ll give the example the way I usually tell it.

> I’m not a Rust programmer. Someone built the Rust compiler, a crude [explorable](https://monkey-got-thumbs.com/glossary/#explorable), and between me and AI, boom, I’m a Rust programmer.

I mean “explorable” quite literally. An explorable is a model you can push on and watch push back, and a compiler is one: you hand it a program, it either accepts it or refuses, and when it refuses it says where and why. It’s crude because its whole interface is a stream of error messages. But it gives the same answer to everyone who pushes the same way, and the people who built it put years of hard-won knowledge about memory, ownership and concurrency into those refusals. I don’t carry that knowledge. The compiler does. The AI reads the refusals with me and suggests the fix. Between the three of us the program gets written, and it’s correct in the ways the compiler checks.

### A compiler that explains itself

The Rust compiler wasn’t always a good teacher. In 2016 the Rust project redesigned its error messages around one principle: “errors should focus on the code you wrote”. The new format put the user’s own source code front and centre, with a primary label for what went wrong and secondary labels for why, so that the labels read in order told a story. The work was a response to Rust’s reputation for a steep learning curve, which had shown up in the community’s 2016 survey, and much of it was done by volunteers converting messages one at a time.[^16]

The Rust team credited “heavy inspiration from the Elm approach”. A year earlier Evan Czaplicki, who created the Elm language, had spent “a couple weeks” on Elm’s error messages and found that “you can make a shockingly huge difference just by thinking about the user experience”. His example was a renamed field in a record: in plain JavaScript, a function still using the old name silently “thinks an ageless person is under 50”, and you hear about it “probably weeks later in a bug report”. Elm stops you at once and names the missing field. “Nobody wants a confusing and rude gatekeeper,” he wrote.[^17]

There is a reason a teaching compiler works so well. Daniel Kahneman and Gary Klein, who set out to disagree about expert intuition and found they couldn’t, concluded that real skill grows only where cues reliably predict outcomes and after “prolonged practice and feedback that is both rapid and unequivocal”.[^18] A compiler manufactures exactly that environment. Its feedback arrives in seconds and it is never vague about whether the program compiled. Applying their finding to compilers is this book’s inference, not their claim. A compiler is also a version of Herbert Simon’s clicking safe, which Chapter 1 describes alongside [the two watchmakers](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#the-two-watchmakers): a safe that clicks when each dial is right can be opened one dial at a time, and a compiler clicks every time an error goes away.

On Tuesday night you type Arthur’s box into a spreadsheet at the kitchen table with Hora reading over your shoulder. The first version says *#NUM!*. You have written *c!* where the box says *k!*. Hora points it out without comment. The second version gives a number, and Hora suggests a test that needs no data from the ward: with one signer who is busy half the time, the average wait should come out at exactly the average sign-off time. It does. You still couldn’t derive the formula, and you are not sure you could explain the sigma to anyone. Between Arthur’s pencil and Hora’s patience, you have a working Erlang calculator before midnight. You leave the desk’s real numbers for Thursday. Arthur asked for them.

### The Android numbers

The strongest evidence that a compiler carries expertise for the people who use it comes from Google’s Android team, which began writing new code in memory-safe languages such as Rust around 2019. Memory-safety bugs, such as reading past the end of a buffer or using memory after it has been freed, are the class of mistake that languages like C and C++ leave to the programmer and Rust’s compiler refuses. Google didn’t rewrite its old code. Most of Android stayed in the older languages. Before the numbers, make a [bet](https://monkey-got-thumbs.com/glossary/#bet).

---

**Bet 4.1**

In 2019, memory-safety bugs were 76% of Android’s vulnerabilities. Google then wrote new code in memory-safe languages but left the old code, most of the system, as it was. By 2024, what share of Android’s vulnerabilities were memory-safety bugs?

The industry norm, by Google’s count, is about 70%.

- About 70%: the old code still dominates
- About 50%
- About 24% (the answer)

**What happened:**

About 24%. Google’s security team reported in September 2024 that memory-safety issues, “which accounted for 76% of Android vulnerabilities in 2019”, were “currently 24% in 2024, well below the 70% industry norm, and continuing to drop”.[^19] The 2024 figure covers the year to September. The data are Google’s own, widely cited and not independently audited.

The surprise is how little was rewritten. Google’s explanation is that vulnerabilities have a half-life: most are found in young code, and old code gets steadily safer as its bugs are found and fixed. By Google’s estimate, five-year-old code has 3.4 to 7.4 times fewer vulnerabilities per line than new code. So the team didn’t need to clean the reservoir. It turned off what it called “the tap of new vulnerabilities”, and the old ones drained away.

[Figure: Slope chart: memory-safety flaws were 76% of Android vulnerabilities in 2019 and 24% in 2024, against a dashed industry norm of 70%.]

Figure 4.3 Memory-safety flaws fell from 76% of Android’s vulnerabilities to 24% in five years, while most of the code was still in the older languages. Only the two years in Google’s statement are drawn, so the line shows direction, not the path between. The dashed line is the 70% Google calls the industry norm. Source: Google Security Blog, 2024 (note 19).

---

Google’s own name for what the compiler provides is “commoditized security”: a high baseline of safety, built into the language, that every programmer gets without being a security expert. That is an appliance described in a security engineer’s vocabulary. The Android team also reports a productivity side effect: the rate at which changes had to be rolled back in an emergency was, for Rust, “less than half that of C++”. Android’s programmers became experts after the fact in memory safety. Most of them could not have written the checks that protected them.

### The car

A car is the same thing. Most drivers couldn’t explain a gearbox, and they don’t need to. Humans ahead of the pack build appliances for everyone else to use, and it has been happening forever. The car even has a famous moment when it became an appliance. Charles Kettering’s company, Delco, had a practical electric self-starter working by February 1911, and Cadillac’s Henry Leland ordered 12,000 for his 1912 models.[^20] Starting a car stopped needing the strength and knack to swing a hand crank, and anyone could start one.

The story usually told about why Leland wanted the starter is that the car maker Byron Carter, founder of Cartercar, died after a crank kicked back while he was helping a stalled motorist. The encyclopedia that reports the story flags it as dubious, and no one has pinned it down. It’s [hearsay](https://monkey-got-thumbs.com/glossary/#hearsay), a fine specimen of the penumbra: vivid, endlessly repeated, and carrying a point whether or not it happened. Chapter 5 explains [when a story like that helps and when it misleads](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-dragon).

AI is the newest way to become an expert after the fact, and the first careful evidence is suggestive. In a pre-registered experiment with 776 professionals at Procter & Gamble, working on real product-development problems, individuals using AI did at least as well as two-person teams working without it. Without AI, research and development staff proposed technical fixes and commercial staff proposed commercial ones; with AI, both produced balanced proposals. The authors read this as the AI supplying the expertise a missing teammate would have brought.[^21] It is one firm, one-day tasks and a working paper not yet peer reviewed, so the finding is [contested](https://monkey-got-thumbs.com/glossary/#contested). Chapter 6 takes the idea further, to the claim that [everybody is an expert after the fact](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#everyone-an-expert-after-the-fact), and asks who builds what at each level.

Arthur at sixteen, with his book of tables, was one too. So, since Tuesday night, are you. What that does and doesn’t make you is the subject of [the section on why using an appliance doesn’t make you a domain expert](https://monkey-got-thumbs.com/chapters/4-appliances/#not-a-domain-expert).

## Erlang’s exchange

Queueing theory began as an appliance for telephone engineers. Agner Krarup Erlang, a mathematician who joined the Copenhagen Telephone Company in 1908, showed in 1909 that calls placed at random follow Poisson’s law, and in 1917 published formulas for how many lines and operators an exchange needs. Telephone companies, the British Post Office among them, soon adopted them, and in 1946 the unit of telephone traffic was named the erlang.[^22] His formulas fit Port Hallam’s sign-off desk for the reason Arthur Penhaligon saw in a photo: the desk and the exchange have the same structure.

### The engineer’s question

A telephone exchange connects callers, and it has only so many lines and, in the days of manual switchboards, only so many operators. Calls arrive when people decide to make them. Nobody books a slot. Each call holds a line for as long as it lasts, and some last a minute and some an hour. Build too few lines and callers can’t get through. Build too many and expensive copper sits idle most of the day. So the engineer’s question is always the same: for this much traffic, and this standard of service, how many lines?

Erlang answered it twice, for two kinds of caller. A caller who finds every line busy may hear the engaged tone and give up; then the question is what share of calls are lost, and the answer is the formula now called Erlang B. Or the caller may wait for a free operator; then the question is how long they wait, and the answer is Erlang C. A patient who is ready to go home doesn’t hang up. They wait on the ward for a signature. The sign-off desk is an Erlang C system, and Erlang C is the formula Arthur boxed on the back of the car park leaflet.

The unit is the friendliest part of the theory. One line kept busy all the time carries one erlang of traffic. To find the traffic, multiply how often calls arrive by how long each lasts on average. For the sign-off desk, which serves Ward 7 and the three other medical wards, patients become ready at about 0.8 an hour and each sign-off takes about an hour, so the desk carries 0.8 erlangs. With one person doing the signing, that is the same number as the desk’s [utilisation](https://monkey-got-thumbs.com/glossary/#utilisation): Dr Ellery is busy about 80% of the time.

[Figure: One queue drawn once and labelled twice: calls, waiting callers and an operator in Copenhagen; patients becoming ready, waiting for sign-off, and Dr Ellery on Ward 7.]

Figure 4.4 The sign-off desk is a telephone exchange with different labels. Read the purple labels for Erlang’s Copenhagen and the green ones for Ward 7: arrivals that nobody schedules, a line of people waiting, one server taking them in turn. The bottom line computes the desk’s load in Erlang’s unit from the story’s numbers: 0.8 patients an hour, about an hour each.

### The man with the ladder

The biographies of Erlang that this book relied on are secondary ones, from the MacTutor archive and Cambridge’s *Plus* magazine, both drawing on a 1948 book about his life and work. They agree on the main facts and add a few human ones. Short of laboratory staff, Erlang took his own measurements in the field and was “often to be seen in the streets of Copenhagen, accompanied by a workman carrying a ladder” to get down into the manholes where the cables ran. As a boy, it is said, he could read his brother’s book upside down from across the table while the brother read it aloud. His friends called him “The Private Person”.

The picture of Erlang going down manholes matters for this chapter because it shows where an appliance’s authority comes from. His formulas weren’t elegant guesses. They were checked against measurements of real calls on real cables, and then, in effect, checked again by every exchange that was sized with them and didn’t jam. When Arthur’s apprentice book of tables said a certain traffic needed a certain number of lines, it was passing on that checking. The apprentice didn’t need to repeat it. That is [checking done once, upstream](https://monkey-got-thumbs.com/chapters/2-the-benefit-of-the-doubt/#checking-done-once-upstream), in its original setting.

On Thursday morning Arthur is busy with a queue of visitors when you come in, so he just points at a carrier bag behind the desk with your job title written on it in pencil. Inside is a small hardback with a cloth spine gone soft at the corners. Erlang’s name is on the title page; Arthur’s is inside the cover in a sixteen-year-old’s careful capitals. The pages are columns of figures: traffic down the side, lost calls across the top, lines in the middle, and at the back a thinner section for calls that wait instead of being lost. In the margin of one page someone has crossed out a printed number and written a different one in ink, with initials and a date. A note in Arthur’s current handwriting is tucked into the front: *The only time I’ve lent it. The ink correction is right. Bring it back at half past four, with your numbers.* It is the book he was told never to lend, and it has just been lent to someone who can’t derive a single number in it.

### What the appliance assumes

Every appliance comes with conditions, usually in small print, and Erlang C’s are worth reading. It assumes arrivals are random and independent of one another, the pattern Erlang found in Copenhagen’s calls. It assumes the time each job takes varies in a particular way, the exponential pattern, in which most jobs are short and a few are very long. It assumes one shared queue served first come, first served, that nobody gives up and leaves, and that the arrival rate stays below what the servers can handle, for long enough that the queue settles down.

Each assumption is a question about the real desk. Do patients become ready independently, or do many become ready together when the morning ward round ends? Do sign-offs, which run from twenty minutes to three hours, vary the way the formula assumes? Real systems usually bend the rules. A study of a year of calls to an Israeli bank’s call centre, published in 2005, found that callers did arrive in the random pattern Erlang described, but that call lengths were “clearly not exponential” and that about a fifth of callers hung up before anyone answered. Over what they called the industry’s standard, Erlang C, the authors recommended a variant that allows for callers giving up.[^23] The same study, in other words, shows Erlang C still in daily use, almost ninety years on, and shows where it stops fitting. That boundary, between the formula that holds exactly and the cases that bend it, is what Chapter 5 calls [the edge, where true but complicated things live](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-edge).

## Little’s proof

Two of queueing’s central results were produced by experts who did the legwork once and then largely walked away, and most people who use them never think about who made them. John Little proved [Little’s law](https://monkey-got-thumbs.com/glossary/#littles-law), L = λW, in 1961 because a student told him to, and then, in his own phrase, “retired from queuing” for 43 years.[^24] J. F. C. Kingman, whose name is on the formula that tells you how [variability](https://monkey-got-thumbs.com/glossary/#variability) lengthens a queue, says telephone engineers knew it before he proved it. An appliance doesn’t need its maker. That is part of what makes it one.

### “Then you should do it!”

Little’s law says that the average number of things in a system equals the rate at which they arrive times the average time each one spends inside. Its power is how little it assumes: any arrival pattern, any job times, any number of servers, any order of service. Chapter 3 calls it [the gravity of queues](https://monkey-got-thumbs.com/chapters/3-gravity/#littles-law) for that reason. Little’s own one-line explanation of why it holds is that “a person in queue is also waiting”.

In 2011, for the law’s fiftieth anniversary, Little wrote down how it came to be proved. From 1957 to 1962 he taught operations research at the Case Institute of Technology in Cleveland, and was asked to teach a course on queues. Teaching from Philip Morse’s new textbook, he remarked to the class, “as many before and after me probably have”, that the formula kept turning up and seemed very general, and he sketched the usual picture that makes it plausible. After class one of the students, Sid Hess, asked how hard it would be to prove in general.

> On the spur of the moment, I obligingly said, “I guess it shouldn’t be too hard.” Famous last words. Sid replied, “Then you should do it!”

The remark stuck. Little could see that the picture didn’t seem to need any detailed assumptions about arrivals, service times, the number of servers or the order of service; it only needed things to arrive and leave one at a time, a steady state, and nothing lost along the way. Making that rigorous meant the mathematics of stationary random processes, and, as he put it, “I am not a mathematician by training”, so he bought the measure-theory books and read them. The work got done in summers on Nantucket, where his wife’s family had a small house. The family loaded the children into a station wagon, drove to Woods Hole and took the ferry. “Since the beach was our babysitter, I was able to split off solid blocks of time to work on research.”

The journal *Operations Research* accepted the paper. Little’s reaction was to leave the field. “I decided that Borel fields and metric transitivity were not going to be my career and retired from queuing. That was in 1961.” The retirement held until 2004, when Tim Lowe asked him to write a chapter about the law for a book on operations management. Little resisted: “I don’t know anything about OM and I haven’t looked at L = λW for 40 years.” He wrote it anyway, with help from his colleague Steve Graves. In between he had made his name somewhere else entirely, as one of the founders of marketing science. He had earned the first doctorate in operations research that MIT awarded, in 1955, and he died on 27 September 2024, aged 96.[^25]

For those 43 years the law worked without him. Factories, shops, computer systems and hospital wards used it to turn two easy measurements into a third that is hard to measure directly. Every one of those users was an expert after the fact, holding a result whose proof most of them had never read and didn’t need. Little did the climb once, on a beach with his children nearby, and built a lift, so that nobody has had to make the climb since.

### “I don’t think I invented that formula”

Kingman’s route into queueing went through a telephone exchange. In a 2025 interview with the *European Mathematical Society Magazine*, he explained that as a student short of money he took a summer job at the Post Office Engineering Research Station near his home, arranged by a friend of his father’s who he hadn’t realised was “a very great man”.[^26] It was Tommy Flowers, who had built the Colossus computer at Bletchley Park during the war. Kingman tells the Colossus story in a way that fits this chapter exactly: the theorists at Bletchley imagined what a machine might do, “But Tommy Flowers, who was a telephone engineer said, oh yes, we do this when we do telephone exchanges. I can do it, and he did!”

At the research station Kingman was given work that involved learning some queueing theory, which, he says, “originated in the Copenhagen telephone company with the work of Erlang”. Among the engineers, “queues in heavy traffic” was a working term: they cared about queues running just below the point where they become unstable and grow without limit. In 1961, aged 21, Kingman published a result about exactly that regime. In plain words, when a single server is nearly saturated, the fine details of the arrival and service patterns stop mattering much, and the average wait can be estimated from how busy the server is and how variable the arrivals and jobs are. (His original three-page paper was not re-checked for this book, so its wording is paraphrased here.)[^27]

The modern textbook form, popularised by Wallace Hopp and Mark Spearman, multiplies three terms: a utilisation term that grows like ρ/(1 − ρ), a variability term, and the average job time. With random arrivals and exponential job times the variability term equals one and the formula gives back the single-server result that Arthur’s box reduces to. Make arrivals bunch or jobs vary more, and the wait grows in proportion; make them steadier, and it shrinks. Chapter 5 uses the formula to show how real variability bends the simple numbers in [the queueing bubble](https://monkey-got-thumbs.com/chapters/5-the-bubble/#the-queueing-bubble).

Kingman’s own verdict on it is disarming:

> I don’t think I invented that formula. I think it was pretty well-known to people in the telephone engineering world. What I did was to popularise it among the mathematicians, the applied probabilists who were working on traffic theory.

The engineers, he says, “didn’t want very long formulae with lots of Laplace transforms and things in it. They wanted some nice simple things that gave them some insight.” He is pleased the idea proved useful, and blunt about its difficulty: “it’s not hard maths.” Oddly, the work he is proudest of is neither this formula nor his other famous result, the coalescent, a central model in population genetics.

Put the two stories side by side and the direction of travel is not what the usual picture of science suggests. In Little’s case a teacher noticed a pattern that practitioners and textbooks already used, and proved it because a student dared him. In Kingman’s, telephone engineers had the approximation in their working kit and the mathematician gave it a theorem. In both, the practical people were ahead, and the proof arrived to make the appliance trustworthy for everyone else. Arthur Penhaligon belongs to that tradition: an engineer who knew the structure from practice before he could prove it, the figure Chapter 6 calls [the expert at the core](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#the-expert-at-the-core). None of it is new, which is the point Chapter 11 makes about [experts who have always built appliances](https://monkey-got-thumbs.com/chapters/11-edges-move/#nothing-here-is-new).

## The Erlang calculator

The Erlang C formula, set up as a calculator for Port Hallam’s sign-off desk, prices busyness in hours. With one signer and an average sign-off of an hour, the average wait before a sign-off even starts is about 4 hours when the signer is 80% busy, 9 hours at 90% and 19 hours at 95%. A second signer sharing the same queue, each of the two still 95% busy and the pair clearing twice as many patients, brings the average wait down to about 9.3 hours.[^28] This section puts the calculator in your hands. It is the appliance Arthur Penhaligon wrote on the back of a car park leaflet, rebuilt so you can push on it.

### What goes in and what comes out

Three numbers go in. The number of signers sharing the queue, c. How many patients become ready for sign-off per hour, λ. And the average time a sign-off takes, S, in hours, so each signer clears μ = 1/S patients an hour when working flat out. From those come the load in erlangs, a = λS, and the utilisation, how busy each signer is, ρ = λS/c.

Four numbers come out:

- **The chance a patient waits at all**, which is Erlang C itself: C(c, a) = [ac/c! · c/(c − a)] ÷ [Σk=0c−1 ak/k! + ac/c! · c/(c − a)].
- **The average wait before sign-off starts**: W = C ÷ (cμ − λ).
- **The chance of waiting more than 8 hours**, a working day: P(W > t) = C · e−(cμ − λ)t, with t = 8 hours.
- **How many patients are waiting, on average**: by Little’s law, the arrival rate times the average wait, λW.

With one signer the long formula collapses, as Hora said it would. The chance of waiting is just the utilisation, C = ρ, and the average wait is S · ρ/(1 − ρ). It is short enough to work in pencil. At 80% it is 0.8 ÷ 0.2 = 4 sign-offs’ worth of waiting, and with sign-offs of about an hour, 4 hours. Every time the slack halves, the wait roughly doubles: 20% idle gives 4, 10% idle gives 9, 5% idle gives 19.

---

**Bet 4.2**

Dr Ellery, alone, is 95% busy, and patients wait about 19 hours on average before sign-off starts. Now twice as many patients become ready, and a second signer joins, taking patients from the same shared queue, so each signer is still 95% busy. What happens to the average wait?

Same utilisation per signer, twice the patients, one shared queue, sign-offs still about an hour.

- It stays about 19 hours: same busyness, same wait
- It roughly halves, to about 9 hours (the answer)
- It falls to a quarter, about 5 hours

**What happened:**

It roughly halves, to about 9.3 hours. The Erlang C formula gives 9.26 hours for two signers each 95% busy, against 19.0 for one, and a long simulation agrees (note 28). Busyness alone doesn’t set the wait; how many servers share the queue matters too.

Here is the surprising part. On average about 17.6 patients are waiting with two signers, against about 18 with one. The column on the ward board would look almost exactly as long. But it drains twice as fast, and by Little’s law the same length divided by twice the flow is half the wait. The chance of waiting at all hardly moves either, from 95% to 93%. Almost everyone still waits; they just wait less. If the two signers each kept their own separate list instead, each list would be a one-signer queue at 95%, and the wait would stay at 19 hours. Sharing the queue is what does it.

---

The Erlang calculator

| Signers | Each signer busy | Ready per hour | Chance of waiting | Average wait before sign-off | Chance of waiting over 8 h | Patients waiting |
|---|---|---|---|---|---|---|
| 1 | 50% | 0.50 | 50% | 1.0 h | 1% | 0.5 |
| 1 | 80% | 0.80 | 80% | 4.0 h | 16% | 3.2 |
| 1 | 90% | 0.90 | 90% | 9.0 h | 40% | 8.1 |
| 1 | 95% | 0.95 | 95% | 19.0 h | 64% | 18.0 |
| 1 | 98% | 0.98 | 98% | 49.0 h | 84% | 48.0 |
| 2 | 50% | 1.00 | 33% | 0.3 h | <1% | 0.3 |
| 2 | 80% | 1.60 | 71% | 1.8 h | 3% | 2.8 |
| 2 | 90% | 1.80 | 85% | 4.3 h | 17% | 7.7 |
| 2 | 95% | 1.90 | 93% | 9.3 h | 42% | 17.6 |
| 2 | 98% | 1.96 | 97% | 24.3 h | 70% | 47.5 |
| 3 | 50% | 1.50 | 24% | 0.2 h | <1% | 0.2 |
| 3 | 80% | 2.40 | 65% | 1.1 h | 1% | 2.6 |
| 3 | 90% | 2.70 | 82% | 2.7 h | 7% | 7.4 |
| 3 | 95% | 2.85 | 91% | 6.0 h | 27% | 17.2 |
| 3 | 98% | 2.94 | 96% | 16.0 h | 60% | 47.2 |

*Computed from the Erlang C formula for an average sign-off of 1 hour. “Ready per hour” is the arrival rate that makes each signer that busy.*

[Figure: Average wait before sign-off against utilisation, for one, two and three signers sharing one queue, with an average sign-off of one hour. All three curves are flat at first and climb steeply near 100%; more signers bend later.]

Figure 4.5 Busy desks get slow suddenly, and a shared queue with more signers bends later. Start with the scenario buttons: Ellery alone at 80% gives an average wait of 4.0 hours before sign-off; alone at 95%, 19.0 hours; two signers sharing one queue at 95% each, 9.3 hours. Then move the sliders. Watch the chance of waiting more than 8 hours, which is already 16% at 80% busy, when the average wait is only 4 hours. The model assumes patients become ready at random and independently, sign-off times vary exponentially around their average, everyone waits in one shared queue served first come, first served, nobody gives up, and the arrival rate stays below capacity. Real arrivals and sign-offs are lumpier, and Chapter 5 shows how that bends the numbers. Model: Erlang C (Erlang, 1917), computed for this book (note 28).

### Reading the calculator

Three things are worth noticing as you push on it. The first is the shape. The curves are almost flat at first and then climb so steeply near 100% that the last few points of utilisation cost more waiting than all the points before them. The single-signer wait at 98% is 49 hours; at 99%, 99. The curve is hyperbolic, 1/(1 − ρ), not exponential, though it is often described that way. Chapter 9 builds [the utilisation explorable that shows how busier means slower](https://monkey-got-thumbs.com/chapters/9-explorables/#busier-means-slower) for exactly this reason: almost nobody predicts the shape before seeing it.

The second is the tail. At 80% busy, about 16% of patients wait more than a working day of 8 hours for their sign-off to start. At 90% it is 40%, and at 95% it is 64%. The average is the number people quote, but the tail is the number patients live through. Mrs Halloran is one patient, not an average.

The third is pooling. Two signers sharing one queue at 80% each give an average wait of 1.8 hours, against 4.0 for one signer at the same utilisation, and three give 1.1. Pooling works because a shared queue never leaves one signer idle while a patient waits for the other. It is what the single snaking line at a bank or an airport, feeding many desks, is doing. Chapter 7 spends a section on [one line against many, and on why the other lane looks faster](https://monkey-got-thumbs.com/chapters/7-signposts/#the-other-lane). The calculator doesn’t say whether a second signer exists or what one would cost. It says what would happen if one did.

The calculator’s small print, in the caption, repeats the assumptions set out in [Erlang’s exchange](https://monkey-got-thumbs.com/chapters/4-appliances/#erlangs-exchange), and the real desk bends them: patients become ready in a bunch after the morning round, and sign-offs vary differently from the exponential pattern. That moves the answers without breaking the appliance, and Kingman’s formula, met in [the stories of Little and Kingman](https://monkey-got-thumbs.com/chapters/4-appliances/#littles-proof), says by how much. That territory is the edge of queueing’s [context bubble](https://monkey-got-thumbs.com/glossary/#context-bubble), and Chapter 5 maps it.

## Not a domain expert

Operating an appliance doesn’t make you a domain expert. The appliance answers the question it was built for, under the conditions it was built for. It can’t tell you what its answer is worth to the people involved, because value stays subjective. That is the second half of my claim about appliances, and it matters as much as the first half, that [anyone can use one and become an expert after the fact](https://monkey-got-thumbs.com/chapters/4-appliances/#expert-after-the-fact).

I can write Rust with a compiler and an AI. The compiler stops me making the mistakes it knows about, and it knows about a great many. It has no idea whether I’m building the right thing, whether the program does what its users need, or whether it should exist at all. Those questions belong to people who know the domain, and to the people who will live with the result.

### What the checker can’t see

There is a careful measurement of where a checker’s knowledge stops. In 2017 Zheng Gao, Christian Bird and Earl Barr took 400 real bugs from public JavaScript projects, went back to the code as it stood just before each fix, and added type annotations to see whether a type checker would have caught the bug. Flow and TypeScript, two popular checkers, would each have flagged about 15% of bugs that had already got past testing and code review.[^29] Shown the result, a Microsoft engineering manager said any change that cut checked-in bugs by 10% or more overnight would be “a no-brainer” unless it doubled development time. But most of the remaining bugs were specification errors: the program did exactly what it was told, and it had been told the wrong thing. No type system can see that, because the mistake isn’t in the code. It’s in someone’s idea of what the code was for.

That is the general shape of an appliance’s limit. It carries one kind of expertise very well, and it carries it to everyone. It doesn’t carry the judgement about whether you are pointing it at the right problem. Arthur’s tables told an apprentice how many lines a given traffic needed. They didn’t tell him whether the forecast of traffic was right, or whether the town needed the exchange.

### Half an appliance

The most painful version of the limit is copying an appliance’s output without its working parts. In 1861 the explorers Robert O’Hara Burke and William John Wills were stranded at Cooper Creek in inland Australia. They had watched Aboriginal people eat nardoo, the spore cases of a water fern, and they ate it too. But they skipped the grinding, leaching and cooking that the local preparation used, steps that neutralise an enzyme in nardoo that destroys thiamine. Both men died in June 1861. Their companion John King survived because the Yandruwandha people fed him until a rescue party found him in September.[^30]

The anthropologist Joseph Henrich uses the story to show that the recipe, not the plant, carried the knowledge: “No modules fired up, no instincts kicked in, and no general intelligence bailed them out.” The deaths, the diet and King’s survival are established. How much of the deaths the enzyme explains, against plain starvation, is [contested](https://monkey-got-thumbs.com/glossary/#contested). The lesson survives the dispute. The preparation was the appliance. The explorers copied the food and left the appliance behind, and no amount of intelligence told them which steps were load-bearing.

### A name that travelled without its conditions

Appliances can also be carried somewhere they were never built for, and queueing has a famous case. In 1999 Adrian Bagust, Michael Place and John Posnett simulated one hypothetical English hospital with a 200-bed pool for emergency admissions and reported that “Risks are discernible when average bed occupancy rates exceed about 85%”.[^31] Their model found that the size of the pool mattered, so they never claimed one number for every ward. The number travelled anyway. Christopher Bain and colleagues documented in 2010 how Australian emergency-medicine bodies turned it into a general target, with a 2004 position paper attributing it to Erlang. One safe occupancy for every situation, they wrote, is “a simplistic interpretation” that “no professional queueing theorist would support”.[^32] The debate is live and [contested](https://monkey-got-thumbs.com/glossary/#contested), though both sides agree that hospitals need slack.

Erlang’s name ended up on a rule Erlang never wrote, minus the conditions that made the original result true. The ministry letter that Helen Marsh, Port Hallam’s chief executive, passes on in Chapter 2 carries the same 85% for the hospital’s beds, alongside the 95% for its clinicians. Together they are an [imposed ruleset](https://monkey-got-thumbs.com/glossary/#imposed-ruleset), which Chapter 1 defines as [rules imposed from outside, unexplained or unchangeable](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#constraint-three-imposed-rules). Chapter 9 rebuilds the bed calculation and shows that [safe occupancy depends on size](https://monkey-got-thumbs.com/chapters/9-explorables/#the-eighty-five-percent-rule).

The architect Christopher Alexander saw the same thing happen to his own appliance. His *A Pattern Language* packaged architectural knowledge into numbered patterns that non-architects could use, and programmers adopted the format with enthusiasm. Invited to speak to them in 1996, he said they had taken the pattern form as a communication tool and shown little sign of its moral and generative side, the question of whether a thing makes life better: “I haven’t seen very much evidence of those two things in software pattern theory.”[^33] The form travelled. The purpose stayed behind.

On Wednesday afternoon you show Dr Ellery the car park leaflet at the sign-off desk. They read the box twice. “So I’m a telephone exchange.”

“One operator,” you say.

“That explains my Wednesdays.” They hand it back. “Does it know some sign-offs take three hours because a family needs to talk it through?”

“It knows they vary.”

“Does it know which wait matters most? Bed 12 has waited longest. Bed 3’s daughter is driving four hours to collect her and can only come today.” Ellery rubs their eyes. “It’s a very good formula about something that isn’t quite my job.”

### Value stays subjective

Ellery’s question is the one no appliance answers. At 95% busy the calculator says the average wait before sign-off is 19 hours. It doesn’t say whether 19 hours is acceptable, or to whom. The ministry behind Helen’s letter wants scarce senior time fully used. Ruth wants beds for the patients in the corridor. Ellery wants to do each sign-off properly. Mrs Halloran wants to go home. The formula prices the trade-off identically for all of them, and that is its value: everyone who uses it gets the same 19 hours. It doesn’t choose between them, and it shouldn’t.

This is the point I most want to keep in view. AI will make us powerful. It already makes me a Rust programmer, after the fact. But we will still have our own interests, and an appliance, however good, serves whoever is holding it. Chapter 6 takes up power without shared interests in its section on why [value stays subjective](https://monkey-got-thumbs.com/chapters/6-who-lives-where/#value-stays-subjective). The sign-off desk will keep running into it until the hospital board sits down in Chapter 10.

## Agents use appliances too

Agents use appliances too, and that may be the clearest evidence that appliances really carry expertise. Language models fix Rust code by reading the compiler’s error messages, write better code when a type checker constrains what they can produce, and are scored by test suites that programmers wrote for each other. An appliance works for an [agent](https://monkey-got-thumbs.com/glossary/#agent) exactly as far as it worked for people, and no further. Port Hallam’s agents, which draft discharge summaries and flag patients as ready, are in the same position as everyone else in this chapter: experts after the fact, as good as the appliances they’re given.

### Compilers that teach machines

In 2023 a team at Microsoft Research built RustAssistant, which takes the errors from a failed Rust build, hands them to a large language model, asks for a fix, and repeats until the code compiles. On real compilation errors drawn from popular open-source Rust projects it reached a “peak accuracy of roughly 74%”.[^34] It is a preprint, with 2023 models and a benchmark its authors built, so the figure is [contested](https://monkey-got-thumbs.com/glossary/#contested). The chain behind it is the interesting part. The error messages that Rust’s volunteers rewrote in 2016 to help confused humans became, seven years later, the feedback that let a machine repair code. That connection is this book’s inference from the two sources; neither makes the claim. An appliance built for one kind of user turned out to serve another kind, because the expertise was in the appliance and not in the user.

Type checkers do something similar. Niels Mündler and colleagues reported in 2025 that constraining a language model so that it can only produce well-typed code “reduces compilation errors by more than half” on standard programming benchmarks and “significantly increases functional correctness”.[^35] It is a single study, and contested for that reason, but its direction matches the rest of this chapter. The type checker is someone’s legwork done once, and a model gets it for free in the middle of writing a line.

### Structure beat intelligence

Anthropic’s December 2024 guide for people building agents says coding suits them because “Code solutions are verifiable through automated tests”.[^36] It tells a small story. While building an agent for a software benchmark, the authors found the model kept making mistakes with relative file paths once it had moved out of the project’s root folder. The fix wasn’t a smarter model. It was a tool that only accepted absolute paths, so the mistake became impossible. They called it *poka-yoke*, the Japanese manufacturing term for mistake-proofing. The guide is practitioner advice rather than a controlled study, and the story is one case, but the shape is the same as Toyoda’s loom: put the expert’s caution into the equipment, and every user, human or machine, inherits it. The equipment an agent works inside is its [harness](https://monkey-got-thumbs.com/glossary/#harness), and Chapter 1 describes [how harnesses hold agents while verification becomes the hard part](https://monkey-got-thumbs.com/chapters/1-the-amplifier/#agents-and-harnesses).

The benchmark itself is an appliance. SWE-bench, published in 2023, asks a model to resolve 2,294 real issues from 12 popular Python projects, and judges each attempt by the project’s own tests. At launch the best model solved “a mere 1.96%”.[^37] The yardstick could exist only because open-source programmers had spent years writing tests for one another. Their legwork, done for human collaborators, became the measure of machines.

### Only as far as the tests go

A test suite makes an agent an expert after the fact in whatever the tests check. It can’t do more than that, and a careful study shows how big the remainder can be.

---

**Bet 4.3**

In 2025 the research group METR ran an AI agent on 18 real issues from two mature open-source projects. Its fixes passed the projects’ own tests in about 38% of runs. When reviewers then checked the fixes against the maintainers’ full standards, how many could have been merged as they were?

“Merged” means accepted into the project without further changes.

- Most of the ones that passed the tests
- About one in ten
- None (the answer)

**What happened:**

None. METR reported that the agent’s fixes passed the tests in about 38% of runs, but on manual review “none of them are mergeable as-is”. Every reviewed fix had at least three of five kinds of problem: core functionality, test coverage, documentation, formatting and type hints, and other quality issues. Fixing them would have taken an estimated 42 minutes on average, or 26 minutes for the fixes that had passed the tests. METR’s conclusion: “algorithmic scoring based on unit tests overestimates model capabilities”.[^38]

The study is small, used a basic setup and two projects with high standards, and METR says so, so treat it as [contested](https://monkey-got-thumbs.com/glossary/#contested). Its point stands anyway. The tests encoded part of what the maintainers knew. The rest, how they document, what coverage they expect, what good code looks like in their project, was [common knowledge](https://monkey-got-thumbs.com/glossary/#common-knowledge) among the maintainers that nobody had written into the appliance. The agent was an expert after the fact in the tests and nothing else.

---

The remainder is where people still have to check. Chapter 10 asks how to make that checking cheap enough to happen, and finds that [explanations help only when they make checking cheap](https://monkey-got-thumbs.com/chapters/10-did-it-land/#checking-made-cheap). For the sign-off desk the lesson is direct. The agents on Ward 7 can flag a patient as ready in minutes, but the flag carries only what someone built into it. Dr Ellery’s sign-off is the part nobody has turned into an appliance yet, and perhaps nobody should.

“Did you derive it?” you ask Hora on Wednesday night, looking at the calculator. “Erlang C.”

“No. I was given it, the way you were. I can check it, though. With one signer it has to reduce to ρ/(1 − ρ), and it does. With many signers and little traffic the wait has to vanish, and it does. As each signer approaches 100% busy the wait has to grow without limit, and it does.” A pause. “Checking isn’t understanding. But it’s the part I can do every time, and it gives the same result whoever runs it. The agents on Ward 7 would get the same answers you do, if anyone gave them the formula.”

Hora’s last point is the one this book keeps returning to. A formula, a compiler or a test suite gives the same answer to a human and an agent who put in the same inputs. That is what makes it usable as shared ground between them, the property the book calls [structural salience](https://monkey-got-thumbs.com/glossary/#structural-salience). It is why Chapter 3 argues that [structure is the only common knowledge that scales to agents](https://monkey-got-thumbs.com/chapters/3-gravity/#structure-for-agents), and why Chapter 9 lets [agents push on the same model and get the same outcome](https://monkey-got-thumbs.com/chapters/9-explorables/#agents-can-explore-too).

*The café by the main entrance · 4:30 p.m. · Week 3, Thursday*

## Nineteen hours

The café by the main entrance is emptying for the evening. Somebody is stacking chairs at the far end, and the milk steamer gives one last shriek and goes quiet. Arthur has his coat on the back of his chair and a cup of tea he hasn’t touched. His book of tables is back in the inside pocket of his jacket, where you suspect it has lived for sixty years. The car park leaflet lies between you, box upwards.

You open the laptop. Hora is propped against the sugar bowl.

“Numbers,” Arthur says.

“From the sign-off log, last fortnight,” Hora says. “Patients became ready at about 0.8 an hour. Sign-offs averaged an hour, near enough. The shortest took twenty minutes and the longest just over three hours. This week, with the agents flagging more patients as ready, it’s nearer 0.9 an hour.”

“Pencil first,” Arthur says, and takes out the propelling pencil. “Never trust a number you haven’t seen done by hand.” He writes *0.8 / 0.2* under the box and then, without needing to, *= 4*. “Four hours. On average, before your doctor so much as opens the file.”

You type the same numbers into the calculator you built on Tuesday night. One signer, 0.8 an hour, one hour each. *Average wait before sign-off: 4.0 h.*

Arthur leans over to look and is plainly pleased. “There. Same answer from a pencil and a computer. That’s how you know it’s an appliance and not an opinion.”

“Now this week,” you say.

“Point nine over point one.” The pencil moves. “Nine.” He taps it twice. “Notice that. Ten points busier and the wait has more than doubled. Nobody believes that until they’ve seen it on their own exchange.”

On the screen: *9.0 h. Chance of waiting over 8 hours: 40%. Patients waiting, on average: 8.1.* You picture the column on the ward board, eight lines long on an ordinary afternoon, and Ruth’s eyes going to the bottom of it without counting.

“There’s a letter,” you say. “From the ministry, through the chief executive. It says senior clinicians’ time should be 95% productively utilised.”

Arthur puts the pencil down. He doesn’t write this one. “Point nine five over point oh five,” he says. “Nineteen.”

You type it anyway. *19.0 h.* Underneath: *Chance of waiting over 8 hours: 64%.* Hora adds, without being asked, “About one patient in twelve would wait more than two days.”

You think of Bed 12, Mrs Halloran, whose name has been at the top of the column all week. At 95%, a patient whose name goes up at nine in the morning is, on average, still waiting for someone to open their draft at four the next morning. On a 95% desk that would be the ordinary wait, for her and for everyone below her on the board.

“Who’s Bed 12?” Arthur asks. You haven’t said it out loud, but you have been staring at the photo of the board on your phone.

“Mrs Halloran.”

He nods slowly. “Nineteen is the average,” he says. “Some will be seen in an hour. Some will wait days. The letter isn’t asking for a busy desk. It’s asking for the steep part of the curve.” He turns the leaflet towards you. “Two positions?”

You set the signers to two, each at 95%. *9.3 h.*

“Half,” Arthur says. “That’s what we’d have done. Opened another position.”

“There’s only one Dr Ellery.”

“There was only one of me on a Sunday night at Harbour Road, for eleven years.” He doesn’t say what that proves, and you don’t ask.

The door from the main corridor swings open and Priya Nair comes through it at the speed she does everything, laptop under one arm and a lanyard full of keys. She’s the bed manager; you’ve learned in three weeks that she can tell you the occupancy of every ward from memory, to the bed, and that she’s been dreading the next meeting of the hospital board since before you arrived.

“There you are. I need two paragraphs from you on sign-off delays for the board papers by Monday.” She sees the screen and stops. “What’s that?”

“Erlang,” says Arthur.

Priya looks at him, then at the screen, then at the box on the leaflet, the fraction inside the fraction, the exclamation mark, the sigma. “Is this for the board?”

“Which board?” Arthur asks.

“The one with chairs.” She pulls one out and sits on the edge of it, which for Priya counts as staying. “I’ve written board papers for six years. They read one number per paper, if you’re lucky, in the time it takes them to sit down. The board won’t read formulas. And the number they’ll read is the one in the letter. Ninety-five.”

“Ninety-five is the problem,” you say. “That’s the nineteen hours.”

“I believe you. I’m telling you they won’t.” She scrolls the calculator with one finger, quickly, the way she scrolls everything. “Also, your patients don’t become ready at random. The round finishes at half eleven and half the ward goes ready at once. Then nothing all afternoon.”

“Then the real waits are longer than these,” Hora says. “Bunched arrivals add variability. Kingman’s formula says the wait grows in proportion.”

“Kingman,” Arthur says, with the satisfaction of a man meeting an old colleague.

“Who’s Kingman?” Priya asks.

“A mathematician who said the telephone engineers had his formula first,” Arthur says.

“Great,” she says. “Another formula.” She stands up. “So which number do I give them? Four hours, nineteen, or something worse that nobody can write down?”

Nobody answers straight away. The chair-stacker has reached your end of the café and is waiting politely.

Arthur stands and shrugs on his coat. “When I was an apprentice,” he says, “nobody asked the board to read Erlang. They asked the engineers.”

“And now?” Priya says.

Arthur looks at you, and then at the phone against the sugar bowl, and doesn’t answer. He picks up his untouched tea, considers it, and puts it down again. “Tuesday,” he says to you. “Bring me the arrivals hour by hour. Not the average. Every hour.” Then he’s gone through the doors, which open a beat late for him too.

Priya follows, already typing. “Two paragraphs,” she calls back. “Monday.”

You sit with the leaflet. Nineteen hours, to one decimal place, and anyone who puts in the same numbers will get the same nineteen: Arthur with his pencil, you with your spreadsheet, Hora, the agents on Ward 7. The number isn’t in doubt. What’s in doubt is everything around it.

“Hora,” you say. “Is Priya right?”

“About which part?”

“Either.”

“Yes. Both parts. So is Arthur, and so is the formula.” A pause, the kind it leaves before saying something it can’t yet back up. “I don’t know yet how all of them fit together.”

## Notes

[^1]: Alfred North Whitehead, *An Introduction to Mathematics*, Williams & Norgate, London, 1911, ch. 5, “The Symbolism of Mathematics”, pp. 45–46 in the Project Gutenberg scan, which spells it “Civilization”. [www.gutenberg.org/ebooks/41568](https://www.gutenberg.org/ebooks/41568).

[^2]: Donald A. Norman, *The Design of Everyday Things*, revised edition, Basic Books, 2013, ch. 3, “Knowledge in the Head and in the World”. [jnd.org/the-design-of-everyday-things-revised-…](https://jnd.org/the-design-of-everyday-things-revised-and-expanded/). Reported from the author’s site and course summaries; the book was not reread for this chapter.

[^3]: F. A. Hayek, *“The Use of Knowledge in Society”*, *American Economic Review* 35(4), 1945, pp. 519–530. [www.econlib.org/library/Essays/hykKnw.html](https://www.econlib.org/library/Essays/hykKnw.html). Hayek quotes Whitehead’s sentence in the essay.

[^4]: Toyota Motor Corporation, *“Toyota Production System”*, company website, read 2026. [global.toyota/en/company/vision-and-philosophy…](https://global.toyota/en/company/vision-and-philosophy/production-system/). See also Jeffrey Liker, *The Toyota Way*, McGraw-Hill, 2004, reported, not read for this book.

[^5]: C. Thi Nguyen, *“Trust as an Unquestioning Attitude”*, in Tamar Szabó Gendler, John Hawthorne and Julianne Chung (eds), *Oxford Studies in Epistemology* vol. 7, Oxford University Press, 2022, pp. 214–244. [philarchive.org/rec/NGUTAA](https://philarchive.org/rec/NGUTAA). Contested: a recent, much-discussed proposal. Reported via the abstract and quoted excerpts; the full paper was not read for this book.

[^6]: Grace Hopper, interviewed by Angeline Pantages, *Oral History of Captain Grace Hopper*, December 1980, Computer History Museum, reference X5142.2009: the library, copying and adding, A-0 and Holberton early in the transcript; “not genius”, “five to 10 years” and “doing anything over again” later. [archive.computerhistory.org/resources/text/Ora…](https://archive.computerhistory.org/resources/text/Oral_History/Hopper_Grace/102702026.05.01.pdf). The EDSAC textbook she mentions is Maurice Wilkes, David Wheeler and Stanley Gill, *The Preparation of Programs for an Electronic Digital Computer*, 1951. The line “I had a running compiler and nobody would touch it” does not appear in this interview and no source for it was found: hearsay.

[^7]: Ray Kurzweil, *“The last 6 decades of AI, and what comes next”*, TED2024, April 2024, transcript. [www.ted.com/talks/ray_kurzweil_the_last_6_deca…](https://www.ted.com/talks/ray_kurzweil_the_last_6_decades_of_ai_and_what_comes_next/transcript). That he said it is established; as biology it is contested (note 8).

[^8]: M. Mannu and E. B. Ottoni, *“The enhanced tool-kit of two groups of wild bearded capuchin monkeys in the Caatinga: tool making, associative use, and secondary tools”*, *American Journal of Primatology* 71(3), 2009, pp. 242–251, as cited in *“Tool use by animals”*, Wikipedia. [en.wikipedia.org/wiki/Tool_use_by_animals](https://en.wikipedia.org/wiki/Tool_use_by_animals). Reported via the encyclopedia’s summary; the original paper was not read. Contested: how far these observations count as “tools to make tools” in Kurzweil’s sense is arguable.

[^9]: Joseph Henrich, *The Secret of Our Success*, Princeton University Press, 2015; and Henrich, *lecture slides, London School of Economics, 22 June 2016*. [www.lse.ac.uk/Events/Events-Assets/PDF/2016/20…](https://www.lse.ac.uk/Events/Events-Assets/PDF/2016/20160622-Joseph-Henrich-PPT.pdf). Reported: the slides and reviews were read, not the book. Contested: the claims about population size are disputed; the central claim about cumulative culture is mainstream.

[^10]: John Backus, *“The History of FORTRAN I, II, and III”*, ACM SIGPLAN History of Programming Languages conference, 1978, *SIGPLAN Notices* 13(8). [www.softwarepreservation.org/projects/FORTRAN…](https://www.softwarepreservation.org/projects/FORTRAN/paper/p165-backus.pdf). The unlabelled deck, the missing comma and the date are in Backus’s section on distribution; he credits Herbert Bright’s own account in *Computers and Automation*, 1971, not read for this book.

[^11]: Victoria and Albert Museum, collection record O1269559, *“The Toaster Project”*, Thomas Thwaites, 2009. [collections.vam.ac.uk/item/O1269559/the-toaste…](https://collections.vam.ac.uk/item/O1269559/the-toaster-project-the-toaster-project-thwaites-thomas). Book: Thomas Thwaites, *The Toaster Project: Or a Heroic Attempt to Build a Simple Electric Appliance from Scratch*, Princeton Architectural Press, 2011, reported, not read. The often-repeated parts count, mileage and what happened at the plug socket were not confirmed and are left out. The ratio, £1,187.54 ÷ £3.94 ≈ 301, is computed here.

[^12]: Leonard E. Read, *“I, Pencil: My Family Tree as told to Leonard E. Read”*, *The Freeman*, December 1958. [fee.org/resources/i-pencil/](https://fee.org/resources/i-pencil/).

[^13]: Matt Ridley, *“When ideas have sex”*, TEDGlobal, July 2010, transcript. [www.ted.com/talks/matt_ridley_when_ideas_have_…](https://www.ted.com/talks/matt_ridley_when_ideas_have_sex/transcript). Ridley credits Read’s pencil; his wider optimism is contested.

[^14]: Chris Olah and Shan Carter, *“Research Debt”*, *Distill*, 22 March 2017. [distill.pub/2017/research-debt/](https://distill.pub/2017/research-debt/). An argument, not an empirical study.

[^15]: Vannevar Bush, *“As We May Think”*, *The Atlantic Monthly*, July 1945. [theatlantic.com/magazine/archive/1945/07/as-we…](https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/); text read from the MIT copy, [web.mit.edu/STS.035/www/PDFs/think.pdf](https://web.mit.edu/STS.035/www/PDFs/think.pdf).

[^16]: Rust project blog, *“Shape of errors to come”*, 10 August 2016, byline Sophia June Turner as the blog now shows it. [blog.rust-lang.org/2016/08/10/Shape-of-errors-…](https://blog.rust-lang.org/2016/08/10/Shape-of-errors-to-come/).

[^17]: Evan Czaplicki, *“Compiler Errors for Humans: Rethinking the terminal UX in Elm 0.15.1”*, elm-lang.org, 30 June 2015. [elm-lang.org/news/compiler-errors-for-humans](https://elm-lang.org/news/compiler-errors-for-humans). A design account, not a user study.

[^18]: Daniel Kahneman and Gary Klein, *“Conditions for intuitive expertise: A failure to disagree”*, *American Psychologist* 64(6), 2009, pp. 515–526, doi:10.1037/a0016755. [doi.org/10.1037/a0016755](https://doi.org/10.1037/a0016755). Applying it to compilers is this book’s inference. The clicking safe is from Herbert A. Simon, *“The Architecture of Complexity”*, *Proceedings of the American Philosophical Society* 106(6), 1962, pp. 467–482, at p. 472.

[^19]: Jeff Vander Stoep and Alex Rebert, *“Eliminating Memory Safety Vulnerabilities at the Source”*, Google Security Blog, 25 September 2024. [security.googleblog.com/2024/09/eliminating-me…](https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html). Google’s own data, widely cited, not independently audited; the 2024 figures run to the September security bulletin.

[^20]: *“Charles F. Kettering”*, Wikipedia, citing Bernstein (1996) and Leland and Millbrook (1996). [en.wikipedia.org/wiki/Charles_F._Kettering](https://en.wikipedia.org/wiki/Charles_F._Kettering). Reported: an encyclopedia summary; the original sources were not read. The Byron Carter story is tagged “citation needed” and “dubious” there: hearsay.

[^21]: Fabrizio Dell’Acqua, Charles Ayoubi, Hila Lifshitz, Raffaella Sadun, Ethan Mollick, Lilach Mollick, Yi Han, Jeff Goldman, Hari Nair, Stewart Taub and Karim R. Lakhani, *“The Cybernetic Teammate: A Field Experiment on Generative AI Reshaping Teamwork and Expertise”*, NBER Working Paper 33641, April 2025. [www.nber.org/papers/w33641](https://www.nber.org/papers/w33641). Contested: one firm, one-day tasks, not yet peer reviewed. In standard-deviation units, teams without AI beat individuals without AI by 0.24, individuals with AI by 0.37, and teams with AI by 0.39.

[^22]: *“Agner Krarup Erlang”*, MacTutor History of Mathematics, University of St Andrews. [mathshistory.st-andrews.ac.uk/Biographies/Erla…](https://mathshistory.st-andrews.ac.uk/Biographies/Erlang/); and *“Agner Krarup Erlang (1878 to 1929)”*, *Plus* magazine, University of Cambridge, May 1997. [plus.maths.org/content/node/2154](https://plus.maths.org/content/node/2154). Both draw on E. Brockmeyer, H. L. Halstrøm and A. Jensen, *The Life and Works of A. K. Erlang*, 1948, not read. Erlang’s papers: *“The theory of probabilities and telephone conversations”*, 1909, and *“Solution of some problems in the theory of probabilities of significance in automatic telephone exchanges”*, *Elektroteknikeren* 13, 1917, both reported. Reported via two secondary biographies that agree; the ladder quotation is from *Plus*, the upside-down reading from MacTutor.

[^23]: Lawrence Brown, Noah Gans, Avishai Mandelbaum, Anat Sakov, Haipeng Shen, Sergey Zeltyn and Linda Zhao, *“Statistical Analysis of a Telephone Call Center: A Queueing-Science Perspective”*, *Journal of the American Statistical Association* 100(469), 2005, pp. 36–50, doi:10.1198/016214504000001808. [faculty.wharton.upenn.edu/wp-content/uploads/2…](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Brown-etal-CCdata.pdf). Data from one Israeli bank’s call centre in 1999.

[^24]: John D. C. Little, *“A Proof for the Queuing Formula: L = λW”*, *Operations Research* 9(3), 1961, pp. 383–387; and Little, *“Little’s Law as Viewed on Its 50th Anniversary”*, *Operations Research* 59(3), 2011, pp. 536–549, section 5, “A Note of Personal History”. [people.cs.umass.edu/~emery/classes/cmpsci691st…](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf). The 1961 paper is known through the 2011 retrospective, which was read in full.

[^25]: MIT News, *“Institute Professor Emeritus John Little dies”*, October 2024. [news.mit.edu/2024/institute-professor-emeritus…](https://news.mit.edu/2024/institute-professor-emeritus-john-little-dies-1009); and INFORMS, In Memoriam, 2024. [pubsonline.informs.org/do/10.1287/orms.2024.03…](https://pubsonline.informs.org/do/10.1287/orms.2024.03.20n/full/). Reported via search summaries of the obituaries; the originals were not read for this book.

[^26]: Ana Isabel Mendes and Martin Raussen, *“Interview with Sir John Kingman”*, *European Mathematical Society Magazine* 138, 2025, pp. 13–22. [ems.press/journals/mag/articles/14299468](https://ems.press/journals/mag/articles/14299468).

[^27]: J. F. C. Kingman, *“The single server queue in heavy traffic”*, *Proceedings of the Cambridge Philosophical Society* 57(4), 1961, pp. 902–904, doi:10.1017/S0305004100036094. [doi.org/10.1017/S0305004100036094](https://doi.org/10.1017/S0305004100036094). Not re-checked: the paper is paywalled and its wording is paraphrased here. The modern form with coefficients of variation is from Wallace J. Hopp and Mark L. Spearman, *Factory Physics*, 3rd edition, Waveland, 2011, reported via Wikipedia’s “Kingman’s formula”.

[^28]: The Erlang C formula and the single-server result are standard; see Leonard Kleinrock, *Queueing Systems, Volume 1: Theory*, Wiley, 1975 (reported). Every number in this section, the figure and the bet was computed for this book from the formulas shown, and checked against a simulation of two million patients repeated five times: for two signers at 95% the simulation averaged 9.21 hours against the formula’s 9.26, and for one signer at 95%, 18.9 against 19.0. The research for this book separately checked the single-server values 4, 9 and 19 by simulation.

[^29]: Zheng Gao, Christian Bird and Earl T. Barr, *“To Type or Not to Type: Quantifying Detectable Bugs in JavaScript”*, International Conference on Software Engineering (ICSE), 2017. [earlbarr.com/publications/typestudy.pdf](https://earlbarr.com/publications/typestudy.pdf). The 95% confidence interval for the 15% is 11.5% to 18.5%; one language and one corpus, a conservative lower bound.

[^30]: Henrich, LSE slides (note 9); National Museum of Australia, *“Defining moments: Burke and Wills”*. [nma.gov.au/defining-moments/resources/burke-an…](https://nma.gov.au/defining-moments/resources/burke-and-wills); and *Burke & Wills Web*, archive of expedition records, ch. 15. [www.burkeandwills.net.au/Brief_History/Chapter…](https://www.burkeandwills.net.au/Brief_History/Chapter_15.htm). Reported: Henrich’s slides were read directly, the museum and archive pages through search summaries. Contested: how much thiaminase, against plain starvation, explains the deaths.

[^31]: Adrian Bagust, Michael Place and John W. Posnett, *“Dynamics of bed use in accommodating emergency admissions: stochastic simulation model”*, *BMJ* 319, 17 July 1999, pp. 155–158. [pmc.ncbi.nlm.nih.gov/articles/PMC28163](https://pmc.ncbi.nlm.nih.gov/articles/PMC28163).

[^32]: Christopher A. Bain, Peter G. Taylor, Geoff McDonnell and Andrew Georgiou, *“Myths of ideal hospital occupancy”*, *Medical Journal of Australia* 192(1), 2010, pp. 42–43. [www.mja.com.au/journal/2010/192/1/myths-ideal-…](https://www.mja.com.au/journal/2010/192/1/myths-ideal-hospital-occupancy). Contested: see the reply letters by Mountain, Fatovich and McCarthy, and Bain’s response, *MJA* 193(5), 2010.

[^33]: Christopher Alexander, *“The Origins of Pattern Theory, the Future of the Theory, and the Generation of a Living World”*, keynote at OOPSLA, San Jose, 1996, printed in *IEEE Software*, September/October 1999. [www.patternlanguage.com/archive/ieee.html](https://www.patternlanguage.com/archive/ieee.html). Read through the author-hosted transcript, via summary and quoted lines. The book is Christopher Alexander, Sara Ishikawa, Murray Silverstein and others, *A Pattern Language*, Oxford University Press, 1977, reported.

[^34]: Pantazis Deligiannis, Akash Lal, Nikita Mehrotra and Aseem Rastogi, *“Fixing Rust Compilation Errors using LLMs”*, arXiv:2308.05177, August 2023. [arxiv.org/abs/2308.05177](https://arxiv.org/abs/2308.05177). Abstract read. Contested: a preprint, 2023 models, a benchmark built by the authors.

[^35]: Niels Mündler, Jingxuan He, Hao Wang, Koushik Sen, Dawn Song and Martin Vechev, *“Type-Constrained Code Generation with Language Models”*, arXiv:2504.09246, April 2025 (PLDI 2025). [arxiv.org/abs/2504.09246](https://arxiv.org/abs/2504.09246). Abstract read. Contested: a single study on benchmark tasks.

[^36]: Erik Schluntz and Barry Zhang, *“Building effective agents”*, Anthropic, 19 December 2024. [www.anthropic.com/engineering/building-effecti…](https://www.anthropic.com/engineering/building-effective-agents). Practitioner guidance, not a controlled study.

[^37]: Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press and Karthik Narasimhan, *“SWE-bench: Can Language Models Resolve Real-World GitHub Issues?”*, arXiv:2310.06770, October 2023 (ICLR 2024). [arxiv.org/abs/2310.06770](https://arxiv.org/abs/2310.06770).

[^38]: METR, *“Research update: Towards reconciling slowdown with time horizons”*, 13 August 2025. [metr.org/blog/2025-08-12-research-update-towar…](https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/). The agent used Claude 3.7 Sonnet. Contested: a small sample, a basic scaffold and two repositories with high standards, as METR says.
