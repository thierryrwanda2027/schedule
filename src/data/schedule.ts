import { DaySchedule } from '../types';

export const scheduleData: DaySchedule[] = [
  {
    id: 'mon',
    name: 'Mon',
    fullName: 'Monday — The Ignition',
    subtitle: "Set the week's tone. Maximum focus, maximum output.",
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol',
        description: 'Alarm goes off — feet on the floor immediately. No negotiation. Drink 500ml water before anything else. Drop to the floor: 3 sets of 15 push-ups to spike cortisol naturally. Then sit on your meditation mat. 10-minute box breathing: inhale 4s, hold 4s, exhale 4s, hold 4s. Set one clear intention for the week aloud: "This week I close one client and ace my coursework."',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 05:30 AM',
        category: 'German',
        title: 'German Deep Work — Grammar & Anki',
        description: '04:30–04:50: Anki flashcard review (minimum 50 cards — focus on Konjunktiv II and Dativ/Akkusativ prepositions, high-frequency TestDaF vocabulary). 04:50–05:15: Open your grammar workbook. Monday focus: subordinate clauses (weil, damit, obwohl). Write 10 original sentences. 05:15–05:30: Read one page of a German newspaper (Zeit Online) aloud. Circle every unfamiliar word and add to tomorrow\'s Anki deck.',
        dotColor: '#378ADD'
      },
      {
        time: '05:30 – 06:00 AM',
        category: 'Body',
        title: 'Jogging + Cold Shower',
        description: 'Lace up and get out. Run a consistent 3–4km loop as the Kigali sun rises. Pace: conversational but disciplined. As you run, mentally rehearse your top 3 goals for the day. Return home. Cold shower: 30 seconds warm, then 90 seconds full cold. This triggers norepinephrine release — your natural focus drug.',
        dotColor: '#EF9F27'
      },
      {
        time: '06:15 AM',
        category: 'German',
        title: 'Commute — Podcast Immersion',
        description: 'Load Slow German or Deutsch warum nicht on your phone. Listen actively — not passively. When you hear a phrase you don\'t recognise, repeat it under your breath 3 times. 45 minutes of this daily compounds massively over 10 weeks.',
        dotColor: '#378ADD'
      },
      {
        time: '07:15 – 08:00 AM',
        category: 'Money',
        title: 'The Money Hour — Prospecting',
        description: '07:15–07:30: Open Upwork. Search: "Python automation", "mechanical engineering simulation", "CAD freelance". Identify 3 promising leads. Copy their names, project details, and budgets to a Google Sheet. 07:30–07:55: Write 3 personalized cold emails (use a template but customize the first 2 lines per client). Reference their specific project. End with one clear CTA: "Can we schedule a 15-minute call this week?" 07:55–08:00: Send. Log in your tracker. Monday target: 3 outreach messages sent.',
        dotColor: '#1D9E75'
      },
      {
        time: '08:00 – 09:00 AM',
        category: 'Academic',
        title: 'Deep Work — Coding / CAD Portfolio',
        description: 'One Pomodoro (50 min work / 10 min break). Monday focus: Portfolio project. Pick one GitHub project to push forward — a Python automation script, a CAD design, or a web app. Write clean, commented code. Push to GitHub before 09:00. Commit message must be descriptive. This is your proof of work that clients will see.',
        dotColor: '#7F77DD'
      },
      {
        time: '09:00 AM – 12:00 PM',
        category: 'Academic',
        title: 'University Classes — Mandatory Presence',
        description: 'Sit front row. Take handwritten notes — research proves retention is 40% higher than typing. At the start of each class, write the lecture topic at the top of the page and one question you want answered by the end. After each lecture, spend 5 minutes writing a 3-sentence summary in your own words.',
        dotColor: '#7F77DD'
      },
      {
        time: '12:00 – 01:00 PM',
        category: 'German',
        title: 'Grammar Drill — Schreiben Practice',
        description: '12:00–12:30: Open your TestDaF prep book. Write one timed essay (20 min) on a prompt you haven\'t seen before. Common topics: technology, environment, education. 12:30–01:00: Vocabulary drill — 30 new words from your TestDaF word list. Group them by topic. Use the Loci method: place each word in a room of your house in your mind.',
        dotColor: '#378ADD'
      },
      {
        time: '01:00 – 02:00 PM',
        category: 'German',
        title: 'Lunch + Immersion',
        description: 'Eat a protein-rich lunch (eggs, beans, meat — fuel for the afternoon). While eating, watch one German YouTube video with German subtitles — Easy German street interviews are ideal. Do not switch to English content. This hour is sacred immersion time.',
        dotColor: '#378ADD'
      },
      {
        time: '02:00 – 05:00 PM',
        category: 'Content',
        title: 'Empire Block — Content & Freelance',
        description: '02:00–03:30: Content creation. Script and record one TikTok or YouTube short. Monday theme: "Day in the life of a Rwandan engineering student." Keep it raw and real. Film on your phone. Edit in CapCut — 3 minutes max. 03:30–05:00: Respond to any freelance replies from the morning. If none, research 5 more leads for tomorrow. Alternatively, work on a certifiable skill: complete one module of a Google or AWS certification (free on YouTube).',
        dotColor: '#D85A30'
      },
      {
        time: '05:30 – 08:30 PM',
        category: 'German',
        title: 'Physical German Classes',
        description: 'Be present. Participate aggressively — answer every question, even if wrong. Embarrassment is your fastest teacher. During any breaks, review the morning\'s Anki cards.',
        dotColor: '#378ADD'
      },
      {
        time: '08:30 – 10:00 PM',
        category: 'Mind',
        title: 'Commute + Shutdown Protocol',
        description: 'Commute: listen to a calm German podcast or German music — nothing stimulating. At home: light supper (avoid heavy carbs). 09:45 PM Brain Dump: Write 3 wins from today and 3 priorities for tomorrow. Close all apps. No screens after 09:50 PM. Room dark and cool. Sleep by 10:00 PM sharp.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'tue',
    name: 'Tue',
    fullName: 'Tuesday — The Builder',
    subtitle: 'Deep academic work and freelance momentum. Build what clients will pay for.',
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol',
        description: 'Water. Push-ups. 10-minute visualization meditation: close your eyes and vividly see yourself at the end of the year — bank account with $20k, degree in hand, speaking fluent German in a job interview. Feel the emotions. This is not wishful thinking; it\'s mental rehearsal that primes your reticular activating system.',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 05:30 AM',
        category: 'German',
        title: 'German Deep Work — Listening & Speaking',
        description: '04:30–04:55: Anki review (50 cards). 04:55–05:20: TestDaF Hörverstehen (listening comprehension) practice. Use official practice tests. Play audio once, answer questions, then replay and check. Log your score. 05:20–05:30: Shadowing practice — play a German audio clip and repeat each sentence immediately after the speaker, mimicking intonation and rhythm exactly.',
        dotColor: '#378ADD'
      },
      {
        time: '05:30 – 06:00 AM',
        category: 'Body',
        title: 'Jogging + Cold Shower',
        description: 'Same loop. Try to beat Monday\'s pace by 30 seconds. Track it. Cold shower immediately. This is non-negotiable — discipline in the small things breeds discipline in the big things.',
        dotColor: '#EF9F27'
      },
      {
        time: '07:15 – 08:00 AM',
        category: 'Money',
        title: 'The Money Hour — Follow-Up & LinkedIn',
        description: '07:15–07:30: Check email. Follow up on Monday\'s outreach with a 2-sentence check-in. Log responses. 07:30–07:55: LinkedIn profile optimization. Today\'s task: rewrite your headline to be client-facing (e.g., "Mechanical Engineer & Python Developer | Remote Automation & CAD Solutions"). Add one portfolio item to your profile. 07:55–08:00: Identify one niche you can specialize in this week (e.g., SolidWorks design, web scraping, data dashboards for SMEs).',
        dotColor: '#1D9E75'
      },
      {
        time: '08:00 – 09:00 AM',
        category: 'Academic',
        title: 'Deep Work — Past Papers & Problem Sets',
        description: 'Pull out last year\'s mechanical engineering exam papers. Spend 50 minutes doing timed problem solving — no looking at notes first. Identify the 3 topics where you lost marks. These are your weak spots. Write them down. You\'ll attack them on Thursday.',
        dotColor: '#7F77DD'
      },
      {
        time: '09:00 AM – 12:00 PM',
        category: 'Academic',
        title: 'University Classes',
        description: 'Front row. Active questions. After class, find one classmate to form a study partnership. Teach one concept you understood well — teaching is the highest form of retention.',
        dotColor: '#7F77DD'
      },
      {
        time: '12:00 – 02:00 PM',
        category: 'German',
        title: 'German Drill + Lunch Immersion',
        description: '12:00–12:30: Sprechausdruck practice — choose 2 TestDaF speaking prompts. Record yourself answering each for 2 minutes. Play back and critique: speed, vocabulary range, grammar errors. 12:30–01:00: Lunch. 01:00–02:00: German YouTube immersion (Deutsche Welle documentaries — topics you\'ll see on the exam: environment, culture, economy).',
        dotColor: '#378ADD'
      },
      {
        time: '02:00 – 05:00 PM',
        category: 'Content',
        title: 'Empire Block',
        description: '02:00–03:30: Deep code session. Work on your most marketable project — something a client can see and pay for. Push commit to GitHub. 03:30–04:30: Academic catch-up — review Tuesday\'s lecture notes using the Cornell method: summarize in the margin, write questions on the left, key notes on the right. 04:30–05:00: Read one article about freelance strategy (check Freelancer.com blog or Hacker News for remote work opportunities).',
        dotColor: '#D85A30'
      },
      {
        time: '05:30 – 08:30 PM',
        category: 'German',
        title: 'Physical German Classes',
        description: 'Sit near native or advanced speakers when possible. Ask your teacher one grammar question you couldn\'t resolve this morning. Take your own notes even if handouts are given.',
        dotColor: '#378ADD'
      },
      {
        time: '09:45 – 10:00 PM',
        category: 'Sleep',
        title: 'Shutdown Ritual',
        description: 'Brain dump journal: 3 wins, 3 tasks for tomorrow. Gratitude: name one thing that went better than expected today. Lights out, phone face-down in another room if possible, or on do-not-disturb. Sleep is when your memory consolidates German vocabulary. It is not optional.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'wed',
    name: 'Wed',
    fullName: 'Wednesday — The Strategist',
    subtitle: 'Midweek review and recalibration. Content output and academic depth.',
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol + Weekly Audit',
        description: 'Water. Push-ups. 10-minute gratitude meditation: name 10 things you\'re grateful for, slowly and specifically ("I\'m grateful for a functioning mind that can learn German"). Wednesday is midweek — the day motivation dips. Gratitude is the antidote. Before leaving your mat, do a 60-second mental audit: am I on track with the week\'s money goal, German targets, and content output?',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 05:30 AM',
        category: 'German',
        title: 'German Deep Work — Leseverstehen (Reading Comprehension)',
        description: '04:30–04:50: Anki (50 cards — flag any word you missed 3+ times for extra review). 04:50–05:25: Timed TestDaF reading section. Set a 35-minute timer. Read the 3 texts and answer all questions before time is up. Mark your answers and score yourself. Track your score in a notebook — you should see improvement week over week. 05:25–05:30: Review every wrong answer. Understand why.',
        dotColor: '#378ADD'
      },
      {
        time: '05:30 – 06:00 AM',
        category: 'Body',
        title: 'Jogging + Cold Shower',
        description: 'Run. Wednesday variation: add 4 x 30-second sprint intervals during your loop. Sprint, recover, sprint. This builds cardiovascular capacity faster than steady-state running. Cold shower.',
        dotColor: '#EF9F27'
      },
      {
        time: '07:15 – 08:00 AM',
        category: 'Money',
        title: 'The Money Hour — Rate Research & Proposal Writing',
        description: '07:15–07:30: Research market rates for your skills. What do Python developers charge on Upwork per hour? What do mechanical design engineers charge for a project? Write the numbers down. You need to know your value. 07:30–07:55: Write one complete project proposal for a lead you identified earlier this week. Use the structure: Understand the problem → Here\'s my approach → Timeline → Price. 07:55–08:00: Submit the proposal. Log it.',
        dotColor: '#1D9E75'
      },
      {
        time: '08:00 – 09:00 AM',
        category: 'Academic',
        title: 'Deep Work — CAD or Software Project',
        description: '50 minutes of unbroken focus. Alternate weekly: odd weeks = SolidWorks/CAD project; even weeks = software/coding project. The goal is a portfolio with BOTH — proving you are a complete engineer-developer hybrid. Save all files with clear version names.',
        dotColor: '#7F77DD'
      },
      {
        time: '09:00 AM – 12:00 PM',
        category: 'Academic',
        title: 'University Classes',
        description: 'Active participation. Use class transitions to review your morning notes for 3 minutes. If there\'s a free moment between classes, pull out your German flashcards.',
        dotColor: '#7F77DD'
      },
      {
        time: '12:00 – 02:00 PM',
        category: 'German',
        title: 'German Grammar Drill + Lunch',
        description: '12:00–12:45: Wednesday focus: connectors and academic German phrases ("Im Gegensatz dazu", "Darüber hinaus", "Es ist zu beachten"). These are exam gold. Write them in example sentences and memorize 10. 12:45–01:00: Lunch prep/eat. 01:00–02:00: German YouTube — choose a documentary on a current topic. Take 5 notes in German.',
        dotColor: '#378ADD'
      },
      {
        time: '02:00 – 05:00 PM',
        category: 'Content',
        title: 'Content Creation Block',
        description: '02:00–03:30: Wednesday is your main content day. Write a script for a longer YouTube video (5–10 min). Topics that grow channels fast: "How I\'m learning German in 6 months", "Engineering student daily routine in Kigali", "How to land remote freelance clients from Africa". Personal, specific, real. 03:30–05:00: Film the video or edit last week\'s footage. Publish something — imperfect and published beats perfect and private.',
        dotColor: '#D85A30'
      },
      {
        time: '05:30 – 08:30 PM',
        category: 'German',
        title: 'Physical German Classes',
        description: 'Engage fully. On the commute home, recall 5 things from today\'s class without looking at your notes.',
        dotColor: '#378ADD'
      },
      {
        time: '09:45 – 10:00 PM',
        category: 'Sleep',
        title: 'Shutdown + Midweek Reset',
        description: 'Journal: are you hitting your weekly targets? If not, what one thing do you cut or reschedule? No guilt — only adjustment. Lights out.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'thu',
    name: 'Thu',
    fullName: 'Thursday — The Executioner',
    subtitle: 'Weaknesses attacked. Academic gaps closed. Maximum freelance output.',
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol — Affirmation Day',
        description: 'Water. Push-ups. 10-minute affirmation meditation: speak out loud, standing: "I am building a life of freedom. I am a disciplined engineer. I speak German fluently. I am unstoppable." Say these slowly, deliberately, with conviction. This is not performance — neuroscience shows verbal self-affirmation activates prefrontal cortex goal-pursuit pathways.',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 05:30 AM',
        category: 'German',
        title: 'German Deep Work — Speaking Fluency Drills',
        description: '04:30–04:50: Anki review. 04:50–05:20: Mündlicher Ausdruck (oral expression) practice. Pick a TestDaF speaking prompt. Set a timer for 2 minutes. Record yourself on your phone. Listen back and self-score: Did you stay on topic? Use complex sentence structures? Vary vocabulary? Repeat with a second prompt. 05:20–05:30: Read your 10 academic German connectors from Wednesday aloud 3 times each.',
        dotColor: '#378ADD'
      },
      {
        time: '05:30 – 06:00 AM',
        category: 'Body',
        title: 'Jogging + Cold Shower',
        description: 'Standard 3-4km run. Focus on breathing rhythm. As you run, mentally rehearse one German dialogue — speaking to yourself in German about the day ahead. Cold shower.',
        dotColor: '#EF9F27'
      },
      {
        time: '07:15 – 08:00 AM',
        category: 'Money',
        title: 'The Money Hour — Skill Certification & Portfolio',
        description: '07:15–07:30: Complete one module of a free certification: Google IT Support, AWS Cloud Practitioner, or Meta Front-End Developer on Coursera. Each badge on your profile raises your perceived credibility. 07:30–07:55: Update your Upwork or Fiverr profile. Rewrite one service description. Add a new portfolio thumbnail. A profile that looks alive gets more clicks. 07:55–08:00: Send 2 new outreach messages from a fresh batch of leads.',
        dotColor: '#1D9E75'
      },
      {
        time: '08:00 – 09:00 AM',
        category: 'Academic',
        title: 'Deep Work — Attack Your Weak Spots',
        description: 'Remember Tuesday\'s identified weak topics? Today you go to war with them. Pull up the relevant textbook section. Read it slowly. Solve 5 problems from that topic from scratch — no shortcuts. Understanding is permanent; memorization is fragile. This is how you get high honors.',
        dotColor: '#7F77DD'
      },
      {
        time: '09:00 AM – 12:00 PM',
        category: 'Academic',
        title: 'University Classes',
        description: 'Full presence. If a professor offers extra consultation time, take it. Ask the one question you couldn\'t solve independently this week.',
        dotColor: '#7F77DD'
      },
      {
        time: '12:00 – 02:00 PM',
        category: 'German',
        title: 'German Grammar + Lunch Immersion',
        description: '12:00–12:30: Thursday focus: Schreiben (writing). Write a full structured essay in German on a social topic (Klimawandel, Digitalisierung, Migration). Use your academic connectors. Aim for 200 words. 12:30–01:00: Lunch. 01:00–02:00: German YouTube — political discussion or Talkshow clips (Anne Will, Markus Lanz excerpts). This exposes you to fast, native German speech.',
        dotColor: '#378ADD'
      },
      {
        time: '02:00 – 05:00 PM',
        category: 'Content',
        title: 'Freelance Delivery + Content Posting',
        description: '02:00–03:30: If you have an active project, this is delivery time. Write code, complete a design, draft a report. Quality is your reputation. 03:30–04:30: Post today\'s TikTok or YouTube Short. Respond to comments from earlier posts — engagement signals to the algorithm. 04:30–05:00: Academic reading — read one chapter ahead of tomorrow\'s class. You\'ll absorb the lecture 3x better.',
        dotColor: '#D85A30'
      },
      {
        time: '05:30 – 08:30 PM',
        category: 'German',
        title: 'Physical German Classes',
        description: 'Push yourself to speak more tonight than any other night this week. Raise your hand first. Be wrong confidently.',
        dotColor: '#378ADD'
      },
      {
        time: '09:45 – 10:00 PM',
        category: 'Sleep',
        title: 'Shutdown + Pre-Weekend Prep',
        description: 'Brain dump. Review your weekly targets: How much outreach has been sent? How many German essays written? Is your portfolio project making visible progress? Adjust Friday\'s approach if needed. Lights out.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'fri',
    name: 'Fri',
    fullName: 'Friday — The Closer',
    subtitle: 'Close the week strong. Afternoon classes + weekly review before the weekend sprint.',
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol — Weekly Reflection',
        description: 'Water. Push-ups. 10-minute counting meditation: count your breaths 1 to 10, restart when your mind wanders. Simple, powerful. When finished, open your journal and answer: what did I accomplish this week that I\'m proud of? This grounds you before the day\'s demands.',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 05:30 AM',
        category: 'German',
        title: 'German Deep Work — Full Mock Exam Section',
        description: '04:30–05:25: Simulate one full TestDaF section under exam conditions. No pausing, no dictionary. Score yourself strictly. 05:25–05:30: Note your score and one improvement for next week. The goal is a weekly upward trend — small but consistent is all you need.',
        dotColor: '#378ADD'
      },
      {
        time: '05:30 – 06:00 AM',
        category: 'Body',
        title: 'Jogging + Cold Shower',
        description: 'Final run of the week. Run with energy and pride — you\'ve shown up every single morning. This run is a celebration. Cold shower. Feel the electricity.',
        dotColor: '#EF9F27'
      },
      {
        time: '07:15 – 08:00 AM',
        category: 'Money',
        title: 'The Money Hour — Weekly Outreach Review',
        description: '07:15–07:30: Open your tracker. Count total outreach sent this week, responses received, proposals submitted. Calculate conversion rate. This data is your business intelligence. 07:30–07:55: Send final follow-ups to any leads that haven\'t replied. Subject line: "Quick follow-up — [Their project name]." Keep it 3 sentences. 07:55–08:00: Set next week\'s $20k Sprint goal: how many leads, how many proposals?',
        dotColor: '#1D9E75'
      },
      {
        time: '08:00 – 09:00 AM',
        category: 'Academic',
        title: 'Deep Work — Weekly Academic Consolidation',
        description: 'Review the entire week\'s lecture notes. Create one "master summary page" per subject — one A4 sheet with the key equations, concepts, and diagrams from the week. These summary sheets become your exam revision toolkit.',
        dotColor: '#7F77DD'
      },
      {
        time: '09:00 AM – 12:00 PM',
        category: 'Academic',
        title: 'University Classes',
        description: 'Last morning classes of the week. Take particular care with concepts introduced here — they\'ll be cold by Monday if you don\'t reinforce them today.',
        dotColor: '#7F77DD'
      },
      {
        time: '12:00 – 02:00 PM',
        category: 'German',
        title: 'German + Lunch',
        description: '12:00–12:30: Anki review of the entire week\'s new cards. 12:30–01:00: Lunch. 01:00–02:00: Leisure German immersion — watch a German film or series episode with German subtitles. This is still study, but enjoyable study.',
        dotColor: '#378ADD'
      },
      {
        time: '02:00 – 05:00 PM',
        category: 'Academic',
        title: 'Mandatory Physical Classes (Friday Afternoon)',
        description: 'Attend with full energy. Don\'t let the end-of-week fatigue show. Every class is a resource you\'re paying for with your time and future. Use it.',
        dotColor: '#7F77DD'
      },
      {
        time: '05:30 – 08:30 PM',
        category: 'German',
        title: 'Physical German Classes',
        description: 'End the German school week with full participation. Review what you\'ve covered since Monday and ask the teacher to highlight the most exam-relevant material.',
        dotColor: '#378ADD'
      },
      {
        time: '09:45 – 10:00 PM',
        category: 'Sleep',
        title: 'Shutdown + Weekend Planning',
        description: 'Journal: full week recap. Write Saturday\'s and Sunday\'s top 3 priorities. Sleep well — you earned it. No alarm anxiety; you still rise at 04:00 Saturday.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'sat',
    name: 'Sat',
    fullName: 'Saturday — Empire Day',
    subtitle: 'No classes. Full focus on money, certification, and exam simulation. This is where empires are built.',
    items: [
      {
        time: '04:00 AM',
        category: 'Mind',
        title: 'Rise Protocol — Weekend Power',
        description: 'Water. Extended push-up set: 4 x 20 reps. 15-minute meditation: body scan from feet to head, releasing tension. Then open your journal and write your "Saturday Mission Statement" — one powerful sentence describing exactly what you will accomplish today. Post it somewhere visible.',
        dotColor: '#EF9F27'
      },
      {
        time: '04:30 – 06:30 AM',
        category: 'German',
        title: 'Full TestDaF Simulation — 2 Hours',
        description: 'This is your weekly exam rehearsal. Set up your workspace as if it\'s the real exam: clear desk, water bottle, no phone. 04:30–05:10: Leseverstehen (40 min). 05:10–05:50: Hörverstehen (40 min — use recordings). 05:50–06:30: Schriftlicher Ausdruck (40 min). Score all sections. Track in your weekly log. This is your progress heartbeat.',
        dotColor: '#378ADD'
      },
      {
        time: '06:30 – 07:15 AM',
        category: 'Body',
        title: 'Extended Jogging + Cold Shower',
        description: 'Saturday run: 5–6km. No rush. This is moving meditation. No podcast — just you, the sunrise over Kigali, and your thoughts. Cold shower.',
        dotColor: '#EF9F27'
      },
      {
        time: '07:30 – 10:30 AM',
        category: 'Money',
        title: 'The Money Marathon — 3-Hour Deep Work',
        description: '07:30–08:30 (Pomodoro 1): Build or refine your flagship portfolio project. This is the project that will close your first $500 contract. Make it visually impressive, technically sound, well-documented. 08:30–09:30 (Pomodoro 2): Research companies that hire remote African developers. Build a list of 20 targets — startups in Europe or USA that value remote talent. Find the hiring manager\'s email using Hunter.io or LinkedIn. 09:30–10:30 (Pomodoro 3): Write and send 5 cold emails — your best work. These are not generic. Each one shows you understand their product and have a specific idea for adding value.',
        dotColor: '#1D9E75'
      },
      {
        time: '10:30 AM – 12:30 PM',
        category: 'Content',
        title: 'Major Content Production',
        description: 'Saturday is your biggest content day. 10:30–11:30: Film your weekly YouTube video. Script it in advance — speak to the camera like you\'re talking to one person. Share something real: a struggle, a breakthrough, a lesson from this week. 11:30–12:30: Edit in CapCut or DaVinci Resolve. Add subtitles. Export. Upload. Write a compelling title and description. Use 5 relevant hashtags. Consistency on YouTube takes 6–12 months — show up anyway.',
        dotColor: '#D85A30'
      },
      {
        time: '12:30 – 02:30 PM',
        category: 'Academic',
        title: 'Lunch + Academic Deep Dive',
        description: '12:30–01:00: Proper meal. Cook if you can. Fuel matters. 01:00–02:30: Study the hardest academic topic on your curriculum right now. Use the Feynman Technique: explain it to yourself as if teaching a 12-year-old. When you get stuck, go back to the textbook. This technique exposes gaps you didn\'t know you had.',
        dotColor: '#7F77DD'
      },
      {
        time: '02:30 – 04:00 PM',
        category: 'German',
        title: 'German Review + Exam Debrief',
        description: 'Review this morning\'s mock exam. For every wrong answer: understand the rule, write it down, add an example sentence to Anki. Then spend 30 minutes on your weakest skill (Schreiben, Sprechen, Hören, or Lesen) with targeted practice material.',
        dotColor: '#378ADD'
      },
      {
        time: '04:00 – 06:00 PM',
        category: 'Mind',
        title: 'Rest + Leisure — Active Recovery',
        description: 'This is not wasted time — it is strategic rest. Go for a walk (not the mountain, that\'s Sunday). Call a friend or family member. Cook a good meal. Watch one German film (leisure mode — no note-taking). Your brain needs consolidation time. Do not feel guilty for resting after 12 hours of elite output.',
        dotColor: '#1D9E75'
      },
      {
        time: '09:30 – 10:00 PM',
        category: 'Sleep',
        title: 'Saturday Shutdown',
        description: 'Journal: what did you build today? What moved you closer to $20k? Write tomorrow\'s intention — the mountain walk. Sleep. You go to sleep an empire-builder.',
        dotColor: '#1D9E75'
      }
    ]
  },
  {
    id: 'sun',
    name: 'Sun',
    fullName: 'Sunday — The Sacred Day',
    subtitle: 'Teach. Walk. Rest. Prepare. This day feeds the soul and resets the machine.',
    items: [
      {
        time: '05:00 AM',
        category: 'Mind',
        title: 'Gentle Rise — One Hour Later',
        description: 'Sunday: wake at 05:00 instead of 04:00. This single extra hour is your weekly gift to your body. Water. Gentle stretching — 10 minutes of mobility work (hip rotations, shoulder rolls, spinal twists). 15-minute journaling session: write freely about the week. Not a task list — a reflection. What did you feel? What are you becoming?',
        dotColor: '#EF9F27'
      },
      {
        time: '06:00 – 07:30 AM',
        category: 'German',
        title: 'Light German — Pleasure Reading',
        description: 'No drills. No timers. Read a German short story, a magazine, or browse Twitter/X in German. Follow German accounts. This is immersion without pressure — the brain absorbs language more freely in a relaxed state. Add any new words you enjoy to Anki.',
        dotColor: '#378ADD'
      },
      {
        time: '07:30 – 08:45 AM',
        category: 'Content',
        title: 'Meal Prep + Teaching Preparation',
        description: 'Prepare food for the week while mentally preparing your teaching session. You teach 09:00–11:00 — review what you\'ll cover. Teaching cements your own understanding at a deeper level than any other study method. Your students\' questions will reveal your own blind spots.',
        dotColor: '#D85A30'
      },
      {
        time: '09:00 – 11:00 AM',
        category: 'Teaching',
        title: 'Teaching Session',
        description: 'Give your full energy to your students. Be patient, clear, and encouraging. Teaching is also a service — and a form of income. Can you monetize this? Could you charge for tutoring? Even $10 per student per session, twice a week, with 5 students = $100/week = $400/month. Consider formalizing this as one of your income streams toward the $20k goal.',
        dotColor: '#7F77DD'
      },
      {
        time: '11:30 AM – 02:30 PM',
        category: 'Body',
        title: 'The Mountain Walk — 3 Hours of Vision',
        description: 'Hour 1 (0–60 min) — Gratitude: Walk in silence. No phone, no podcast. Simply observe: the hills, the air, the sky over Kigali. Name 20 things you are grateful for — starting with your body, your mind, and the fact that you have a vision at all. Most people don\'t. Let this fill you up. Hour 2 (60–120 min) — Vision: Begin speaking aloud (if no one is around) or thinking deeply: Where will you be in 5 years? What does your life look, feel, and sound like? See the apartment, the work, the relationships, the freedom. Don\'t be timid in your vision — the universe is not impressed by small dreams. Hour 3 (120–180 min) — Strategy: Return your mind to the week ahead. What is the single most important action you can take next week to accelerate toward $20k? What German concept needs more time? What content idea could go viral? Solve problems with a clear head. Solutions that elude you at a desk often arrive on a mountain path.',
        dotColor: '#EF9F27'
      },
      {
        time: '02:30 – 04:30 PM',
        category: 'Mind',
        title: 'Rest + Meal Prep Finalization',
        description: 'Eat a proper Sunday meal. This is communion with yourself — eat without a screen if you can. Finish any meal prep (boiled eggs, rice, stew, fruit). Rest on your bed. Take a nap if your body calls for it. Read something non-academic — biography of someone who built something great (Elon Musk, Nelson Mandela, any builder).',
        dotColor: '#1D9E75'
      },
      {
        time: '04:30 – 06:00 PM',
        category: 'German',
        title: 'Sunday German — Podcast & Review',
        description: 'One final, relaxed German session. Listen to a full episode of Deutschlandfunk or Slow German. Prepare your Monday Anki deck — load the new cards you\'ve collected this week. This takes 20 minutes and means Monday morning\'s Anki session is seamless.',
        dotColor: '#378ADD'
      },
      {
        time: '08:00 – 09:30 PM',
        category: 'Mind',
        title: 'Sunday Night Planning Ritual',
        description: 'Open your planner or journal. Set next week\'s non-negotiable goals: 1 money goal (e.g., "land at least 1 client reply"), 1 German goal (e.g., "score TDN 3 on mock Lesen"), 1 content goal (e.g., "post 3 TikToks and 1 YouTube"). Then set tomorrow\'s top 3 tasks. This ritual means Monday 04:00 AM you wake up with purpose, not confusion.',
        dotColor: '#1D9E75'
      },
      {
        time: '09:30 – 10:00 PM',
        category: 'Sleep',
        title: 'Sunday Shutdown — Sacred Transition',
        description: 'Shower (warm this evening — calming, not cold). Read 3 pages of your book. Write one final journal line: "I am ready." Lights out by 10:00 PM. Tomorrow, you rise again at 04:00 AM and build your empire one more day.',
        dotColor: '#1D9E75'
      }
    ]
  }
];
