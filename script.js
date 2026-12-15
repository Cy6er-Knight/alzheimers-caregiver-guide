/* =========================================================
   Alzheimer's Caregiver Starter Guide - script.js
   ---------------------------------------------------------
   All the words for the lessons and situation guides live
   in the two lists below (LESSONS and SITUATIONS). To change
   what the site says, edit the text there. You shouldn't
   need to touch the code underneath.

   Sources for this content are listed in the About section
   of index.html. Last reviewed: December 2026.
   ========================================================= */

const IMG = 'assets/images/';

/* ---------- The five beginner lessons ---------- */

const LESSONS = [
  {
    title: "Understanding Alzheimer's",
    icon: 'brain.svg',
    intro: "Alzheimer's is a brain disease. It slowly damages nerve cells in the brain, which affects memory, thinking, and behavior. It's the most common cause of dementia.",
    points: [
      "New memories are usually the first to go. Trouble remembering newly learned information is the most common early sign. Someone might forget a conversation from this morning but clearly remember their wedding day.",
      "It's more than memory. Over time it can make planning, judgment, finding words, and familiar tasks harder.",
      "Mood and behavior can change too, because the disease is changing the brain. It isn't a choice they're making.",
      "It's not normal aging. Everyone forgets things sometimes, but Alzheimer's gets worse over time and there's no cure yet. Some treatments can help with symptoms, so stay in touch with their doctor."
    ],
    example: "Your dad asks what time his appointment is, even though you told him an hour ago. He isn't ignoring you. His brain just isn't holding on to new information the way it used to."
  },
  {
    title: 'Understanding Common Behaviors',
    icon: 'puzzle.svg',
    intro: "Someone with Alzheimer's may do things that seem strange or frustrating. Most of the time, these are symptoms of the disease, not something they're doing on purpose. They may:",
    points: [
      'Repeat the same questions or stories.',
      'Forget things that happened recently.',
      "Get confused about the time, the day, or where they are.",
      'Have trouble finding the right words.',
      'Get upset when their routine changes.'
    ],
    example: "Behaviors are often a way of communicating. If your grandma keeps asking where her purse is, she might really be feeling unsafe or out of place. Helping her find it, or letting her hold it, can calm the feeling underneath."
  },
  {
    title: 'Communicating With Your Loved One',
    icon: 'communicating.svg',
    intro: "How you say something matters as much as what you say. A few small habits make conversations a lot easier for both of you.",
    points: [
      'Speak calmly and slowly, and make eye contact.',
      'Use short, clear sentences. Ask one question at a time. Yes-or-no questions are easiest.',
      "Give them time to answer. Try not to rush them or finish their sentences.",
      "Skip the arguments. Correcting them usually doesn't help. Offer reassurance instead."
    ],
    exampleConvo: [
      ['Instead of', "\"I already told you, we're NOT going to the store today.\""],
      ['Try', "\"We're staying home today. Want to have some tea with me?\""]
    ]
  },
  {
    title: 'Creating a Comfortable Environment',
    icon: 'house.svg',
    intro: 'A calm, familiar space can prevent a lot of stress before it even starts.',
    points: [
      'Keep a steady daily routine, with set times for waking up, meals, and bed.',
      'Cut down on distractions. A loud TV, clutter, or a crowded room can be overwhelming.',
      'Keep everyday things easy to find. Notes, labels, and photos can help.',
      'Look around the house for safety risks, like things they could trip on.',
      "Let them do what they still can. Doing things for themselves helps them feel independent."
    ],
    example: 'Put a large clock and a calendar in the room they use most, and keep their favorite chair in the same spot.'
  },
  {
    title: 'Taking Care of Yourself',
    icon: 'stress.svg',
    intro: "You can't pour from an empty cup. Caregiver stress is real, and it affects your health too.",
    points: [
      'Watch for signs of stress, like exhaustion, trouble sleeping, irritability, or pulling away from friends.',
      'Take breaks. Respite care can give you time off while your loved one stays safe.',
      'Share the work. A shared calendar makes it easier for family to split up tasks.',
      "Get support when you need it. Talk to your doctor if stress keeps showing up, and lean on support groups or the Alzheimer's Association 24/7 Helpline (800-272-3900)."
    ],
    example: "Send your family a simple text: \"Can someone cover Mom's Tuesday appointments this month?\" Asking for help is part of the job, not a failure."
  }
];

/* ---------- The situation guides ----------
   Each guide has:
   - steps: title + a longer "detail" (beginners see both,
     experienced caregivers see only the title)
   - why (beginners) and whyShort (experienced)
   - reminders: only shown to experienced caregivers        */

