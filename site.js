const incomingTracking = new URLSearchParams(window.location.search);
const store = "https://www.teacherspayteachers.com/store/seoanesanopenbook";

const trackedUrl = (url, content = "resource_guide") => {
  const target = new URL(url);
  target.searchParams.set("utm_source", incomingTracking.get("utm_source") || "moves_that_stick_guide");
  target.searchParams.set("utm_medium", incomingTracking.get("utm_medium") || "referral");
  target.searchParams.set("utm_campaign", incomingTracking.get("utm_campaign") || "resource_guide");
  target.searchParams.set("utm_content", content);
  return target.toString();
};

// Product IDs keep each cover, link and tracking label together.
const products = {
  "7646008": {
    "title": "FREE Poetry Tone Analysis – \"Home\" by Warsan Shire (ELA, Special Education, ESL)",
    "url": "https://www.teacherspayteachers.com/Product/FREE-Poetry-Tone-Analysis-Home-by-Warsan-Shire-ELA-Special-Education-ESL-7646008",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/FREE-Poetry-Tone-Analysis-Home-by-Warsan-Shire-ELA-Special-Education-ESL--7646008-1798231972/original-7646008-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Free",
    "description": "Guide readers through Warsan Shire’s poem with a word bank, sentence frames and an organizer for analyzing tone.",
    "tracking": "poetry_tone_analysis_home"
  },
  "13960417": {
    "title": "Darius the Great Is Not Okay | 6-Week Curriculum Guide | 24 Lesson Plans",
    "url": "https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-6-Week-Curriculum-Guide-24-Lesson-Plans-13960417",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Darius-the-Great-Is-Not-Okay-6-Week-Curriculum-Guide-24-Lesson-Plans-13960417-1798451039/original-13960417-1.jpg",
    "grades": "Grades 8–12",
    "badge": "Curriculum",
    "description": "Plan six weeks with one editable Google Doc: 24 lesson plans, discussion questions and flexibility to select tasks that suit your students. Slides and handouts are not included.",
    "tracking": "six_week_curriculum"
  },
  "13967295": {
    "title": "No-Prep ELA Writing Assessment | Track Progress for Grades 6–12",
    "url": "https://www.teacherspayteachers.com/Product/No-Prep-ELA-Writing-Assessment-Track-Progress-for-Grades-612-13967295",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/No-Prep-ELA-Writing-Assessment-Track-Progress-for-Grades-6-12-13967295-1798206399/original-13967295-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Assessment",
    "description": "Assess MEAL and MEAEAL paragraphs for evidence and reasoning, then use the results to plan instruction and monitor growth.",
    "tracking": "tpt_13967295"
  },
  "13974642": {
    "title": "U.S.–Iran Political Cartoon Analysis | Gallery Walk | ELA & History",
    "url": "https://www.teacherspayteachers.com/Product/USIran-Political-Cartoon-Analysis-Gallery-Walk-ELA-History-13974642",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/U-S-Iran-Political-Cartoon-Analysis-Gallery-Walk-ELA-History-13974642-1798214038/original-13974642-1.jpg",
    "grades": "Grades 6–12 · Adult education",
    "badge": "Related lesson",
    "description": "Guide a gallery walk using nine political cartoons to explore perspective, symbolism and historical context in U.S.–Iran relations.",
    "tracking": "us_iran_conflict_context"
  },
  "14071227": {
    "title": "ELA Paragraph Progress Monitoring (6–12) – Automated MEAL Goal Setting IEP & ILP",
    "url": "https://www.teacherspayteachers.com/Product/ELA-Paragraph-Progress-Monitoring-612-Automated-MEAL-Goal-Setting-IEP-ILP-14071227",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/ELA-Paragraph-Progress-Monitoring-6-12-Automated-MEAL-Goal-Setting-IEP-ILP-14071227-1798215325/original-14071227-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Writing tracker",
    "description": "Enter MEAL rubric scores to track progress, identify individual needs and set writing goals for IEPs and learning plans.",
    "tracking": "tpt_14071227"
  },
  "14071571": {
    "title": "FREE M.E.A.L. Paragraph Writing w/ AI (Middle & High School)",
    "url": "https://www.teacherspayteachers.com/Product/FREE-MEAL-Paragraph-Writing-w-AI-Middle-High-School-14071571",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/FREE-M-E-A-L-Paragraph-Writing-w-AI-Middle-High-School--14071571-1798203666/original-14071571-1.jpg",
    "grades": "Grades 4–12",
    "badge": "Free",
    "description": "Guide students through main idea, evidence, analysis and link, with options for using AI to brainstorm, draft and revise.",
    "tracking": "m_e_a_l_paragraph_writing_with_ai"
  },
  "14151160": {
    "title": "Darius the Great Is Not Okay | 100 Vocabulary Words & Frayer Models",
    "url": "https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-100-Vocabulary-Words-Frayer-Models-14151160",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Darius-the-Great-Is-Not-Okay-100-Vocabulary-Words-Frayer-Models-14151160-1798214697/original-14151160-1.jpg",
    "grades": "Grades 8–12",
    "badge": "Vocabulary",
    "description": "Use 100 vocabulary words in four sets of 25. Students choose 10 words per set for their Frayer models as they read the novel.",
    "tracking": "vocabulary_bell_ringers"
  },
  "14175534": {
    "title": "FREE ELA Bell Ringers for Middle & High School | 30 Culturally Diverse Quotes",
    "url": "https://www.teacherspayteachers.com/Product/FREE-ELA-Bell-Ringers-for-Middle-High-School-30-Culturally-Diverse-Quotes-14175534",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/FREE-ELA-Bell-Ringers-for-Middle-High-School-30-Culturally-Diverse-Quotes-14175534-1798366656/original-14175534-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Free",
    "description": "Start 30 days of class with quotations from diverse writers and historical figures. Invite students to write, connect and discuss.",
    "tracking": "30_culturally_diverse_quotes"
  },
  "14608835": {
    "title": "ELA Skills Tracker, Standards-Aligned Goals & Progress Monitor",
    "url": "https://www.teacherspayteachers.com/Product/ELA-Skills-Tracker-Standards-Aligned-Goals-Progress-Monitor-14608835",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/ELA-Skills-Tracker-for-High-School-Standards-Aligned-Goals-Progress-Monitor-14608835-1798215238/original-14608835-1.jpg",
    "grades": "Grades 9–12",
    "badge": "Skills tracker",
    "description": "Use student-friendly goals to track four proficiency levels across reading, writing, speaking and listening.",
    "tracking": "tpt_14608835"
  },
  "14941160": {
    "title": "Twelve Angry Men: Vocabulary & Bell Ringer Activities (12 Angry Men Companion)",
    "url": "https://www.teacherspayteachers.com/Product/Twelve-Angry-Men-Vocabulary-Bell-Ringer-Activities-12-Angry-Men-Companion-14941160",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Twelve-Angry-Men-Vocabulary-Bell-Ringer-Activities-12-Angry-Men-Companion--14941160-1798205853/original-14941160-1.jpg",
    "grades": "Grades 7–12 · Adult education",
    "badge": "Drama companion",
    "description": "Use Frayer models and opening activities to help students apply vocabulary in the context of the play.",
    "tracking": "tpt_14941160"
  },
  "15975634": {
    "title": "Darius the Great Is Not Okay | 30-Day Novel Study | Daily Lesson Slides",
    "url": "https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-30-Day-Novel-Study-Daily-Lesson-Slides-15975634",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Darius-the-Great-Is-Not-Okay-30-Day-Novel-Study-Daily-Lesson-Slides-15975634-1798450977/original-15975634-1.jpg",
    "grades": "Grades 8–12",
    "badge": "Lesson slides",
    "description": "Project 30 days of lessons across six editable Google Slides decks with matching PDFs. Students write in classwork notebooks, so there are no daily handouts to print.",
    "tracking": "30_days_of_lesson_slides"
  },
  "15975780": {
    "title": "Darius the Great Is Not Okay | 6-Week Novel Study Bundle | Grades 8–12",
    "url": "https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-6-Week-Novel-Study-Bundle-Grades-812-15975780",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Darius-the-Great-Is-Not-Okay-FULL-UNIT-BUNDLE-15975780-1798409525/original-15975780-1.jpg",
    "grades": "Grades 8–12",
    "badge": "6-week bundle",
    "description": "Teach 30 class periods with 213 slides, a coordinated unit map, student packets, teacher keys, language support and two essay options.",
    "tracking": "darius_the_great_is_not_okay_full_unit"
  },
  "17074053": {
    "title": "FREE Complex Sentences Lesson & Worksheet | Dependent Clauses & Comma Rules",
    "url": "https://www.teacherspayteachers.com/Product/FREE-Complex-Sentences-Lesson-Worksheet-Dependent-Clauses-Comma-Rules-17074053",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/FREE-Complex-Sentences-Lesson-Worksheet-Dependent-Clauses-Comma-Rules-17074053-1798214698/original-17074053-1.jpg",
    "grades": "Grades 7–9",
    "badge": "Free",
    "description": "Help students finish a thought that starts with “because,” “although” or “when”. Combine clauses and check the comma.",
    "tracking": "complex_sentences_lesson_worksheet"
  },
  "17165107": {
    "title": "Simple Sentences & Independent Clauses | Grammar Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Simple-Sentences-Independent-Clauses-Grammar-Lesson-Worksheet-17165107",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Simple-Sentences-Independent-Clauses-Grammar-Lesson-Worksheet-17165107-1798214309/original-17165107-1.jpg",
    "grades": "Grades 7–9",
    "badge": "Individual lesson",
    "description": "Find the subject and verb, then test whether the words express a complete thought that can stand alone.",
    "tracking": "tpt_17165107"
  },
  "17165579": {
    "title": "Sentence Expansion | Strong Verbs & Precise Nouns | Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Sentence-Expansion-Strong-Verbs-Precise-Nouns-Lesson-Worksheet-17165579",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Sentence-Expansion-Strong-Verbs-Precise-Nouns-Lesson-Worksheet-17165579-1798214309/original-17165579-1.jpg",
    "grades": "Grades 7–9",
    "badge": "Individual lesson",
    "description": "Give students a concrete way to add detail. They replace vague nouns and weak verbs, then compare the images each version creates.",
    "tracking": "tpt_17165579"
  },
  "17165747": {
    "title": "Sentence Fragments & Complete Sentences | Grammar Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Sentence-Fragments-Complete-Sentences-Grammar-Lesson-Worksheet-17165747",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Sentence-Fragments-Complete-Sentences-Grammar-Lesson-Worksheet-17165747-1798450051/original-17165747-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Find the missing part of a fragment, practice repairs with a partner and check a draft for complete thoughts.",
    "tracking": "tpt_17165747"
  },
  "17166588": {
    "title": "Sentence Writing Practice | Show Don't Tell, Narrative Hooks & Short Responses",
    "url": "https://www.teacherspayteachers.com/Product/Sentence-Writing-Practice-Show-Dont-Tell-Narrative-Hooks-Short-Responses-17166588",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Sentence-Writing-Practice-Show-Don-t-Tell-Narrative-Hooks-Short-Responses-17166588-1798214433/original-17166588-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Turn a feeling into a detail readers can picture. Practice with a narrative hook, an About Me paragraph and a short response.",
    "tracking": "tpt_17166588"
  },
  "17174283": {
    "title": "Simple Sentences Bundle | Fragments & Sentence Expansion | 4-Week Grammar Unit",
    "url": "https://www.teacherspayteachers.com/Product/Simple-Sentences-Bundle-Fragments-Sentence-Expansion-4-Week-Grammar-Unit-17174283",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Simple-Sentences-Unit-4-Week-Grammar-Lessons-Worksheets-SPED-ESOL-17174283-1798452101/original-17174283-1.jpg",
    "grades": "Grades 7–9",
    "badge": "4-week bundle",
    "description": "Teach students to repair fragments, choose precise nouns and verbs, then apply those skills to narratives and short responses.",
    "tracking": "simple_sentences_unit_bundle"
  },
  "17177182": {
    "title": "Compound Sentences | Joining Independent Clauses with And, But & So",
    "url": "https://www.teacherspayteachers.com/Product/Compound-Sentences-Joining-Independent-Clauses-with-And-But-So-17177182",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Compound-Sentences-Joining-Independent-Clauses-with-And-But-So-17177182-1798214432/original-17177182-1.jpg",
    "grades": "Grades 6–9",
    "badge": "Individual lesson",
    "description": "Do both sides of the conjunction stand alone? Students use that test to decide when to add a comma.",
    "tracking": "tpt_17177182"
  },
  "17188609": {
    "title": "Coordinating Conjunctions (FANBOYS) & Parallel Structure | Grammar Practice",
    "url": "https://www.teacherspayteachers.com/Product/Coordinating-Conjunctions-FANBOYS-Parallel-Structure-Grammar-Practice-17188609",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Coordinating-Conjunctions-FANBOYS-Parallel-Structure-Grammar-Practice-17188609-1798366658/original-17188609-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Compare how “and,” “but” and “so” change the relationship between ideas. Then revise lists for parallel structure.",
    "tracking": "tpt_17188609"
  },
  "17191816": {
    "title": "Run-On Sentences | Comma Splices & Fused Sentences | Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Run-On-Sentences-Comma-Splices-Fused-Sentences-Lesson-Worksheet-17191816",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Run-On-Sentences-Comma-Splices-Fused-Sentences-Lesson-Worksheet-17191816-1798214513/original-17191816-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Compare a fused sentence with a comma splice, then practice repairing both before revising a draft.",
    "tracking": "tpt_17191816"
  },
  "17197759": {
    "title": "Compound Sentences in Writing | Theme & Character Analysis Practice",
    "url": "https://www.teacherspayteachers.com/Product/Compound-Sentences-in-Writing-Theme-Character-Analysis-Practice-17197759",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Compound-Sentences-in-Writing-Theme-Character-Analysis-Practice-17197759-1798214514/original-17197759-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Use details from Sui Sin Far’s “Mrs. Spring Fragrance” to connect a character’s actions to a statement about theme.",
    "tracking": "tpt_17197759"
  },
  "17197956": {
    "title": "Compound Sentences Bundle | FANBOYS, Run-Ons & Comma Splices | 4-Week Unit",
    "url": "https://www.teacherspayteachers.com/Product/Compound-Sentences-Bundle-FANBOYS-Run-Ons-Comma-Splices-4-Week-Unit-17197956",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Compound-Sentences-Unit-Bundle-FANBOYS-Run-Ons-Lessons-Worksheets-17197956-1798452193/original-17197956-1.jpg",
    "grades": "Grades 6–9 · Adult education",
    "badge": "4-week bundle",
    "description": "Choose conjunctions by meaning, fix run-ons and comma splices, and connect a character’s actions to a theme.",
    "tracking": "compound_sentences_unit_bundle"
  },
  "17213599": {
    "title": "Complex Sentences & Subordinating Conjunctions | Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Complex-Sentences-Subordinating-Conjunctions-Lesson-Worksheet-17213599",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Complex-Sentences-Subordinating-Conjunctions-Lesson-Worksheet-17213599-1798214514/original-17213599-1.jpg",
    "grades": "Grades 6–12 · Adult education",
    "badge": "Individual lesson",
    "description": "Use subordinating conjunctions to show how ideas relate, then combine clauses and check comma placement.",
    "tracking": "tpt_17213599"
  },
  "17226917": {
    "title": "Relative Clauses & Sentence Openers | Complex Sentences & Comma Practice",
    "url": "https://www.teacherspayteachers.com/Product/Relative-Clauses-Sentence-Openers-Complex-Sentences-Comma-Practice-17226917",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Relative-Clauses-Sentence-Openers-Complex-Sentences-Comma-Practice-17226917-1798214606/original-17226917-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Move a detail to the opening or add a relative clause. Compare how each revision changes the emphasis.",
    "tracking": "tpt_17226917"
  },
  "17233219": {
    "title": "Comma Rules for Complex Sentences | Fixing Comma & Conjunction Errors",
    "url": "https://www.teacherspayteachers.com/Product/Comma-Rules-for-Complex-Sentences-Fixing-Comma-Conjunction-Errors-17233219",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Comma-Rules-for-Complex-Sentences-Fixing-Comma-Conjunction-Errors-17233219-1798214605/original-17233219-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Follow clause order to find missing commas, remove unnecessary ones and repair doubled connectors.",
    "tracking": "tpt_17233219"
  },
  "17240366": {
    "title": "Simple Sentences Visual Supports | Grammar Posters | SPED & ESL",
    "url": "https://www.teacherspayteachers.com/Product/Simple-Sentences-Visual-Supports-Grammar-Posters-SPED-ESL-17240366",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Simple-Sentences-Visual-Supports-Grammar-Posters-SPED-ESL-17240366-1798451135/original-17240366-1.jpg",
    "grades": "Grades 6–9 · Adult education",
    "badge": "Visual reference",
    "description": "Five student visuals and five matching teacher models guide students from complete sentences to vivid narratives. Post them as independent revision references.",
    "tracking": "tpt_17240366"
  },
  "17240732": {
    "title": "Compound Sentences Visual Supports | FANBOYS Posters | SPED & ESL",
    "url": "https://www.teacherspayteachers.com/Product/Compound-Sentences-Visual-Supports-FANBOYS-Posters-SPED-ESL-17240732",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Compound-Sentences-Visual-Supports-FANBOYS-Posters-SPED-ESL-17240732-1798451155/original-17240732-1.jpg",
    "grades": "Grades 6–9 · Adult education",
    "badge": "Visual reference",
    "description": "Five student visuals and five teacher think-alouds help writers choose FANBOYS, join clauses and repair run-ons without waiting for teacher feedback.",
    "tracking": "tpt_17240732"
  },
  "17248201": {
    "title": "Sojourner Truth | MEAL Paragraph Writing, Text Evidence & Speech Analysis",
    "url": "https://www.teacherspayteachers.com/Product/Sojourner-Truth-MEAL-Paragraph-Writing-Text-Evidence-Speech-Analysis-17248201",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Sojourner-Truth-MEAL-Paragraph-Writing-Text-Evidence-Speech-Analysis-17248201-1798367549/original-17248201-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Use Sojourner Truth’s speech to practice the MEAL framework, analyzing how text evidence supports a claim through complex sentences.",
    "tracking": "tpt_17248201"
  },
  "17248572": {
    "title": "Complex Sentences Bundle | Dependent Clauses & Comma Rules | 4-Week Unit",
    "url": "https://www.teacherspayteachers.com/Product/Complex-Sentences-Bundle-Dependent-Clauses-Comma-Rules-4-Week-Unit-17248572",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/ComplexSentences-Unit-Bundle-4-Week-Grammar-Lessons-Worksheets-SPED-ESOL-17248572-1798452245/original-17248572-1.jpg",
    "grades": "Grades 7–12 · Adult education",
    "badge": "4-week bundle",
    "description": "Move from dependent clauses and comma placement to a MEAL paragraph that explains how evidence supports a claim.",
    "tracking": "complex_sentences_unit_bundle"
  },
  "17252732": {
    "title": "Complex Sentences Visual Supports | Comma Rules Posters | SPED & ESL",
    "url": "https://www.teacherspayteachers.com/Product/Complex-Sentences-Visual-Supports-Comma-Rules-Posters-SPED-ESL-17252732",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Complex-Sentences-Visual-Supports-Comma-Rules-Posters-SPED-ESL-17252732-1798451154/original-17252732-1.jpg",
    "grades": "Grades 7–12 · Adult education",
    "badge": "Visual reference",
    "description": "Four student visuals and four teacher models help writers combine clauses, vary sentence openings, place commas and strengthen MEAL analysis.",
    "tracking": "tpt_17252732"
  },
  "17260630": {
    "title": "Compound-Complex Sentences | Sentence Combining Lesson & Worksheet",
    "url": "https://www.teacherspayteachers.com/Product/Compound-Complex-Sentences-Sentence-Combining-Lesson-Worksheet-17260630",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Compound-Complex-Sentences-Sentence-Combining-Lesson-Worksheet-17260630-1798215165/original-17260630-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Individual lesson",
    "description": "Students combine three ideas into one sentence, then check their work. Which two clauses can stand alone? Which one leans? Where do the commas go?",
    "tracking": "compound_complex_sentences"
  },
  "17283461": {
    "title": "Calm Down Corner | Executive Functioning Posters | Middle & High School SEL",
    "url": "https://www.teacherspayteachers.com/Product/Calm-Down-Corner-Executive-Functioning-Posters-Middle-High-School-SEL-17283461",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Calm-Down-Corner-Executive-Functioning-Posters-Middle-High-School-SEL-17283461-1798222850/original-17283461-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Classroom posters",
    "description": "Set up a calm down corner with ten visual reminders that help students manage emotions, get organized and return to the task.",
    "tracking": "tpt_17283461"
  },
  "17405725": {
    "title": "ELA Quote Bank for Any Novel | 89 Public Domain Quotes | Middle & High School",
    "url": "https://www.teacherspayteachers.com/Product/ELA-Quote-Bank-for-Any-Novel-89-Public-Domain-Quotes-Middle-High-School-17405725",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/ELA-Quote-Bank-for-Any-Novel-89-Public-Domain-Quotes-Middle-High-School-17405725-1798215018/original-17405725-1.jpg",
    "grades": "Grades 6–12",
    "badge": "Quote bank",
    "description": "Pair a novel, speech or article with one of 89 public-domain quotations for a quick write or a deeper discussion.",
    "tracking": "tpt_17405725"
  },
  "17407455": {
    "title": "Think Pair Share Discussions | 89 No Prep Advisory Bell Ringers | Full Semester",
    "url": "https://www.teacherspayteachers.com/Product/Think-Pair-Share-Discussions-89-No-Prep-Advisory-Bell-Ringers-Full-Semester-17407455",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/Think-Pair-Share-Discussions-89-No-Prep-Advisory-Bell-Ringers-Full-Semester-17407455-1798227846/original-17407455-1.jpg",
    "grades": "Grades 8–12",
    "badge": "Advisory",
    "description": "Start a discussion with one of 89 quote-based prompts. Students think on their own, compare perspectives with a partner and share with the class.",
    "tracking": "tpt_17407455"
  },
  "17582360": {
    "title": "ELL Newcomer & SPED ELA Activities for Any Text | Differentiation Toolkit",
    "url": "https://www.teacherspayteachers.com/Product/ELL-Newcomer-SPED-ELA-Activities-for-Any-Text-Differentiation-Toolkit-17582360",
    "cover": "https://ecdn.teacherspayteachers.com/thumbitem/ELL-Newcomer-SPED-ELA-Activities-for-Any-Text-Differentiation-Toolkit-17582360-1798229574/original-17582360-1.jpg",
    "grades": "Grades 7–12",
    "badge": "Differentiation",
    "description": "Adapt a shared text for newcomers and students with IEPs using 20 editable activities that offer different ways into the same lesson.",
    "tracking": "tpt_17582360"
  }
};
const collections = {
  "free": [
    "14175534",
    "17074053",
    "7646008",
    "14071571"
  ],
  "bundles": [
    "17174283",
    "17197956",
    "17248572",
    "15975780"
  ],
  "compound-complex": [
    "17260630"
  ],
  "lessons": [
    "17165107",
    "17165579",
    "17165747",
    "17166588"
  ],
  "compound": [
    "17177182",
    "17188609",
    "17191816",
    "17197759"
  ],
  "complex": [
    "17213599",
    "17226917",
    "17233219",
    "17248201"
  ],
  "visuals": [
    "17240366",
    "17240732",
    "17252732"
  ],
  "darius-parts": [
    "13960417",
    "15975634",
    "14151160",
    "13974642"
  ],
  "classroom": [
    "17582360",
    "17283461",
    "14941160"
  ],
  "discussion": [
    "17407455",
    "17405725"
  ],
  "assessment": [
    "13967295",
    "14071227",
    "14608835"
  ]
};

