// Chapters 1–10. Schema documented in lib/data.js.
module.exports = [
{
    id: 1, category: "probability", title: "Survivorship Bias", subtitle: "The invisible graveyard",
    summary: "Success is loud and failure is silent, so we overestimate our odds by studying only the winners who are still standing.",
    explanation: "Every visible success story is drawn from a much larger pool of attempts, most of which vanished without a trace. Because the failed novels, bankrupt start-ups and broken bands never reach us, the survivors look like the norm and their habits look like the cause of their success. The missing data is not neutral: it is exactly the evidence that would correct the picture.",
    example: "In World War II, the statistician Abraham Wald was shown where returning bombers had bullet holes and asked where to add armour. He recommended armouring the places with no holes — the planes hit there were the ones that never came back.",
    detect: "Whenever a sample consists only of things that made it — funds still open, companies still listed, authors still in print — ask what the full starting population looked like.",
    counter: [
        "Before copying a winner, estimate the base rate: how many started, how many survived?",
        "Deliberately seek out the failures — post-mortems, defunct companies, abandoned projects.",
        "Treat “they all did X” as meaningless unless the failures did not also do X."
    ],
    insight: "The bias is structural rather than emotional: the filter that removes failures operates before the data reaches us. Mutual-fund databases that drop closed funds, for example, systematically overstate average returns.",
    quiz: [
        { q: "A magazine profiles 20 billionaire founders; 15 dropped out of university. A reader concludes dropping out improves the odds of founding a huge company. What is the core flaw?",
          options: ["The sample is too small to be statistically significant", "It ignores the far larger number of dropouts whose companies failed or were never founded", "Billionaires tend to exaggerate their humble origins", "It confuses correlation with an anchor value"], answer: 1,
          why: "The profiles only include survivors. Without the denominator — all dropouts who tried — the 15/20 figure says nothing about the odds." },
        { q: "An investment platform advertises that its 50 listed funds averaged 11% a year over a decade. Which detail would most change your view?",
          options: ["The funds’ average management fee", "How many funds were closed or merged during that decade and removed from the list", "Whether the decade included a recession", "The size of the largest fund"], answer: 1,
          why: "Closed funds are usually the poor performers. Removing them inflates the average of what remains — the classic survivorship distortion in finance." },
        { q: "Engineers study returning aircraft and find damage concentrated on the wings and fuselage, almost none on the engines. Where should extra armour go?",
          options: ["Wings and fuselage, where the damage is", "Spread evenly across the plane", "The engines, because planes hit there did not return", "Nowhere; the data is inconclusive"], answer: 2,
          why: "Wald’s insight: the absence of holes on surviving planes marks the fatal zones. The missing aircraft carry the real information." }
    ],
    probes: ["Which survivors am I currently using as role models?", "How do I find the ‘graveyard’ data in my industry?", "Where does survivorship bias distort investment advice?"]
},
{
    id: 2, category: "probability", title: "Swimmer’s Body Illusion", subtitle: "Selection mistaken for effect",
    summary: "We confuse the criteria by which people were selected with the results of what they do — swimmers don’t get tall and lean from swimming; tall, lean people become swimmers.",
    explanation: "When a group looks impressive, we credit the activity the group performs. But often the group was filtered for that trait before the activity began. The effect runs in reverse: the attribute causes membership, not the other way round. Copying the activity will not give you the attribute.",
    example: "A cosmetics advert shows a model with flawless skin using a moisturiser. The model was hired because of her skin; the cream is not why she looks that way. Elite universities make the same mistake when they credit their teaching for the success of students they selected for being exceptional.",
    detect: "Ask: did these people get this way by doing the activity, or were they admitted because they were already this way?",
    counter: [
        "Ask what the entry criteria for the group were before crediting its programme.",
        "Look for evidence on comparable people who did and did not take part.",
        "Be sceptical of any product demonstrated by someone pre-selected for the result it promises."
    ],
    insight: "Economists call this a selection effect. Studies that compare admitted students with near-identical rejected applicants often find that elite-school ‘value added’ is much smaller than raw graduate earnings suggest.",
    quiz: [
        { q: "A gym chain’s ads feature only its personal trainers, all of whom are extremely fit. What is the most accurate interpretation?",
          options: ["The gym’s methods reliably produce that physique", "Trainers were hired partly because they were already very fit", "The photos are probably edited", "Fit people are naturally drawn to marketing"], answer: 1,
          why: "Fitness is a hiring criterion for trainers. Their bodies are the selection filter, not the outcome of membership." },
        { q: "Graduates of an elite business school earn 60% more than average. Which comparison best isolates the school’s actual effect?",
          options: ["Graduates versus the national average worker", "Graduates now versus graduates ten years ago", "Graduates versus similar applicants who were admitted but chose another school", "Graduates’ salaries versus the school’s fees"], answer: 2,
          why: "Comparing people with the same admission profile removes the selection effect, leaving only what the school itself adds." },
        { q: "Which of these is the clearest swimmer’s-body illusion rather than survivorship bias?",
          options: ["Believing most start-ups succeed because you only hear about the successful ones", "Believing a tall basketball team got taller from playing basketball", "Believing a coin is due for heads after five tails", "Believing a forecast because an expert made it"], answer: 1,
          why: "Height is a selection criterion for basketball. Survivorship is about invisible failures; the swimmer’s body illusion is about reversed cause and effect." }
    ],
    probes: ["Which ‘programmes’ in my life might just be selecting the right people?", "How do researchers separate selection effects from treatment effects?", "Is my company’s hiring hiding a swimmer’s-body illusion?"]
},
{
    id: 3, category: "probability", title: "Clustering Illusion", subtitle: "Faces in the noise",
    summary: "Our brains are pattern detectors that fire even on pure randomness, so we see streaks, faces and signals where there is only chance.",
    explanation: "Random processes produce clumps far more often than intuition expects. A truly random sequence of coin tosses contains long runs; random points on a map form clusters. Because we expect randomness to look evenly spread, we read the clumps as meaningful — a hot hand, a cancer cluster, a message from above.",
    example: "During the 1944 V-1 bombing of London, residents believed the Germans were targeting certain districts because hits seemed clustered. A later statistical analysis by R. D. Clarke showed the impacts fit a random Poisson distribution.",
    detect: "Before accepting a pattern, ask how often pure chance would produce something equally striking. If you found the pattern by looking at the data first, be doubly cautious.",
    counter: [
        "Test the pattern on fresh data you have not yet looked at.",
        "Simulate or estimate what randomness would produce — streaks are normal.",
        "Distrust patterns that you discovered only after searching through many possible ones."
    ],
    insight: "Gilovich, Vallone and Tversky’s 1985 ‘hot hand’ paper argued that basketball streaks were consistent with chance; later re-analyses found a small real effect, but far smaller than fans and players believed — a useful reminder that the illusion and a weak real signal can coexist.",
    quiz: [
        { q: "In a sequence of 100 fair coin tosses, how likely is it that there is at least one run of five or more identical results?",
          options: ["Very unlikely — under 5%", "About a coin flip — 50%", "Very likely — well over 90%", "Impossible to estimate"], answer: 2,
          why: "Long runs are almost guaranteed in 100 tosses (the chance of a run of 5+ is roughly 97%). Our intuition badly underestimates streakiness in randomness." },
        { q: "A town discovers six childhood leukaemia cases in one street over a decade. What is the most important first question?",
          options: ["Which factory is nearest the street?", "How many streets nationwide would show a cluster this size by chance alone?", "Whether the families share a doctor", "Whether local news has reported it"], answer: 1,
          why: "With thousands of streets, some will show clusters by chance. The base expectation must be established before a cause is sought — otherwise the cluster was ‘found’, not predicted." },
        { q: "A trader notices a stock rose on 7 of the last 8 Mondays and builds a strategy on it. What best protects them from the clustering illusion?",
          options: ["Adding more indicators that also show the pattern", "Testing the rule on an earlier period they have not examined", "Investing a smaller amount", "Waiting for one more Monday"], answer: 1,
          why: "A pattern found by mining data must be validated on out-of-sample data. Otherwise any of thousands of possible patterns could have appeared by chance." }
    ],
    probes: ["Which ‘streaks’ in my work data might just be noise?", "How can I quickly estimate whether a cluster is chance?", "What did the hot-hand debate ultimately conclude?"]
},
{
    id: 4, category: "social", title: "Social Proof", subtitle: "The pull of the crowd",
    summary: "We assume that if many people are doing or believing something, it must be right — a shortcut that is useful in uncertainty and dangerous in bubbles and panics.",
    explanation: "Copying others was a sound survival heuristic: if your group suddenly ran, running first and asking later was wise. Today the same instinct drives fashion, bestseller lists, stock bubbles and canned laughter. The more uncertain the situation and the more similar the crowd is to us, the stronger the pull — even when every member is copying everyone else and nobody actually knows.",
    example: "In Solomon Asch’s 1950s experiments, participants judged which of three lines matched a reference line. When planted confederates unanimously gave an obviously wrong answer, about a third of responses conformed.",
    detect: "Notice when ‘everyone is doing it’ or ‘bestselling’ is the main argument. Ask what you would think if you had to judge it with no one else in the room.",
    counter: [
        "Form your own judgement in writing before seeing others’ opinions.",
        "Ask whether the crowd has independent information or is copying itself.",
        "Look for one credible dissenter — it dramatically weakens conformity pressure."
    ],
    insight: "Asch found that a single ally who broke unanimity cut conformity sharply. Social proof is strongest under uncertainty and similarity — conditions marketers deliberately recreate with reviews, counters and testimonials.",
    quiz: [
        { q: "A restaurant with a queue outside sits next to an empty one with better reviews. You join the queue. What is the most precise description of what happened?",
          options: ["You used the queue as information, assuming the people in it know something you don’t", "You fell for the endowment effect", "You were anchored by the price", "You were avoiding regret"], answer: 0,
          why: "Social proof treats others’ behaviour as evidence. The queue may itself be the product of earlier people copying each other." },
        { q: "In Asch’s line experiments, what most reduced conformity?",
          options: ["Paying participants for correct answers", "Having just one other person give the correct answer", "Making the lines longer", "Telling participants it was a test"], answer: 1,
          why: "Breaking unanimity with even a single dissenter dramatically weakened the pressure to conform." },
        { q: "A product page shows “2,340 people bought this today”. Which question best neutralises social proof?",
          options: ["Is that number accurate?", "Would I buy this if I were the only person who had ever seen it?", "Are those buyers similar to me?", "How many will buy it tomorrow?"], answer: 1,
          why: "Imagining the decision without the crowd isolates your own assessment of the product’s merits from herd information." }
    ],
    probes: ["Where am I following a crowd at work right now?", "How do investment bubbles grow out of social proof?", "When is following the crowd actually rational?"]
},
{
    id: 5, category: "decision", title: "Sunk Cost Fallacy", subtitle: "Throwing good money after bad",
    summary: "We keep investing in a failing course because of what we have already spent — time, money or love — even though those costs are gone whatever we decide next.",
    explanation: "A rational decision weighs only future costs and benefits. Yet past investment feels like something we would ‘waste’ by quitting, and abandoning it would mean admitting a mistake. So we finish bad films, keep failing projects alive and stay in relationships that stopped working, letting irrecoverable costs dictate decisions they should have no part in.",
    example: "Britain and France kept funding the Concorde for years after it was clear the jet could never be commercially viable; so much had been spent that stopping felt impossible. Economists still call the sunk cost fallacy the ‘Concorde fallacy’.",
    detect: "Listen for “we’ve come too far to stop now” or “otherwise it was all for nothing”. If past spending is the main argument for continuing, the fallacy is in charge.",
    counter: [
        "Ask: if I were starting from zero today, would I choose this?",
        "Separate the person who made the original decision from the person evaluating it now.",
        "Set kill criteria in advance — the conditions under which you will stop."
    ],
    insight: "Arkes and Blumer (1985) found that theatre-goers who paid full price for season tickets attended more plays than those given discounts — the money already spent drove behaviour. Loss aversion and self-justification both feed the effect.",
    quiz: [
        { q: "You paid €80 for a concert ticket. On the day you are ill and would genuinely prefer to stay home. What should the €80 contribute to your decision?",
          options: ["It should push you to go, otherwise you lose €80", "Nothing — the money is spent either way", "It should push you to stay home to avoid further cost", "Only if the ticket cannot be resold"], answer: 1,
          why: "The €80 is gone whichever you choose (unless the ticket can be resold, which is a future benefit). Only the future experience matters." },
        { q: "A software project is 18 months and $4M in, and new estimates show another $3M is needed for a product now worth $1M. The sponsor says “we can’t waste the $4M”. What is the right comparison?",
          options: ["$4M spent versus $1M value", "$7M total versus $1M value", "$3M further cost versus $1M value", "$4M spent versus $3M further cost"], answer: 2,
          why: "Only the future matters: $3M to obtain $1M is a bad deal. The $4M is sunk and is identical in both options." },
        { q: "Which practice is designed specifically to defeat the sunk cost fallacy?",
          options: ["Writing down kill criteria before a project starts", "Asking the original champion to review the project", "Adding more funding milestones", "Comparing it to competitors’ spending"], answer: 0,
          why: "Pre-committed stop conditions are set before money is sunk, so they cannot be distorted by it. The original champion is the person most exposed to the bias." }
    ],
    probes: ["Which of my current commitments would I not start again today?", "How does sunk cost differ from loss aversion?", "How can a team agree on kill criteria?"]
},
{
    id: 6, category: "social", title: "Reciprocity", subtitle: "The debt you never agreed to",
    summary: "We feel compelled to return favours — even unrequested ones — which makes small gifts one of the most powerful levers of persuasion.",
    explanation: "Reciprocity is the glue of cooperation: I help you, you help me, and the group thrives. Because the obligation feels moral, it is hard to ignore even when the ‘gift’ was a manipulation. Free samples, small favours and concessions in negotiation all trigger the urge to give something back, often far more than was received.",
    example: "Members of the Hare Krishna movement famously raised money at airports by pressing a flower into travellers’ hands before asking for a donation. Many people who did not want the flower still felt obliged to give.",
    detect: "Notice when you feel guilty saying no to someone who did you a favour you did not ask for. Ask whether you would agree to the request without the favour.",
    counter: [
        "Re-label manipulative gifts as sales tactics; tactics carry no obligation.",
        "Decline unrequested favours early, before the debt forms.",
        "Evaluate the request on its own merits, separately from the gift."
    ],
    insight: "Robert Cialdini’s research places reciprocity among the core principles of influence. Studies of restaurant tipping found that a single mint with the bill nudged tips up, and a personal gesture of a second mint raised them further.",
    quiz: [
        { q: "A salesperson concedes on price unprompted (“I’ll take 10% off just for you”), and you immediately agree to an extended warranty you did not want. What principle was exploited?",
          options: ["Reciprocal concessions — a concession creates pressure to concede in return", "The anchor effect", "Scarcity", "Social proof"], answer: 0,
          why: "Concessions are a form of gift. Cialdini’s ‘door-in-the-face’ research shows they trigger a felt duty to give something back." },
        { q: "A drug company gives doctors free lunches and pens. What is the strongest reason this is ethically regulated?",
          options: ["The gifts are expensive", "Even small gifts create an obligation that can bias prescribing", "Doctors might sell the pens", "It violates advertising law"], answer: 1,
          why: "Studies link even modest industry meals to changes in prescribing. The size of the gift matters far less than the sense of obligation." },
        { q: "What is the most effective way to resist a reciprocity trap?",
          options: ["Return the gift with a bigger one", "Accept the gift but evaluate the request as if it had never been given", "Always refuse any gift", "Ask for a second gift"], answer: 1,
          why: "Accepting graciously while mentally reframing the gift as a tactic breaks the link between the favour and the decision." }
    ],
    probes: ["Where in my negotiations am I being given ‘gifts’?", "How can reciprocity be used ethically in a team?", "Why do free samples work so well?"]
},
{
    id: 7, category: "decision", title: "Confirmation Bias I", subtitle: "Seeing what we already believe",
    summary: "We interpret new information so that it fits our existing beliefs, and we filter out whatever contradicts them.",
    explanation: "Confirmation bias is the mother of all misconceptions. Evidence that supports our view feels clear and important; evidence against it feels like an exception or noise. Over time we build an ever more confident belief on a foundation of carefully selected support, and disconfirming facts quietly vanish from memory.",
    example: "A company launches a strategy and later reports every success as proof the strategy works, while explaining away every failure as ‘special circumstances’. Charles Darwin knew this danger: he made a rule of writing down immediately any observation that contradicted his theory, because those were the ones he would forget.",
    detect: "When you encounter an ‘exception’, ask whether it would count as evidence if it supported you. Notice how quickly you accept confirming news and how hard you scrutinise the rest.",
    counter: [
        "Write down what evidence would prove you wrong — before you look.",
        "Keep a log of disconfirming facts, as Darwin did.",
        "Ask someone who disagrees to make the strongest case against you."
    ],
    insight: "In Peter Wason’s 2-4-6 task (1960), participants tried to discover a number rule and overwhelmingly tested sequences that would confirm their hypothesis rather than ones that could refute it — so most never found the simple true rule (‘any ascending numbers’).",
    quiz: [
        { q: "In Wason’s 2-4-6 task you suspect the rule is ‘even numbers increasing by 2’. Which test triple is most informative?",
          options: ["8-10-12", "20-22-24", "1-7-19", "100-102-104"], answer: 2,
          why: "Only a sequence that violates your hypothesis can refute it. 1-7-19 would reveal that the real rule (any ascending numbers) is broader than you assumed." },
        { q: "A manager believes a new hire is lazy. Over three months she notices two late arrivals and ignores 40 on-time days. What should she do first?",
          options: ["Collect a full attendance record, not just memorable incidents", "Discuss the late arrivals with HR", "Ask colleagues if they agree he is lazy", "Give him a warning"], answer: 0,
          why: "Selective attention to confirming instances is the bias. A complete record replaces memory’s filtered sample." },
        { q: "Which habit did Darwin use against confirmation bias?",
          options: ["He worked only with co-authors", "He wrote down contradictory observations immediately", "He avoided reading critics", "He published as early as possible"], answer: 1,
          why: "Darwin noted that disconfirming facts slip from memory far faster than confirming ones, so he recorded them at once." }
    ],
    probes: ["What evidence would make me abandon my current strategy?", "How does confirmation bias distort hiring?", "How do I run a fair test of my own idea?"]
},
{
    id: 8, category: "decision", title: "Confirmation Bias II", subtitle: "The comfort of vague predictions",
    summary: "Vague claims can never be disconfirmed, so we find confirmation everywhere — in horoscopes, guru advice and our own news feeds.",
    explanation: "The second face of confirmation bias concerns the environments we build. Statements loose enough to fit any outcome (‘change is coming in your career’) will always seem confirmed. Meanwhile we curate feeds, friends and sources that agree with us, so the world appears to endorse our views. The result is certainty produced by filtering, not by evidence.",
    example: "Horoscopes and economic pundits share a technique: forecasts so vague (‘markets will remain volatile’) that any outcome can be read as a hit. Online recommendation systems then deliver more of what we already clicked on, sealing the circle.",
    detect: "Ask whether a claim could possibly be shown wrong. If no outcome would count as a miss, it is not a prediction — and your agreement with it proves nothing.",
    counter: [
        "Demand falsifiable claims: what, by when, and how will we know?",
        "Deliberately follow intelligent sources that disagree with you.",
        "‘Murder your darlings’: regularly attack your favourite beliefs."
    ],
    insight: "Research on motivated reasoning shows that people apply stricter standards to evidence they dislike. Our information environments now amplify this by personalising what we see.",
    quiz: [
        { q: "A consultant predicts “significant challenges ahead, but also opportunities for those who adapt.” A year later the client says the prediction was accurate. Why is that unconvincing?",
          options: ["Consultants are often wrong", "The statement fits virtually any possible outcome", "The client was anchored by the fee", "One year is too short"], answer: 1,
          why: "An unfalsifiable statement cannot fail. Its ‘accuracy’ is produced by the reader’s confirmation, not by foresight." },
        { q: "Which practice most directly counters the filter-bubble side of confirmation bias?",
          options: ["Reading more of your favourite outlet", "Subscribing to a high-quality source whose editorial line you usually disagree with", "Turning off notifications", "Only reading headlines"], answer: 1,
          why: "Deliberate exposure to strong opposing arguments breaks the curated agreement that produces false certainty." },
        { q: "Your team loves a new product concept. What does ‘murder your darlings’ mean in practice?",
          options: ["Cancel the concept immediately", "Assign someone to build the strongest possible case for why it will fail", "Only test it with friendly customers", "Delay the launch"], answer: 1,
          why: "Actively attacking a favoured idea forces the evidence you would otherwise filter out into view." }
    ],
    probes: ["Which of my beliefs are unfalsifiable as stated?", "How do I audit my information diet?", "How can teams make predictions testable?"]
},
{
    id: 9, category: "social", title: "Authority Bias", subtitle: "Deference to the uniform",
    summary: "We give too much weight to the views of experts and people in authority, and we hesitate to challenge them even when they are clearly wrong.",
    explanation: "Deferring to authority saves effort and usually works, which is why it became automatic. But expertise is narrower than it looks, credentials are easily faked, and authority figures make mistakes like everyone else. Worse, a strong hierarchy makes subordinates stay silent precisely when they see an error.",
    example: "In Stanley Milgram’s experiments in the 1960s, about two-thirds of participants obeyed instructions from a lab-coated experimenter to administer what they believed were dangerous electric shocks. In aviation, crash investigations found co-pilots who noticed errors but did not challenge the captain — prompting ‘crew resource management’ training.",
    detect: "Notice when a title, uniform or reputation is doing the persuading, not the argument. Ask whether you would accept the claim from an anonymous source.",
    counter: [
        "Judge the argument and the track record, not the title.",
        "Check whether the expert is speaking inside their field.",
        "Create explicit permission — and duty — for juniors to challenge seniors."
    ],
    insight: "Milgram found obedience fell sharply when the experimenter gave orders by telephone or when two experimenters disagreed — authority bias depends on the visible, unified presence of the authority.",
    quiz: [
        { q: "In Milgram’s studies, which change reduced obedience most?",
          options: ["Paying participants more", "Having the experimenter give instructions by phone from another room", "Using a more convincing shock generator", "Telling participants the ‘learner’ had a heart condition"], answer: 1,
          why: "Physical distance from the authority weakened its pull considerably. Two disagreeing experimenters also collapsed obedience." },
        { q: "A famous physicist gives confident advice on nutrition in a viral video. What is the main problem?",
          options: ["Physicists rarely understand statistics", "Authority in one domain is being transferred to an unrelated one", "Videos are less reliable than articles", "The advice may be outdated"], answer: 1,
          why: "Authority bias is strongest when we let prestige spill over beyond the expert’s actual field." },
        { q: "Which aviation reform targeted authority bias directly?",
          options: ["Autopilot systems", "Crew resource management, training co-pilots to speak up and captains to invite challenge", "Longer pilot training hours", "Stricter alcohol rules"], answer: 1,
          why: "CRM was developed after crashes in which junior crew saw problems but deferred to the captain." }
    ],
    probes: ["Whose authority do I accept without checking track record?", "How can leaders make it safe to challenge them?", "What did Milgram’s variations reveal?"]
},
{
    id: 10, category: "memory", title: "Contrast Effect", subtitle: "Everything is relative",
    summary: "We judge things by comparison rather than on their own terms, so the same option looks cheap, beautiful or reasonable depending on what we saw just before.",
    explanation: "Perception is relative: a lukewarm bucket feels hot after ice water and cold after hot water. Our judgements work the same way. A €100 sweater seems cheap after a €1,000 suit, a discount from an inflated ‘original price’ feels like a win, and small gradual changes go unnoticed because each step is compared only with the last.",
    example: "Clothing salespeople are trained to sell the most expensive item first: once you have bought the suit, the tie or sweater seems trivial by comparison. Estate agents show a run-down overpriced house before the one they want to sell.",
    detect: "Ask what the reference point is and who chose it. Would the price or quality still look good if you saw it in isolation?",
    counter: [
        "Evaluate options against absolute criteria (budget, needs) before comparing them.",
        "Ignore ‘was’ prices and evaluate the actual price.",
        "Measure slow changes against a fixed baseline, not against last week."
    ],
    insight: "Contrast effects appear across perception, pricing and even job interviews, where a candidate following a weak one is rated higher. Marketers exploit them with decoy options that make a target option look better.",
    quiz: [
        { q: "You would walk ten minutes to save €10 on a €25 lamp but not to save €10 on a €900 sofa. What explains the inconsistency?",
          options: ["Loss aversion", "Contrast: €10 feels large against €25 and trivial against €900, though it is the same €10", "The endowment effect", "Decision fatigue"], answer: 1,
          why: "The savings are identical; only the comparison point changes. Contrast makes us judge money relative to price rather than in absolute terms." },
        { q: "A subscription page lists: Basic €5, Premium €19, and Premium+Print €19. Why add the third option?",
          options: ["To offer more choice", "As a decoy that makes Premium+Print look like an obvious bargain", "To anchor customers to €5", "To comply with consumer law"], answer: 1,
          why: "A dominated decoy shifts preferences by creating a flattering contrast — a famous example from a magazine subscription analysed by Dan Ariely." },
        { q: "A company’s customer satisfaction declined by 1% per month for two years without anyone acting. Which contrast-effect remedy fits best?",
          options: ["Compare each month to the same baseline from two years ago", "Hire more staff", "Survey customers more often", "Benchmark against competitors monthly"], answer: 0,
          why: "Small changes vanish when each is compared only with the previous period. A fixed baseline reveals the cumulative drift." }
    ],
    probes: ["Which reference points are setting my expectations?", "How do decoy prices work?", "How can contrast effects bias performance reviews?"]
}
];
