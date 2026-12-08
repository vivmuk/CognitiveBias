// Chapters 81–90.
module.exports = [
{
    id: 81, category: "decision", title: "Default Effect", subtitle: "The power of the pre-ticked box",
    summary: "We tend to stick with whatever option is pre-selected, so defaults shape choices far more than preferences do.",
    explanation: "Changing a default requires effort and feels like taking responsibility. Defaults also signal a recommendation. As a result, opt-in versus opt-out designs can produce dramatically different outcomes in organ donation, pensions, privacy settings and software.",
    example: "Johnson and Goldstein (2003) compared European countries: where organ donation was opt-out, consent rates exceeded 90%; where it was opt-in, rates were often below 20%. Automatic enrolment in US 401(k) pension plans raised participation sharply (Madrian & Shea, 2001).",
    detect: "Ask whether you chose your current setting, or simply accepted the default.",
    counter: [
        "Review defaults on important decisions (contracts, settings, plans).",
        "Ask who set the default and why.",
        "When designing for others, set defaults that serve their interests."
    ],
    insight: "Thaler and Sunstein’s ‘Nudge’ (2008) made defaults a core tool of ‘choice architecture’. Defaults are never neutral — even no default is a design choice.",
    quiz: [
        { q: "Why do opt-out countries have far higher organ-donation consent rates?",
          options: ["Their citizens are more altruistic", "Most people stay with whatever is the default", "Better hospitals", "Legal penalties"], answer: 1,
          why: "Johnson and Goldstein showed that the default drove most of the difference." },
        { q: "What happened to 401(k) participation when companies switched to automatic enrolment?",
          options: ["It fell", "It rose sharply", "No change", "Only high earners joined"], answer: 1,
          why: "Madrian and Shea found enrolment jumped when joining became the default." },
        { q: "You sign up for software with ‘share data with partners’ pre-ticked. What is the best habit?",
          options: ["Accept defaults to save time", "Review defaults and ask whose interest they serve", "Uninstall immediately", "Assume defaults are neutral"], answer: 1,
          why: "Defaults reflect the designer’s goals; checking them restores real choice." }
    ],
    probes: ["Which defaults run my life?", "How can I design good defaults for my team?", "What are the ethics of nudging?"]
},
{
    id: 82, category: "decision", title: "Fear of Regret", subtitle: "The last-chance trap",
    summary: "We anticipate the regret we would feel after a bad outcome and let that fear, rather than the merits, guide our choices.",
    explanation: "Regret is especially strong when we deviate from the norm or take action that turns out badly. To avoid it, we follow the crowd, stick to the status quo, or grab ‘last chances’. Fear of regret makes us both overly conservative and susceptible to urgency tactics.",
    example: "Kahneman and Tversky described two investors who both lost $1,200: one switched stocks and lost, the other held and missed a gain. People think the switcher feels more regret. Marketers use ‘last chance’ and ‘only today’ offers to trigger anticipated regret.",
    detect: "Ask whether you are choosing an option because it’s best, or because it would be easiest to forgive yourself if it goes wrong.",
    counter: [
        "Focus on the decision process, not on how the outcome will feel.",
        "Ask which choice you’d regret more in ten years.",
        "Recognise that ‘last chances’ are often marketing."
    ],
    insight: "Jeff Bezos described using a ‘regret minimisation framework’ — imagining himself at 80 — to decide to start Amazon. Long-term regret often concerns inaction, while short-term regret concerns action (Gilovich & Medvec, 1995).",
    quiz: [
        { q: "Two investors lose the same amount: one switched stocks, one held. Who do people think feels more regret?",
          options: ["The one who held", "The one who switched — losses from action feel worse", "Both equally", "Neither"], answer: 1,
          why: "Action that leads to a bad outcome produces more anticipated regret than inaction." },
        { q: "What did Gilovich and Medvec find about long-term regret?",
          options: ["People regret actions most", "In the long run, people regret inactions more", "Regret fades completely", "Only financial decisions are regretted"], answer: 1,
          why: "Over time, missed opportunities weigh more heavily than mistakes." },
        { q: "A website shows ‘Only 2 hours left at this price!’. Which response best counters fear of regret?",
          options: ["Buy immediately", "Ask whether you’d buy at this price without the deadline, and whether such offers recur", "Wait until the last minute", "Share it with friends"], answer: 1,
          why: "Removing the urgency frame lets you judge the purchase on its merits." }
    ],
    probes: ["Which decisions am I avoiding out of fear of regret?", "How does the regret minimisation framework work?", "How do marketers use anticipated regret?"]
},
{
    id: 83, category: "memory", title: "Salience Effect", subtitle: "The loud detail wins",
    summary: "We give too much weight to striking, eye-catching features and overlook less visible but more important factors.",
    explanation: "Our attention goes to what stands out: dramatic events, unusual features, visible people. We then treat what we notice as what matters. Journalists, investors and managers attribute outcomes to salient causes — the vivid explanation — rather than to quieter, more powerful forces.",
    example: "Taylor and Fiske (1975) found that observers of a conversation judged the person facing them as more influential — simply because that person was more visible. After an accident involving a driver on drugs, the drugs become ‘the cause’ even if weather and road design mattered more.",
    detect: "Ask what factors you can’t see or that aren’t dramatic. Are they being underweighted?",
    counter: [
        "List all plausible causes before choosing one.",
        "Look for base rates and quieter variables.",
        "Be wary of explanations that are memorable but untested."
    ],
    insight: "Salience is a key driver of the availability heuristic and of media distortions. Investors overreact to striking news and underreact to slow, unspectacular trends.",
    quiz: [
        { q: "In Taylor and Fiske’s study, why was one conversation partner rated as more influential?",
          options: ["They spoke more", "They were more visible to the observer", "They were older", "They used stronger arguments"], answer: 1,
          why: "Visual salience alone made one person seem more causal." },
        { q: "After a crash, headlines focus on the driver’s unusual hair colour. What is the problem?",
          options: ["Privacy", "A salient but irrelevant feature is treated as meaningful", "The headline is too short", "Nothing"], answer: 1,
          why: "Striking features grab attention but rarely explain outcomes." },
        { q: "Which practice best counters the salience effect in post-mortems?",
          options: ["Focusing on the most dramatic error", "Systematically listing all contributing factors, including mundane ones", "Asking the most senior person", "Reading media coverage"], answer: 1,
          why: "Structured analysis ensures quiet causes are considered alongside dramatic ones." }
    ],
    probes: ["What quiet factors am I ignoring?", "How do investors fall for salience?", "How is salience related to availability?"]
},
{
    id: 84, category: "decision", title: "House-Money Effect", subtitle: "Easy come, easy go",
    summary: "We treat money that came easily — winnings, bonuses, gifts — as less ‘real’ and spend or risk it more freely.",
    explanation: "Money is fungible, but we keep mental accounts. Windfalls go into a ‘found money’ account that feels expendable, so we take bigger risks with it. Casinos, tax refunds and marketing vouchers exploit this.",
    example: "Thaler and Johnson (1990) found people who had just won money were more willing to take a subsequent gamble — they were ‘playing with the house’s money’. Tax refunds are often spent on luxuries though they are simply the person’s own overpaid wages.",
    detect: "Ask whether you would make the same decision with money you had earned through regular work.",
    counter: [
        "Wait a while before spending windfalls.",
        "Put windfalls into a savings account first.",
        "Remember: every dollar spends the same, whatever its origin."
    ],
    insight: "Mental accounting, described by Richard Thaler, explains many anomalies: people pay credit-card debt at 20% interest while holding savings at 1%, because the money sits in different mental accounts.",
    quiz: [
        { q: "After winning $500 at a casino, a gambler bets it all on one spin. What effect is this?",
          options: ["Loss aversion", "House-money effect", "Sunk cost fallacy", "Endowment effect"], answer: 1,
          why: "Winnings feel like ‘free’ money and are risked more freely." },
        { q: "Why are tax refunds often spent on luxuries?",
          options: ["They are extra income from the government", "They feel like a windfall, though they are the person’s own wages", "Taxes are fair", "Refunds are taxed again"], answer: 1,
          why: "Mental accounting files the refund as found money rather than as earned income." },
        { q: "What is the best rule for an unexpected $5,000 bonus?",
          options: ["Spend it quickly before it’s gone", "Treat it like regular income — allocate it according to your plan", "Invest it all in a risky stock", "Gamble half"], answer: 1,
          why: "Money is fungible; applying your normal plan avoids the house-money effect." }
    ],
    probes: ["How do I handle windfalls?", "Explain mental accounting with examples.", "How do casinos use house money?"]
},
{
    id: 85, category: "decision", title: "Procrastination", subtitle: "Why we put off what matters",
    summary: "We delay important tasks with distant rewards in favour of pleasant ones now — even when we know the delay costs us.",
    explanation: "Procrastination arises when an unpleasant effort is immediate and the payoff is distant. Combined with hyperbolic discounting and weak self-control, it means tax returns, health check-ups and big projects slide indefinitely. Deadlines and commitment devices are the most effective remedies.",
    example: "Ariely and Wertenbroch (2002) gave students options for deadlines. Those with externally imposed, evenly spaced deadlines performed better than those who chose their own or had a single final deadline. Many students who set their own deadlines spaced them poorly.",
    detect: "Notice which tasks you keep moving to tomorrow, and what feelings they trigger.",
    counter: [
        "Set binding intermediate deadlines, ideally externally enforced.",
        "Break tasks into small steps with immediate rewards.",
        "Make starting easy — commit to five minutes."
    ],
    insight: "Piers Steel’s meta-analysis (2007) found that procrastination is most strongly related to task aversiveness, impulsiveness and the delay of rewards.",
    quiz: [
        { q: "In Ariely and Wertenbroch’s study, which students performed best?",
          options: ["Those with one final deadline", "Those with externally imposed, evenly spaced deadlines", "Those who chose their own deadlines", "Those with no deadlines"], answer: 1,
          why: "External intermediate deadlines worked best; self-set ones helped less." },
        { q: "What is the core mechanism behind procrastination?",
          options: ["Laziness", "Immediate costs and distant rewards, amplified by impulsiveness", "Lack of intelligence", "Perfectionism only"], answer: 1,
          why: "Steel’s meta-analysis linked procrastination to aversive tasks and delayed rewards." },
        { q: "Which tactic most directly addresses procrastination on a long report?",
          options: ["Waiting for inspiration", "Breaking it into small tasks with intermediate deadlines and accountability", "Working only under pressure", "Multitasking"], answer: 1,
          why: "Small steps and commitments bring rewards and pressure closer to the present." }
    ],
    probes: ["Help me design deadlines for my project.", "Why do I procrastinate on specific tasks?", "What does research say about procrastination and emotion?"]
},
{
    id: 86, category: "social", title: "Envy", subtitle: "Comparing ourselves to the wrong people",
    summary: "We feel worse about our own good fortune when people similar to us have more — making envy an irrational but powerful influence.",
    explanation: "Envy is triggered by comparison with peers, not with the very rich. It can lead to destructive choices: sabotaging colleagues, overspending, or preferring outcomes where everyone loses as long as others don’t gain more. Envy is common, yet rarely admitted.",
    example: "Solnick and Hemenway (1998) found that many people would prefer to earn $50,000 when others earn $25,000 rather than $100,000 when others earn $200,000. People envy their brother-in-law’s raise more than a billionaire’s fortune.",
    detect: "Notice when someone else’s good news makes you feel worse about your own situation.",
    counter: [
        "Compare yourself with your past self, not with peers.",
        "Limit exposure to curated social media comparisons.",
        "Turn envy into a signal of what you value, then pursue it directly."
    ],
    insight: "Charlie Munger noted that envy is the only deadly sin with no fun in it. The ‘keeping up with the Joneses’ dynamic drives consumption that does not increase happiness.",
    quiz: [
        { q: "In Solnick and Hemenway’s study, what did many people prefer?",
          options: ["Earning $100,000 while others earn $200,000", "Earning $50,000 while others earn $25,000", "Earning the same as others", "They had no preference"], answer: 1,
          why: "Relative position mattered more to many than absolute income." },
        { q: "Whom are you most likely to envy?",
          options: ["A distant billionaire", "A peer with a similar background who got a promotion", "A famous athlete", "A historical figure"], answer: 1,
          why: "Envy arises from comparisons with similar people." },
        { q: "What is a healthy way to use envy?",
          options: ["Hide it completely", "Treat it as a signal of what you value and work towards it", "Criticise the envied person", "Avoid all successful people"], answer: 1,
          why: "Envy can reveal goals; acting on them is more constructive than resentment." }
    ],
    probes: ["Whom do I compare myself to — and why?", "How does social media amplify envy?", "What is the difference between benign and malicious envy?"]
},
{
    id: 87, category: "social", title: "Personification", subtitle: "Faces move us, numbers don’t",
    summary: "We react strongly to individual stories and faces, and weakly to large numbers — so one victim moves us more than a statistic of thousands.",
    explanation: "Our empathy is tuned to individuals. A named, pictured person triggers emotion; statistics trigger abstraction. Charities, journalists and politicians use personification to motivate action — and it can make us overlook larger, faceless problems.",
    example: "Small, Loewenstein and Slovic (2007) found that people donated more to help one identified girl, Rokia, than to help millions of starving people described statistically. Adding the statistics to Rokia’s story even reduced giving.",
    detect: "Ask whether a single story is driving your view of a much larger issue — and what the numbers say.",
    counter: [
        "Look for the data behind compelling individual stories.",
        "Use personification consciously to communicate, but decide using numbers.",
        "Imagine the faces behind statistics when evaluating policies."
    ],
    insight: "Paul Slovic described ‘psychic numbing’: compassion can decrease as the number of victims rises, partly because large numbers feel abstract and our help feels like a drop in the ocean.",
    quiz: [
        { q: "In Small, Loewenstein and Slovic’s study, which appeal raised the most money?",
          options: ["Statistics about millions in need", "The story of one identified girl, Rokia", "Rokia’s story plus statistics", "A general appeal"], answer: 1,
          why: "Individual victims evoke more compassion than numbers; adding statistics reduced giving." },
        { q: "What is ‘psychic numbing’?",
          options: ["Indifference to all suffering", "Declining compassion as the number of victims grows", "Memory loss after trauma", "Fear of large numbers"], answer: 1,
          why: "Slovic showed that empathy does not scale with numbers — it can even fall." },
        { q: "As a policymaker, how should you use personification?",
          options: ["Base decisions on the most moving story", "Use stories to communicate but decide based on overall data", "Ignore all stories", "Only use statistics in communication"], answer: 1,
          why: "Stories motivate; numbers ensure resources go where they help most." }
    ],
    probes: ["How should I balance stories and data in my decisions?", "Explain psychic numbing.", "How can charities be both moving and effective?"]
},
{
    id: 88, category: "memory", title: "Illusion of Attention", subtitle: "The gorilla you didn’t see",
    summary: "We believe we notice everything important in front of us — but when focused on a task, we can miss even something obvious.",
    explanation: "Attention is a spotlight, not a floodlight. What lies outside it can go completely unnoticed, yet we feel we see the whole scene. This ‘inattentional blindness’ affects drivers on phones, radiologists and managers who focus on familiar metrics while missing new threats.",
    example: "In Simons and Chabris’s ‘invisible gorilla’ experiment (1999), about half of participants counting basketball passes failed to notice a person in a gorilla suit walking through the scene and thumping their chest. Drew and colleagues (2013) found 83% of radiologists missed a gorilla image inserted into lung scans.",
    detect: "Ask what you might be missing because you are focused on a particular goal or metric.",
    counter: [
        "Periodically step back and scan for the unexpected.",
        "Use checklists and second reviewers for critical tasks.",
        "Never use a phone while driving — even hands-free."
    ],
    insight: "The radiologists in Drew’s study looked directly at the gorilla’s location, according to eye tracking — yet didn’t see it. Looking is not the same as seeing.",
    quiz: [
        { q: "In the invisible gorilla experiment, roughly how many people missed the gorilla while counting passes?",
          options: ["Almost none", "About half", "Everyone", "About 10%"], answer: 1,
          why: "Focused attention made a highly visible gorilla invisible to about half of observers." },
        { q: "What did eye-tracking show about radiologists who missed the gorilla in lung scans?",
          options: ["They didn’t look at it", "Many looked directly at it but didn’t notice it", "They were distracted", "They saw it but didn’t report it"], answer: 1,
          why: "Looking at something doesn’t guarantee consciously seeing it." },
        { q: "What does the illusion of attention imply for hands-free phone use while driving?",
          options: ["It’s safe because your eyes are on the road", "It’s risky because attention, not just vision, is diverted", "It’s safer than talking to passengers", "It doesn’t matter"], answer: 1,
          why: "Inattentional blindness depends on attention; hands-free calls still capture it." }
    ],
    probes: ["What might I be missing in my business?", "How do checklists counter inattention?", "What is change blindness?"]
},
{
    id: 89, category: "social", title: "Strategic Misrepresentation", subtitle: "Lying to win the deal",
    summary: "When the stakes are high and accountability is low, people overstate benefits and understate costs to get their projects approved.",
    explanation: "Unlike innocent optimism, strategic misrepresentation is deliberate: underestimating costs and timelines wins contracts, budgets and approval. Once a project starts, sunk costs make cancellation unlikely. The bigger the project and the more distant the accountability, the bigger the distortion.",
    example: "Bent Flyvbjerg’s research on large infrastructure projects found that around nine out of ten went over budget, with rail projects averaging 45% cost overruns. The Sydney Opera House was originally estimated at A$7 million and completed ten years late at A$102 million.",
    detect: "When someone’s proposal is surprisingly cheap or fast, ask what incentives they have to win approval — and what happens if they miss.",
    counter: [
        "Use reference-class forecasting based on similar past projects.",
        "Tie the proposer’s rewards to accurate estimates.",
        "Make independent reviews a condition of approval."
    ],
    insight: "Flyvbjerg concluded that overruns are best explained by political-economic factors (strategic misrepresentation) plus optimism bias, not by technical errors.",
    quiz: [
        { q: "According to Flyvbjerg’s research, how often do large infrastructure projects go over budget?",
          options: ["Rarely", "About half the time", "Around nine out of ten times", "Never, if well planned"], answer: 2,
          why: "Flyvbjerg found overruns are the norm, not the exception." },
        { q: "What distinguishes strategic misrepresentation from optimism bias?",
          options: ["Nothing", "It is deliberate distortion to win approval", "It only affects engineers", "It is always illegal"], answer: 1,
          why: "Optimism bias is unconscious; strategic misrepresentation is intentional." },
        { q: "Which method best counters strategic misrepresentation in project approval?",
          options: ["Trusting experienced bidders", "Reference-class forecasting and independent reviews", "Choosing the lowest bid", "Adding a fixed 10% buffer"], answer: 1,
          why: "Comparing with actual outcomes of similar projects exposes unrealistic proposals." }
    ],
    probes: ["How do I check a vendor’s estimate?", "Explain reference-class forecasting.", "What lessons does the Sydney Opera House offer?"]
},
{
    id: 90, category: "decision", title: "Overthinking", subtitle: "The centipede that forgot how to walk",
    summary: "Analysing intuitive skills or preferences too closely can disrupt them, making performance and decisions worse.",
    explanation: "Some abilities — skilled movements, emotional preferences, practised expertise — work best when not consciously dissected. Thinking too hard about them shifts attention to features that are easy to articulate but less relevant. In familiar domains, a trained intuition often beats laborious analysis; in new domains, analysis helps.",
    example: "In a fable, a toad asks a centipede how it coordinates its hundred legs — and the centipede can no longer walk. Wilson and Schooler (1991) found that students asked to analyse why they liked certain jams produced rankings that matched experts less well than students who simply chose.",
    detect: "Ask whether this is a domain where you have deep experience and reliable feedback. If so, overanalysis may hurt more than help.",
    counter: [
        "Trust practised intuition in domains where you have long experience and feedback.",
        "Use analysis for new, complex or high-stakes decisions.",
        "Don’t force verbal reasons for preferences that are hard to articulate."
    ],
    insight: "Research on ‘choking under pressure’ (Beilock & Carr, 2001) shows that experts who focus on step-by-step execution perform worse than when they let practised routines run.",
    quiz: [
        { q: "In Wilson and Schooler’s jam study, what happened when students analysed their reasons?",
          options: ["Their rankings matched experts better", "Their rankings matched experts less well", "They refused to rank", "Nothing changed"], answer: 1,
          why: "Verbalising reasons shifted attention to less relevant features, worsening judgement." },
        { q: "When is trusting intuition most appropriate?",
          options: ["In any domain", "In domains where you have long experience and reliable feedback", "When stakes are high and unfamiliar", "When you have no data"], answer: 1,
          why: "Intuition works where it has been trained by feedback; elsewhere analysis is safer." },
        { q: "A skilled golfer starts thinking about every detail of her swing before a big putt. What may happen?",
          options: ["She performs better", "She ‘chokes’ — conscious control disrupts automatic skill", "No effect", "She becomes more confident"], answer: 1,
          why: "Explicit monitoring of automated skills can impair performance under pressure." }
    ],
    probes: ["Where should I trust my intuition more?", "How do I stop choking under pressure?", "When is analysis better than intuition?"]
}
];