const SITUATIONS = [
  {
    id: 'repeat',
    icon: 'repeat.svg',
    title: 'Repeated Questions',
    quote: 'My loved one keeps asking the same question.',
    happening: "They ask the same question again and again, sometimes just minutes apart.",
    why: "Alzheimer's damages the part of the brain that stores new memories, so they may truly not remember asking. Sometimes the question is really about a feeling. \"When are we leaving?\" might mean \"I'm worried about being left behind.\" A noisy room, boredom, or stress can make it happen more.",
    whyShort: 'They may not remember asking, and the question often hides a worry.',
    steps: [
      ['Listen for what might be worrying them.', 'Think about the feeling behind the question. Are they anxious, bored, or uncomfortable?'],
      ['Respond calmly and provide reassurance.', "Answer again, kindly, like it's the first time. Your tone matters more than your exact words."],
      ['Use a simple reminder if it is helpful.', 'If they can still read, write the answer on a note or whiteboard where they can see it. Clocks, calendars, and photos help too.']
    ],
    reminders: [
      'Answer the feeling, not just the question.',
      'Look for patterns: certain times of day, people, or places.',
      'If it keeps going, redirect to a simple activity they enjoy.'
    ],
    say: [
      ['Person', '"When are we leaving?"'],
      ['Caregiver', "\"We're leaving at two. I'll be going with you.\""]
    ],
    note: "Correcting them over and over (\"I already told you!\") or sounding frustrated can make them more upset. They can't fix the memory, but they can still feel the frustration.",
    help: "If the repeating suddenly gets much worse, or comes with new confusion, call their doctor. A sudden change can be a sign of a different health problem.",
    resources: [
      ["Alzheimer's Association: Repetition", 'https://www.alz.org/help-support/caregiving/stages-behaviors/repetition']
    ]
  },
  {
    id: 'confusion',
    icon: 'confusion.svg',
    title: 'Confusion About Time or Place',
    quote: 'My loved one seems confused about where they are.',
    happening: "They might not know what day it is, think they're somewhere else, or ask to \"go home\" when they're already home.",
    why: "Alzheimer's affects the parts of the brain that keep track of time and place. Some people start living in an earlier part of their life, so those old memories feel like the present to them.",
    whyShort: 'Memory and orientation are affected. Earlier memories can feel like now.',
    steps: [
      ['Stay calm and check that they are safe.', "Before anything else, make sure they aren't in danger, like near a hot stove, stairs, or an open door to the street."],
      ['Offer reassurance and keep it short.', 'Skip the long explanation or the argument. A short, kind answer works better.'],
      ['Use familiar surroundings.', 'Photos, a favorite blanket, or a familiar object can help them feel grounded.']
    ],
    reminders: [
      "Meet them in their timeframe instead of correcting them.",
      'If you do correct something, say it gently, like a suggestion.',
      "If they don't recognize you, try not to take it personally."
    ],
    say: [
      ['Person', '"I need to go home now."'],
      ['Caregiver', "\"You're safe here with me. Let's sit down for a minute. Tell me about your home.\""]
    ],
    help: "Don't automatically blame sudden or unusual confusion on Alzheimer's. Confusion that shows up over hours or days can be delirium, which can be caused by things like an infection or a medication change. Get medical help promptly. If they're in danger or you can't keep them safe, call 911.",
    resources: [
      ["Alzheimer's Association: Memory Loss and Confusion", 'https://www.alz.org/help-support/caregiving/stages-behaviors/memory-loss-confusion'],
      ['Cleveland Clinic: Delirium vs. Dementia', 'https://health.clevelandclinic.org/delirium-vs-dementia']
    ]
  },
  {
    id: 'communicating',
    icon: 'communicating.svg',
    title: 'Difficulty Communicating',
    quote: 'My loved one is having trouble explaining what they need.',
    happening: 'They may lose words mid-sentence, use the wrong word, or get frustrated trying to explain.',
    why: "Alzheimer's affects the parts of the brain that handle language. They often know what they want to say, but finding the words gets harder, which can be really frustrating.",
    whyShort: 'Finding words gets harder as the disease affects language.',
    steps: [
      ['Use short sentences and ask one question at a time.', 'Yes-or-no questions are easiest. "Are you cold?" works better than "What\'s wrong?"'],
      ['Give them time to respond.', "Wait. Try not to rush them or finish their sentence unless they ask for help."],
      ['Watch for nonverbal communication.', 'Pointing, facial expressions, and body language can tell you a lot. Pay attention to the emotion behind the words.']
    ],
    reminders: [
      'Find a quiet spot, make eye contact, and speak slowly.',
      'Repeat back what you think they mean.',
      'Show instead of tell: demonstrate tasks one step at a time.'
    ],
    say: [
      ['Person', '"I need the... the thing. For the... you know."'],
      ['Caregiver', '"Are you thirsty?"'],
      ['Person', '(nods)'],
      ['Caregiver', '"Okay. Water or juice?"']
    ],
    help: "Call 911 right away if speech changes suddenly, like slurred words or not being able to speak, especially with a drooping face or weakness on one side. Those can be signs of a stroke. If communication slowly gets harder over time, bring it up with their doctor.",
    resources: [
      ["Alzheimer's Association: Communication", 'https://www.alz.org/help-support/caregiving/daily-care/communications'],
      ['CDC: Signs of Stroke', 'https://www.cdc.gov/stroke/signs-symptoms/index.html']
    ]
  },
  {
    id: 'routine',
    icon: 'routine.svg',
    title: 'Changes in Routine',
    quote: 'My loved one becomes upset when our routine changes.',
    happening: 'A new helper, a trip, or even a different mealtime can lead to anxiety, restlessness, or anger.',
    why: "Routines help because they don't depend on memory. When the day is predictable, there's less to figure out. A change means suddenly processing something new, which is much harder with Alzheimer's.",
    whyShort: 'Predictable days need less memory. Change adds stress.',
    steps: [
      ['Keep as much of the day the same as you can.', 'Same wake-up time, mealtimes, and bedtime. If one thing has to change, keep everything else familiar.'],
      ['Bring in familiar, enjoyable activities.', 'A daily walk, music they love, or a simple task they enjoy can be comforting when something is different.'],
      ['Watch how they react and adjust.', 'If they seem bored, distracted, or irritable, try a different activity or a rest break. Notice what helped for next time.']
    ],
    reminders: [
      'Set wake-up and bedtimes, especially if sleep is a problem.',
      'Balance activity with rest.',
      'Expect what works to change from day to day.'
    ],
    say: [
      ['Caregiver', "\"Lunch is a little later today. Let's go on our walk first, like always.\""]
    ],
    help: "If every change leads to a lot of distress, or they start having trouble sleeping, talk to their doctor. You can also call the 24/7 Helpline (800-272-3900) for ideas.",
    resources: [
      ["Alzheimer's Association: Daily Care Plan", 'https://www.alz.org/help-support/caregiving/daily-care/daily-care-plan']
    ]
  },
  {
    id: 'frustration',
    icon: 'frustration.svg',
    title: 'Frustration or Agitation',
    quote: 'My loved one becomes frustrated or upset.',
    happening: 'They may get restless, pace, raise their voice, or push you away.',
    why: "Agitation is often a sign that something is wrong that they can't explain. Common causes include pain or discomfort, being tired, hungry, or thirsty, medication side effects, too much noise or too many people, or feeling lost.",
    whyShort: 'Often an unmet need: pain, hunger, tiredness, too much noise, or feeling lost.',
    steps: [
      ['Stay calm and make sure everyone is safe.', 'Speak slowly in a soft, reassuring voice. Give them space if they need it.'],
      ['Look for what might be causing it.', 'What happened right before? Could they be in pain, hungry, tired, or overwhelmed?'],
      ['Lower the stimulation and change the activity.', 'Turn off the TV, move somewhere quieter, or try something calming like music they love.']
    ],
    reminders: [
      'Check for pain first.',
      'Focus on the feeling, not the facts.',
      "If you're both safe, it's okay to step away for a moment."
    ],
    say: [
      ['Caregiver', "\"I can see you're upset. I'm right here. Let's go sit somewhere quieter.\""]
    ],
    note: "Never use force, restraint, or punishment. They aren't misbehaving. They're struggling.",
    help: "New or sudden changes in behavior should be checked by a doctor, since pain or an infection could be the cause. If anyone is in danger and you can't calm things down, call 911 and tell them the person has dementia.",
    resources: [
      ["Alzheimer's Association: Aggression and Anger", 'https://www.alz.org/help-support/caregiving/stages-behaviors/aggression-and-anger']
    ]
  },
  {
    id: 'stress',
    icon: 'stress.svg',
    title: 'Caregiver Stress',
    quote: "I feel overwhelmed and don't know what to do.",
    happening: "You might feel exhausted, short-tempered, worried about the future, or like you're doing this alone.",
    why: "Caregiving is a lot. Many caregivers feel tired, frustrated, sad, or guilty at times. That doesn't mean you're doing it wrong. It means you need support too.",
    whyShort: 'Stress is common, and it deserves attention.',
    steps: [
      ['Notice the signs of stress.', 'Exhaustion, trouble sleeping, irritability, trouble focusing, and pulling away from friends are common signs.'],
      ['Ask family members for help.', 'Give people specific tasks. A shared calendar makes it easier to split things up.'],
      ['Take breaks and find support.', 'Respite care can give you time off while your loved one stays safe. Support groups and the 24/7 Helpline are there for you too.']
    ],
    reminders: [
      "Schedule breaks before you burn out, not after.",
      'Keep up with your own sleep, meals, and doctor visits.',
      'Try a support group, in person or online.'
    ],
    say: [
      ['You, to family', "\"I need help. Could you take Mom to her Thursday appointments this month?\""]
    ],
    help: "If you notice signs of stress regularly, talk to your own doctor. The Alzheimer's Association 24/7 Helpline (800-272-3900) offers free, confidential support. If you ever feel like you might hurt yourself, call or text 988 to reach the Suicide & Crisis Lifeline.",
    resources: [
      ["Alzheimer's Association: Caregiver Stress", 'https://www.alz.org/help-support/caregiving/caregiver-health/caregiver-stress'],
      ['ALZConnected caregiver community', 'https://alzconnected.org/']
    ]
  }
];

