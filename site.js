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

const collections = {
  free: [
    ["30 Culturally Diverse Quotes","Begin class with source-verified quotations, ready-to-use prompts, purposeful partner tasks, and whole-class share moves.","free-quotes.jpg","https://www.teacherspayteachers.com/Product/FREE-ELA-Bell-Ringers-for-Middle-High-School-30-Culturally-Diverse-Quotes-14175534","Free","Grades 6–12|Bell ringers","Get this free resource on TPT"],
    ["Complex Sentences Lesson + Worksheet","Teach students to choose subordinators by meaning, build complete clauses, and place commas by rule—a free introduction to the Moves That Stick system.","free-complex.jpg","https://www.teacherspayteachers.com/Product/FREE-Complex-Sentences-Lesson-Worksheet-SPED-ESOL-Moves-that-Stick-17074053","Free","SPED & ESOL|Grammar","Get the free lesson on TPT"],
    ["Poetry Tone Analysis: “Home”","Help students examine how word choice shapes tone, mood, and meaning in Warsan Shire’s poem, with chunking, visuals, a word bank, and sentence frames.","free-home.jpg","https://www.teacherspayteachers.com/Product/FREE-Poetry-Tone-Analysis-Home-by-Warsan-Shire-ELA-Special-Education-ESL-7646008","Free","Poetry|Accessible supports","Get the free lesson on TPT"],
    ["M.E.A.L. Paragraph Writing with AI","Guide students from main idea to evidence, analysis, and link with scaffolded drafting and revision supports—including purposeful classroom AI options.","free-meal.jpg","https://www.teacherspayteachers.com/Product/FREE-MEAL-Paragraph-Writing-w-AI-Middle-High-School-14071571","Free","Writing|Middle & high school","Get this free resource on TPT"]
  ],
  bundles: [
    ["Simple Sentences Unit Bundle","Build complete thoughts, strengthen nouns and verbs, repair fragments, and transfer the moves into short responses and narrative writing.","bundle-simple.jpg","https://www.teacherspayteachers.com/Product/Simple-Sentences-Unit-Bundle-4-Week-Grammar-Lessons-Worksheets-SPED-ESOL-17174283","4-week bundle","Grammar|SPED & ESOL","Preview the 4-week bundle"],
    ["Compound Sentences Unit Bundle","Move beyond memorizing FANBOYS: connect ideas by meaning, use parallel structure, repair run-ons and comma splices, and apply the skill in analysis.","bundle-compound.jpg","https://www.teacherspayteachers.com/Product/Compound-Sentences-Unit-Bundle-FANBOYS-Run-Ons-Lessons-Worksheets-17197956","Unit bundle","FANBOYS|Sentence craft","Preview the complete bundle"],
    ["Complex Sentences Unit Bundle","Teach relationships between ideas, clause placement, relative clauses, comma logic, and analysis writing through one predictable routine.","bundle-complex.jpg","https://www.teacherspayteachers.com/Product/Complex-Sentences-Unit-Bundle-4-Week-Grammar-Lessons-Worksheets-SPED-ESOL-17248572","4-week bundle","Grammar|SPED & ESOL","Preview the 4-week bundle"],
    ["Darius the Great Is Not Okay: Full Unit","A complete six-week novel study with curriculum, daily lesson slides, vocabulary, historical context, and assessment resources.","darius-bundle.jpg","https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-FULL-UNIT-BUNDLE-Analyze-Culturally-Diverse-Lit-15975780","Full-unit bundle","Grades 8–12|Novel study","Preview the full unit bundle"]
  ],
  compoundComplex: [
    [
      "Compound-Complex Sentences",
      "Students combine three ideas into one sentence, then check their work. Which two clauses can stand alone? Which one leans? Where do the commas go?",
      "lesson-compound-complex.webp",
      "https://www.teacherspayteachers.com/Product/Compound-Complex-Sentences-Worksheet-Lesson-Grammar-Middle-High-School-17260630",
      "Individual lesson",
      "Grades 6–12|9 editable slides|Worksheet + key",
      "Preview the lesson on TpT"
    ]
  ],
  darius: [
    ["Six-Week Curriculum","A coherent sequence with standards-based aims, culturally responsive planning, and support for a full-class novel study.","darius-curriculum.jpg","https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-6-Wk-Curriculum-w-Video-Culturally-Diverse-Lit-13960417","Darius collection","6 weeks|Curriculum","Preview the six-week curriculum"],
    ["25 Days of Lesson Slides","Editable daily slides organized around Do Now, I Do, We Do, You Do, and Exit Ticket moves.","darius-slides.jpg","https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-Lesson-Slides-25-Days-Culturally-Diverse-Lit-15975634","Darius collection","Editable|Daily lessons","Preview the editable lesson slides"],
    ["Vocabulary & Bell Ringers","Build contextual vocabulary through application tasks and consistent opening routines designed for grades 8–12.","darius-vocabulary.jpg","https://www.teacherspayteachers.com/Product/Darius-the-Great-Is-Not-Okay-Vocabulary-Bell-Ringer-Activities-Grades-8-12-14151160","Darius collection","Grades 8–12|Vocabulary","Preview the vocabulary resources"],
    ["US–Iran Conflict & Context","Build historical and political context through visual analysis, inference, evidence, and structured discussion.","darius-context.jpg","https://www.teacherspayteachers.com/Product/Political-Cartoon-Analysis-USIran-Strikes-Conflict-and-Context-ELA-History-13974642","Darius collection","ELA & history|Visual analysis","Preview the context-building lesson"]
  ]
};

const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const card = ([title,description,image,url,badge,tags,cta]) => `<a class="resource-card" href="${trackedUrl(url, slugify(title))}" target="_blank" rel="noreferrer" aria-label="${cta}: ${title}"><img src="${image}" alt="${title} TPT listing thumbnail"><div class="card-body"><span class="badge">${badge}</span><h3 class="card-title">${title}</h3><p class="card-description">${description}</p><div class="tags">${tags.split("|").map(t=>`<span>${t}</span>`).join("")}</div><span class="text-link">${cta} ↗</span></div></a>`;

document.querySelectorAll("[data-collection]").forEach(el => el.innerHTML = collections[el.dataset.collection].map(card).join(""));
document.querySelectorAll(".store-link").forEach(a => { a.href=trackedUrl(store, "store_cta"); a.target="_blank"; a.rel="noreferrer"; });
document.querySelectorAll(".product-link").forEach(a => { a.href=trackedUrl(a.dataset.url, a.dataset.content || "featured_product"); a.target="_blank"; a.rel="noreferrer"; });