const escapeText = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const productLink = (id, placement, className, body) => {
  const p = products[id];
  return `<a class="${className}" data-product="${id}" href="${trackedUrl(p.url, placement)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeText(p.title)} on TpT (opens in a new tab)">${body}</a>`;
};

const card = id => {
  const p = products[id];
  const standalone = id === "17260630";
  const title = p.title;
  const tags = standalone ? [p.grades, "9 editable slides", "Worksheet + key"] : [p.grades];
  const cta = id === "15975780" ? "View full unit" : standalone ? "Preview the lesson" : p.badge === "Free" ? "Get it free" : p.badge.includes("bundle") ? "View bundle" : "View resource";
  return productLink(id, p.tracking, "resource-card", `
    <img src="${p.cover}" loading="lazy" alt="${escapeText(p.title)}">
    <div class="card-body">
      <span class="badge">${p.badge}</span>
      <h3 class="card-title">${escapeText(title)}</h3>
      <p class="card-description">${escapeText(p.description)}</p>
      <div class="tags">${tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      <span class="text-link">${cta} on TpT ↗</span>
    </div>`);
};

const shelves = Array.from(document.querySelectorAll("[data-collection]"));
shelves.forEach(el => {
  el.innerHTML = collections[el.dataset.collection].map(card).join("");
});
const featured = [
  [
    "17582360",
    "ELL & SPED Toolkit"
  ],
  [
    "17407455",
    "Think-Pair-Share"
  ],
  [
    "17248572",
    "Complex Sentences"
  ],
  [
    "15975780",
    "Darius Novel Study"
  ]
];
document.querySelector("#featured").innerHTML = featured.map(([id,label]) =>
  productLink(id, "featured_" + id, "featured-link", `<img src="${products[id].cover}" alt=""><span>${label}</span>`)
).join("");
document.querySelectorAll(".store-link").forEach(a => { a.href=trackedUrl(store, "store_cta"); a.target="_blank"; a.rel="noreferrer"; });
document.querySelectorAll(".product-link").forEach(a => { a.href=trackedUrl(a.dataset.url, a.dataset.content || "featured_product"); a.target="_blank"; a.rel="noreferrer"; });

