// Chapters 31–40.
module.exports = [
{
    id: 31, category: "probability", title: "Induction", subtitle: "The goose that trusted the farmer",
    summary: "We draw universal conclusions from individual observations — and the longer something has gone well, the more certain we feel it always will.",
    explanation: "Induction — inferring general rules from past experience — is indispensable, but treacherous. A thousand confirming observations cannot prove a rule, while a single exception can destroy it. The danger grows with time: the longer a pattern holds, the more confident we become, precisely when complacency is most costly.",
    example: "A goose is fed every day by a farmer. With each meal its confidence that the farmer is its friend grows — until the day before Christmas. Nassim Taleb tells the same story with a turkey. Banks that had never seen nationwide house prices fall built models assuming they couldn’t.",
    detect: "Listen for “it’s always worked” or “this has never happened before”. Ask what single event would break the pattern and what it would cost you.",
    counter: [
        "Ask what one observation would disprove the rule.",
        "Stress-test plans against scenarios that have never happened.",
        "Treat long track records as evidence, not proof."
    ],
    insight: "David Hume formulated the problem of induction in the 18th century; Karl Popper concluded that theories can be falsified but never conclusively verified.",
    quiz: [
        { q: "A risk model shows no major loss in 20 years of data, so a bank increases its leverage. What is the inductive error?",
          options: ["Twenty years is too short to be statistically meaningful", "Absence of a past crash is treated as proof that one can’t happen", "Leverage is always bad", "The model used the wrong currency"], answer: 1,
          why: "A clean history doesn’t establish safety; it may simply mean the rare event hasn’t occurred yet." },
        { q: "According to Karl Popper, what can a thousand observations of white swans establish?",
          options: ["That all swans are white", "That swans are probably white", "Nothing conclusive — one black swan could refute the rule", "That black swans are impossible"], answer: 2,
          why: "Universal claims can be refuted by a single counter-example but never proven by accumulating confirmations." },
        { q: "Your supplier has never missed a delivery in eight years, so you hold no backup stock. What is the most prudent step?",
          options: ["Nothing — eight years is proof enough", "Estimate the cost of a single failure and decide whether a cheap backup is worth it", "Switch suppliers", "Ask the supplier for a guarantee"], answer: 1,
          why: "Induction says nothing about the size of the damage when the pattern breaks. Plan for consequences, not for track records." }
    ],
    probes: ["Which of my assumptions rely only on ‘it has always worked’?", "How did induction contribute to the 2008 crisis?", "What is Hume’s problem of induction?"]
},
{
    id: 32, category: "decision", title: "Loss Aversion", subtitle: "Losses hurt twice as much",
    summary: "The pain of losing something is roughly twice as strong as the pleasure of gaining the same amount — so we take irrational steps to avoid losses.",
    explanation: "Losing €100 hurts more than finding €100 pleases. This asymmetry, probably evolutionary — for our ancestors a loss could mean death — makes us cling to losing investments, reject favourable bets and respond much more strongly to messages framed as losses. Organisations show it too: employees avoid risks that could cost them more than they avoid missing gains.",
    example: "In energy-saving campaigns, telling homeowners “you will lose €350 a year by not insulating” is more effective than “you will save €350 a year”. Most people also refuse a coin flip that wins €150 or loses €100, even though its expected value is positive.",
    detect: "Ask whether you would make the same choice if the situation were described as a gain. Check whether you are avoiding a small loss at the expense of a larger expected gain.",
    counter: [
        "Look at decisions in aggregate: many small favourable bets usually pay off.",
        "Reframe losses and gains to see whether your preference flips.",
        "Set rules for selling losing investments in advance."
    ],
    insight: "Kahneman and Tversky’s prospect theory (1979) placed loss aversion at the heart of decision-making; estimates of the loss-aversion ratio typically range around 1.5 to 2.5.",
    quiz: [
        { q: "Would most people accept a 50/50 bet that wins €150 or loses €100?",
          options: ["Yes, because the expected value is positive", "No — because losses weigh roughly twice as much, the €100 loss feels bigger than the €150 gain", "Only if repeated", "Only if they are wealthy"], answer: 1,
          why: "Despite an expected value of +€25, most decline. Loss aversion makes the potential loss dominate." },
        { q: "Which message is likely to persuade more homeowners to insulate?",
          options: ["“Save €350 a year by insulating”", "“You are losing €350 a year by not insulating”", "“Insulation improves comfort”", "“Your neighbours insulated”"], answer: 1,
          why: "Loss framing exploits loss aversion and is usually more motivating than the equivalent gain framing." },
        { q: "An investor keeps a stock that has fallen 40% because selling would ‘make the loss real’. What does this illustrate?",
          options: ["Prudent patience", "Loss aversion (the disposition effect)", "Regression to the mean", "The house-money effect"], answer: 1,
          why: "Investors tend to sell winners too early and hold losers too long to avoid realising losses — the ‘disposition effect’." }
    ],
    probes: ["Where is loss aversion making me too cautious?", "How does loss aversion affect pricing and subscriptions?", "What is prospect theory in plain language?"]
},
{
    id: 33, category: "social", title: "Social Loafing", subtitle: "Hiding in the team",
    summary: "People put in less effort in groups than they do alone, because individual contribution becomes invisible.",
    explanation: "When performance is pooled, each person’s effort is hard to identify, so we ease off — not always consciously. The bigger the group, the stronger the effect. Social loafing also has a cognitive twin: in groups, responsibility is diffused, and teams take riskier decisions than individuals would (the ‘risky shift’).",
    example: "In the 1910s, French engineer Maximilien Ringelmann measured people pulling on a rope. Two people pulled with only about 93% of the combined individual force; with eight people, each pulled at around half their solo effort.",
    detect: "Notice when nobody can say who was responsible for what, or when team results are rewarded but individual contributions are invisible.",
    counter: [
        "Make individual contributions visible and attributable.",
        "Keep teams small with clear roles.",
        "Give each member ownership of a measurable part of the outcome."
    ],
    insight: "Latané, Williams and Harkins (1979) replicated Ringelmann’s findings with shouting and clapping, and showed that loafing largely disappears when individual output is identifiable.",
    quiz: [
        { q: "In Ringelmann’s rope-pulling experiments, what happened as group size increased?",
          options: ["Total force increased in direct proportion", "Average individual effort decreased", "Each person pulled harder", "Groups pulled exactly as much as individuals"], answer: 1,
          why: "Per-person effort fell as groups grew — the first documented evidence of social loafing." },
        { q: "Which change most reduces social loafing in a project team?",
          options: ["Bigger teams", "Making each member’s contribution visible and evaluated", "Team-only bonuses", "Longer deadlines"], answer: 1,
          why: "Loafing depends on anonymity of effort. Identifiable contributions remove the hiding place." },
        { q: "A committee approves a riskier investment than any of its members would have alone. What is this called?",
          options: ["Groupthink", "The risky shift caused by diffusion of responsibility", "Overconfidence", "Authority bias"], answer: 1,
          why: "When responsibility is spread across a group, each member feels less accountable for the risk." }
    ],
    probes: ["Is my team designed in a way that invites loafing?", "What is the optimal team size?", "How does diffusion of responsibility affect risk?"]
},
{
    id: 34, category: "probability", title: "Exponential Growth", subtitle: "Why our intuition is linear",
    summary: "We grasp linear growth instinctively but systematically underestimate anything that grows by a percentage — doubling surprises us every time.",
    explanation: "Our intuition evolved in a world of linear change. When something grows by a constant percentage, the early phase looks harmless and the late phase explodes. We underestimate compound interest, inflation, viral spread and technology adoption, and we react far too late to exponential threats.",
    example: "Fold a sheet of paper 0.1 mm thick 50 times and its thickness would exceed the distance from the Earth to the Sun. A pond where water lilies double daily, covering it fully on day 48, is only half covered on day 47.",
    detect: "Ask whether the quantity grows by adding or by multiplying. If by a percentage, calculate the doubling time.",
    counter: [
        "Use the rule of 70: doubling time ≈ 70 ÷ growth rate (%).",
        "Plot growth on a logarithmic scale to see the trend.",
        "Act early on exponential risks — waiting until it looks big is too late."
    ],
    insight: "Studies of ‘exponential growth bias’ show that people underestimate compound interest and, during the COVID-19 pandemic, underestimated the speed of infection growth — which predicted weaker support for early interventions.",
    quiz: [
        { q: "With 7% annual growth, roughly how long does it take for a quantity to double?",
          options: ["About 7 years", "About 10 years", "About 14 years", "About 70 years"], answer: 1,
          why: "Rule of 70: 70 ÷ 7 = 10 years." },
        { q: "Lily pads double every day and cover a pond on day 48. On which day did they cover half of it?",
          options: ["Day 24", "Day 36", "Day 47", "Day 46"], answer: 2,
          why: "Doubling means the pond was half covered just one day before it was full." },
        { q: "Cases of an infection double every three days and are currently at 100. Approximately how many in 30 days if nothing changes?",
          options: ["About 1,000", "About 10,000", "About 100,000", "About 1,000,000"], answer: 2,
          why: "Thirty days is ten doublings: 100 × 2¹⁰ ≈ 102,400. Linear intuition suggests far smaller numbers." }
    ],
    probes: ["Where in my life is compounding working for or against me?", "Explain the rule of 70.", "How did exponential growth bias affect pandemic responses?"]
},
{
    id: 35, category: "decision", title: "Winner’s Curse", subtitle: "Winning by overpaying",
    summary: "In competitive auctions, the winner is often the bidder who most overestimated the prize — and so pays more than it is worth.",
    explanation: "When many bidders estimate an uncertain value, their estimates scatter around the true value. The highest bid tends to come from the most optimistic estimate, which is likely to be too high. Add rivalry and the desire not to lose, and winners routinely overpay — in oil-field auctions, corporate acquisitions, sports transfers and bidding wars for houses.",
    example: "In the 1950s and 60s, oil companies bidding for drilling rights in the Gulf of Mexico consistently overpaid; engineers at Atlantic Richfield published a 1971 paper naming the ‘winner’s curse’. Max Bazerman showed the same with a jar of coins auctioned to students: the average bid was below the true value, but the winning bid was far above it.",
    detect: "In any competitive bid, ask whether you are winning because you know something others don’t — or because you are the most optimistic.",
    counter: [
        "Set a maximum price before the auction and do not exceed it.",
        "Shade your bid downward to account for the curse.",
        "Ask why others are not bidding as high as you."
    ],
    insight: "Warren Buffett’s advice: don’t go to auctions. Studies of corporate mergers find that acquirers often destroy value for their own shareholders, consistent with overbidding.",
    quiz: [
        { q: "Students bid on a jar of coins worth $8. The average bid was $5, the winning bid $10.01. What does this show?",
          options: ["Students can’t count", "The highest of many uncertain estimates tends to be too high, so the winner overpays", "Auctions are random", "The jar was mislabelled"], answer: 1,
          why: "Individually, bidders underestimated on average, but the winner was the most optimistic — and overpaid." },
        { q: "Which strategy best protects against the winner’s curse in a bidding war for a house?",
          options: ["Bid quickly to beat others", "Set a walk-away price based on comparable sales before bidding starts", "Bid in round numbers", "Hire the most aggressive agent"], answer: 1,
          why: "A pre-set limit, decided before competitive emotions take hold, prevents overpaying." },
        { q: "Why do acquirers in large takeover battles often lose money?",
          options: ["Taxes are high", "Competitive bidding pushes the price above the target’s real value", "Integration is always impossible", "Shareholders sell early"], answer: 1,
          why: "Winning a contested takeover often means having paid the most optimistic price — the winner’s curse." }
    ],
    probes: ["When did I overpay in a competition?", "How should I bid in a sealed auction?", "Why does Buffett avoid auctions?"]
},
{
    id: 36, category: "social", title: "Fundamental Attribution Error", subtitle: "Blaming people, ignoring situations",
    summary: "We over-attribute others’ behaviour to their character and underestimate the power of the situation they are in.",
    explanation: "When a colleague misses a deadline, we think ‘unreliable’, not ‘overloaded’. When a CEO’s company does well, we credit her genius rather than the economy. Personalities are vivid and situations are invisible, so we explain the world through people. Ironically, we explain our own behaviour mostly by circumstances.",
    example: "In Jones and Harris’s 1967 study, participants read essays praising or criticising Fidel Castro. Even when told that the writers had been assigned their position by a coin toss, readers still believed the essays reflected the writers’ true opinions.",
    detect: "When judging someone, ask: what situation would make a reasonable person behave this way?",
    counter: [
        "Generate at least two situational explanations before a character judgement.",
        "Imagine yourself in the same circumstances.",
        "When assessing leaders, compare their results with peers in similar conditions."
    ],
    insight: "Lee Ross coined the term in 1977. Research suggests the error is stronger in individualistic cultures, where explanations by personality are more culturally available.",
    quiz: [
        { q: "In the Castro essay study, readers who knew the writer had no choice of position still believed…",
          options: ["The essay reflected the writer’s real opinion", "The essay was meaningless", "The writer was a skilled debater", "The coin toss was rigged"], answer: 0,
          why: "Even with a clear situational cause, readers attributed the essay to personal belief." },
        { q: "A new employee is curt in meetings. Which explanation should you consider before concluding she is rude?",
          options: ["She was raised badly", "She may be under pressure, unsure of norms, or working in a second language", "She dislikes the team", "She’s overconfident"], answer: 1,
          why: "Generating situational alternatives is the direct antidote to the fundamental attribution error." },
        { q: "A football coach is fired after a losing season. What should the board check first?",
          options: ["The coach’s personality", "Injuries, budget and schedule compared with rival clubs", "Fan opinion", "His previous clubs’ trophies"], answer: 1,
          why: "Situational factors often explain results better than personal qualities, yet are routinely ignored." }
    ],
    probes: ["Who am I judging by character instead of situation?", "How does this error affect leadership evaluations?", "Does the error vary across cultures?"]
},
{
    id: 37, category: "probability", title: "False Causality", subtitle: "Correlation is not causation",
    summary: "When two things occur together, we assume one causes the other — even when the link is coincidental, reversed or driven by a hidden third factor.",
    explanation: "Our minds are built to find causes, and correlation is the easiest clue. But correlations arise from many sources: chance, reverse causation (B causes A), or a confounder that causes both. Treating any correlation as cause leads to useless remedies and wrong policies.",
    example: "Studies found that the more firefighters at a fire, the greater the damage — the cause is the size of the fire, not the firefighters. Regions with more storks once had higher birth rates; both were related to rural areas. Children in homes with many books do better at school, but bringing books into a house doesn’t automatically raise grades — educated parents drive both.",
    detect: "When you see a correlation, ask: could it be chance, could the direction be reversed, and what third factor might cause both?",
    counter: [
        "Look for a plausible mechanism and test it directly.",
        "Seek randomised experiments rather than observational correlations.",
        "Name the possible confounders before accepting a cause."
    ],
    insight: "Randomised controlled trials became the gold standard precisely because random assignment breaks the link between a treatment and hidden confounders.",
    quiz: [
        { q: "Cities with more police officers have more crime. What is the most likely explanation?",
          options: ["Police cause crime", "Cities with more crime hire more police (reverse causality) and both scale with city size", "It’s pure coincidence", "Police record crimes more efficiently"], answer: 1,
          why: "The direction of causation is likely reversed, and city size is a confounder." },
        { q: "A study finds people who drink red wine live longer. Which confounder is most worth checking?",
          options: ["The colour of the wine", "Income and lifestyle — wealthier, healthier people tend to drink wine", "The year of the study", "The size of the glasses"], answer: 1,
          why: "Wine drinkers differ in many health-related ways; socio-economic status may drive both wine drinking and longevity." },
        { q: "What is the strongest design to establish that a new teaching method causes better grades?",
          options: ["Compare schools that adopted it with those that didn’t", "Randomly assign classes to the new or old method", "Survey teachers’ opinions", "Compare grades before and after"], answer: 1,
          why: "Random assignment removes systematic differences between groups, isolating the method’s effect." }
    ],
    probes: ["Which correlations am I treating as causes?", "How do I spot a confounder?", "Why are randomised trials so powerful?"]
},
{
    id: 38, category: "memory", title: "Halo Effect", subtitle: "One trait colours everything",
    summary: "A single striking quality — beauty, success, charisma — makes us judge a person or company positively on unrelated dimensions.",
    explanation: "Our impressions are not built trait by trait; one salient feature shines over the rest. Attractive people are judged more intelligent and honest; successful companies are assumed to have brilliant strategy, culture and leadership. The halo can also work in reverse: one flaw darkens everything.",
    example: "Psychologist Edward Thorndike named the effect in 1920 after finding that officers who rated soldiers highly on physique also rated them highly on intelligence and loyalty. Phil Rosenzweig showed how business writers praised Cisco’s culture and strategy during its boom — and blamed the same traits when it crashed.",
    detect: "Ask whether your positive judgement on one dimension is driving judgements on others for which you have no direct evidence.",
    counter: [
        "Assess each attribute separately, with its own evidence.",
        "In evaluations, score criteria independently and in a fixed order.",
        "Be sceptical of explanations of company success that only appear after the success."
    ],
    insight: "Rosenzweig’s ‘The Halo Effect’ (2007) argues that many management bestsellers infer causes from performance — so their lessons reflect the halo of results, not genuine drivers.",
    quiz: [
        { q: "When a company’s profits fall, articles suddenly describe its once-praised culture as ‘complacent’. Which bias explains this flip?",
          options: ["Halo effect — performance colours judgements of culture and strategy", "Anchoring", "Survivorship bias", "Reciprocity"], answer: 0,
          why: "The same culture is described differently depending on results; the halo of performance shapes the assessment." },
        { q: "What is the best way to reduce the halo effect when grading essays?",
          options: ["Grade all criteria at once for each essay", "Grade one criterion across all essays before moving to the next", "Read the author’s name first", "Grade quickly"], answer: 1,
          why: "Scoring criteria separately prevents a strong impression on one dimension from spilling over to others." },
        { q: "An attractive defendant receives a lighter sentence. Which bias is most likely at work?",
          options: ["Halo effect", "Contrast effect", "Overconfidence", "Gambler’s fallacy"], answer: 0,
          why: "Physical attractiveness creates a positive halo that influences judgements of guilt and character." }
    ],
    probes: ["Whom do I over-rate because of one trait?", "How does the halo effect distort business books?", "How should interview panels avoid halos?"]
},
{
    id: 39, category: "probability", title: "Alternative Paths", subtitle: "The outcomes that didn’t happen",
    summary: "We judge a result by what happened and ignore all the other outcomes that could just as easily have happened — and the risks they represent.",
    explanation: "Every outcome is one of many possible paths. A risky strategy that worked might, in most possible worlds, have ended in ruin. Because the alternative paths are invisible, we underestimate risk and overestimate the skill of people who took big gambles and won.",
    example: "Dobelli imagines a wealthy man who won $10 million by playing Russian roulette with a single bullet in a six-chamber revolver. His bank balance looks identical to that of a dentist who earned the same through decades of work — but in one of six alternative paths he would be dead.",
    detect: "Ask: if we replayed this decision a hundred times, how many times would it have turned out this well?",
    counter: [
        "Judge risk-takers by the full distribution of possible outcomes, not by one result.",
        "Ask what would have happened if the key uncertain event had gone the other way.",
        "Prefer strategies that survive most alternative paths."
    ],
    insight: "Nassim Taleb popularised the idea in ‘Fooled by Randomness’: wealth obtained through high-risk strategies should be valued less than the same wealth earned through robust ones.",
    quiz: [
        { q: "Two people each have $10M. One won it playing Russian roulette, the other built a dental practice. How should their wealth be judged?",
          options: ["Identically — money is money", "The dentist’s path is far more robust; the gambler’s involved a 1-in-6 chance of death", "The gambler showed more courage", "The gambler is more skilled"], answer: 1,
          why: "Accounting for alternative paths reveals the hidden risk behind the gambler’s outcome." },
        { q: "A trader made huge profits by betting heavily on one event. What best tests whether this was skill?",
          options: ["The size of the profit", "Whether her strategy would have survived if the event had gone the other way", "Her confidence", "Her university"], answer: 1,
          why: "If the alternative path meant ruin, the profit says more about luck than about a sound strategy." },
        { q: "Why is ‘it worked, so it was a good idea’ dangerous?",
          options: ["Because success is rare", "Because it ignores the many alternative paths in which it could have failed", "Because ideas should be original", "Because it encourages modesty"], answer: 1,
          why: "Visible success hides the unrealised paths that reveal the true risk." }
    ],
    probes: ["Which of my successes depended on a lucky path?", "How do I evaluate risky strategies fairly?", "What does Taleb mean by alternative histories?"]
},
{
    id: 40, category: "decision", title: "Forecast Illusion", subtitle: "Experts who can’t see the future",
    summary: "We trust confident predictions by experts even though their track records are often no better than chance.",
    explanation: "Forecasts are everywhere — markets, elections, technology — and they are rarely checked. Pundits are rewarded for being bold and interesting, not for being right, and nobody keeps score. Some forecasting skill exists, but it is rarer, narrower and more modest than the confidence of public forecasters suggests.",
    example: "Philip Tetlock collected about 28,000 predictions from 284 experts over nearly two decades and found that, on average, they barely beat chance — and the most famous, confident pundits did worst. His later research identified ‘superforecasters’ who did better through humility, numbers and constant updating.",
    detect: "Before taking a forecast seriously, ask: what is this person’s track record, and what do they gain from predicting?",
    counter: [
        "Ask forecasters for their documented hit rate.",
        "Prefer probabilistic forecasts over confident single answers.",
        "Plan for multiple scenarios rather than one predicted future."
    ],
    insight: "Tetlock distinguished ‘hedgehogs’, who know one big idea, from ‘foxes’, who know many little things; foxes forecast better. Good forecasters update often and express predictions in probabilities.",
    quiz: [
        { q: "What did Philip Tetlock’s long-term study of expert predictions find?",
          options: ["Experts were highly accurate", "Experts were only marginally better than chance, and famous confident experts did worst", "Economists were the best forecasters", "Forecasts improved with age"], answer: 1,
          why: "Average expert accuracy was poor, and media prominence was inversely related to accuracy." },
        { q: "Which forecaster is most worth listening to?",
          options: ["One who gives a precise, confident number", "One who gives probabilities, has a scored track record and updates when evidence changes", "One with the most media appearances", "One who predicts disasters"], answer: 1,
          why: "Calibration, accountability and updating are the hallmarks of Tetlock’s superforecasters." },
        { q: "A strategy depends on a single economic forecast. What is the most robust alternative?",
          options: ["Buy a better forecast", "Plan for several scenarios and choose actions that work reasonably in most of them", "Wait until the forecast comes true", "Ask more economists"], answer: 1,
          why: "Scenario planning reduces dependence on any one unreliable prediction." }
    ],
    probes: ["Which forecasts am I relying on without checking track records?", "What makes a superforecaster?", "How should I use expert forecasts in planning?"]
}
];
