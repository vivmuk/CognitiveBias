// Chapters 21–30.
module.exports = [
{
    id: 21, category: "decision", title: "The Paradox of Choice", subtitle: "When more is less",
    summary: "Beyond a certain point, more options make us decide worse, enjoy our choice less and sometimes not choose at all.",
    explanation: "Choice is good in moderation. But every extra option adds comparison effort, raises our expectations and multiplies the alternatives we can regret. Faced with too many, we freeze, default to something arbitrary, or decide and then wonder whether one of the others would have been better.",
    example: "In a well-known study by Sheena Iyengar and Mark Lepper (2000), a supermarket tasting table with 24 jams attracted more visitors, but only about 3% bought; with 6 jams, about 30% did. Later meta-analyses show the effect varies a lot by context, but it is strongest when options are hard to compare.",
    detect: "Notice when you keep researching without converging, or when you feel worse about a choice the more alternatives you saw.",
    counter: [
        "Define your must-have criteria before looking at options.",
        "Aim for ‘good enough’ (satisficing) rather than the best possible.",
        "Limit the set: shortlist three, then decide."
    ],
    insight: "Barry Schwartz distinguishes ‘maximisers’, who seek the best option, from ‘satisficers’, who accept good enough; maximisers often achieve objectively better outcomes but report lower satisfaction.",
    quiz: [
        { q: "In the jam study, what happened at the table with 24 jams compared with 6?",
          options: ["Fewer visitors and fewer purchases", "More visitors but a far smaller share of them bought", "The same number of purchases", "More purchases of expensive jams"], answer: 1,
          why: "The large display attracted attention but deterred decisions — about 3% versus 30% conversion." },
        { q: "A company offers employees 60 retirement funds instead of 10. What effect would choice-overload research predict?",
          options: ["Higher participation and better diversification", "Lower participation and more people sticking with defaults or not enrolling", "No change", "More people picking the riskiest fund"], answer: 1,
          why: "Studies of retirement plans found participation fell as the number of funds rose; complexity deters action." },
        { q: "Which strategy best protects against the paradox of choice when buying a laptop?",
          options: ["Read every review available", "Set three must-have criteria and buy the first model that meets them", "Wait for next year’s models", "Ask ten friends"], answer: 1,
          why: "Satisficing with predefined criteria cuts comparison costs and later regret." }
    ],
    probes: ["Am I a maximiser or a satisficer?", "Where should my product offer fewer options?", "What do meta-analyses say about choice overload?"]
},
{
    id: 22, category: "social", title: "Liking Bias", subtitle: "We buy from people we like",
    summary: "The more we like someone, the more inclined we are to agree with them, buy from them or help them — and liking is easy to manufacture.",
    explanation: "We like people who are attractive, similar to us, and who like us. Salespeople, politicians and marketers exploit all three: mirroring our body language, finding shared interests and paying compliments. The liking then spills over onto the product or proposal, which deserves to be judged on its own merits.",
    example: "Joe Girard, listed by Guinness as the world’s greatest car salesman, reportedly sent every customer a monthly card that simply said “I like you.” Tupperware parties work because the seller is a friend, and refusing feels like rejecting her.",
    detect: "Ask whether you would accept the same offer from someone you found neutral or slightly unpleasant.",
    counter: [
        "Mentally separate the person from the deal.",
        "Imagine the offer was made by someone you don’t know.",
        "Notice compliments and sudden similarities, especially early in a sales conversation."
    ],
    insight: "Cialdini lists liking among his principles of influence. Research shows similarity — even trivial, such as sharing a birthday — increases compliance with requests.",
    quiz: [
        { q: "A salesperson discovers you both support the same football club and you end up paying more than planned. What happened?",
          options: ["Reciprocity", "Liking bias triggered by similarity", "Authority bias", "The anchor effect"], answer: 1,
          why: "Perceived similarity increases liking, and liking transfers to the person’s offer." },
        { q: "Why are ‘party plan’ sales (like Tupperware parties) so effective?",
          options: ["The products are cheaper", "The seller is a friend, so declining feels like a personal rejection", "Guests are wealthier", "There is no time pressure"], answer: 1,
          why: "The host’s friendship replaces evaluation of the product with social liking and obligation." },
        { q: "You are evaluating two job candidates; one is charming and shares your hobbies. What is the best guard against liking bias?",
          options: ["Trust your instinct", "Use a structured interview with pre-set criteria and scoring", "Ask the charming candidate more questions", "Hire both"], answer: 1,
          why: "Structured, criteria-based scoring limits the halo of personal rapport." }
    ],
    probes: ["Who do I trust mainly because I like them?", "How do sales teams manufacture liking?", "How do structured interviews counter liking bias?"]
},
{
    id: 23, category: "decision", title: "Endowment Effect", subtitle: "Why mine is worth more",
    summary: "We value things more once we own them — asking more to give something up than we would ever pay to get it.",
    explanation: "Ownership changes valuation. Selling feels like a loss, and losses loom larger than equivalent gains, so the minimum price at which we would sell exceeds what we would pay to buy. The effect makes us hold on to houses, shares, gadgets and even ideas longer than we should.",
    example: "In a classic experiment by Kahneman, Knetsch and Thaler (1990), students given a university coffee mug asked roughly twice as much to sell it as other students were willing to pay for an identical mug.",
    detect: "Ask: if I didn’t own this, how much would I pay for it today? If that number is far below what you’d accept to sell, the endowment effect is at work.",
    counter: [
        "Judge holdings as if you were buying them fresh.",
        "Get an outside valuation before selling a house or business.",
        "Beware of free trials and ‘try at home’ offers that create ownership feelings."
    ],
    insight: "The endowment effect is closely linked to loss aversion and status-quo bias. It even appears with very short ownership: a few minutes holding an object can raise its valuation.",
    quiz: [
        { q: "In the mug experiment, sellers’ asking prices compared with buyers’ offers were roughly…",
          options: ["The same", "Half as high", "Twice as high", "Ten times as high"], answer: 2,
          why: "Owners asked about twice what non-owners would pay for the identical mug." },
        { q: "Why do retailers offer generous ‘try it at home for 30 days’ return policies?",
          options: ["To comply with consumer law", "Because once customers own the product, they value it more and rarely return it", "To reduce shipping costs", "Because returned items can be resold at full price"], answer: 1,
          why: "Possession triggers the endowment effect; giving the item back starts to feel like a loss." },
        { q: "You inherited shares that you would never buy today at their current price. What does the endowment effect suggest?",
          options: ["Keep them because they were a gift", "Your attachment may be inflating their value; evaluate them as a fresh purchase", "Sell half to compromise", "Wait until they recover"], answer: 1,
          why: "The right question is whether you would buy them now. Ownership alone does not make them a good investment." }
    ],
    probes: ["What do I own that I wouldn’t buy today?", "How does the endowment effect affect house prices?", "How do free trials exploit ownership?"]
},
{
    id: 24, category: "probability", title: "Coincidence", subtitle: "The improbable is inevitable",
    summary: "Unlikely events feel meaningful, but with enough opportunities, something improbable is almost certain to happen to someone, somewhere.",
    explanation: "We are impressed by coincidences because we compute their probability from our own narrow perspective. But we live among billions of people and experience countless events daily, most of which we never notice. Given so many chances, ‘one in a million’ events happen constantly. What is improbable for a specific person at a specific time is almost certain across a population.",
    example: "In 1950, the church in Beatrice, Nebraska, exploded during the time of choir practice — yet all fifteen choir members happened to be late that evening, for unrelated reasons. It looks like providence, but among the many thousands of churches and evenings, some striking coincidences are statistically expected.",
    detect: "Ask how many similar events could have occurred, and how many people experienced nothing remarkable. The denominator is usually enormous and invisible.",
    counter: [
        "Estimate the number of opportunities for a coincidence to happen.",
        "Remember the many times you thought of someone who didn’t call.",
        "Don’t base decisions on ‘signs’; look for repeatable evidence."
    ],
    insight: "Statisticians Persi Diaconis and Frederick Mosteller called this the ‘law of truly large numbers’: with a large enough sample, any outrageous thing is likely to happen.",
    quiz: [
        { q: "In a room of 23 people, what is the probability that at least two share a birthday?",
          options: ["About 6%", "About 25%", "About 50%", "About 90%"], answer: 2,
          why: "The birthday paradox: with 23 people there are 253 pairs, giving about a 50% chance. Coincidences are more common than intuition suggests." },
        { q: "You think of an old friend and she calls the next minute. What is the most sensible interpretation?",
          options: ["Telepathy", "A coincidence made memorable because you forget the countless times you thought of people who didn’t call", "She sensed your thoughts", "It’s a sign to reconnect"], answer: 1,
          why: "We count the hits and ignore the misses; across thousands of thoughts and calls, such matches are expected." },
        { q: "What is the ‘law of truly large numbers’?",
          options: ["Large samples always produce averages", "With enough opportunities, extremely unlikely events become very likely to occur somewhere", "Big numbers are hard to understand", "Lotteries always pay out"], answer: 1,
          why: "Diaconis and Mosteller’s principle explains why astonishing coincidences are statistically routine." }
    ],
    probes: ["Which ‘signs’ have influenced my decisions?", "Explain the birthday paradox intuitively.", "How do fraudsters exploit coincidences?"]
},
{
    id: 25, category: "social", title: "Groupthink", subtitle: "When smart teams decide stupidly",
    summary: "Close-knit groups suppress doubts to preserve harmony and end up making decisions no individual member would have made alone.",
    explanation: "When a team values cohesion, members self-censor objections, assume silence means agreement and rally around a confident leader. The group develops an illusion of invulnerability and unanimity. Dissenting information is filtered out, and the group commits to a course its members privately doubted.",
    example: "In 1961, President Kennedy’s highly capable advisers approved the Bay of Pigs invasion despite obvious flaws. Several later admitted they had doubts but kept quiet. Irving Janis used the case to coin the term ‘groupthink’.",
    detect: "Notice when a meeting reaches agreement quickly, nobody raises risks, and anyone who does is seen as not being a team player.",
    counter: [
        "Have members write down their views before discussion.",
        "Appoint a rotating devil’s advocate — or a ‘red team’.",
        "Leaders should speak last and actively ask for dissent."
    ],
    insight: "Janis’s analysis of fiascos found common symptoms: illusions of invulnerability and unanimity, self-censorship and ‘mindguards’ who shield the leader from contrary information. Kennedy later restructured decision-making for the Cuban Missile Crisis.",
    quiz: [
        { q: "Which symptom did Irving Janis identify as typical of groupthink?",
          options: ["Members argue loudly", "An illusion of unanimity, with members interpreting silence as agreement", "Decisions take too long", "Leaders delegate too much"], answer: 1,
          why: "Silence is read as consent, so the group believes it is unanimous when it is not." },
        { q: "A CEO opens a strategy meeting by stating her preferred plan. What is the most likely effect?",
          options: ["Faster, better decisions", "Subordinates anchor on her view and suppress objections", "More creative alternatives", "No effect"], answer: 1,
          why: "A leader who speaks first sets a direction that makes dissent feel disloyal. Leaders should speak last." },
        { q: "Which technique most directly prevents groupthink?",
          options: ["Team-building retreats", "Collecting written, independent opinions before discussion", "Longer meetings", "Hiring people with similar backgrounds"], answer: 1,
          why: "Independent written views capture private doubts before social pressure can suppress them." }
    ],
    probes: ["Has my team shown signs of groupthink?", "How did Kennedy change the process after the Bay of Pigs?", "How do I run an effective red team?"]
},
{
    id: 26, category: "probability", title: "Neglect of Probability", subtitle: "Feeling the size, ignoring the odds",
    summary: "We respond to the size of a possible outcome and largely ignore how likely it is — which is why lottery jackpots and rare disasters move us so much.",
    explanation: "Magnitude is vivid; probability is abstract. A big jackpot excites us whether the odds are 1 in 10 million or 1 in 100 million. A frightening risk alarms us whether it is 1% or 0.01%. We also overpay to eliminate small risks entirely, preferring a reduction from 1% to 0% over a much larger reduction from 40% to 20%.",
    example: "In one experiment, people expecting an electric shock showed similar anxiety whether the chance of the shock was 50% or 5%: the prospect of the shock mattered, not its probability. Similarly, lottery sales soar when jackpots rise, even though the odds of winning do not improve.",
    detect: "Ask for the actual probability and write it next to the outcome. Would you feel the same if the probability were ten times smaller?",
    counter: [
        "Always quantify: how likely, not just how bad or how good.",
        "Compare risks using expected values where possible.",
        "Beware of ‘zero-risk’ offers that cost a lot for a tiny reduction."
    ],
    insight: "Rottenstreich and Hsee (2001) found that for emotionally vivid outcomes (a kiss, a shock), people’s willingness to pay was almost insensitive to probability. This ‘zero-risk bias’ leads to costly policies that eliminate small risks rather than reduce large ones.",
    quiz: [
        { q: "Which option would most people prefer, and which reduces more total risk? A: reduce risk A from 5% to 0%. B: reduce risk B from 30% to 20%.",
          options: ["People prefer A; A reduces more risk", "People prefer A; B reduces more risk", "People prefer B; B reduces more risk", "Both reduce the same risk"], answer: 1,
          why: "Zero-risk bias makes eliminating a small risk feel better, though B cuts twice as much risk (10 points versus 5)." },
        { q: "Why do lottery ticket sales rise sharply when the jackpot grows?",
          options: ["The odds of winning improve", "People respond to the size of the prize and neglect the probability", "More tickets make winning more likely", "Taxes fall"], answer: 1,
          why: "The odds stay astronomically low; only the magnitude changed — and magnitude is what we feel." },
        { q: "A city can spend its budget eliminating a rare industrial risk (1 in a million) or reducing road deaths by 10%. What question best counters probability neglect?",
          options: ["Which risk is scarier?", "Which option saves more expected lives per euro?", "Which risk was in the news?", "What did other cities do?"], answer: 1,
          why: "Expected-value comparison forces probability into the decision." }
    ],
    probes: ["Which tiny risks am I overpaying to avoid?", "How does zero-risk bias shape regulation?", "How can I make probabilities feel concrete?"]
},
{
    id: 27, category: "decision", title: "Scarcity Error", subtitle: "Rare feels valuable",
    summary: "When something is scarce, or about to become unavailable, we value it more and think less clearly about whether we actually want it.",
    explanation: "Scarcity signals value and threatens our freedom to choose, which provokes a reaction: we want what we might lose. ‘Only three left’, ‘limited edition’ and ‘offer ends tonight’ all exploit this. Psychologists call the underlying motive reactance — when options are restricted, we desire them more.",
    example: "In a study by Stephen Worchel and colleagues (1975), people rated identical cookies as more desirable when there were two in a jar than when there were ten — and more still when the jar had just been reduced from ten to two.",
    detect: "Ask whether you would want the item just as much if there were unlimited supply and no deadline.",
    counter: [
        "Judge products by their usefulness and price, not their rarity.",
        "Treat countdown timers and ‘only X left’ as sales tools, not information.",
        "Give yourself a cooling-off period of 24 hours for scarce ‘deals’."
    ],
    insight: "Reactance theory (Jack Brehm, 1966) explains that perceived threats to freedom increase motivation to regain it — which is why banned books and forbidden topics become more attractive.",
    quiz: [
        { q: "In Worchel’s cookie study, which cookies were rated most desirable?",
          options: ["Cookies from a full jar of ten", "Cookies from a jar of two that had always had two", "Cookies from a jar that had just gone from ten to two", "All were rated equally"], answer: 2,
          why: "Sudden scarcity had the strongest effect — the feeling of losing access amplifies desire." },
        { q: "A booking site displays “Only 1 room left at this price!” What is the most rational response?",
          options: ["Book immediately", "Treat it as a sales prompt and compare the room with alternatives as you normally would", "Assume the price will rise", "Book two rooms"], answer: 1,
          why: "Scarcity messages are designed to short-circuit comparison. The room is no better because it is scarce." },
        { q: "Which psychological concept explains why forbidden items become more attractive?",
          options: ["Reactance", "Anchoring", "Regression", "Social loafing"], answer: 0,
          why: "Reactance is the motivational response to restrictions on our freedom; it fuels the scarcity error." }
    ],
    probes: ["Which purchases did I make because of scarcity cues?", "How do limited editions create value?", "Explain reactance with examples."]
},
{
    id: 28, category: "probability", title: "Base-Rate Neglect", subtitle: "Ignoring how common things are",
    summary: "We judge probabilities by how well something matches a stereotype and ignore the underlying frequency — the base rate.",
    explanation: "Vivid, specific descriptions seduce us into ignoring dull statistics. A person who looks like a librarian is more likely to be a salesperson simply because there are vastly more salespeople. Doctors, investors and juries all make this error when they let individual details drown out how common or rare an outcome is in the first place.",
    example: "Dobelli describes Mark, a thin man with glasses who likes Mozart. Is he more likely to be a literature professor in Frankfurt or a truck driver? Most say professor — but there are only a handful of such professors and tens of thousands of truck drivers. Doctors learn the same lesson: “When you hear hoofbeats, think horses, not zebras.”",
    detect: "Before using a description, ask: how many people or cases are there in each category to begin with?",
    counter: [
        "Start every estimate from the base rate, then adjust for specific evidence.",
        "Translate percentages into natural frequencies (e.g. 10 out of 1,000).",
        "Ask what fraction of positive tests are true positives."
    ],
    insight: "Kahneman and Tversky’s ‘Tom W.’ and ‘engineer–lawyer’ studies showed that people largely ignored stated base rates when given a stereotypical description. Gerd Gigerenzer showed that natural frequencies make base rates far easier to use.",
    quiz: [
        { q: "A disease affects 1 in 1,000 people. A test catches 100% of cases but has a 5% false-positive rate. You test positive. Roughly what is the chance you have the disease?",
          options: ["95%", "50%", "About 2%", "5%"], answer: 2,
          why: "Of 1,000 people: 1 true positive and about 50 false positives. 1 out of 51 is about 2%. The low base rate dominates." },
        { q: "Steve is shy, tidy and loves detail. Is he more likely a librarian or a farmer (in a country with 20 times more farmers)?",
          options: ["Librarian, because the description fits", "Farmer, because farmers vastly outnumber librarians", "Equally likely", "Cannot be estimated"], answer: 1,
          why: "Even if the description fits librarians better, the base rate of farmers is so much higher that ‘farmer’ remains more probable." },
        { q: "Which reformulation helps people avoid base-rate neglect most?",
          options: ["Using more decimal places", "Expressing probabilities as natural frequencies, e.g. ‘10 out of 1,000 women’", "Adding more case details", "Using bigger fonts"], answer: 1,
          why: "Gigerenzer’s research shows natural frequencies make Bayesian reasoning much more intuitive." }
    ],
    probes: ["Where am I ignoring base rates in my decisions?", "Walk me through a medical test example.", "How do natural frequencies help?"]
},
{
    id: 29, category: "probability", title: "Gambler’s Fallacy", subtitle: "Chance has no memory",
    summary: "We believe that independent random events balance out in the short run — that after five reds, black is ‘due’.",
    explanation: "A roulette wheel, a coin or a lottery draw has no memory. Each spin is independent; the odds stay the same no matter what happened before. Yet we expect small samples to look like the long-run average, so we bet on reversals that chance does not owe us. The fallacy should not be confused with regression to the mean, which applies to outcomes mixing skill and luck, not to independent events.",
    example: "On 18 August 1913, at the Monte Carlo casino, the ball landed on black 26 times in a row. Gamblers lost millions betting on red, convinced that the streak must break soon.",
    detect: "Ask whether the events are truly independent. If they are, past outcomes carry no information about the next one.",
    counter: [
        "Identify whether events are independent or connected.",
        "Remember that ‘due’ is not a concept in independent chance processes.",
        "Use long-run statistics, not recent streaks, to set expectations."
    ],
    insight: "Research on judges, loan officers and baseball umpires (Chen, Moskowitz & Shue, 2016) found that decision-makers were less likely to repeat the same decision after several identical ones — a gambler’s fallacy applied to real cases.",
    quiz: [
        { q: "A fair coin has landed heads eight times in a row. What is the probability the next toss is tails?",
          options: ["Much higher than 50%", "Exactly 50%", "Lower than 50%, since heads is ‘hot’", "Impossible to tell"], answer: 1,
          why: "Each toss is independent. The coin has no memory of the streak." },
        { q: "Which situation is NOT an example of the gambler’s fallacy?",
          options: ["Betting on red after many blacks at roulette", "Expecting a top student’s unusually poor exam to be followed by a better one", "Believing a lottery number is due because it hasn’t come up for months", "Expecting a girl after four boys"], answer: 1,
          why: "Exam scores mix skill and luck, so a better score is likely through regression to the mean. The other events are independent." },
        { q: "Studies of asylum judges found that after approving several cases in a row, judges were…",
          options: ["More likely to approve the next one", "Less likely to approve the next one", "Unaffected", "More likely to postpone"], answer: 1,
          why: "Judges acted as if decisions should ‘balance out’, a gambler’s fallacy in a setting where each case should be independent." }
    ],
    probes: ["Where do I expect randomness to ‘balance out’?", "How is the gambler’s fallacy different from regression to the mean?", "Explain the Monte Carlo 1913 streak."]
},
{
    id: 30, category: "decision", title: "The Anchor", subtitle: "The first number wins",
    summary: "When estimating something uncertain, we latch on to the first number we encounter — even an obviously irrelevant one — and adjust too little from it.",
    explanation: "With no solid reference, the mind grabs whatever number is available and works outward from it. Asking prices, opening offers, ‘recommended retail prices’ and even random numbers shape our estimates. Experts are affected too: estate agents and judges have been shown to be anchored by arbitrary numbers.",
    example: "Dan Ariely asked students to write down the last two digits of their social security number, then bid on items like wine and keyboards. Students with high digits bid 60–120% more than those with low digits. In Tversky and Kahneman’s study, a spun wheel of fortune influenced estimates of the number of African countries in the UN.",
    detect: "Ask where the first number in the conversation came from, and whether you would have produced a similar estimate without it.",
    counter: [
        "Make your own estimate before seeing anyone else’s number.",
        "In negotiations, consider making the first offer — or explicitly reject an extreme anchor.",
        "Generate arguments for why the anchor might be wrong."
    ],
    insight: "Anchoring persists even when people are warned and when anchors are clearly random. Generating reasons why the anchor is inappropriate (‘consider the opposite’) is one of the few techniques that reliably weakens it.",
    quiz: [
        { q: "In Ariely’s study, what influenced how much students bid for wine and gadgets?",
          options: ["Their income", "The last two digits of their social security number", "The product’s brand", "How hungry they were"], answer: 1,
          why: "A random, irrelevant number anchored their valuations — students with high digits bid significantly more." },
        { q: "A seller lists a used car at €18,000, far above market value. What is the best negotiating response?",
          options: ["Counter at €16,000", "Ignore the anchor, state your own figure based on market data and explain why", "Split the difference", "Ask what their lowest price is"], answer: 1,
          why: "Countering near the anchor accepts its frame. Re-anchoring on objective data weakens its pull." },
        { q: "Which technique has been shown to reduce anchoring effects?",
          options: ["Being warned about anchoring", "Listing reasons why the anchor might be inappropriate", "Taking more time", "Using a calculator"], answer: 1,
          why: "‘Consider the opposite’ forces retrieval of information inconsistent with the anchor; warnings alone are largely ineffective." }
    ],
    probes: ["Which anchors shaped my last salary negotiation?", "Should I make the first offer?", "How do retailers use anchor prices?"]
}
];
