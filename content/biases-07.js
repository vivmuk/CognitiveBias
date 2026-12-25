// Chapters 61–70.
module.exports = [
{
    id: 61, category: "probability", title: "The Law of Small Numbers", subtitle: "Small samples produce extreme results",
    summary: "We forget that small samples vary wildly, so we find ‘patterns’ in extreme results that are really just noise.",
    explanation: "The smaller the group, the more likely it is to show extreme values — highest and lowest. When we rank small units such as schools, stores or towns, the top and bottom of the list are crowded with small ones. People then invent causal stories for what is simply statistical scatter.",
    example: "Wainer and Zwerling (2006) noted that the US schools with the highest test scores were disproportionately small — prompting the Gates Foundation to fund smaller schools. But the lowest-scoring schools were small too. Kidney-cancer rates are both highest and lowest in small rural US counties for the same reason.",
    detect: "When you see a surprising top or bottom ranking, check the sample sizes. If the extremes are dominated by small units, suspect noise.",
    counter: [
        "Always look at the sample size behind a figure.",
        "Compare against what chance alone would produce.",
        "Look at both ends of the ranking, not just the top."
    ],
    insight: "Tversky and Kahneman coined the ‘belief in the law of small numbers’ (1971), showing that even research psychologists expected small samples to resemble the population far more than they do.",
    quiz: [
        { q: "The highest-performing schools in a ranking are mostly small. What should you check before concluding small schools are better?",
          options: ["Teacher salaries", "Whether the lowest-performing schools are also mostly small", "Building age", "Parent satisfaction"], answer: 1,
          why: "If small schools dominate both extremes, size produces variance, not quality." },
        { q: "Hospital A has 15 births a day and Hospital B has 45. Which will record more days on which over 60% of babies are boys?",
          options: ["Hospital A, the smaller one", "Hospital B, the larger one", "About the same", "Cannot be determined"], answer: 0,
          why: "Smaller samples deviate more from 50%, so extreme days are more common in the small hospital." },
        { q: "A store with 30 customers a day has the region’s highest satisfaction score. What is the most cautious interpretation?",
          options: ["It has the best service", "Its small sample makes extreme scores — high or low — more likely", "Its staff should train others", "Customers there are less critical"], answer: 1,
          why: "With few customers, scores swing widely; the top spot may be noise." }
    ],
    probes: ["Which of my rankings are driven by small samples?", "Explain the hospital problem.", "How large a sample do I need?"]
},
{
    id: 62, category: "social", title: "Handle Your Expectations", subtitle: "Beliefs that fulfil themselves",
    summary: "Expectations shape outcomes — in others’ performance, in our own experience and in how markets react — often more than we realise.",
    explanation: "Expectations change reality in two ways. They change behaviour (teachers treat ‘promising’ pupils differently, so they progress) and they change perception (a wine tastes better when we think it is expensive). In markets, results are judged against expectations, not absolute performance.",
    example: "In Rosenthal and Jacobson’s ‘Pygmalion’ study (1968), pupils randomly labelled as ‘intellectual bloomers’ showed larger IQ gains in some grades, apparently because teachers expected more. Companies whose earnings beat absolute targets still see share prices fall if they miss analysts’ expectations.",
    detect: "Ask what you expected before an experience, and whether that expectation could be shaping how you see it or how others respond.",
    counter: [
        "Set high but realistic expectations for others — they matter.",
        "Lower your expectations for things you cannot control.",
        "Judge outcomes against independent benchmarks, not just against hopes."
    ],
    insight: "The size of the Pygmalion effect has been debated; later reviews found it real but smaller than first reported. Placebo effects and expensive-wine studies (Plassmann et al., 2008) show expectations also change perception itself.",
    quiz: [
        { q: "In the Pygmalion study, pupils labelled ‘bloomers’ were chosen how?",
          options: ["By test scores", "At random", "By teacher recommendation", "By parental income"], answer: 1,
          why: "Random labelling meant any gains came from teachers’ changed expectations." },
        { q: "A company grows profits by 15% but its share price falls. What is the likely explanation?",
          options: ["Markets are irrational", "Analysts expected more, and markets react to performance relative to expectations", "Profit is irrelevant", "Insider trading"], answer: 1,
          why: "Prices already reflect expectations; missing them disappoints even if results are good." },
        { q: "People rated the same wine as better when told it cost $90 rather than $10. What did brain scans show?",
          options: ["No difference in brain activity", "Greater activity in areas linked to pleasure — the experience itself changed", "Participants were lying", "Only experts were affected"], answer: 1,
          why: "Plassmann et al. found that price expectations altered the neural experience of pleasantness." }
    ],
    probes: ["How do my expectations shape my team’s performance?", "Where should I lower my expectations?", "What are the critiques of the Pygmalion study?"]
},
{
    id: 63, category: "probability", title: "Simple Logic", subtitle: "The bat, the ball and the quick wrong answer",
    summary: "Easy-looking questions trigger fast, intuitive answers that are confidently wrong. Pausing to check the arithmetic is often all it takes.",
    explanation: "Shane Frederick’s Cognitive Reflection Test (2005) asks simple questions whose intuitive answer is wrong. Getting them right requires overriding the first answer that comes to mind. People who score well tend to be more patient and better at avoiding some reasoning errors.",
    example: "‘A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?’ Most people say 10 cents; the right answer is 5 cents. In Frederick’s study, a substantial share of students at top universities got this wrong.",
    detect: "When an answer arrives instantly and feels obvious, check it with a quick calculation before committing.",
    counter: [
        "Write down the problem and check your answer by substitution.",
        "Treat obviousness as a reason to verify, not to skip verification.",
        "Slow down when the stakes are high, even on simple questions."
    ],
    insight: "Frederick found that people with higher CRT scores were more patient in time-preference questions and more willing to take sensible gambles. The test measures the tendency to override a gut answer, not intelligence alone.",
    quiz: [
        { q: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. What does the ball cost?",
          options: ["10 cents", "5 cents", "1 cent", "15 cents"], answer: 1,
          why: "Ball = x, bat = x + 1.00; 2x + 1.00 = 1.10, so x = 0.05. Check: 0.05 + 1.05 = 1.10." },
        { q: "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?",
          options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], answer: 2,
          why: "Each machine makes one widget in 5 minutes, so 100 machines make 100 widgets in 5 minutes." },
        { q: "A patch of lily pads doubles in size every day. It covers the lake in 48 days. When did it cover half the lake?",
          options: ["Day 24", "Day 47", "Day 12", "Day 46"], answer: 1,
          why: "Doubling means it covered half the lake one day before covering all of it." }
    ],
    probes: ["Give me three new reflection puzzles.", "Where do I trust fast answers I should check?", "What does the CRT actually predict?"]
},
{
    id: 64, category: "memory", title: "Forer Effect", subtitle: "Why horoscopes feel personal",
    summary: "We accept vague, general personality descriptions as uniquely accurate about ourselves.",
    explanation: "Statements that apply to almost everyone — ‘you have a great need for others to like you’, ‘at times you doubt whether you made the right decision’ — feel personal because we search our memories for confirming examples. Flattering, slightly contradictory descriptions work best. Astrologers, fortune tellers and some personality tests exploit this.",
    example: "In 1948, psychologist Bertram Forer gave students what he said were individual personality profiles. In fact, everyone got the same text, assembled from horoscopes. On average, students rated it 4.26 out of 5 for accuracy.",
    detect: "Ask whether the description would fit most people you know. If so, its accuracy says nothing about you.",
    counter: [
        "Test descriptions against other people: do they fit them too?",
        "Look for specific, falsifiable claims rather than vague ones.",
        "Be suspicious of flattering ‘insights’ from people selling something."
    ],
    insight: "The Forer effect is also called the ‘Barnum effect’, after P. T. Barnum’s supposed claim to have ‘something for everyone’. It is a central tool in ‘cold reading’ used by mentalists.",
    quiz: [
        { q: "In Forer’s experiment, how did students rate a personality profile that was identical for everyone?",
          options: ["As inaccurate", "As highly accurate — about 4.3 out of 5", "As neutral", "They noticed it was generic"], answer: 1,
          why: "Generic statements felt personal because each student found confirming examples in their own life." },
        { q: "Which statement is most likely to produce the Forer effect?",
          options: ["‘You were born in March and have two siblings’", "‘You sometimes feel insecure, though you appear confident to others’", "‘You will be promoted in June’", "‘You dislike spinach’"], answer: 1,
          why: "Vague, flattering, two-sided statements apply to almost everyone." },
        { q: "How can you test whether a personality assessment says something real about you?",
          options: ["Check how flattering it is", "See whether it would fit other people just as well, and whether it makes specific, testable claims", "Ask the vendor", "Take it twice"], answer: 1,
          why: "Real insight distinguishes you from others; generic statements don’t." }
    ],
    probes: ["How do I evaluate personality tests used at work?", "What techniques does cold reading use?", "Write a Forer-style profile and explain its tricks."]
},
{
    id: 65, category: "decision", title: "Volunteer’s Folly", subtitle: "Do good by doing what you do best",
    summary: "We volunteer our time in ways that feel good but help less than donating what we earn in our most productive work.",
    explanation: "A lawyer earning $500 an hour who spends a day building birdhouses for charity contributes less than if she worked that day and donated the money to hire skilled builders. The ‘folly’ lies not in helping, but in ignoring comparative advantage — unless you value the experience itself, or your unique skills are what is needed.",
    example: "Economists point out that the market value of an hour of a high-earning professional’s unskilled volunteer labour is often far below the value of that hour donated as money. Exceptions are celebrities, whose presence raises attention, and pro bono work that uses professional skills directly.",
    detect: "Ask whether your volunteering uses your unique skills, or whether your money could buy more of the same help.",
    counter: [
        "Volunteer your professional skills (legal, medical, financial) where possible.",
        "Consider donating money if your hourly earnings exceed the cost of hired help.",
        "Be honest if the main benefit of volunteering is to you — that is fine, but different."
    ],
    insight: "Volunteering has real benefits for the volunteer — meaning, social connection, health. The point is not to stop volunteering, but to recognise when you are mainly doing it for yourself.",
    quiz: [
        { q: "A surgeon earning $400 an hour spends Saturday painting a shelter. A painter costs $40 an hour. What does the volunteer’s folly suggest?",
          options: ["Painting is most helpful", "Working and donating the income could fund many more hours of painting", "She should paint faster", "Surgeons should not help charities"], answer: 1,
          why: "Comparative advantage: her income could buy far more help than her own unskilled labour provides." },
        { q: "When is volunteering time instead of money clearly the better choice?",
          options: ["Never", "When you contribute unique skills or presence that money can’t easily buy", "Only on weekends", "When you are unemployed"], answer: 1,
          why: "Pro bono expertise or a celebrity’s attention create value beyond hired labour." },
        { q: "What is the honest view of volunteering for personal fulfilment?",
          options: ["It is selfish and should stop", "It is legitimate, but its benefit may be mainly to the volunteer", "It always helps the cause most", "It is the same as donating"], answer: 1,
          why: "Recognising who benefits helps you choose consciously rather than mistakenly." }
    ],
    probes: ["How can I use my skills for maximum impact?", "Explain comparative advantage in giving.", "What do effective-altruism critiques say about this?"]
},
{
    id: 66, category: "decision", title: "Affect Heuristic", subtitle: "Feelings as shortcuts",
    summary: "We let a quick emotional reaction — like or dislike — determine our judgement of risks and benefits.",
    explanation: "Instead of weighing pros and cons separately, we consult a feeling. If we like something, we judge its risks low and benefits high; if we dislike it, the reverse. This makes risks and benefits seem inversely related, even when in reality they often rise together.",
    example: "Finucane, Alhakami, Slovic and Johnson (2000) found that giving people information about the benefits of a technology such as nuclear power reduced their perception of its risks — without any information about risk. A good mood on a sunny day is even associated with slightly higher stock market returns (Hirshleifer & Shumway, 2003).",
    detect: "Ask whether your risk and benefit assessments always point the same way as your feeling. Real risks and benefits are often independent.",
    counter: [
        "Evaluate risks and benefits separately, preferably with numbers.",
        "Notice your gut reaction, then deliberately argue the opposite case.",
        "Delay important decisions when you are in a strong mood."
    ],
    insight: "Paul Slovic coined the affect heuristic. Under time pressure, people rely on it even more, which is why rushed risk decisions are especially affect-driven.",
    quiz: [
        { q: "People were told about the benefits of a technology but nothing about its risks. What happened to their risk perception?",
          options: ["It increased", "It decreased — liking the technology lowered perceived risk", "It stayed the same", "It became random"], answer: 1,
          why: "The affect heuristic links liking with low perceived risk, even without new risk information." },
        { q: "Under the affect heuristic, how do people tend to see risks and benefits?",
          options: ["As independent", "As inversely related — high benefit, low risk", "As both high", "As both low"], answer: 1,
          why: "A single feeling drives both judgements in opposite directions." },
        { q: "You love a startup’s founder and product. What is the best way to assess the investment?",
          options: ["Trust your enthusiasm", "Assess the risks separately and in writing, as if you disliked the company", "Invest quickly before others", "Ask the founder"], answer: 1,
          why: "Separating risk analysis from affect counteracts the halo of liking." }
    ],
    probes: ["Which of my risk judgements are driven by feelings?", "How does mood affect investors?", "Explain Slovic’s work on risk perception."]
},
{
    id: 67, category: "memory", title: "Introspection Illusion", subtitle: "Looking inward isn’t seeing clearly",
    summary: "We believe introspection gives us reliable access to the causes of our beliefs and choices — but often we are just inventing plausible stories.",
    explanation: "We trust our own reasons because they feel direct and certain. Yet research shows we often don’t know why we chose what we chose, and confidently report reasons that had no influence. We also assume others’ introspection is biased while ours is accurate, which makes us dismiss disagreement.",
    example: "In Johansson and Hall’s ‘choice blindness’ study (2005), people chose the more attractive of two faces, then were secretly shown the face they rejected. Most didn’t notice and confidently explained why they had chosen it. Nisbett and Wilson (1977) found shoppers preferred the right-most of identical stockings but cited quality.",
    detect: "Notice when you are certain about why you believe something. Ask what evidence, other than your feeling, supports that explanation.",
    counter: [
        "Look at your behaviour and track record, not just your reasons.",
        "Ask others how they see your motives.",
        "Accept that strong conviction is not proof of correct self-knowledge."
    ],
    insight: "Emily Pronin calls the asymmetry — trusting our introspection but not others’ — the ‘introspection illusion’, a key driver of the ‘bias blind spot’.",
    quiz: [
        { q: "In the choice blindness study, participants were shown the face they had rejected. What happened?",
          options: ["Most noticed immediately", "Most didn’t notice and gave reasons for ‘choosing’ it", "They refused to answer", "They chose randomly next time"], answer: 1,
          why: "People confabulated reasons for a choice they hadn’t made." },
        { q: "Shoppers preferred the right-most pair of identical stockings. What reasons did they give?",
          options: ["Position on the table", "Quality differences like knit and sheerness", "Price", "Colour"], answer: 1,
          why: "Nisbett and Wilson found people cited plausible quality reasons, not the actual cause — position." },
        { q: "Why does the introspection illusion fuel disagreements?",
          options: ["It makes people indecisive", "We trust our own reasons as accurate but see others’ as biased", "It makes people agree too quickly", "It has no social effect"], answer: 1,
          why: "Believing our self-knowledge is privileged makes us dismiss others’ views as bias." }
    ],
    probes: ["How might I be confabulating my reasons?", "Explain choice blindness and what it shows.", "What is the bias blind spot?"]
},
{
    id: 68, category: "decision", title: "Inability to Close Doors", subtitle: "Keeping options open at a cost",
    summary: "We pay to keep options open, even when they are worth little — and spread our efforts too thin as a result.",
    explanation: "Closing a door feels like a loss, so we invest time and money to keep options alive. The cost is focus: keeping every path open means not committing to any. Strategy and good lives require choosing what not to do.",
    example: "Shin and Ariely (2004) let participants play a game with three doors that led to rooms with money. When unused doors started shrinking and would vanish, players wasted clicks keeping them open — earning less, even when the doors offered no extra value.",
    detect: "List the options you are keeping open. For each, ask what keeping it alive costs you in time, money and focus.",
    counter: [
        "Explicitly decide which options to close.",
        "Use a ‘not-to-do’ list.",
        "Remember that commitment brings benefits that hedging cannot."
    ],
    insight: "Warren Buffett is reported to have told his pilot to list his top 25 goals, circle the top 5 — and avoid the other 20 at all costs, because they would distract him most.",
    quiz: [
        { q: "In Shin and Ariely’s door game, what did players do when unused doors started disappearing?",
          options: ["Let them vanish", "Spent clicks keeping them open, lowering earnings", "Quit the game", "Chose randomly"], answer: 1,
          why: "Fear of losing options caused players to sacrifice gains to keep doors open." },
        { q: "A startup pursues five markets ‘to keep options open’. What is the main risk?",
          options: ["Too much focus", "Spreading resources so thin that it wins none of them", "Legal problems", "Too little data"], answer: 1,
          why: "Keeping options open costs focus; strategy means choosing." },
        { q: "Which tool most directly counters the inability to close doors?",
          options: ["A longer to-do list", "A ‘not-to-do’ list that explicitly abandons options", "More brainstorming", "Delaying decisions"], answer: 1,
          why: "Deliberately naming what you will not do makes closing doors concrete." }
    ],
    probes: ["Which options should I close this quarter?", "How can a company decide what not to do?", "What did the door experiment show?"]
},
{
    id: 69, category: "decision", title: "Neomania", subtitle: "The lure of the shiny and new",
    summary: "We overvalue the new and undervalue the proven — assuming the latest technology, fashion or idea is better simply because it is recent.",
    explanation: "Novelty excites us, and the future is often imagined as full of radical inventions. In reality, much of what will exist in 50 years already exists today. Things that have survived a long time are more likely to survive longer still, while most new things disappear.",
    example: "Nassim Taleb’s ‘Lindy effect’ suggests that the life expectancy of non-perishable things like books and technologies grows with their age: a book in print for 50 years is likely to stay in print longer than one published last year. Chairs, forks and wheels have outlasted many futuristic inventions.",
    detect: "When excited by something new, ask whether it has been tested by time, or merely by marketing.",
    counter: [
        "Give extra weight to what has survived a long time.",
        "Wait before adopting new tools for critical work.",
        "Predict the future by asking what will stay, not just what will change."
    ],
    insight: "The Lindy effect was named after a New York deli where comedians gathered; Benoît Mandelbrot and Taleb developed it into a statistical observation about longevity.",
    quiz: [
        { q: "What does the Lindy effect predict about a book that has been in print for 100 years?",
          options: ["It will soon go out of print", "It is likely to remain in print for a long time to come", "It has the same prospects as a new book", "It will be adapted into a film"], answer: 1,
          why: "For non-perishables, survival so far predicts further survival." },
        { q: "A team wants to replace a 20-year-old, stable system with a new framework released last month. What is the neomania risk?",
          options: ["The old system is too old", "Overvaluing newness and underestimating the unproven framework’s risks", "Cost savings", "Recruiting problems"], answer: 1,
          why: "The new framework hasn’t survived the tests the old system already passed." },
        { q: "Which statement best counters neomania when imagining the future?",
          options: ["Everything will change", "Much of the future will consist of things that already exist today", "Only new technology matters", "Old things are always better"], answer: 1,
          why: "Long-lived things tend to persist; most novelties disappear." }
    ],
    probes: ["Which new tools am I overvaluing?", "Explain the Lindy effect.", "How should I decide when to adopt new technology?"]
},
{
    id: 70, category: "memory", title: "Sleeper Effect", subtitle: "Propaganda that grows stronger",
    summary: "Over time we forget the source of a message but remember its content — so a message from a doubtful source can become more persuasive later.",
    explanation: "Initially we discount information from untrustworthy sources. But memory for the source fades faster than memory for the message. Weeks later, the content floats free of its dubious origin and influences us more than it did at first.",
    example: "During World War II, Carl Hovland’s team found that propaganda films had little immediate effect on soldiers’ opinions, but some effects grew after nine weeks. Later studies showed messages labelled as unreliable became more persuasive with time as the discounting cue was forgotten.",
    detect: "When you hold an opinion, ask where you first heard the supporting information — and whether you would trust that source today.",
    counter: [
        "Note the source when you file away information.",
        "Avoid exposure to low-quality sources rather than relying on discounting them.",
        "Check where your ‘facts’ came from before repeating them."
    ],
    insight: "Hovland and Weiss (1951) found the sleeper effect for low-credibility sources. A meta-analysis by Kumkale and Albarracín (2004) confirmed it occurs, but mainly under specific conditions such as a strong message and a clear discounting cue.",
    quiz: [
        { q: "Why can a message from a dubious source become more persuasive over time?",
          options: ["The source becomes more credible", "We forget the source faster than the content", "Repetition by others", "We become less critical with age"], answer: 1,
          why: "The discounting cue (the source) fades while the message remains." },
        { q: "What did Hovland’s studies of WWII propaganda films find?",
          options: ["Large immediate effects", "Little immediate effect, but some effects grew after weeks", "No effect ever", "Effects that disappeared within days"], answer: 1,
          why: "Delayed persuasion was the first documentation of the sleeper effect." },
        { q: "What is the most effective protection against the sleeper effect?",
          options: ["Reading biased sources and discounting them", "Avoiding low-quality sources and recording sources of information", "Reading faster", "Trusting your memory"], answer: 1,
          why: "Since discounting fades, avoiding exposure and noting sources are more reliable." }
    ],
    probes: ["Which of my beliefs come from sources I wouldn’t trust?", "How does the sleeper effect apply to political ads?", "What conditions produce the sleeper effect?"]
}
];