/* =========================================================
   The code below makes the page interactive.
   ========================================================= */

const $ = (id) => document.getElementById(id);

// Small helper so text from the lists above is always shown as plain text.
function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkList(resources) {
  return '<ul>' + resources.map(([name, url]) =>
    `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`
  ).join('') + '</ul>';
}

function convo(lines) {
  return '<div class="convo">' + lines.map(([who, text]) =>
    `<p><span class="who">${esc(who)}:</span> ${esc(text)}</p>`
  ).join('') + '</div>';
}

/* ---------- Tutorial ---------- */

let lessonIndex = 0;

function showLesson(i, moveFocus) {
  lessonIndex = i;
  const lesson = LESSONS[i];
  const total = LESSONS.length;

  $('lessonProgress').textContent = `Lesson ${i + 1} of ${total}`;
  $('lessonBar').style.width = `${((i + 1) / total) * 100}%`;

  let html = `
    <div class="lesson-head">
      <img src="${IMG + lesson.icon}" alt="">
      <h3 id="lessonTitle" tabindex="-1">${esc(lesson.title)}</h3>
    </div>
    <p>${esc(lesson.intro)}</p>
    <ul class="lesson-points">${lesson.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;

  if (lesson.example) {
    html += `<div class="example"><strong>Example:</strong> ${esc(lesson.example)}</div>`;
  }
  if (lesson.exampleConvo) {
    html += `<div class="example"><strong>Example:</strong>${convo(lesson.exampleConvo)}</div>`;
  }
  $('lessonBody').innerHTML = html;

  $('lessonBack').disabled = i === 0;
  const next = $('lessonNext');
  next.innerHTML = i === total - 1 ? 'Explore Common Situations &rarr;' : 'Next &rarr;';

  if (moveFocus) $('lessonTitle').focus();
}

function nextLesson() {
  if (lessonIndex < LESSONS.length - 1) {
    showLesson(lessonIndex + 1, true);
  } else {
    // Last lesson: send them to the situations
    location.hash = '#situations';
    $('sit-title').setAttribute('tabindex', '-1');
    $('sit-title').focus();
  }
}

/* ---------- Experience level ---------- */

function experience() {
  const picked = document.querySelector('input[name="experience"]:checked');
  return picked ? picked.value : 'new';
}

function onExperienceChange() {
  $('experienceNote').textContent = experience() === 'new'
    ? 'Showing the full explanations with examples.'
    : 'Showing shorter guides with quick reminders.';
  try { localStorage.setItem('caregiverExperience', experience()); } catch (e) { /* fine without it */ }
  // If a guide is open, redraw it at the new level
  if (!$('guideView').hidden && currentGuide) showGuide(currentGuide, false);
}

/* ---------- Situation cards + guides ---------- */

let currentGuide = null;

function buildCards() {
  $('situationGrid').innerHTML = SITUATIONS.map((s) => `
    <li>
      <button class="situation-btn" type="button" data-guide="${s.id}">
        <img src="${IMG + s.icon}" alt="">
        <span class="sit-title">${esc(s.title)}</span>
        <span class="sit-quote">"${esc(s.quote)}"</span>
        <span class="sit-go">See the steps &rarr;</span>
      </button>
    </li>`).join('');
}

function showGuide(id, moveFocus) {
  const s = SITUATIONS.find((x) => x.id === id);
  if (!s) return;
  currentGuide = id;
  const beginner = experience() === 'new';

  const steps = s.steps.map(([title, detail]) =>
    beginner ? `<li><strong>${esc(title)}</strong>${esc(detail)}</li>` : `<li><strong>${esc(title)}</strong></li>`
  ).join('');

  let html = `
    <div class="guide-top">
      <img src="${IMG + s.icon}" alt="">
      <h3 id="guideTitle" tabindex="-1">${esc(s.title)}</h3>
    </div>
    <p class="guide-quote">"${esc(s.quote)}"</p>

    <h4>What's happening?</h4>
    <p>${esc(s.happening)}</p>

    <h4>Why might this happen?</h4>
    <p>${esc(beginner ? s.why : s.whyShort)}</p>

    <h4>What can I do?</h4>
    <ol class="steps">${steps}</ol>`;

  if (!beginner) {
    html += `<p><strong>Quick reminders:</strong></p><ul class="reminders">${s.reminders.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
  }

  html += `
    <h4>What could I say?</h4>
    ${convo(s.say)}`;

  // Extra notes show for beginners. The safety note on agitation shows for everyone.
  if (s.note && (beginner || s.id === 'frustration')) html += `<p class="guide-note">${esc(s.note)}</p>`;

  html += `
    <h4>When should I get more help?</h4>
    <div class="help-box"><p>${esc(s.help)}</p></div>

    <h4>Helpful resources</h4>
    ${linkList(s.resources)}

    <div class="guide-buttons">
      <button class="btn btn-outline" type="button" id="backToSituations">&larr; Back to Situations</button>
      <button class="btn btn-secondary" type="button" id="printGuide">Print This Guide</button>
      <a class="btn btn-primary" href="#ask">Ask Other Caregivers</a>
    </div>`;

  const view = $('guideView');
  view.innerHTML = html;
  view.hidden = false;
  $('situationList').hidden = true;

  $('backToSituations').addEventListener('click', backToSituations);
  $('printGuide').addEventListener('click', printGuide);

  if (moveFocus) {
    $('guideTitle').focus();
    view.scrollIntoView({ block: 'start' });
  }
}

