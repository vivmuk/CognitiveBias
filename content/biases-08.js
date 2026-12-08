// Chapters 71–80.
module.exports = [
{
    id: 71, category: "decision", title: "Alternative Blindness", subtitle: "Compared with what?",
    summary: "We evaluate an option on its own merits and forget to compare it with the next-best alternative — including doing nothing.",
    explanation: "A proposal looks good when judged against zero. But every choice uses money, time and attention that could go elsewhere. Politicians, salespeople and project champions present options in isolation, hiding the opportunity cost. The question is never ‘is this good?’ but ‘is this better than the alternatives?’",
    example: "A city debates whether to build a new stadium with public money. Supporters list the jobs and prestige it will bring. Rarely does anyone ask what the same billion dollars would achieve in schools, transit or lower taxes — the true comparison. An investor offered a 5% bond may forget to compare it with other investments of similar risk.",
    detect: "Ask ‘compared with what?’ every time an option is presented as good. If no alternative is named, the comparison is missing.",
    counter: [
        "Always name the next-best alternative and its value.",
        "Include ‘do nothing’ and ‘do something else with the resources’ explicitly.",
        "Translate costs into what else the same money or time could buy."
    ],
    insight: "Economists call this opportunity cost. Frederick et al. (2009) found that simply reminding buyers that money not spent could be used for ‘other purchases’ noticeably reduced spending on a product.",
    quiz: [
        { q: "A council proposes a $1 billion stadium, citing new jobs. What is the most important missing question?",
          options: ["How tall will it be?", "What would the same $1 billion achieve if spent on the best alternative?", "Which team will play there?", "Who designed it?"], answer: 1,
          why: "Without the alternative, the benefits look free; opportunity cost is the real yardstick." },
        { q: "Frederick and colleagues reminded shoppers that unspent money could be used for other purchases. What happened?",
          options: ["Spending increased", "Spending on the product dropped noticeably", "No change", "Shoppers became confused"], answer: 1,
          why: "Making alternatives explicit counters alternative blindness." },
        { q: "You are offered a ‘safe’ investment returning 4%. What does alternative blindness make you forget?",
          options: ["Tax", "Comparing it with other investments of similar risk and return", "The bank’s logo", "Inflation only"], answer: 1,
          why: "An option is only good relative to the next-best alternative." }
    ],
    probes: ["What alternatives am I ignoring in my current decision?", "How do I calculate opportunity cost?", "How do salespeople hide alternatives?"]
},
{
    id: 72, category: "social", title: "Social Comparison Bias", subtitle: "Why we don’t hire people better than us",
    summary: "We withhold help, recommendations or support from people who might outshine us — even when their success would benefit us.",
    explanation: "Our status is relative, so others’ excellence can feel threatening. Managers avoid hiring stronger candidates; academics review rivals harshly. Short-term status protection leads to weaker teams and organisations over time.",
    example: "Garcia, Song and Tesser (2010) found that people in a position to recommend candidates were less likely to support someone who outperformed them on a dimension they valued. Guy Kawasaki noted that ‘A-players hire A-players; B-players hire C-players’.",
    detect: "When evaluating someone who might surpass you, ask whether your assessment would be the same if they were in a different department.",
    counter: [
        "Hire people better than you — and say so publicly.",
        "Separate evaluation from your own status concerns, e.g. with panels.",
        "Celebrate the success of people you helped."
    ],
    insight: "Steve Jobs’ dictum to hire ‘A players’ reflected the idea that weaker managers protect their status by building weaker teams, which compounds over time.",
    quiz: [
        { q: "In Garcia, Song and Tesser’s research, how did people treat candidates who outperformed them on a valued dimension?",
          options: ["Supported them more", "Were less likely to recommend them", "Treated them neutrally", "Ignored the dimension"], answer: 1,
          why: "Social comparison concerns made people reluctant to promote potential rivals." },
        { q: "What does ‘A-players hire A-players; B-players hire C-players’ describe?",
          options: ["Salary structures", "Status protection leading to weaker hires over time", "Diversity programmes", "Recruiting costs"], answer: 1,
          why: "Insecure managers avoid hiring people who might outshine them." },
        { q: "Which process best counters social comparison bias in hiring?",
          options: ["The manager decides alone", "Independent panels with predefined criteria", "Asking the candidate’s peers", "Hiring the cheapest candidate"], answer: 1,
          why: "Panels and criteria reduce the influence of any one person’s status worries." }
    ],
    probes: ["Am I holding back someone who could outshine me?", "How can organisations reward hiring strong people?", "What is self-evaluation maintenance theory?"]
},
{
    id: 73, category: "memory", title: "Primacy and Recency Effects", subtitle: "First and last impressions win",
    summary: "We give extra weight to information we receive first or last, and neglect what comes in the middle.",
    explanation: "When we form an impression, the first information sets the frame for interpreting the rest (primacy). When we recall information later, the most recent items are freshest (recency). Order alone — not importance — can decide how something is judged.",
    example: "Solomon Asch (1946) described a person as ‘intelligent, industrious, impulsive, critical, stubborn, envious’ to one group and in the reverse order to another. The first group rated the person far more positively. In interviews, the first minutes and the last answer often dominate evaluation.",
    detect: "Ask whether your judgement would change if the information had been presented in a different order.",
    counter: [
        "Write notes on every item, not just first and last.",
        "Evaluate candidates or proposals on structured criteria.",
        "Present your strongest arguments first and last — and watch for others doing the same."
    ],
    insight: "Primacy dominates when we form impressions immediately; recency dominates when there is a delay before judgement. Both can occur in the same list, producing a U-shaped ‘serial position curve’.",
    quiz: [
        { q: "In Asch’s study, why was the person described as ‘intelligent … envious’ rated better than ‘envious … intelligent’?",
          options: ["Different traits", "The first traits framed how the later ones were interpreted", "Random variation", "The second group was more critical"], answer: 1,
          why: "Primacy: early information colours the interpretation of everything after it." },
        { q: "A panel interviews ten candidates in a row and decides the next week. Which candidates may benefit from position alone?",
          options: ["Those in the middle", "The first and last candidates", "Only the first", "Only the last"], answer: 1,
          why: "Serial position effects favour the beginning and the end of a sequence." },
        { q: "What is the best countermeasure in sequential evaluations?",
          options: ["Shorter sessions only", "Scoring each candidate on structured criteria immediately after each interview", "Trusting the overall impression", "Interviewing in alphabetical order"], answer: 1,
          why: "Immediate structured scoring reduces the influence of position on memory." }
    ],
    probes: ["How does order affect my evaluations?", "How should I structure a presentation using these effects?", "Explain the serial position curve."]
},
{
    id: 74, category: "social", title: "Not-Invented-Here Syndrome", subtitle: "If we didn’t think of it, it’s no good",
    summary: "We overvalue our own ideas and undervalue ideas from outside — rejecting good solutions simply because others came up with them.",
    explanation: "Ideas we create feel more valuable, fit our thinking, and serve our status. External ideas seem foreign and threatening. Organisations reinvent solutions, ignore competitors’ innovations and reject acquisitions’ practices, wasting resources and missing opportunities.",
    example: "Katz and Allen (1982) found that R&D teams that had worked together for a long time communicated less with outside colleagues — and their performance declined. In one widely cited case, Xerox PARC developed the graphical user interface, but Xerox leadership failed to exploit it; Apple did.",
    detect: "When rejecting an external idea, ask whether you would judge it the same if your team had invented it.",
    counter: [
        "Evaluate ideas blind to their source when possible.",
        "Reward teams for adopting good external solutions.",
        "Rotate team members and bring in outside perspectives."
    ],
    insight: "Research on the IKEA effect and on effort justification suggests NIH is partly ownership: we value what we build. Open innovation strategies try to counter it.",
    quiz: [
        { q: "What did Katz and Allen find about long-tenured R&D teams?",
          options: ["They became more open to external ideas", "They communicated less with outsiders and performed worse", "They were more innovative", "They had higher morale"], answer: 1,
          why: "Insularity grew over time, reducing external input and performance." },
        { q: "A team rejects a superior open-source library and builds its own. Which bias is most likely?",
          options: ["Not-invented-here syndrome", "Base-rate neglect", "Hindsight bias", "Social loafing"], answer: 0,
          why: "Valuing internal creation over better external solutions is the hallmark of NIH." },
        { q: "Which practice best counters NIH?",
          options: ["Stronger team identity", "Evaluating proposals without revealing whether they are internal or external", "Longer tenure", "More internal brainstorming"], answer: 1,
          why: "Blind evaluation removes the source as a factor in judgement." }
    ],
    probes: ["Which external ideas has my team dismissed?", "How do companies build open innovation?", "What is the Xerox PARC story really about?"]
},
{
    id: 75, category: "probability", title: "The Black Swan", subtitle: "Planning for the unthinkable",
    summary: "We underestimate the role of rare, high-impact events that lie outside our experience — and then explain them away after the fact.",
    explanation: "A Black Swan, in Nassim Taleb’s sense, is an event that is rare, extremely consequential and only predictable in hindsight. Because our models are built on past experience, they systematically ignore the extremes that shape history, markets and careers — both negative (crashes, pandemics) and positive (breakthroughs).",
    example: "Before Europeans reached Australia, ‘all swans are white’ seemed certain — until black swans were found. Taleb’s turkey is fed every day for 1,000 days, growing more confident in the farmer’s kindness until the day before Thanksgiving. Long-Term Capital Management’s models in 1998 didn’t anticipate the Russian default that nearly brought it down.",
    detect: "Ask what would happen if your model’s worst-case assumption were wrong by an order of magnitude.",
    counter: [
        "Build robustness: avoid catastrophic downside, even at some cost.",
        "Expose yourself to positive Black Swans (small bets with large potential).",
        "Distrust precise forecasts in domains dominated by extremes."
    ],
    insight: "Taleb argues that we should not try to predict Black Swans but structure our lives and organisations to survive negative ones and benefit from positive ones — what he later called ‘antifragility’.",
    quiz: [
        { q: "What does Taleb’s turkey illustrate?",
          options: ["Animal intelligence", "Growing confidence based on past data right before a catastrophic, unforeseen event", "Farmers’ kindness", "Seasonal trends"], answer: 1,
          why: "1,000 days of evidence made the turkey most confident just before the event that ended it." },
        { q: "Which strategy best fits a world with Black Swans?",
          options: ["Optimise for the average scenario", "Limit catastrophic downside and keep small exposures to large upside", "Bet everything on the best forecast", "Ignore rare events"], answer: 1,
          why: "Robustness to negative and openness to positive extremes beats precise prediction." },
        { q: "Why do Black Swans seem predictable after they happen?",
          options: ["They were predictable", "Hindsight constructs explanations that make them seem inevitable", "Experts warned everyone", "They follow cycles"], answer: 1,
          why: "Retrospective narratives create an illusion of predictability." }
    ],
    probes: ["What Black Swans could ruin my plans?", "How can I benefit from positive Black Swans?", "What is antifragility?"]
},
{
    id: 76, category: "decision", title: "Domain Dependence", subtitle: "Smart here, foolish there",
    summary: "Insights and skills we master in one field rarely transfer to another — yet we assume they will.",
    explanation: "A doctor who understands statistics in clinical trials may ignore base rates when investing. An economist who explains incentives may not apply them at home. Knowledge is tied to the context in which it was learned. We overestimate how far our competence reaches.",
    example: "Taleb tells of a man who drives to the gym and then takes the lift to the stairmaster. Research on ‘transfer of learning’ shows students who learn a principle in one context often fail to recognise it in another context with different surface features (Gick & Holyoak, 1980).",
    detect: "When applying expertise, ask whether you have actual feedback and experience in this specific domain.",
    counter: [
        "Practise applying principles across different contexts.",
        "Seek experts in the specific domain rather than general brilliance.",
        "Be humble when stepping outside your field."
    ],
    insight: "Gick and Holyoak’s studies found that only about 30% of people spontaneously applied a solution from one story to an analogous problem — but most did when given a hint. Transfer is possible but rarely automatic.",
    quiz: [
        { q: "A successful surgeon invests heavily based on ‘gut feel’, ignoring diversification. What is the main issue?",
          options: ["Surgeons are bad investors", "Expertise in one domain doesn’t transfer automatically to another", "Investing is luck", "Lack of time"], answer: 1,
          why: "Surgical skill was built with feedback in medicine, not in markets." },
        { q: "In Gick and Holyoak’s studies, what helped people transfer a solution to an analogous problem?",
          options: ["More intelligence", "A simple hint that the earlier story was relevant", "Longer time", "Financial reward"], answer: 1,
          why: "Transfer often fails spontaneously but improves when the analogy is pointed out." },
        { q: "What is the best way to make knowledge transferable?",
          options: ["Learn it once in depth", "Practise applying principles in varied contexts", "Memorise definitions", "Focus only on one field"], answer: 1,
          why: "Varied practice helps the mind recognise the principle beneath different surface details." }
    ],
    probes: ["Where am I overestimating my expertise?", "How do I learn in a way that transfers?", "Give examples of experts failing outside their domain."]
},
{
    id: 77, category: "social", title: "False-Consensus Effect", subtitle: "Everyone thinks like me, surely",
    summary: "We overestimate how many people share our opinions, values and habits.",
    explanation: "Our own views feel natural and obvious, and we spend time with people like us, so we assume most people agree. Those who disagree seem odd or misinformed. This distorts product design, political predictions and negotiation strategy.",
    example: "Ross, Greene and House (1977) asked students to walk around campus wearing a sign saying ‘Eat at Joe’s’. Those who agreed estimated 62% of others would agree; those who refused estimated 67% would refuse. Each group thought it was the majority.",
    detect: "When you assume ‘most people’ think something, ask what evidence you have beyond your own view and your social circle.",
    counter: [
        "Test assumptions with real data and surveys.",
        "Seek out people who disagree with you.",
        "Remember: you are not the user (in product design)."
    ],
    insight: "False consensus is related to projection. It persists even when people are told about it, partly because we interpret ambiguous situations in our own way.",
    quiz: [
        { q: "In the ‘Eat at Joe’s’ experiment, what did students who refused to wear the sign believe?",
          options: ["Most others would agree to wear it", "Most others would also refuse", "No one would wear it", "They didn’t make predictions"], answer: 1,
          why: "Both groups saw their own choice as the majority choice." },
        { q: "A product team builds features they personally love, assuming customers will too. What principle counters this?",
          options: ["Trust the team", "‘You are not the user’ — test with real customers", "Build faster", "Copy competitors"], answer: 1,
          why: "False consensus makes designers project their preferences onto users." },
        { q: "Why does the false-consensus effect persist?",
          options: ["People never meet others", "We spend time with similar people and see our views as natural", "It is genetically fixed", "Surveys are unreliable"], answer: 1,
          why: "Homogeneous social circles and the obviousness of our own views reinforce it." }
    ],
    probes: ["Which of my assumptions about ‘most people’ could be wrong?", "How do I test product assumptions?", "How is false consensus different from groupthink?"]
},
{
    id: 78, category: "memory", title: "Falsification of History", subtitle: "Memory rewrites itself",
    summary: "We unconsciously adjust our memories of past beliefs to fit our current views — and feel we were consistent all along.",
    explanation: "Memory is not a recording but a reconstruction. Each time we recall a belief, we rebuild it under the influence of what we think now. As a result, we underestimate how much our views have changed, and we fail to learn from past errors.",
    example: "Gregory Markus (1986) compared people’s political attitudes in 1973 and 1982. When asked in 1982 what they had believed in 1973, their answers matched their 1982 views more than their actual 1973 views. After the Challenger disaster, Neisser and Harsch (1992) found ‘flashbulb’ memories changed substantially over time — though people remained confident.",
    detect: "Look for records of what you actually thought before. If they surprise you, your memory has been rewritten.",
    counter: [
        "Keep a decision journal recording beliefs and reasons at the time.",
        "Compare your predictions with outcomes regularly.",
        "Treat vivid memories as reconstructions, not recordings."
    ],
    insight: "Neisser and Harsch found that after almost three years, many participants’ memories of where they heard about Challenger were very different from their original reports — but confidence stayed high.",
    quiz: [
        { q: "In Markus’ study, how did people recall their political views from nine years earlier?",
          options: ["Accurately", "As closer to their current views than they actually were", "As more extreme", "They couldn’t recall at all"], answer: 1,
          why: "Memory reconstructed past beliefs to match present ones." },
        { q: "What did Neisser and Harsch find about ‘flashbulb’ memories of the Challenger disaster?",
          options: ["They were perfectly stable", "They changed substantially, yet people remained confident", "People forgot entirely", "Only details of time changed"], answer: 1,
          why: "Vivid memories feel accurate but are reconstructed and often wrong." },
        { q: "What is the most effective tool against falsification of history in your decisions?",
          options: ["Trusting your memory", "A decision journal written at the time of each decision", "Asking colleagues years later", "Repeating your reasoning aloud"], answer: 1,
          why: "Written records preserve what you actually believed, enabling real learning." }
    ],
    probes: ["Set up a decision-journal template for me.", "How reliable are eyewitness memories?", "How has my thinking changed without me noticing?"]
},
{
    id: 79, category: "social", title: "In-Group Out-Group Bias", subtitle: "Us versus them, instantly",
    summary: "We favour members of our own group and view outsiders as more alike and less trustworthy — even when groups are formed by trivial criteria.",
    explanation: "Group loyalty helped our ancestors survive. Today it means we judge colleagues, fans, nations and teams by membership rather than merit. Out-group members seem homogeneous (‘they’re all the same’), while in-group members appear diverse and individual.",
    example: "Henri Tajfel’s ‘minimal group’ experiments (1970s) divided schoolboys into groups based on trivial criteria such as preferring paintings by Klee or Kandinsky. The boys then allocated more money to their own group — and sometimes preferred a smaller absolute gain if it maximised their group’s advantage over the other.",
    detect: "Ask whether you would judge the person’s behaviour the same way if they belonged to your group.",
    counter: [
        "Create shared goals across groups.",
        "Get to know out-group members as individuals.",
        "Judge actions, not affiliations."
    ],
    insight: "Muzafer Sherif’s Robbers Cave study (1954) found that competition quickly created hostility between groups of boys — and shared, superordinate goals reduced it. Its methods have since been criticised.",
    quiz: [
        { q: "In Tajfel’s minimal group experiments, what did the boys do after being split by painting preference?",
          options: ["Shared money equally", "Favoured their own group, sometimes giving up gains to maximise the difference", "Favoured the other group", "Refused to participate"], answer: 1,
          why: "Even trivial group labels created in-group favouritism." },
        { q: "What does the ‘out-group homogeneity effect’ describe?",
          options: ["Out-groups are more diverse", "We see out-group members as more alike than in-group members", "In-groups are uniform", "Groups merge over time"], answer: 1,
          why: "We perceive our own group in detail and others as a uniform mass." },
        { q: "Two merged departments distrust each other. Which intervention is best supported by research?",
          options: ["Separate them further", "Give them shared goals that require cooperation", "Make them compete for bonuses", "Ignore the issue"], answer: 1,
          why: "Superordinate goals reduce in-group/out-group hostility." }
    ],
    probes: ["Where does group identity distort my judgement?", "How can managers reduce silo thinking?", "What were the critiques of Robbers Cave?"]
},
{
    id: 80, category: "decision", title: "Ambiguity Aversion", subtitle: "Known risks beat unknown ones",
    summary: "We prefer options with known probabilities over options with unknown ones, even when the unknown option is as good or better.",
    explanation: "Risk means known odds; ambiguity (uncertainty) means unknown odds. We dislike ambiguity so much that we choose worse known options. This makes us avoid new markets, unfamiliar investments and innovative strategies where probabilities cannot be calculated.",
    example: "In the Ellsberg paradox (1961), people choose between an urn with 50 red and 50 black balls and an urn with 100 balls in an unknown ratio. Most prefer to bet on the known urn — whichever colour they bet on — even though the unknown urn offers no worse odds.",
    detect: "Notice when you reject an option primarily because its probabilities are unknown, rather than because they are bad.",
    counter: [
        "Estimate a range of probabilities for the ambiguous option.",
        "Consider whether the unknown option could be equally good on average.",
        "Accept that most important decisions involve ambiguity, not calculable risk."
    ],
    insight: "Frank Knight (1921) distinguished risk from uncertainty. Ellsberg showed that ambiguity aversion violates the axioms of expected-utility theory — a key reason behavioural economics emerged.",
    quiz: [
        { q: "In the Ellsberg paradox, why do most people prefer the urn with a known 50/50 ratio?",
          options: ["It has better odds", "They dislike not knowing the probabilities", "The unknown urn is rigged", "They miscount"], answer: 1,
          why: "Ambiguity aversion: unknown odds feel worse than known odds of equal expected value." },
        { q: "What is the difference between risk and uncertainty in Knight’s sense?",
          options: ["None", "Risk has known probabilities; uncertainty has unknown ones", "Risk is bigger", "Uncertainty is only financial"], answer: 1,
          why: "Knight distinguished measurable risk from unmeasurable uncertainty." },
        { q: "A company avoids entering a new market because ‘we can’t estimate the odds’. What would counter ambiguity aversion?",
          options: ["Waiting for perfect data", "Estimating a range of outcomes and small experiments to learn", "Choosing a known, lower-return market by default", "Copying competitors"], answer: 1,
          why: "Ranges and experiments turn ambiguity into manageable, learnable risk." }
    ],
    probes: ["Where am I avoiding uncertainty at a cost?", "Explain the Ellsberg paradox.", "How do I make decisions under true uncertainty?"]
}
];