function initDariusGallery() {
  const slide = document.querySelector(".darius-slide");
  const image = slide.querySelector("img");
  const caption = slide.querySelector("[aria-live]");
  const strip = document.querySelector(".darius-thumbnails");
  const pages = [
    ["Unit cover", products["15975780"].title + " — cover"],
    ["Preview 2", products["15975780"].title + " — second product preview"],
    ["Preview 3", products["15975780"].title + " — third product preview"],
    ["Preview 4", products["15975780"].title + " — fourth product preview"]
  ];
  function selectPage(index) {
    const [title, description] = pages[index];
    image.src = slide.href = buttons[index].querySelector("img").src;
    image.alt = description;
    caption.textContent = (index + 1) + " of " + pages.length + " · " + title;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  }
  const buttons = pages.map(([title], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Show page " + (index + 1) + " of " + pages.length + ", " + title);
    button.setAttribute("aria-pressed", index === 0);
    const thumb = new Image(750, 750);
    thumb.loading = "lazy";
    thumb.src = "https://ecdn.teacherspayteachers.com/cdn-cgi/image/format=avif,quality=70,onerror=redirect/thumbitem/Darius-the-Great-Is-Not-Okay-FULL-UNIT-BUNDLE-15975780-1798409525/750f-15975780-" + (index + 1) + ".jpg";
    thumb.alt = "";
    button.append(thumb);
    button.addEventListener("click", () => selectPage(index));
    button.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      const next = (index + step + pages.length) % pages.length;
      selectPage(next);
      buttons[next].focus();
    });
    strip.append(button);
    return button;
  });
  selectPage(0);
}
initDariusGallery();