function backToSituations() {
  const id = currentGuide;
  $('guideView').hidden = true;
  $('situationList').hidden = false;
  currentGuide = null;
  // Put focus back on the card they came from
  const card = document.querySelector(`[data-guide="${id}"]`);
  if (card) {
    card.focus();
    card.scrollIntoView({ block: 'center' });
  }
}

/* ---------- Printing ---------- */

function printGuide() {
  document.body.classList.add('printing-guide');
  window.print();
}
window.addEventListener('afterprint', () => document.body.classList.remove('printing-guide'));

// Print the brochure PDF. If the browser won't let us print it
// from here (some do that for local files), open it in a new tab
// so they can print it from there.
function printBrochure() {
  const url = 'brochure/caregiver-guide.pdf';
  if (location.protocol === 'file:') {
    window.open(url, '_blank');
    return;
  }
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  frame.src = url;
  frame.onload = () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch (e) {
      window.open(url, '_blank');
    }
    setTimeout(() => frame.remove(), 60000);
  };
  document.body.appendChild(frame);
}

/* ---------- Start everything ---------- */

function start() {
  showLesson(0, false);
  buildCards();

  try {
    const saved = localStorage.getItem('caregiverExperience');
    if (saved === 'some') document.querySelector('input[value="some"]').checked = true;
  } catch (e) { /* fine without it */ }
  onExperienceChange();

  $('lessonBack').addEventListener('click', () => showLesson(Math.max(0, lessonIndex - 1), true));
  $('lessonNext').addEventListener('click', nextLesson);
  document.querySelectorAll('input[name="experience"]').forEach((r) => r.addEventListener('change', onExperienceChange));
  $('situationGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-guide]');
    if (btn) showGuide(btn.dataset.guide, true);
  });
  $('printBrochure').addEventListener('click', printBrochure);

  // Clicking "Common Situations" (or "Find Help") while a guide is open
  // should bring back the list of situations.
  window.addEventListener('hashchange', () => {
    if (location.hash === '#situations' && !$('guideView').hidden) {
      $('guideView').hidden = true;
      $('situationList').hidden = false;
      currentGuide = null;
    }
  });
}

start();
