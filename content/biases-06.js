// Chapters 51–60.
module.exports = [
{
    id: 51, category: "decision", title: "Hyperbolic Discounting", subtitle: "Why ‘now’ beats ‘later’ — inconsistently",
    summary: "We value immediate rewards far more than future ones, and our patience flips depending on whether the trade-off is near or far away.",
    explanation: "A rational discount rate would be constant: a day’s wait should cost the same whether it is today versus tomorrow or day 365 versus day 366. Instead, our discount curve is steep near the present and flat in the distance. That is why we make patient plans for the future and abandon them when the future arrives.",
    example: "Asked to choose, many people prefer $100 today over $110 tomorrow, yet prefer $110 in 366 days over $100 in 365 days — the same one-day trade-off, opposite choices. In Walter Mischel’s ‘marshmallow’ studies, children struggled to wait for a second treat when the first was in front of them.",
    detect: "Compare how you choose for ‘next year’ versus ‘right now’. If you plan to save, exercise or study but don’t when the moment comes, discounting is at work.",
    counter: [
        "Pre-commit: automate savings and book commitments in advance.",
        "Remove immediate temptations from view.",
        "Imagine your future self vividly when making trade-offs."
    ],
    insight: "Richard Thaler and Shlomo Benartzi’s ‘Save More Tomorrow’ programme (2004) asked employees to commit future pay rises to savings. Because the cost lay in the future, participation was high — and savings rates roughly tripled over a few years.",
    quiz: [
        { q: "Someone prefers $100 now over $110 tomorrow but $110 in 366 days over $100 in 365 days. What does this reveal?",
          options: ["Consistent impatience", "Time-inconsistent preferences typical of hyperbolic discounting", "A rational interest calculation", "Risk aversion"], answer: 1,
          why: "The same one-day delay is valued differently depending on how close it is to now." },
        { q: "Why did ‘Save More Tomorrow’ succeed where ordinary savings appeals failed?",
          options: ["It paid higher interest", "It asked people to commit future pay rises, so the sacrifice felt distant", "It was mandatory", "It used social proof"], answer: 1,
          why: "Committing future income exploits the flat, patient part of the discount curve." },
        { q: "Which is the most effective defence against hyperbolic discounting?",
          options: ["More willpower in the moment", "Pre-commitment devices that remove the choice when temptation arrives", "Ignoring the future", "Waiting until you feel motivated"], answer: 1,
          why: "Willpower fails at the steep part of the curve; commitments made in advance remove the decision." }
    ],
    probes: ["Where do my plans collapse at the moment of action?", "Design a pre-commitment device for one of my goals.", "What did the marshmallow follow-up studies find?"]
},
{
    id: 52, category: "social", title: "The ‘Because’ Justification", subtitle: "Any reason is better than none",
    summary: "We are far more willing to comply with a request when it comes with a reason — even when the reason is empty.",
    explanation: "The word ‘because’ triggers an automatic acceptance routine: a justification signals that the request is legitimate. People rarely check whether the reason actually adds information. This makes explanations powerful tools of persuasion — and makes waiting, delays and rules far easier to accept when they are explained.",
    example: "In Ellen Langer’s copy-machine experiment (1978), 60% let someone cut the queue who asked ‘May I use the Xerox machine?’ Adding ‘because I have to make copies’ — no new information — raised compliance to 93%, almost as high as with a real reason (94%).",
    detect: "When you agree to something, ask whether the reason you were given actually justifies it, or merely sounds like a reason.",
    counter: [
        "Separate the existence of a reason from its quality.",
        "For important requests, ask ‘Why does that justify it?’",
        "When leading others, always give the real reason — it builds acceptance."
    ],
    insight: "Langer’s effect was strongest for small requests. For larger favours (20 copies), empty reasons no longer worked — people started to process the justification mindfully.",
    quiz: [
        { q: "In Langer’s study, what happened when people asked to cut the queue ‘because I have to make copies’?",
          options: ["Compliance fell", "Compliance rose to almost the same level as with a genuine reason", "No change", "People became angry"], answer: 1,
          why: "The empty reason raised compliance from 60% to 93% — the word ‘because’ did the work." },
        { q: "When did empty reasons stop working in Langer’s experiment?",
          options: ["For small requests", "When the request was larger, so people paid closer attention", "When the requester was a woman", "In the afternoon"], answer: 1,
          why: "Bigger stakes triggered mindful processing, exposing the empty reason." },
        { q: "An airline announces ‘a delay due to operational reasons’. Why do passengers stay calmer than with no explanation?",
          options: ["They understand aviation", "The presence of a reason — even a vague one — increases acceptance", "Airlines offer compensation", "Passengers are patient"], answer: 1,
          why: "An explanation, however thin, signals legitimacy and reduces frustration." }
    ],
    probes: ["Where am I accepting empty justifications?", "How can I give better reasons when leading change?", "What were the details of the Xerox experiment?"]
},
{
    id: 53, category: "decision", title: "Decision Fatigue", subtitle: "Why late decisions are lazy",
    summary: "After many decisions, the quality of our choices drops — we default to the easiest option or avoid deciding altogether.",
    explanation: "Weighing options takes effort. As a long day of decisions goes on, people increasingly choose the default, accept the status quo or act impulsively. Salespeople, schedulers and supermarket checkouts exploit this by presenting important choices late. The underlying ‘ego depletion’ theory is disputed, but the practical pattern of tired decisions is widely observed.",
    example: "Danziger, Levav and Avnaim-Pesso (2011) reported that Israeli parole judges granted parole in about 65% of cases at the start of a session and close to 0% just before a food break — then back to 65% afterwards. Critics argue that case scheduling explains part of this effect.",
    detect: "Notice when you start choosing ‘whatever is easiest’ or postponing. Check how many decisions you have made already today.",
    counter: [
        "Schedule important decisions early or after breaks.",
        "Reduce trivial choices with routines and defaults.",
        "Decide in advance with rules, so the tired self has nothing to weigh."
    ],
    insight: "The ‘ego depletion’ effect that underpins decision fatigue failed to replicate in a large multi-lab study (Hagger et al., 2016). Treat the parole-judge finding as suggestive, not settled — but routines that reduce decision load remain sound advice.",
    quiz: [
        { q: "What pattern did the parole-judge study report?",
          options: ["Parole rates were constant", "Favourable rulings fell over a session and recovered after a food break", "Judges were harsher in the morning", "Only female judges were affected"], answer: 1,
          why: "Approvals fell from about 65% to near zero before breaks and recovered afterwards — though the cause is debated." },
        { q: "Why should the ego-depletion explanation be treated with caution?",
          options: ["It was never studied", "A large multi-lab replication failed to find the effect", "It only applies to children", "It was proved fraudulent"], answer: 1,
          why: "Hagger et al. (2016) found little evidence for ego depletion; the practical pattern may have other causes." },
        { q: "You have to make an important hiring decision. Based on decision-fatigue research, when should you schedule it?",
          options: ["At the end of a long day of meetings", "Early in the day or after a break, with criteria set in advance", "Whenever the candidate prefers", "During lunch"], answer: 1,
          why: "Fresh timing plus predefined criteria reduce the risk of defaulting to the easy option." }
    ],
    probes: ["When in my day are my decisions worst?", "Which choices could I turn into routines?", "What is the replication debate around ego depletion?"]
},
{
    id: 54, category: "memory", title: "Contagion Bias", subtitle: "Objects carry no curse",
    summary: "We believe objects absorb the essence of people or events they touched — so we refuse a sweater once worn by a villain or treasure a celebrity’s used item.",
    explanation: "‘Magical contagion’ is an intuitive belief that contact transfers properties permanently. It once protected us from disease, but today it makes us reject harmless things and overvalue souvenirs. Rationally, a washed sweater is the same sweater, whoever wore it.",
    example: "Paul Rozin and colleagues found that many people refuse to drink juice that a sterilised cockroach has touched, or to wear a laundered sweater once owned by Hitler. Conversely, items owned by celebrities fetch huge prices at auction — even mundane ones.",
    detect: "Ask whether the object has physically changed, or only its history. If only the history has changed, contagion is driving your reaction.",
    counter: [
        "Separate physical facts from symbolic associations.",
        "Ask what you would pay or decide if you didn’t know the object’s history.",
        "Use contagion consciously only where meaning matters (heirlooms, gifts)."
    ],
    insight: "Rozin and Nemeroff described contagion as one of the ‘laws of sympathetic magic’ alongside similarity — people also refuse fudge shaped like dog faeces, though they know it is fudge.",
    quiz: [
        { q: "Many people refuse to wear a thoroughly washed sweater once owned by a notorious dictator. What explains this?",
          options: ["Hygiene concerns", "Magical contagion — the belief that contact transfers essence", "Social proof", "Loss aversion"], answer: 1,
          why: "Nothing physical remains, yet people feel the sweater carries something of its owner." },
        { q: "Why do ordinary objects owned by celebrities sell for high prices?",
          options: ["They are rare materials", "Buyers believe contact with the celebrity adds value", "Auction houses inflate prices", "Taxes are lower"], answer: 1,
          why: "Positive contagion makes contact with admired people feel valuable." },
        { q: "Which question best neutralises contagion bias when evaluating a second-hand item?",
          options: ["Who owned it?", "Has it physically changed, and what would I pay without knowing its history?", "Is it fashionable?", "How old is it?"], answer: 1,
          why: "Removing the history isolates the item’s actual properties." }
    ],
    probes: ["Where do symbolic associations steer my purchases?", "What are the ‘laws of sympathetic magic’?", "How do brands use positive contagion?"]
},
{
    id: 55, category: "probability", title: "The Problem with Averages", subtitle: "Bill Gates walks into a bar",
    summary: "Averages hide the distribution behind them. In skewed worlds, one extreme value can make the average meaningless.",
    explanation: "Averages work well for normally distributed things like height. But income, book sales, company size, city populations and investment returns follow power laws, where a few extremes dominate. In these domains, the mean misleads and the median or full distribution matters more.",
    example: "If Bill Gates walks into a bar with 50 people, the average wealth jumps by over a billion dollars while the median barely moves. A river with an average depth of one metre can still drown you if its middle is four metres deep.",
    detect: "Before trusting an average, ask what the distribution looks like. If outliers can be enormous, the average tells you little.",
    counter: [
        "Ask for the median and the range alongside the mean.",
        "Plot the distribution before summarising it.",
        "In extreme-valued domains, plan for the tails, not the average."
    ],
    insight: "Nassim Taleb distinguishes ‘Mediocristan’ (height, weight) from ‘Extremistan’ (wealth, book sales, pandemics). Averages are informative in the first and dangerous in the second.",
    quiz: [
        { q: "A billionaire joins 50 people in a bar. What happens to the mean and median wealth?",
          options: ["Both rise sharply", "The mean rises sharply; the median barely changes", "The median rises; the mean is unchanged", "Neither changes"], answer: 1,
          why: "One extreme value shifts the mean while the middle of the distribution stays put." },
        { q: "Which of these is best summarised by an average?",
          options: ["Book sales per author", "Adult body height", "Startup valuations", "City populations"], answer: 1,
          why: "Height is roughly normally distributed; the others are dominated by extremes." },
        { q: "A fund reports an ‘average client return of 12%’. What is the most useful follow-up question?",
          options: ["Which year?", "What is the median return and the spread across clients?", "Who manages the fund?", "Is it tax-free?"], answer: 1,
          why: "A few huge winners can inflate the mean; the median and spread show typical experience." }
    ],
    probes: ["Which averages in my work hide the distribution?", "Explain Mediocristan versus Extremistan.", "When should I use the median instead of the mean?"]
},
{
    id: 56, category: "social", title: "Motivation Crowding", subtitle: "When money kills good will",
    summary: "Paying people for something they do out of intrinsic motivation can reduce their motivation, turning a social favour into a transaction.",
    explanation: "We operate in two worlds: a social world of norms and goodwill, and a market world of prices. Introducing money into social relationships can crowd out the intrinsic reasons people had — duty, pride, kindness — so effort declines when pay is too low or stops.",
    example: "Uri Gneezy and Aldo Rustichini (2000) studied Israeli day-care centres that introduced a small fine for late pick-ups. Late arrivals increased: the fine turned a moral obligation into a price. When the fine was removed, lateness stayed high. Bruno Frey found Swiss residents were less willing to accept a nuclear waste site when offered compensation.",
    detect: "Before adding pay or penalties, ask what currently motivates people. If it’s duty, pride or relationships, a price may replace it.",
    counter: [
        "Use recognition and meaning before money for voluntary efforts.",
        "If you pay, pay properly — or not at all.",
        "Preserve social norms by framing rewards as appreciation, not price."
    ],
    insight: "Gneezy and Rustichini’s companion paper is titled ‘Pay Enough or Don’t Pay at All’: students paid a tiny amount for collecting donations collected less than unpaid students.",
    quiz: [
        { q: "Day-care centres introduced a small fine for late pick-ups. What happened?",
          options: ["Late arrivals fell sharply", "Late arrivals increased, as the fine became a price for lateness", "Parents protested and withdrew", "No change"], answer: 1,
          why: "The fine replaced the moral obligation with a market transaction, so lateness rose." },
        { q: "What happened when the day-care centres removed the fine?",
          options: ["Lateness returned to its original low level", "Lateness stayed high — the social norm did not recover", "Lateness disappeared", "Parents arrived early"], answer: 1,
          why: "Once crowded out, intrinsic motivation doesn’t automatically come back." },
        { q: "A charity wants volunteers to collect more donations. Based on Gneezy’s research, which plan is riskiest?",
          options: ["Paying a small token amount per hour", "Paying a substantial wage", "Not paying and emphasising the cause", "Public recognition for top collectors"], answer: 0,
          why: "A tiny payment crowds out intrinsic motivation without providing real financial motivation." }
    ],
    probes: ["Where might rewards backfire in my team?", "How should a charity motivate volunteers?", "What is the difference between social and market norms?"]
},
{
    id: 57, category: "social", title: "Twaddle Tendency", subtitle: "Big words hiding empty thought",
    summary: "We use — and are impressed by — verbose, jargon-filled language that conceals a lack of clear ideas.",
    explanation: "Elaborate words can disguise ignorance. Speakers fill silence with fluent nonsense; audiences mistake complexity for depth. Charlie Munger coined ‘twaddle tendency’ for this habit. Clear thinking and clear language go together: if you can’t say it simply, you may not understand it.",
    example: "Daniel Oppenheimer’s study ‘Consequences of Erudite Vernacular Utilized Irrespective of Necessity’ (2006) found that essays written with needlessly complex words were rated as written by less intelligent authors. The Sokal hoax (1996) saw a nonsense physics paper published in a cultural-studies journal because it used fashionable jargon.",
    detect: "Try to restate a statement in a single plain sentence. If you can’t, it may contain no claim at all.",
    counter: [
        "Ask ‘What exactly do you mean? Give an example.’",
        "Write your own ideas in short, concrete sentences.",
        "Value silence over filler when you don’t know."
    ],
    insight: "Munger observed that twaddle wastes the time of those doing serious work. Clarity is not a stylistic preference — it is a test of whether the thinking holds.",
    quiz: [
        { q: "In Oppenheimer’s study, how were authors of needlessly complex texts judged?",
          options: ["As more intelligent", "As less intelligent", "No difference", "As more creative"], answer: 1,
          why: "Unnecessary complexity made authors seem less intelligent — though people still produce it." },
        { q: "What was the Sokal hoax?",
          options: ["A fake scientific dataset", "A nonsense paper full of jargon accepted by an academic journal", "A plagiarism scandal", "A stock market fraud"], answer: 1,
          why: "Alan Sokal showed that fashionable language could pass for substance." },
        { q: "A consultant says ‘we will leverage synergistic paradigms to operationalise value’. What is the best response?",
          options: ["Nod to look informed", "Ask for one concrete example of what will change and how it will be measured", "Use similar language back", "Request a longer report"], answer: 1,
          why: "Demanding concreteness reveals whether there is a real idea behind the words." }
    ],
    probes: ["Rewrite this paragraph of mine in plain language.", "How do I spot twaddle in reports?", "What did the Sokal hoax prove — and not prove?"]
},
{
    id: 58, category: "probability", title: "Will Rogers Phenomenon", subtitle: "Raise two averages by moving one item",
    summary: "Moving an element from one group to another can raise the average of both groups — while nothing has really improved.",
    explanation: "If you move an item that is below the average of group A but above the average of group B, both averages rise. This statistical artefact, also called stage migration, makes performance look better without any underlying change — in medicine, sales territories and portfolio management.",
    example: "Humorist Will Rogers joked that when the Okies left Oklahoma for California, they raised the average intelligence of both states. In cancer research, better imaging moves patients with tiny metastases from ‘early stage’ to ‘late stage’ — improving survival statistics for both stages without anyone living longer (Feinstein et al., 1985).",
    detect: "When multiple group averages improve at once, ask whether group membership — classifications, boundaries, definitions — changed.",
    counter: [
        "Check the total, not just the subgroup averages.",
        "Ask whether classification criteria changed between periods.",
        "Compare like with like across time."
    ],
    insight: "Alvan Feinstein named stage migration the ‘Will Rogers phenomenon’ in 1985, showing that improved diagnostics had inflated stage-specific lung-cancer survival rates.",
    quiz: [
        { q: "A company moves its weakest salesperson from the strong team to the weak team. Both team averages rise. What has improved?",
          options: ["Both teams’ performance", "Nothing — total sales are unchanged; only the averages moved", "The weak salesperson’s skills", "Management quality"], answer: 1,
          why: "Reallocation shifted averages; the overall result is identical." },
        { q: "Better scans detect tiny tumours and reclassify patients to a later cancer stage. What happens to survival statistics?",
          options: ["Both stages show better survival without any real change", "Both stages show worse survival", "Only later stages improve", "Nothing changes"], answer: 0,
          why: "Healthier patients move up a stage, improving the averages of both groups." },
        { q: "What is the best check when a reorganisation improves every department’s average metric?",
          options: ["Celebrate", "Check whether the organisation-wide total improved and whether group boundaries changed", "Survey employees", "Repeat the reorganisation"], answer: 1,
          why: "If the total is flat, the subgroup improvements are an artefact of reclassification." }
    ],
    probes: ["Where might reclassification be flattering my metrics?", "Explain stage migration in cancer statistics.", "How do I audit group-level KPIs?"]
},
{
    id: 59, category: "decision", title: "Information Bias", subtitle: "More data, worse decisions",
    summary: "We seek more information even when it cannot change our decision — wasting time and sometimes clouding judgement.",
    explanation: "Gathering information feels responsible, so we keep collecting long after it is useful. Extra data delays decisions, costs money and can distract from the few factors that matter. The key question is not ‘could this be relevant?’ but ‘would this change what I do?’",
    example: "In a study by Baron, Beattie and Hershey (1988), doctors facing a diagnosis already strongly indicated by evidence still ordered tests that could not change the treatment decision. Organisations commission studies to delay uncomfortable choices.",
    detect: "Before seeking more information, write down what you would do if the answer were X and if it were Y. If both lead to the same action, stop.",
    counter: [
        "Define in advance which information would change your decision.",
        "Set deadlines for research.",
        "Focus on the few variables that matter most."
    ],
    insight: "Daniel Kahneman notes that experts often perform worse with more cues because irrelevant data dilutes the diagnostic ones. Simple models with few variables frequently outperform complex ones.",
    quiz: [
        { q: "A doctor orders a costly test whose result would not change the treatment. What bias is this?",
          options: ["Information bias", "Anchoring", "Contrast effect", "Liking bias"], answer: 0,
          why: "The information is sought even though it cannot alter the decision." },
        { q: "What is the most efficient question before commissioning more research?",
          options: ["Could this be relevant?", "Would any plausible answer change what we decide to do?", "Can we afford it?", "Who else has done this research?"], answer: 1,
          why: "If no plausible result would change your action, the information has no decision value." },
        { q: "Why can more information make predictions worse?",
          options: ["It can’t — more is always better", "Irrelevant information dilutes attention to the few factors that matter", "Computers can’t process it", "It makes people less confident"], answer: 1,
          why: "Noise crowds out signal, and confidence rises without accuracy." }
    ],
    probes: ["What information am I gathering that won’t change my decision?", "How do I set a research cut-off?", "Why do simple models often beat experts?"]
},
{
    id: 60, category: "decision", title: "Effort Justification", subtitle: "Why we overvalue what we toiled for",
    summary: "When we invest a lot of effort in something, we overvalue the result — to justify the effort to ourselves.",
    explanation: "Hard work creates dissonance if the result is mediocre, so we raise our assessment of the result. Hazing rituals, tough admissions processes and self-assembled furniture all benefit: the pain inflates the value. This leads us to defend projects and groups that cost us dearly.",
    example: "Aronson and Mills (1959) found women who endured an embarrassing initiation to join a dull discussion group rated it more interesting than those with a mild or no initiation. Norton, Mochon and Ariely’s ‘IKEA effect’ (2012) showed people valued their self-assembled boxes almost as much as expert-built ones.",
    detect: "Ask whether you would value this result as highly if someone else had produced it effortlessly.",
    counter: [
        "Evaluate results as if someone else had made them.",
        "Ask outsiders for an independent assessment.",
        "Separate pride in effort from judgement of quality."
    ],
    insight: "The IKEA effect only held when the assembly was completed. Participants who built and then destroyed their creations, or failed to finish, showed no extra valuation.",
    quiz: [
        { q: "In Aronson and Mills’ study, who rated a boring group discussion as most interesting?",
          options: ["Those with no initiation", "Those with a mild initiation", "Those with a severe, embarrassing initiation", "All rated it equally"], answer: 2,
          why: "The greater the effort to join, the greater the need to justify it by valuing the group." },
        { q: "What does the ‘IKEA effect’ describe?",
          options: ["Preference for Scandinavian design", "Overvaluing things we built ourselves", "Buying more than planned in big stores", "Preferring flat-pack furniture"], answer: 1,
          why: "Self-assembly inflates the value we place on the result." },
        { q: "A team has spent two years building an internal tool. A cheaper commercial product would do better. Why do they resist switching?",
          options: ["Rational cost analysis", "Effort justification makes them overvalue the tool they built", "Commercial tools are always worse", "Lack of budget"], answer: 1,
          why: "Their invested effort inflates the perceived quality of their own creation." }
    ],
    probes: ["Which of my projects do I overvalue because they were hard?", "How can teams evaluate their own products objectively?", "What are the limits of the IKEA effect?"]
}
];
