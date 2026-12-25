// Chapters 11–20.
module.exports = [
{
    id: 11, category: "memory", title: "Availability Bias", subtitle: "What comes to mind, comes to count",
    summary: "We judge how likely or common something is by how easily examples spring to mind — so vivid, recent and dramatic events feel far more probable than they are.",
    explanation: "Memory is a poor statistics department. Plane crashes, shark attacks and terrorist attacks are memorable and heavily reported, so they feel common; diabetes, falls and car accidents kill far more people but rarely make headlines. We also prefer wrong information that is easy to recall over correct information that is hard to find.",
    example: "After a widely publicised plane crash, many people switch to driving for their next trip, even though per kilometre driving is far more dangerous. Studies after 9/11 estimated that the shift from flying to driving in the US led to well over a thousand additional road deaths in the following year.",
    detect: "When estimating a risk or frequency, ask where your examples came from. If they came from news, social media or one vivid story, look up the actual numbers.",
    counter: [
        "Replace recalled examples with base-rate statistics.",
        "Ask what is common but boring — and therefore under-reported.",
        "In meetings, collect evidence systematically instead of relying on whoever remembers the most vivid case."
    ],
    insight: "Tversky and Kahneman (1973) showed people judge English words starting with ‘k’ to be more common than words with ‘k’ as the third letter — because the former are easier to retrieve, although the latter are more frequent.",
    quiz: [
        { q: "Are there more English words that begin with the letter K, or words with K as the third letter?",
          options: ["More words begin with K", "More have K as the third letter", "About the same", "It depends on the dictionary"], answer: 1,
          why: "Words with K in third position are more common, but words starting with K are easier to retrieve — a classic availability demonstration." },
        { q: "After a friend is burgled, you estimate your neighbourhood’s burglary rate has doubled. What is the best corrective step?",
          options: ["Buy an alarm immediately", "Check police statistics for your area over several years", "Ask neighbours if they feel unsafe", "Read local news more closely"], answer: 1,
          why: "A vivid personal case inflates perceived frequency. Statistical base rates replace the ease-of-recall estimate." },
        { q: "A risk committee spends most of its time on a dramatic cyber-attack scenario and little on routine supplier failure, which historically caused ten times more losses. Which bias best explains this allocation?",
          options: ["Availability bias", "The sunk cost fallacy", "Authority bias", "Ambiguity aversion"], answer: 0,
          why: "Dramatic, easily imagined risks capture attention regardless of their actual frequency or historical cost." }
    ],
    probes: ["Which risks do I overrate because they are memorable?", "How did availability bias shape behaviour after 9/11?", "How can a team audit its risk register for availability bias?"]
},
{
    id: 12, category: "probability", title: "The It’ll-Get-Worse-Before-It-Gets-Better Fallacy", subtitle: "A prediction that cannot lose",
    summary: "When someone predicts that things will get worse before they improve, any outcome confirms them — decline proves the forecast, recovery proves the cure.",
    explanation: "This is a favourite of advisers who cannot guarantee results. If the patient deteriorates, it was predicted; if she recovers, the treatment worked. The forecast is immune to evidence, which also makes it a perfect cover for incompetence. Real recoveries do sometimes follow a dip, but the claim must specify how much worse, for how long, and what would count as failure.",
    example: "A new CEO tells the board that profits will fall for two years during restructuring. When profits fall, she is ‘on plan’. Had she said what level of decline would indicate failure, the board could have judged her.",
    detect: "Listen for a prediction where both bad and good news count as success. Ask what result would prove the adviser wrong.",
    counter: [
        "Demand measurable milestones and a time limit for the ‘worse’ phase.",
        "Agree in advance what level of decline would mean the plan has failed.",
        "Compare with what would have happened without the intervention."
    ],
    insight: "The fallacy works because it exploits our tolerance for short-term pain in exchange for promised long-term gain — and because unfalsifiable claims feel confident.",
    quiz: [
        { q: "A consultant says: “Morale will drop before the reorganisation pays off.” Which follow-up question best tests whether this is a real forecast?",
          options: ["How long have you been consulting?", "By how much and for how long should morale drop, and what would tell us the plan is failing?", "What did other clients experience?", "Can you reduce your fee?"], answer: 1,
          why: "Specifying size, duration and failure criteria turns an unfalsifiable statement into a testable prediction." },
        { q: "Why is this fallacy particularly attractive to people who are not sure their advice will work?",
          options: ["It sounds pessimistic and therefore honest", "Every outcome can be presented as confirmation", "It anchors clients on low expectations", "It is legally safer"], answer: 1,
          why: "Decline confirms the forecast; improvement confirms the method. The adviser cannot be wrong." },
        { q: "A patient worsens after starting a treatment, and the doctor says it is ‘expected’. What information would most help separate a genuine healing dip from a failing treatment?",
          options: ["The doctor’s years of experience", "Published data on the typical size and duration of the dip in comparable patients", "How the patient feels about the doctor", "The cost of the treatment"], answer: 1,
          why: "Real ‘worse before better’ patterns have measurable profiles. External data prevents the claim from becoming self-sealing." }
    ],
    probes: ["Which plans in my organisation rely on an unfalsifiable dip?", "How do I set milestones for a turnaround?", "When is ‘worse before better’ genuinely true?"]
},
{
    id: 13, category: "memory", title: "Story Bias", subtitle: "Why narrative beats truth",
    summary: "We bend facts into neat stories with causes and meaning, and those stories are more memorable — and more persuasive — than the messy truth.",
    explanation: "Stories helped our ancestors remember and transmit knowledge, so our minds crave a beginning, a cause and an ending. But history and life are full of randomness, coincidence and countless small causes. A story selects a few facts, connects them causally and discards the rest. The more coherent it sounds, the more confident we become, even though coherence says nothing about accuracy.",
    example: "E. M. Forster distinguished ‘The king died and then the queen died’ (a sequence) from ‘The king died, and then the queen died of grief’ (a plot). The second is far more memorable, although it adds a cause nobody verified. Financial news routinely explains every market move with a tidy story after the fact.",
    detect: "Notice when an explanation feels satisfying. Ask which facts the story omits and whether the causal links were actually demonstrated.",
    counter: [
        "Ask ‘compared with what?’ and ‘how many alternatives could explain this?’",
        "Separate the facts from the connecting narrative and evaluate each link.",
        "Be suspicious of single, clean explanations for complex outcomes."
    ],
    insight: "Research on narrative persuasion shows that people absorbed in a story generate fewer counter-arguments. Coherent stories also reinforce hindsight bias, making past events feel inevitable.",
    quiz: [
        { q: "A news report says: “Stocks fell today as investors worried about interest rates.” What is the main problem?",
          options: ["Interest rates don’t affect stocks", "The causal story is added after the fact and usually cannot be verified for a single day’s move", "The report is too short", "It should mention the exact percentage"], answer: 1,
          why: "Daily price moves have countless causes and much noise. A post-hoc narrative makes them feel explained." },
        { q: "Which statement would a story-biased mind find most convincing?",
          options: ["The project failed due to 14 interacting factors of varying weight", "The project failed because the leader was arrogant", "We don’t fully know why the project failed", "Similar projects fail 70% of the time"], answer: 1,
          why: "A single, character-driven cause makes a satisfying plot — even though it is the least likely to be the whole truth." },
        { q: "A founder’s pitch is a gripping origin story. What is the best way to evaluate the investment?",
          options: ["Score the story’s coherence", "Strip out the narrative and assess the underlying numbers, base rates and evidence", "Ask for a longer story", "Check how many others have invested"], answer: 1,
          why: "A compelling narrative reduces critical scrutiny. Separating facts from story restores it." }
    ],
    probes: ["Which story about my career am I telling that may be too tidy?", "How do journalists create narrative bias?", "How can I present data without misleading stories?"]
},
{
    id: 14, category: "memory", title: "Hindsight Bias", subtitle: "“I knew it all along”",
    summary: "After an event, we believe it was more predictable than it really was — and quietly rewrite what we thought before it happened.",
    explanation: "Once we know the outcome, our minds reorganise the past so that everything pointed towards it. Warning signs become obvious, contrary signals fade, and we remember our earlier uncertainty as confidence. The result is overconfidence in our ability to predict the future and unfair blame on people who decided without knowing what we now know.",
    example: "In 1972, Baruch Fischhoff asked people to estimate the likely outcomes of President Nixon’s trips to China and the USSR. After the trips, they recalled having given higher probabilities to what actually happened than they really had.",
    detect: "When something seems ‘obvious in retrospect’, ask whether you wrote down that prediction beforehand. If not, assume your memory has been edited.",
    counter: [
        "Keep a decision journal with predictions, probabilities and reasoning.",
        "Judge past decisions by what was knowable at the time.",
        "Before a post-mortem, list the evidence that pointed in the other direction."
    ],
    insight: "Fischhoff’s research established ‘creeping determinism’: once outcome knowledge is available, people cannot reconstruct their earlier state of uncertainty, even when warned about the bias.",
    quiz: [
        { q: "A manager says a failed acquisition was ‘clearly a mistake from day one’. What would best test this claim?",
          options: ["Interview the current team", "Review the documented forecasts and dissent from before the deal", "Compare with competitors today", "Ask the board for its opinion now"], answer: 1,
          why: "Only records made before the outcome reveal what was actually foreseeable. Today’s recollections are contaminated by hindsight." },
        { q: "Why is hindsight bias especially damaging in judging medical or legal decisions?",
          options: ["Doctors and lawyers make more mistakes than others", "Reviewers who know the bad outcome overrate how foreseeable it was and blame reasonable decisions", "It makes decisions slower", "It reduces malpractice insurance"], answer: 1,
          why: "Outcome knowledge inflates perceived foreseeability, so sound decisions with bad luck are judged negligent." },
        { q: "What does a decision journal primarily protect against?",
          options: ["Forgetting deadlines", "Rewriting your past beliefs to match outcomes", "Decision fatigue", "Groupthink"], answer: 1,
          why: "A written record of what you predicted, and why, cannot be edited by later knowledge." }
    ],
    probes: ["What did I ‘know all along’ that I never actually wrote down?", "How do I set up a decision journal?", "How should boards review failed decisions fairly?"]
},
{
    id: 15, category: "decision", title: "Overconfidence Effect", subtitle: "Knowing less than we think",
    summary: "We systematically overestimate our knowledge, our skills and the precision of our predictions — experts included.",
    explanation: "Overconfidence is not about confidence in the everyday sense but about miscalibration: the gap between what we believe we know and what we actually know. When people give ranges they are ‘98% sure’ contain the answer, the true answer falls outside far more often than 2%. Most drivers, lovers and managers also rate themselves above average — a statistical impossibility.",
    example: "In calibration studies, people asked for 98% confidence intervals on quantities (such as the length of the Nile) miss the true value around 40% of the time. Large projects such as the Sydney Opera House ran years late and many times over budget because planners were sure of their estimates.",
    detect: "Ask how often you have been right in the past when you felt this sure. If you have never tracked it, assume you are overconfident.",
    counter: [
        "Widen your ranges and plan for more than one scenario.",
        "Track your predictions and calibrate against results.",
        "Ask, ‘How could I be wrong?’ and list at least three ways."
    ],
    insight: "Alpert and Raiffa’s early work on calibration, and much research since, finds that expertise often increases confidence faster than it increases accuracy. Optimism and overconfidence are separate but compound each other.",
    quiz: [
        { q: "You give a range for the population of Nigeria that you are 90% sure contains the true value. If you are well calibrated, how often should such ranges miss?",
          options: ["Never", "About 1 time in 10", "About half the time", "It depends on how wide the range is"], answer: 1,
          why: "90% confidence means 10% misses. Typical people miss 40–60% of the time at that stated confidence — the signature of overconfidence." },
        { q: "A survey finds 80% of drivers rate themselves as above-average. What does this show?",
          options: ["Most drivers are genuinely skilled", "At least many of them must be overconfident, since only half can be above the median", "The survey was badly worded", "Driving skill is hard to measure"], answer: 1,
          why: "Only 50% can be above the median. The excess reveals systematic self-overestimation." },
        { q: "Which practice best counters overconfidence in a forecast?",
          options: ["Asking the most senior expert", "Recording predictions with probabilities and scoring them later", "Using more decimal places", "Presenting the forecast confidently"], answer: 1,
          why: "Scoring predictions over time is the only reliable way to discover and correct miscalibration." }
    ],
    probes: ["Where am I most likely miscalibrated?", "How do superforecasters stay calibrated?", "Does overconfidence ever help?"]
},
{
    id: 16, category: "decision", title: "Chauffeur Knowledge", subtitle: "Performing understanding",
    summary: "Some people have learned to talk about a subject fluently without understanding it — and we routinely mistake that performance for expertise.",
    explanation: "Real knowledge comes from years of grappling with a subject; chauffeur knowledge is memorised talk. It is common among commentators, executives and anyone whose job is to sound knowledgeable. The tell is what happens when you leave the script: real experts can answer follow-up questions, admit the limits of their knowledge and explain things simply; chauffeurs cannot.",
    example: "A well-known anecdote tells of Max Planck’s chauffeur who had heard the physicist’s lecture so often that he offered to give it himself. He delivered it perfectly — until a professor asked a question, and the chauffeur replied that it was so simple his driver would answer it.",
    detect: "Ask a second- and third-level ‘why’. Notice whether the speaker can step outside prepared material or only repeats it in new words.",
    counter: [
        "Probe with specific follow-up questions, not general ones.",
        "Value people who say ‘I don’t know’ and draw the limits of their competence.",
        "Apply the same test to yourself: can you explain it simply to a novice?"
    ],
    insight: "Warren Buffett’s ‘circle of competence’ captures the remedy: know the boundary of what you genuinely understand. Research on the ‘illusion of explanatory depth’ (Rozenblit & Keil, 2002) shows people overrate how well they understand everyday mechanisms until asked to explain them step by step.",
    quiz: [
        { q: "A CEO gives a fluent talk on AI strategy. What question would best distinguish real knowledge from chauffeur knowledge?",
          options: ["How many years have you been CEO?", "Walk me through how this model would fail on our data, and what you would do about it", "Which conference did you attend last?", "Do you believe in AI?"], answer: 1,
          why: "A specific, off-script question about failure modes requires genuine understanding to answer." },
        { q: "In the ‘illusion of explanatory depth’ studies, what reduced people’s confidence in their understanding of a zipper or a toilet?",
          options: ["Seeing a diagram", "Being asked to write a step-by-step explanation of how it works", "Being told experts disagreed", "Being paid for accuracy"], answer: 1,
          why: "Attempting a detailed explanation exposed the gaps that fluent familiarity had hidden." },
        { q: "Which behaviour is the strongest signal of real expertise?",
          options: ["Using a lot of technical vocabulary", "Clearly stating what they don’t know and where their knowledge ends", "Speaking quickly and confidently", "Having many media appearances"], answer: 1,
          why: "Real experts know the shape of their ignorance. Chauffeurs avoid admitting limits." }
    ],
    probes: ["Where might I be running on chauffeur knowledge?", "How do I interview for real expertise?", "What is the illusion of explanatory depth?"]
},
{
    id: 17, category: "decision", title: "Illusion of Control", subtitle: "Pressing buttons that do nothing",
    summary: "We believe we can influence outcomes that are in fact governed by chance or by forces we don’t control.",
    explanation: "The feeling of control is soothing, so we create it where none exists. Gamblers throw dice harder when they want high numbers; lottery players feel luckier choosing their own numbers. Organisations do it too, with ‘placebo buttons’: crosswalk buttons that are not connected, office thermostats that are dummies. Sometimes the illusion helps us cope — but it also leads us to over-invest in things we can’t steer.",
    example: "Ellen Langer (1975) found that office workers who chose their own lottery ticket demanded significantly more money to sell it back than those who were handed one — as if choosing had improved its chances.",
    detect: "Ask whether there is any mechanism by which your action changes the outcome. If you can’t name one, you may be enjoying an illusion.",
    counter: [
        "Separate what you control (inputs, process) from what you don’t (outcomes, markets).",
        "Look at how outcomes vary among people who all do the ‘right’ things.",
        "Put effort where your influence is measurable."
    ],
    insight: "Langer’s research showed that elements of skill — choice, familiarity, competition, involvement — increase the illusion even in purely chance-based tasks.",
    quiz: [
        { q: "In Langer’s lottery study, what did people who chose their own ticket do?",
          options: ["Buy more tickets", "Demand a much higher price to give their ticket up", "Become more risk-averse", "Win more often"], answer: 1,
          why: "Choosing created a sense of control, which made the ticket feel more valuable even though its odds were identical." },
        { q: "Many elevator ‘door close’ buttons have no effect in normal operation. Why might building operators keep them?",
          options: ["Regulations require them", "Pressing them gives people a reassuring sense of control", "They save energy", "They are needed for emergencies only"], answer: 1,
          why: "Placebo buttons reduce frustration by offering the feeling, not the reality, of control. (In some systems they work only for firefighters or service mode.)" },
        { q: "A fund manager attributes a great year to her ‘market timing’. What test would best check for an illusion of control?",
          options: ["Her performance across many years versus a passive benchmark", "Her personal confidence rating", "The size of her fund", "Feedback from her clients"], answer: 0,
          why: "Only long-run performance against a benchmark separates skill from luck." }
    ],
    probes: ["Where am I pressing placebo buttons in my life?", "How does illusion of control affect managers?", "When is a sense of control actually healthy?"]
},
{
    id: 18, category: "social", title: "Incentive Super-Response Tendency", subtitle: "People do what you pay for",
    summary: "People respond to incentives powerfully and literally — often in ways that defeat the purpose the incentive was meant to serve.",
    explanation: "Incentives change behaviour faster than persuasion, values or rules. But they reward what is measured, not what is meant. When the metric and the goal diverge, people optimise the metric. Charlie Munger said he underestimated the power of incentives his whole life. To understand behaviour, look first at what people are paid to do.",
    example: "Under French colonial rule in Hanoi, authorities paid a bounty for every rat tail delivered. Soon rat-catchers were cutting off tails and releasing rats to breed, and some began farming them. Lawyers paid by the hour are similarly not rewarded for finishing quickly.",
    detect: "Ask: who is paid how, and for what? Where could someone hit the target without achieving the goal?",
    counter: [
        "Before introducing an incentive, list how a cynical person could game it.",
        "Reward outcomes as close to the true goal as possible, not proxies.",
        "When taking advice, understand the adviser’s incentives first."
    ],
    insight: "This tendency underlies Goodhart’s law: when a measure becomes a target, it ceases to be a good measure. Munger’s advice: “Never ask a barber if you need a haircut.”",
    quiz: [
        { q: "A call centre rewards agents for short average call times. What is the most likely side effect?",
          options: ["Better customer satisfaction", "Agents ending or transferring calls before problems are solved", "Lower absenteeism", "Fewer calls overall"], answer: 1,
          why: "Agents optimise the measured metric (duration), not the goal (solving problems), so calls get shorter and repeat calls rise." },
        { q: "What does Goodhart’s law say?",
          options: ["Incentives always improve performance", "When a measure becomes a target, it ceases to be a good measure", "People prefer intrinsic rewards", "Bonuses should be paid annually"], answer: 1,
          why: "Once people are rewarded for hitting a number, they find ways to hit it that break its link to the underlying goal." },
        { q: "A financial adviser recommends a product that pays him commission. What is the best response?",
          options: ["Assume he is dishonest", "Ask how he is paid and seek a second opinion from someone without that incentive", "Accept, as he is the expert", "Negotiate the fee down"], answer: 1,
          why: "The issue is not honesty but structure: incentives bias judgement even in sincere people. Independent advice corrects for it." }
    ],
    probes: ["Which incentives in my team might be gamed?", "How do I design a bonus that resists Goodhart’s law?", "Why did Munger call incentives the most powerful force?"]
},
{
    id: 19, category: "probability", title: "Regression to the Mean", subtitle: "Extremes don’t last",
    summary: "Extreme results tend to be followed by more average ones — not because of anything we did, but because extremes usually contain a large dose of luck.",
    explanation: "Any outcome that combines skill and chance will drift back towards the average after an extreme. The best performers this year will, on average, do slightly worse next year; the worst will do better. We see these movements and invent causes: the praise ‘made them lazy’, the treatment ‘cured them’, the new manager ‘turned it round’.",
    example: "Daniel Kahneman recalls Israeli flight instructors who believed punishment worked better than praise: pilots who were praised after an excellent landing usually did worse next time, while those scolded after a bad landing improved. Both changes were mostly regression to the mean.",
    detect: "When something improves after an extreme low (or worsens after an extreme high), ask whether it would have moved anyway without any intervention.",
    counter: [
        "Use a control group: compare with similar extremes that received no intervention.",
        "Judge performance over many periods, not one extreme episode.",
        "Be wary of interventions launched only when things hit a peak or trough."
    ],
    insight: "Francis Galton first described regression while studying the heights of parents and children: very tall parents tend to have children who are tall, but less extreme. The phenomenon is purely statistical.",
    quiz: [
        { q: "A company hires consultants only after its worst sales quarter in a decade. The next quarter improves. What can you conclude about the consultants?",
          options: ["They clearly worked", "Little, because sales would likely have improved anyway after such an extreme low", "They made things worse", "Their fee was justified"], answer: 1,
          why: "Interventions triggered by extreme lows will appear effective because of regression alone. A comparison group is needed." },
        { q: "Why did the Israeli flight instructors conclude punishment works better than praise?",
          options: ["Pilots feared punishment", "Performance after extreme landings regressed to the mean, regardless of feedback", "Praise was given inconsistently", "Pilots preferred harsh feedback"], answer: 1,
          why: "Excellent landings were usually followed by worse ones and bad ones by better ones — independent of what the instructor said." },
        { q: "A school’s lowest-scoring 10% of pupils attend extra tutoring and improve on the next test. What is the best way to measure the tutoring’s real effect?",
          options: ["Compare their scores before and after", "Compare with equally low-scoring pupils who did not get tutoring", "Ask pupils whether it helped", "Compare with the top 10%"], answer: 1,
          why: "Low scorers will partly bounce back anyway. Only a comparable untreated group isolates the tutoring effect." }
    ],
    probes: ["Which ‘turnarounds’ I’ve seen were just regression?", "How does regression affect performance reviews?", "How can I design an intervention test that accounts for regression?"]
},
{
    id: 20, category: "decision", title: "Outcome Bias", subtitle: "Judging decisions by their results",
    summary: "We judge a decision by how it turned out rather than by the quality of the process — so we praise lucky gambles and punish sound choices that met bad luck.",
    explanation: "Results are visible and easy to evaluate; the quality of a decision is not. In an uncertain world, good decisions sometimes lead to bad results and reckless ones sometimes succeed. Judging by outcomes teaches the wrong lessons: it rewards luck, punishes prudent risk-taking and encourages people to hide reasonable bets that might fail.",
    example: "Imagine a million monkeys picking stocks at random. After ten years, a handful will have spectacular records purely by chance, and the media will celebrate them as geniuses. Similarly, a surgeon judged only by whether her last three patients survived tells you almost nothing.",
    detect: "Ask what was known at the time, what alternatives were considered and how risks were weighed. Would you call it a good decision if the dice had landed differently?",
    counter: [
        "Evaluate decisions on information, process and reasoning available at the time.",
        "Use large samples before judging skill from results.",
        "Reward people for well-reasoned decisions even when they don’t pay off."
    ],
    insight: "Baron and Hershey (1988) showed that people rated an identical medical decision as worse when they were told the patient died than when the patient survived — the outcome contaminated the judgement of the choice itself.",
    quiz: [
        { q: "Two poker players both go all-in with the same strong hand. One wins, one loses to a lucky draw. How should their decisions be rated?",
          options: ["The winner made the better decision", "Both made equally good decisions", "The loser made the better decision because he took more risk", "It can’t be determined"], answer: 1,
          why: "Identical decisions under identical information have identical quality. Only the luck differed." },
        { q: "In Baron and Hershey’s study, what changed participants’ rating of a surgeon’s decision?",
          options: ["The surgeon’s experience", "Whether they were told the patient lived or died", "The cost of the operation", "The hospital’s reputation"], answer: 1,
          why: "The decision was identical; only the outcome differed, yet ratings changed — the definition of outcome bias." },
        { q: "A manager wants to evaluate a new hire’s decision quality fairly. What is the best method?",
          options: ["Check whether last quarter’s targets were met", "Review a sample of decisions with the reasoning documented at the time", "Ask the team for gut feelings", "Compare salaries"], answer: 1,
          why: "Documented reasoning lets you judge the process independently of luck-driven results." }
    ],
    probes: ["Which of my ‘failures’ were actually good decisions?", "How do poker players separate luck from skill?", "How should leaders reward intelligent risk-taking?"]
}
];