const search = document.querySelector("#search");
const jump = document.querySelector("#jump");
const clear = document.querySelector("#clear");
const count = document.querySelector("#count");
const normalize = s => s.toLowerCase().replaceAll("m.e.a.l.","meal").replace(/[^a-z0-9]+/g," ").trim();
const aliases = {
  lessons:"simple sentences grammar", compound:"compound sentences grammar", complex:"complex sentences grammar",
  "compound-complex":"grammar", "darius-parts":"Darius the Great Is Not Okay", visuals:"posters visuals special education multilingual learners English language learners SPED ESL",
  assessment:"assessment tracker", discussion:"bell ringers", classroom:"classroom"
};
const entries = shelves.flatMap(el => Array.from(el.children, link => {
  const p = products[link.dataset.product];
  const terms = [p.title, p.badge, p.description, p.grades, aliases[el.dataset.collection]];
  if (p.title.includes("Sentences")) terms.push("grammar");
  return {link, text:normalize(terms.join(" "))};
}));
const articles = [...document.querySelectorAll('.teaching-note')];
for (const link of articles) entries.push({link,text:normalize([...link.children].map(el=>el.textContent).join(' ')+' '+link.dataset.terms)});
function filterCatalog() {
  const q = normalize(search.value);
  const words = q.split(" ");
  let total = 0;
  for (const {link,text} of entries) {
    const match = words.every(word => text.includes(word));
    link.hidden = !match;
    if (match) total++;
  }
  for (const el of shelves) el.closest("section").hidden = !el.querySelector("a:not([hidden])");
  const showPreview = words.includes("darius") && document.querySelector('#bundles [data-product="15975780"]:not([hidden])');
  document.querySelector("#darius").hidden = !!q && !showPreview;
  document.querySelector("#signup").hidden = !!q;
  document.querySelector("#teaching").hidden = articles.every(a=>a.hidden);
  clear.hidden = !search.value;
  count.textContent = total ? total + (total === 1 ? " result" : " results") : "No matches. Try another term.";
}
function resetCatalog() {
  search.value = "";
  filterCatalog();
}
search.addEventListener("input", filterCatalog);
clear.addEventListener("click", () => { resetCatalog(); search.focus(); });
jump.addEventListener("change", () => {
  const id = jump.value;
  if (!id) return;
  resetCatalog();
  jump.value = "";
  location.hash = id;
  document.getElementById(id).scrollIntoView();
});
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", () => {
    if (a.hash !== "#catalog") resetCatalog();
  });
});
window.addEventListener("hashchange", () => {
  if (location.hash !== "#catalog" && search.value) {
    resetCatalog();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
});
filterCatalog();


