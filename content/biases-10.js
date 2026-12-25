// Chapters 91–99.
module.exports = [
{
    id: 91, category: "decision", title: "Planning Fallacy", subtitle: "Everything takes longer than you think",
    summary: "We systematically underestimate how long tasks will take and how much they will cost — even when we know similar tasks have overrun before.",
    explanation: "When planning, we imagine the best-case scenario: our focus is on the task, not on interruptions, illness and unexpected problems. We treat our project as unique, ignoring the track record of similar ones. The result is chronic overruns in personal projects, software development and public works.",
    example: "Buehler, Griffin and Ross (1994) asked students to predict when they would finish their thesis. Their average estimate was 33.9 days; the average actual time was 55.5 days. Only about 30% finished by their own predicted time. Even their ‘worst-case’ estimates were too optimistic.",
    detect: "Compare your estimate with how long similar projects actually took — yours and others’.",
    counter: [
        "Use reference-class forecasting: start with the average of similar past projects.",
        "Run a ‘pre-mortem’: imagine the project failed and list why.",
        "Add explicit buffers and track actual versus planned times."
    ],
    insight: "Kahneman and Tversky identified the planning fallacy in 1979. Kahneman recounts how his own curriculum-writing team predicted two years — and took eight, despite knowing that similar teams usually took seven or more.",
    quiz: [
        { q: "In Buehler, Griffin and Ross’s study, how did students’ thesis completion compare with their predictions?",
          options: ["Most finished early", "Average actual time was much longer than predicted, and even worst-case estimates were too optimistic", "Predictions were accurate", "Only lazy students were late"], answer: 1,
          why: "Students predicted about 34 days but took about 56; few met their own estimates." },
        { q: "Which technique most directly counters the planning fallacy?",
          options: ["Working harder", "Reference-class forecasting based on how long similar projects took", "More detailed task lists", "Optimism training"], answer: 1,
          why: "The outside view uses the actual track record instead of the optimistic inside view." },
        { q: "What is a pre-mortem?",
          options: ["A review after failure", "Imagining the project has failed and listing reasons before it starts", "A medical procedure", "A budget review"], answer: 1,
          why: "Gary Klein’s pre-mortem legitimises raising risks that optimistic planning ignores." }
    ],
    probes: ["Help me estimate my next project realistically.", "How do I run a pre-mortem?", "What is reference-class forecasting?"]
},
{
    id: 92, category: "decision", title: "Déformation Professionnelle", subtitle: "If all you have is a hammer",
    summary: "We see problems through the lens of our own profession and apply our familiar tools even when they don’t fit.",
    explanation: "Training gives us powerful models — but also blinders. Surgeons see surgical problems, lawyers see legal risks, engineers see technical fixes, and economists see incentives. In complex situations, one discipline’s tools rarely capture the whole picture.",
    example: "Abraham Maslow wrote in 1966: ‘If the only tool you have is a hammer, it is tempting to treat everything as if it were a nail.’ Charlie Munger advocated a ‘latticework of mental models’ from many disciplines to avoid this trap.",
    detect: "Ask how someone from a completely different profession would frame the same problem.",
    counter: [
        "Learn the core models of other disciplines.",
        "Build teams with diverse professional backgrounds.",
        "Explicitly reframe problems from multiple perspectives before choosing a solution."
    ],
    insight: "Munger’s ‘latticework’ approach argues that a few big ideas from psychology, economics, biology, physics and mathematics cover most practical problems — and protect against the hammer effect.",
    quiz: [
        { q: "What does ‘If all you have is a hammer, everything looks like a nail’ describe?",
          options: ["Tool shortages", "Applying familiar professional tools to every problem", "Construction skills", "Overconfidence in hardware"], answer: 1,
          why: "Maslow’s hammer captures how training shapes what we see." },
        { q: "Which approach did Charlie Munger recommend against déformation professionnelle?",
          options: ["Deep specialisation only", "A latticework of mental models from many disciplines", "Hiring consultants", "Following intuition"], answer: 1,
          why: "Multiple models allow you to choose the right tool for each problem." },
        { q: "A company’s sales are falling. The CFO proposes cost cuts, the marketing head proposes a campaign, the CTO proposes a new platform. What is the risk?",
          options: ["They agree too much", "Each sees the problem through their own professional lens", "They lack data", "No risk"], answer: 1,
          why: "Each solution reflects the proposer’s toolkit rather than an integrated diagnosis." }
    ],
    probes: ["What lens does my profession impose on me?", "Which mental models should I learn next?", "How can teams overcome professional blinders?"]
},
{
    id: 93, category: "memory", title: "Zeigarnik Effect", subtitle: "Unfinished tasks nag the mind",
    summary: "Uncompleted tasks stay active in our memory and keep intruding on our thoughts — until we finish them or make a concrete plan.",
    explanation: "Bluma Zeigarnik observed that waiters remembered unpaid orders but forgot them once paid. Open loops consume mental capacity and cause intrusive thoughts. Research by Masicampo and Baumeister suggests that making a specific plan for an unfinished task can quiet the mind — even before the task is done.",
    example: "Zeigarnik’s experiments (1927) found that people recalled interrupted tasks better than completed ones. Masicampo and Baumeister (2011) found that participants who made specific plans for unfinished goals showed fewer intrusive thoughts about them during subsequent tasks.",
    detect: "Notice which tasks keep popping into your head. Each one is an open loop asking for closure or a plan.",
    counter: [
        "Write down every open task in a trusted system.",
        "Make a specific plan (when, where, how) for each important task.",
        "Close small loops immediately when possible."
    ],
    insight: "David Allen’s ‘Getting Things Done’ method rests on a similar principle: capturing open loops in a trusted system frees mental capacity. Replications of Zeigarnik’s original memory effect have been mixed.",
    quiz: [
        { q: "What did Zeigarnik observe about waiters?",
          options: ["They remembered paid orders best", "They remembered unpaid orders but forgot them once paid", "They forgot all orders", "They remembered large orders only"], answer: 1,
          why: "Open tasks stayed active in memory; completion released them." },
        { q: "According to Masicampo and Baumeister, what reduces intrusive thoughts about unfinished goals?",
          options: ["Ignoring them", "Making a specific plan for completing them", "Working on other tasks", "Sleeping"], answer: 1,
          why: "A concrete plan signals to the mind that the task is handled." },
        { q: "You keep thinking about an unfinished report during the weekend. What is the most effective step?",
          options: ["Try harder to forget it", "Write down a specific plan for when and how you will finish it", "Finish it immediately, whatever the cost", "Distract yourself"], answer: 1,
          why: "Planning closes the mental loop without requiring the task to be done now." }
    ],
    probes: ["Help me capture my open loops.", "How does planning quiet the mind?", "What are the limits of the Zeigarnik effect?"]
},
{
    id: 94, category: "probability", title: "Illusion of Skill", subtitle: "When luck wears a suit",
    summary: "We credit success to skill in fields where luck plays a much larger role — and reward people for it.",
    explanation: "In some activities (chess, surgery), skill dominates. In others (stock picking, many CEO decisions), luck is large and feedback noisy. We assume consistent skill where results barely correlate from year to year. The test is persistence: if top performers don’t stay on top, luck is doing much of the work.",
    example: "Kahneman analysed eight years of results from 25 wealth advisers at a firm and found a year-to-year correlation in rankings of about 0.01 — essentially zero — yet the firm paid bonuses for performance. Most actively managed funds underperform their index over long periods (S&P SPIVA reports).",
    detect: "Check whether performance persists over time. If last year’s winners are not this year’s, skill is less important than it looks.",
    counter: [
        "Measure persistence of results over many periods.",
        "Compare with a random benchmark or index.",
        "Pay and promote on process quality, not just outcomes."
    ],
    insight: "Michael Mauboussin suggests a ‘luck–skill continuum’: in luck-heavy activities, focus on process; in skill-heavy activities, focus on outcome and deliberate practice.",
    quiz: [
        { q: "Kahneman found a year-to-year correlation of about 0.01 in advisers’ rankings. What does that imply?",
          options: ["Strong skill differences", "Rankings were essentially random — luck dominated", "Advisers improved steadily", "Data errors"], answer: 1,
          why: "Without persistence, performance reflects luck rather than skill." },
        { q: "Which activity is closest to the ‘skill’ end of Mauboussin’s continuum?",
          options: ["Roulette", "Short-term stock picking", "Chess", "Lottery"], answer: 2,
          why: "In chess, better players win consistently — a hallmark of skill." },
        { q: "How should an organisation reward people in luck-heavy roles?",
          options: ["Based on short-term outcomes alone", "Based on the quality of their decision process and long-term results", "Randomly", "Equally regardless of performance"], answer: 1,
          why: "Rewarding process avoids paying for luck and penalising good but unlucky decisions." }
    ],
    probes: ["How much of my success is luck?", "Explain the luck–skill continuum.", "Why do most active funds underperform?"]
},
{
    id: 95, category: "memory", title: "Feature-Positive Effect", subtitle: "Absence is invisible",
    summary: "We notice what is present far more easily than what is absent — so missing information, events and risks go unnoticed.",
    explanation: "Our attention is built to detect features, not their absence. We see the warning on the label, not the risk it doesn’t mention; the diseases that hit, not the ones prevented. Missing data, unasked questions and absent dangers are among the most important things we overlook.",
    example: "Newman, Wolff and Hearst (1980) found that people learned patterns much more easily when a distinguishing feature was present than when it was absent. In Arthur Conan Doyle’s ‘Silver Blaze’, Sherlock Holmes solves the case by noticing the dog that did not bark in the night.",
    detect: "Ask what is not there: what information is missing, what didn’t happen, what risk isn’t mentioned.",
    counter: [
        "Create checklists that prompt for missing items.",
        "Celebrate prevention, not only cure.",
        "Ask ‘What would I expect to see that I don’t?’"
    ],
    insight: "The feature-positive effect explains why prevention is undervalued: successful prevention means that nothing happens — and nothing is hard to notice or reward.",
    quiz: [
        { q: "In the Sherlock Holmes story ‘Silver Blaze’, what was the key clue?",
          options: ["A footprint", "The dog that did not bark", "A letter", "A missing horseshoe"], answer: 1,
          why: "The absence of barking revealed that the intruder was known to the dog." },
        { q: "Why is prevention often undervalued?",
          options: ["It is expensive", "Successful prevention means nothing happens — and absence goes unnoticed", "It never works", "People prefer cure"], answer: 1,
          why: "We notice events, not the events that did not occur." },
        { q: "A due-diligence report lists a company’s strengths. What is the most valuable additional question?",
          options: ["How long is the report?", "What would we expect to see that isn’t in the report?", "Who wrote it?", "Is it well designed?"], answer: 1,
          why: "Asking about the absent counters the feature-positive effect." }
    ],
    probes: ["What is missing from the information I’m using?", "How can organisations value prevention?", "Give examples of the dog that didn’t bark in business."]
},
{
    id: 96, category: "probability", title: "Cherry Picking", subtitle: "Showcasing the best, hiding the rest",
    summary: "We select the most favourable examples to support a claim and ignore the rest — and we accept others’ selected examples without asking about the full set.",
    explanation: "Brochures, CVs, pitch decks and annual reports show the highlights. That is natural — but the highlights are not the evidence. The question is always about the denominator: out of how many attempts were these successes chosen, and what happened to the others?",
    example: "Hotels show the pool at sunrise, not the construction site next door. A fund family launches many funds and only advertises the few with the best records. In medicine, selective publication of positive trials led to a law requiring trial registration (FDA Amendments Act of 2007).",
    detect: "Ask what the full set of results looks like, and how the examples you’re shown were selected.",
    counter: [
        "Ask for the denominator: how many attempts, how many failures?",
        "Request pre-registered or complete datasets.",
        "Be especially sceptical of examples chosen by someone who benefits."
    ],
    insight: "Turner et al. (2008) found that published antidepressant trials looked far more positive than the full set of FDA-registered trials, because many negative results were never published.",
    quiz: [
        { q: "A fund company advertises three funds with outstanding returns. What is the crucial question?",
          options: ["Who manages them?", "How many funds did the company launch, and how did the others perform?", "What are the fees?", "How old are they?"], answer: 1,
          why: "Without the full set, the highlighted winners may be survivors of many attempts." },
        { q: "What did Turner and colleagues find about antidepressant trials?",
          options: ["All trials were published", "Published trials looked more positive than the full set of registered trials", "Negative trials were published first", "No difference"], answer: 1,
          why: "Selective publication created a misleadingly positive picture." },
        { q: "Which practice best counters cherry picking in research?",
          options: ["Larger studies", "Pre-registration of studies and reporting all results", "More press releases", "Peer review alone"], answer: 1,
          why: "Pre-registration ensures the full set of results is visible." }
    ],
    probes: ["Where am I being shown only the highlights?", "How do I ask for the denominator?", "How does publication bias distort science?"]
},
{
    id: 97, category: "probability", title: "Fallacy of the Single Cause", subtitle: "There is rarely just one reason",
    summary: "We look for a single cause behind complex events, though most outcomes result from many interacting factors.",
    explanation: "Single causes make good stories and assign clear blame. But wars, recessions, company failures and illnesses usually have multiple causes that interact. Focusing on one leads to wrong lessons and single-fix solutions that miss the system.",
    example: "After the 2008 financial crisis, commentators blamed greedy bankers, or low interest rates, or lax regulation, or subprime borrowers — each a part of a web of causes. Aviation safety improved dramatically once investigators adopted James Reason’s ‘Swiss cheese’ model of multiple, aligned failures.",
    detect: "When you hear ‘the reason was…’, ask what other conditions had to be present for the outcome to occur.",
    counter: [
        "Map multiple contributing factors and how they interact.",
        "Use methods like the ‘five whys’ and fishbone diagrams carefully, branching widely.",
        "Distrust explanations that fit in a headline."
    ],
    insight: "James Reason’s Swiss cheese model shows accidents happen when holes in several defensive layers line up. Fixing one layer helps, but understanding the system prevents more failures.",
    quiz: [
        { q: "What does James Reason’s ‘Swiss cheese’ model describe?",
          options: ["Dairy safety", "Accidents arising when weaknesses in multiple defensive layers align", "A single point of failure", "Root-cause analysis with one answer"], answer: 1,
          why: "Many layers each have holes; failures occur when they line up." },
        { q: "A product launch fails. The CEO blames the marketing team. What is the problem with this analysis?",
          options: ["Marketing is never at fault", "It ignores other interacting factors such as timing, product fit and pricing", "CEOs should not comment", "It is too detailed"], answer: 1,
          why: "Complex outcomes rarely have a single cause; blaming one factor misses others." },
        { q: "Which approach best counters the single-cause fallacy in post-mortems?",
          options: ["Find the person responsible", "Map all contributing factors and their interactions", "Ask only the experts", "Use the first explanation found"], answer: 1,
          why: "Systemic analysis reveals multiple causes and better fixes." }
    ],
    probes: ["Map the causes of a recent failure in my work.", "Explain the Swiss cheese model.", "How do I run a systemic post-mortem?"]
},
{
    id: 98, category: "probability", title: "Intention-to-Treat Error", subtitle: "When dropouts make treatments look good",
    summary: "We compare those who completed a programme with those who didn’t, and credit the programme — ignoring that people who drop out differ from those who stay.",
    explanation: "If the sickest patients stop taking a drug, the remaining ‘completers’ look healthier — not because of the drug, but because of who dropped out. The same applies to training programmes, fitness plans and loyalty schemes. Proper analysis compares everyone assigned to the treatment, whether they completed it or not.",
    example: "In the Coronary Drug Project (1980), patients who took most of their clofibrate had lower death rates than those who didn’t. But the same pattern appeared in the placebo group: adherent placebo-takers also did better. Adherence, not the drug, explained the difference.",
    detect: "When results are reported only for those who completed a programme, ask what happened to those who dropped out.",
    counter: [
        "Insist on intention-to-treat analysis: include everyone who started.",
        "Ask about dropout rates and reasons.",
        "Compare with a control group that has similar dropouts."
    ],
    insight: "The Coronary Drug Project finding is a classic in epidemiology: adherent placebo-takers had about 15% five-year mortality versus about 28% for non-adherent placebo-takers.",
    quiz: [
        { q: "In the Coronary Drug Project, what happened among patients taking the placebo?",
          options: ["Adherence made no difference", "Those who took most of their placebo also had lower death rates", "All died at the same rate", "Placebo-takers did worse than drug-takers"], answer: 1,
          why: "Adherence itself marked healthier patients, regardless of the pill." },
        { q: "A company reports that employees who finished its leadership programme got promoted more. What is the key question?",
          options: ["How long was the programme?", "How did employees who started but dropped out compare, and why did they leave?", "Who taught it?", "Was it online?"], answer: 1,
          why: "Completers may differ from dropouts in motivation and ability." },
        { q: "What does intention-to-treat analysis require?",
          options: ["Analysing only those who completed the treatment", "Analysing everyone according to the group they were assigned to", "Excluding dropouts", "Treating everyone"], answer: 1,
          why: "Keeping all participants preserves the comparability created by randomisation." }
    ],
    probes: ["How do I evaluate programme results fairly?", "Explain intention-to-treat analysis.", "Where do completers distort my metrics?"]
},
{
    id: 99, category: "memory", title: "News Illusion", subtitle: "Why the news makes us less informed",
    summary: "We believe that following the news keeps us informed, while most news is irrelevant to our decisions and distorts our sense of risk.",
    explanation: "News focuses on the sudden, dramatic and unusual — exactly the things that are rare. Consuming it daily gives us a skewed picture of the world, fragments attention and crowds out deeper reading. Very little of what we read in the news changes any decision we make.",
    example: "Rolf Dobelli’s essay ‘Avoid News’ argues that out of the roughly 10,000 news stories a typical reader might consume in a year, few if any enabled a better decision. Hans Rosling found that most people, including experts, answered basic questions about global trends worse than chance — partly because news emphasises crises.",
    detect: "Ask how many stories you read this week changed a decision you made.",
    counter: [
        "Replace daily news with weekly summaries and long-form analysis.",
        "Read books and in-depth articles on topics that matter to you.",
        "Check data on trends rather than headlines on events."
    ],
    insight: "Rosling’s ‘Factfulness’ quizzes showed people systematically underestimate improvements in global health and poverty. A drip of negative news contributes to this ‘overdramatic worldview’.",
    quiz: [
        { q: "What did Hans Rosling find about people’s knowledge of global trends?",
          options: ["Experts were highly accurate", "Most people did worse than random guessing", "Young people were best", "Journalists were most accurate"], answer: 1,
          why: "Systematically pessimistic answers suggested a distorted, news-driven worldview." },
        { q: "Why does news consumption distort risk perception?",
          options: ["It is always false", "It focuses on rare, dramatic events, making them seem common", "It is too slow", "It lacks images"], answer: 1,
          why: "News reports the unusual, which availability then makes feel common." },
        { q: "What is the most constructive alternative to daily news?",
          options: ["Social media", "Weekly summaries plus books and long-form analysis on relevant topics", "No information at all", "Only headlines"], answer: 1,
          why: "Deeper sources give context and are more likely to inform real decisions." }
    ],
    probes: ["Design a healthier information diet for me.", "What are the critiques of ‘Avoid News’?", "How does news shape my view of risk?"]
}
];
