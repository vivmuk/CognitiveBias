// Chapters 41–50.
module.exports = [
{
    id: 41, category: "probability", title: "Conjunction Fallacy", subtitle: "Why more detail feels more likely",
    summary: "We judge a specific, detailed scenario as more probable than a general one — even though adding conditions can only make an event less likely.",
    explanation: "Each added detail makes a story more plausible and vivid, but mathematically less probable: the probability of A and B together can never exceed the probability of A alone. Forecasters, investors and juries are seduced by rich, coherent scenarios that feel convincing precisely because they contain more conditions.",
    example: "In Tversky and Kahneman’s ‘Linda problem’ (1983), Linda is described as a former philosophy student concerned with social justice. Most people rate ‘Linda is a bank teller and active in the feminist movement’ as more likely than ‘Linda is a bank teller’ — a logical impossibility.",
    detect: "When a scenario feels convincing, count its conditions. Each one must be true, so each one lowers the overall probability.",
    counter: [
        "Break detailed scenarios into their component conditions and estimate each.",
        "Multiply probabilities: three 80% events together are only about 51% likely.",
        "Compare the detailed story with its simpler, more general version."
    ],
    insight: "Tversky and Kahneman found the fallacy even among statistically trained participants. Detailed forecasts — such as ‘a flood in North America in which more than 1,000 people drown, caused by an earthquake in California’ — were rated more likely than simpler ones.",
    quiz: [
        { q: "Linda, 31, studied philosophy and campaigned against discrimination. Which is more probable?",
          options: ["Linda is a bank teller", "Linda is a bank teller and active in the feminist movement", "Both are equally probable", "Cannot be determined"], answer: 0,
          why: "A conjunction (A and B) can never be more probable than one of its parts (A) alone." },
        { q: "A plan needs four independent things to go right, each 85% likely. What is the probability that all four happen?",
          options: ["About 85%", "About 70%", "About 52%", "About 34%"], answer: 2,
          why: "0.85⁴ ≈ 0.52. Several likely steps combined are far less certain than each step feels." },
        { q: "An analyst presents a detailed, vivid scenario of how a competitor will collapse. Why should this make you more cautious, not less?",
          options: ["Analysts are usually wrong", "Every extra detail lowers the scenario’s probability even as it raises its plausibility", "Competitors rarely collapse", "Detailed reports are too long"], answer: 1,
          why: "Plausibility and probability diverge: vivid detail persuades while mathematically reducing likelihood." }
    ],
    probes: ["Which detailed scenarios am I overrating?", "Explain the Linda problem and its critiques.", "How should I evaluate multi-step plans?"]
},
{
    id: 42, category: "memory", title: "Framing", subtitle: "The same facts, different choices",
    summary: "We react differently to identical information depending on how it is presented — as a gain or a loss, as a survival rate or a mortality rate.",
    explanation: "Choices are not made on facts alone but on their description. ‘90% survival’ and ‘10% mortality’ are the same, yet they produce different decisions. Framing works through loss aversion, emotional associations and the reference point a description creates. Whoever frames the question often decides the answer.",
    example: "In Tversky and Kahneman’s ‘Asian disease problem’ (1981), a programme that ‘saves 200 of 600 people’ was preferred by most participants, while the identical programme described as ‘400 of 600 people will die’ was rejected. Meat labelled ‘75% lean’ is rated better than meat labelled ‘25% fat’.",
    detect: "Restate the information in the opposite frame. If your preference changes, the frame — not the facts — was deciding.",
    counter: [
        "Translate every key figure into both gain and loss frames.",
        "Use absolute numbers alongside percentages.",
        "Ask who chose the frame and what they want you to decide."
    ],
    insight: "Framing effects were central to prospect theory. Doctors are not immune: McNeil and colleagues (1982) found that physicians preferred surgery more often when outcomes were framed in survival terms rather than mortality terms.",
    quiz: [
        { q: "A surgery has ‘a 90% one-month survival rate’. A colleague says ‘10% die within a month’. What does research show?",
          options: ["People respond identically to both", "More people choose surgery under the survival frame", "More people choose surgery under the mortality frame", "Only patients, not doctors, are affected"], answer: 1,
          why: "Identical facts framed positively make surgery more attractive — even among physicians." },
        { q: "What is the best personal routine against framing effects?",
          options: ["Only read positive framings", "Restate key numbers in the opposite frame before deciding", "Avoid percentages", "Decide quickly"], answer: 1,
          why: "Seeing both frames exposes whether the description, rather than the substance, drives your preference." },
        { q: "A product is labelled ‘95% fat-free’. Which reframing helps you judge it more neutrally?",
          options: ["‘Low fat’", "‘Contains 5% fat’ and the grams per serving", "‘Healthy choice’", "‘Only 5% of daily needs’"], answer: 1,
          why: "Stating the same fact in the opposite frame and in absolute terms neutralises the positive spin." }
    ],
    probes: ["How are the reports I read framed?", "How can I present data neutrally to my team?", "Explain the Asian disease problem."]
},
{
    id: 43, category: "decision", title: "Action Bias", subtitle: "Doing something for the sake of it",
    summary: "In unclear situations we feel compelled to act, even when waiting or doing nothing would be the better choice.",
    explanation: "Action feels productive and visible; inaction looks lazy, especially to others. Our ancestors survived by reacting quickly, so standing still in uncertainty feels wrong. The result is premature decisions, needless interventions and hectic busyness that substitutes for thought.",
    example: "Michael Bar-Eli and colleagues (2007) analysed penalty kicks: goalkeepers dive left or right about 94% of the time, although staying in the centre would statistically save more shots. A goal conceded while diving looks like bad luck; a goal conceded while standing still looks like failure.",
    detect: "Ask whether there is evidence that acting now beats waiting. Notice when the main reason to act is to be seen acting.",
    counter: [
        "Explicitly include ‘wait and observe’ as an option.",
        "Ask what information waiting would reveal.",
        "Reward good judgement, not visible activity."
    ],
    insight: "Blaise Pascal wrote that all of humanity’s problems stem from our inability to sit quietly in a room alone. Action bias is strongest in new or ambiguous situations and when others are watching.",
    quiz: [
        { q: "Why do goalkeepers usually dive during penalties even though staying in the centre is statistically better?",
          options: ["Diving is easier", "Conceding while diving looks better than conceding while standing still", "Coaches require it", "Kickers always aim for corners"], answer: 1,
          why: "Action protects against blame. Inaction that fails feels and looks worse — so keepers act." },
        { q: "Markets drop 5% in a day. An investor with a long-term plan feels an urge to ‘do something’. What is usually best?",
          options: ["Sell everything", "Follow the pre-agreed plan, which may mean doing nothing", "Buy the most volatile stock", "Switch advisers"], answer: 1,
          why: "Action bias pushes us to trade in volatility, which tends to reduce long-term returns." },
        { q: "Which condition strengthens action bias most?",
          options: ["Familiar routine situations", "New, ambiguous situations where others are watching", "Situations with clear rules", "Solitude"], answer: 1,
          why: "Uncertainty plus an audience creates pressure to show activity." }
    ],
    probes: ["Where am I acting just to feel productive?", "How can leaders reward thoughtful inaction?", "What did the goalkeeper study really find?"]
},
{
    id: 44, category: "decision", title: "Omission Bias", subtitle: "Harm by inaction feels innocent",
    summary: "We judge harmful actions more harshly than equally harmful inactions — so we often prefer doing nothing even when doing nothing is worse.",
    explanation: "Omission bias is the mirror image of action bias. When a choice clearly carries risks either way, we prefer harms that come from not acting, because they feel less like our fault. Consequences that are identical in outcome feel different in responsibility, leading to poor decisions in medicine, business and policy.",
    example: "Ilana Ritov and Jonathan Baron (1990) found that many parents would not vaccinate a child against a disease that killed 10 in 10,000 children if the vaccine itself caused death in 5 in 10,000 — choosing the higher risk because it came from inaction.",
    detect: "Ask whether you would judge the outcome differently if it resulted from an action rather than an omission.",
    counter: [
        "Compare options by outcomes, not by whether they involve acting.",
        "Treat ‘doing nothing’ as a decision with its own consequences.",
        "Make the costs of delay explicit — in money, health or lives."
    ],
    insight: "Philosophers debate whether killing and letting die are morally different, but omission bias appears even when consequences, intentions and knowledge are identical. It contributes to status-quo bias in organisations.",
    quiz: [
        { q: "A vaccine prevents a disease that kills 10 in 10,000 children but itself kills 5 in 10,000. Many parents still refuse it. Why?",
          options: ["They misunderstand the numbers", "Harm caused by action (vaccinating) feels worse than greater harm caused by inaction", "They distrust doctors", "They follow social proof"], answer: 1,
          why: "Ritov and Baron showed that people accept higher risks when they result from omission." },
        { q: "A manager keeps a failing supplier because switching might cause problems ‘that would be our fault’. What bias is involved?",
          options: ["Omission bias", "Contrast effect", "Halo effect", "Overconfidence"], answer: 0,
          why: "Problems from the status quo feel less blameworthy than problems from a decision to change." },
        { q: "How is omission bias different from action bias?",
          options: ["They are the same", "Omission bias favours inaction when harm is possible; action bias favours action in uncertain situations", "Omission bias only affects doctors", "Action bias only affects athletes"], answer: 1,
          why: "Both distort the choice between acting and not acting, but in opposite directions and in different situations." }
    ],
    probes: ["Where is inaction costing me more than action would?", "How does omission bias shape medical decisions?", "How do organisations institutionalise omission bias?"]
},
{
    id: 45, category: "social", title: "Self-Serving Bias", subtitle: "Credit for wins, excuses for losses",
    summary: "We attribute successes to our own skill and failures to bad luck or other people — which flatters us but prevents us from learning.",
    explanation: "Protecting self-esteem shapes how we explain outcomes. When things go well, it was talent and effort; when they go badly, it was the market, the team or bad luck. The same pattern appears in company reports and in households, where people overestimate their share of joint work.",
    example: "Michael Ross and Fiore Sicoly (1979) asked married couples what percentage of household chores they each did. Added together, the estimates regularly exceeded 100%. Annual reports likewise credit management for good years and ‘market conditions’ for bad ones.",
    detect: "Compare how you explain your successes and your failures. If the first are about you and the second about circumstances, the bias is present.",
    counter: [
        "Write explanations for successes and failures using the same categories.",
        "Ask honest outsiders to evaluate your role.",
        "Look for luck in your wins and your own contribution in your losses."
    ],
    insight: "Self-serving attributions are among the most robust findings in social psychology. They may support motivation, but they distort learning and fuel conflicts over credit in teams.",
    quiz: [
        { q: "Partners in a household each estimate their share of chores. What do these estimates typically add up to?",
          options: ["Less than 100%", "About 100%", "More than 100%", "Exactly 100% in happy couples"], answer: 2,
          why: "Each partner recalls their own contributions more easily and values them more, inflating the total." },
        { q: "A CEO’s letter credits ‘our strategy’ for growth and ‘macroeconomic headwinds’ for decline. What would make the explanations honest?",
          options: ["Using more data", "Applying the same factors (strategy and economy) to both the good and the bad years", "Hiring an economist", "Shorter letters"], answer: 1,
          why: "Consistent attribution exposes how much of both outcomes is due to the same external factors." },
        { q: "Why is self-serving bias costly for learning?",
          options: ["It reduces confidence", "Blaming external factors for failures stops us from identifying our own mistakes", "It makes people work harder", "It increases risk aversion"], answer: 1,
          why: "If failures are always someone else’s fault, there is nothing to learn about our own decisions." }
    ],
    probes: ["How do I explain my recent failures?", "How can a team share credit fairly?", "What role does self-serving bias play in conflicts?"]
},
{
    id: 46, category: "decision", title: "Hedonic Treadmill", subtitle: "Why gains don’t keep us happy",
    summary: "We quickly adapt to improvements and setbacks, returning to a baseline level of happiness — so we overestimate how much future changes will affect us.",
    explanation: "A pay rise, a bigger house or a new car delights us for months, not years; then it becomes the new normal and we want more. Setbacks also hurt less and for shorter than we predict. Because we misforecast our emotions, we chase things that won’t make us lastingly happier and avoid things that would hurt less than feared.",
    example: "Brickman, Coates and Janoff-Bulman (1978) found lottery winners were not much happier than controls after some time. Daniel Gilbert’s research shows people consistently overestimate how long they will be happy after good events and unhappy after bad ones.",
    detect: "Before a big purchase or change, ask how you felt six months after the last comparable one.",
    counter: [
        "Avoid things you never adapt to, such as long commutes and chronic noise.",
        "Spend on experiences and relationships rather than on status goods.",
        "Remember that both thrill and disappointment fade faster than you expect."
    ],
    insight: "Research on affective forecasting (Wilson & Gilbert) finds an ‘impact bias’: we overestimate the intensity and duration of emotional reactions. Some negative conditions, such as commuting, show little adaptation.",
    quiz: [
        { q: "According to research on affective forecasting, people generally…",
          options: ["Underestimate how happy good events will make them", "Overestimate how long and how intensely events will affect their happiness", "Predict their emotions accurately", "Only misjudge negative events"], answer: 1,
          why: "The ‘impact bias’ leads us to overestimate both the intensity and duration of emotional reactions." },
        { q: "You can take a job with 20% more pay but a 90-minute commute each way. What does hedonic research suggest?",
          options: ["You’ll adapt to the commute quickly", "Commuting is one of the few things people adapt to poorly, so it may cost more happiness than the raise brings", "The pay rise will make you lastingly happier", "It makes no difference"], answer: 1,
          why: "We adapt to income gains but not to daily stressors like long commutes." },
        { q: "Which type of spending tends to produce more lasting satisfaction?",
          options: ["Status goods like luxury cars", "Experiences and time with others", "Larger homes", "Newer gadgets"], answer: 1,
          why: "Experiences resist adaptation and comparison better than material goods." }
    ],
    probes: ["What am I chasing that won’t make me lastingly happier?", "How can I design my life against the hedonic treadmill?", "What is the impact bias?"]
},
{
    id: 47, category: "probability", title: "Self-Selection Bias", subtitle: "When you are the skewed sample",
    summary: "We draw conclusions from samples that selected themselves — including our own experience — without noticing how unrepresentative they are.",
    explanation: "Whenever the members of a sample choose whether to be in it, the sample is skewed. Survey respondents are those who like answering surveys; online reviewers are the delighted and the furious. We are also self-selected observers: we spend more time in slow lanes than fast ones, so traffic always seems against us.",
    example: "You feel you are always in the slowest lane in a traffic jam. Partly that’s because slow lanes are where cars bunch up — so most drivers, at any moment, are in a slow lane. A survey asking ‘Do you enjoy answering surveys?’ will always produce a suspiciously enthusiastic result.",
    detect: "Ask who chose to be in this sample, and how they differ from those who didn’t.",
    counter: [
        "Ask how the sample was formed and who is missing.",
        "Prefer random samples to voluntary ones.",
        "Discount reviews and testimonials that people chose to give."
    ],
    insight: "Self-selection explains why voluntary online polls are unreliable and why customer feedback tends to be polarised. It is related to but distinct from survivorship bias, where a process removes failures.",
    quiz: [
        { q: "A magazine asks readers to email whether they are happy with their marriage. 80% of respondents say no. Why should this not be generalised?",
          options: ["The sample is too small", "People who chose to respond probably had stronger, often negative, feelings", "Magazines exaggerate", "Marriage is hard to measure"], answer: 1,
          why: "Respondents selected themselves; unhappy readers may be more motivated to write in." },
        { q: "Why do drivers often feel they always pick the slowest lane?",
          options: ["Bad luck", "More time is spent in slow-moving traffic, so we sample slow lanes more", "Fast lanes are illegal", "Other drivers cheat"], answer: 1,
          why: "Time spent overtaken is longer than time spent overtaking, so experience over-samples slowness." },
        { q: "Which method best avoids self-selection bias in an employee survey?",
          options: ["Open link anyone can use", "Randomly selecting employees and following up to maximise response", "Only asking managers", "Posting results publicly"], answer: 1,
          why: "Random sampling with high response rates reduces the influence of who chooses to participate." }
    ],
    probes: ["Which conclusions do I draw from self-selected feedback?", "How do pollsters correct for self-selection?", "How is self-selection different from survivorship bias?"]
},
{
    id: 48, category: "memory", title: "Association Bias", subtitle: "Shooting the messenger",
    summary: "We link things that merely occurred together and transfer feelings from one to the other — so lucky socks, bad-news bearers and celebrity endorsements shape our judgement.",
    explanation: "Learning by association helped animals avoid poisonous food. But it also makes us connect unrelated events: we credit a ritual for a success, dislike the person who brings bad news, and love products associated with attractive people. Associations formed from single experiences are especially sticky.",
    example: "Weather presenters report receiving hate mail when they predict bad weather. Companies pay celebrities to appear next to products so that their glamour rubs off. Ivan Pavlov showed dogs could learn to salivate at a sound linked to food.",
    detect: "Ask whether there is a causal link between two things, or whether they simply appeared together once or twice.",
    counter: [
        "Reward people for bringing bad news early.",
        "Separate the product from the face that sells it.",
        "Test superstitions: do outcomes really differ with and without the ritual?"
    ],
    insight: "Warren Buffett is said to want bad news delivered straight away — ‘good news can wait’. Organisations that punish messengers learn about problems too late.",
    quiz: [
        { q: "A sales director dislikes the analyst who keeps reporting falling market share. What bias is most at work?",
          options: ["Association bias — negative feelings about the news transfer to the messenger", "Authority bias", "Social loafing", "Base-rate neglect"], answer: 0,
          why: "The analyst is linked with the bad news, so emotions about the news attach to the person." },
        { q: "A tennis player wins after wearing new socks and now always wears them. Which experiment would test whether the socks matter?",
          options: ["Ask other players", "Compare her performance over many matches with and without the socks", "Buy more socks", "Wear them only in finals"], answer: 1,
          why: "Only systematic comparison distinguishes causation from a one-time association." },
        { q: "Which organisational practice counters association bias most directly?",
          options: ["Annual reviews", "Explicitly rewarding employees who raise problems early", "More meetings", "Celebrity speakers"], answer: 1,
          why: "Rewarding messengers breaks the link between bad news and punishment." }
    ],
    probes: ["Do I punish people who bring bad news?", "How do brands exploit association bias?", "Which superstitions shape my work habits?"]
},
{
    id: 49, category: "probability", title: "Beginner’s Luck", subtitle: "The dangerous early win",
    summary: "Early success, often due to luck, convinces us we have a talent — and lures us into ever-larger bets.",
    explanation: "A first win at the casino, a lucky early investment or a few successful acquisitions can create a false impression of skill. Because the early wins came cheaply, we increase our stakes. When luck regresses, the losses are larger than the early gains. Beginner’s luck is a special case of mistaking randomness for ability.",
    example: "Investors who bought tech stocks in the late 1990s and saw quick gains often concluded they were talented, borrowed money and invested more — just before the crash. Napoleon’s and Hitler’s early military victories encouraged the ultimately disastrous invasions of Russia.",
    detect: "Ask whether your early results could plausibly be luck. Compare your performance with others who made the same moves over a longer period.",
    counter: [
        "Wait for a large sample of results before concluding you have skill.",
        "Compare your results with a benchmark or with random choices.",
        "Keep stakes small until skill is demonstrated, not assumed."
    ],
    insight: "Beginner’s luck is reinforced by selective memory: people who lost early usually stop, so the remaining participants all remember a lucky start — a survivorship effect.",
    quiz: [
        { q: "After three successful early investments, a new investor borrows money to invest more. What is the main risk?",
          options: ["Inflation", "Mistaking a lucky start for skill and increasing exposure before skill is proven", "Paying too much tax", "Diversifying too much"], answer: 1,
          why: "Small samples can’t establish skill. Bigger bets amplify the damage when luck runs out." },
        { q: "What is the best test of whether early success reflects skill?",
          options: ["How confident you feel", "Performance over a large number of decisions compared with a relevant benchmark", "Praise from friends", "The size of the first win"], answer: 1,
          why: "Large samples and benchmarks separate skill from luck." },
        { q: "Why do people who quit after early losses make beginner’s luck look more common than it is?",
          options: ["They lie about losses", "Only those with lucky starts keep playing, so survivors all report early luck", "Losses are forgotten", "Casinos reward early winners"], answer: 1,
          why: "Survivorship filters out unlucky beginners, so stories of lucky starts are over-represented." }
    ],
    probes: ["Which early successes might have been luck?", "How do casinos exploit beginner’s luck?", "How many results do I need before I can claim skill?"]
},
{
    id: 50, category: "decision", title: "Cognitive Dissonance", subtitle: "The sour grapes reflex",
    summary: "When our actions conflict with our beliefs, we change our beliefs to reduce the discomfort — and convince ourselves the outcome was what we wanted.",
    explanation: "Holding two inconsistent thoughts is uncomfortable, so the mind resolves the tension, usually by adjusting the belief rather than admitting a mistake. We decide we never wanted the job we were rejected for, that the expensive car was worth it, that the failing plan is still smart. This protects self-esteem at the cost of learning.",
    example: "In Aesop’s fable, a fox that can’t reach some grapes decides they were sour anyway. In Festinger and Carlsmith’s 1959 experiment, students paid only $1 to tell others a boring task was fun later rated the task as more enjoyable than students paid $20 — they had insufficient justification for lying, so they changed their opinion.",
    detect: "Notice sudden changes in how much you value something right after you fail to get it, or right after you commit to it.",
    counter: [
        "Admit mistakes explicitly; it relieves the pressure to rationalise.",
        "Write down your beliefs before decisions so you can check later rationalisations.",
        "Ask a neutral friend whether your new view is a justification or a genuine update."
    ],
    insight: "Leon Festinger introduced cognitive dissonance theory in 1957. His study of a doomsday cult showed that when the prophecy failed, believers became more committed — dissonance was reduced by reinterpreting, not abandoning, belief.",
    quiz: [
        { q: "In Festinger and Carlsmith’s study, who rated the boring task as more enjoyable?",
          options: ["Students paid $20 to say it was fun", "Students paid $1 to say it was fun", "Students paid nothing and said nothing", "Both paid groups equally"], answer: 1,
          why: "With only $1 of justification, students resolved the dissonance of lying by believing the task was actually enjoyable." },
        { q: "After being rejected by a company, you suddenly decide it was a terrible place to work. Which fable captures this?",
          options: ["The tortoise and the hare", "The fox and the sour grapes", "The boy who cried wolf", "The goose that laid golden eggs"], answer: 1,
          why: "Devaluing what we couldn’t get reduces the dissonance of failure." },
        { q: "What happened to members of the doomsday cult studied by Festinger when the predicted apocalypse did not occur?",
          options: ["Most left the group", "Many became even more committed and began recruiting", "They sued the leader", "They forgot the prophecy"], answer: 1,
          why: "Rather than admitting error, committed believers reinterpreted the failure, deepening their commitment." }
    ],
    probes: ["Which of my beliefs changed suspiciously after a decision?", "How does cognitive dissonance affect brand loyalty?", "What happened in ‘When Prophecy Fails’?"]
}
];
