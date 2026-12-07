// ARRAY OF OBJECTS:
// Stores all 50 citizen scenarios, 4 answer choices, and their resilience point changes.
const scenarios = [
  // Round 1: Everyday town problems
  {
    problem: "Mayor! There is trash all over our neighborhood. Nobody is cleaning it up!",
    choices: [
      { text: "A. Ignore it.", points: -10 },
      { text: "B. Tell everyone to clean it themselves.", points: -5 },
      { text: "C. Organize a community cleanup and add more trash bins.", points: 10 },
      { text: "D. Hire a small cleanup crew.", points: 5 }
    ]
  },
  {
    problem: "Our neighborhood park is broken, and children have nowhere to play!",
    choices: [
      { text: "A. Close the park forever.", points: -10 },
      { text: "B. Repair the playground and ask residents what improvements they want.", points: 10 },
      { text: "C. Tell families to play somewhere else.", points: -5 },
      { text: "D. Put up a warning sign and fix it later.", points: 5 }
    ]
  },
  {
    problem: "My family can’t afford groceries this week!",
    choices: [
      { text: "A. Start a food bank and emergency food program.", points: 10 },
      { text: "B. Tell them to wait until next month.", points: -10 },
      { text: "C. Give them a list of local food resources.", points: 5 },
      { text: "D. Ignore the problem.", points: -5 }
    ]
  },
  {
    problem: "The streetlights on my road stopped working. It’s dangerous at night!",
    choices: [
      { text: "A. Tell people to bring flashlights.", points: -5 },
      { text: "B. Schedule repairs and provide temporary lighting.", points: 10 },
      { text: "C. Wait for someone else to report it.", points: -10 },
      { text: "D. Put up a temporary warning sign.", points: 5 }
    ]
  },
  {
    problem: "My house flooded after the storm. I don’t know what to do!",
    choices: [
      { text: "A. Tell them flooding is part of life.", points: -10 },
      { text: "B. Help them find emergency shelter and repair assistance.", points: 10 },
      { text: "C. Give them a list of contractors.", points: 5 },
      { text: "D. Tell them to move away.", points: -5 }
    ]
  },
  {
    problem: "There aren’t enough jobs in our town!",
    choices: [
      { text: "A. Create job-training programs and support local businesses.", points: 10 },
      { text: "B. Tell everyone to find jobs somewhere else.", points: -5 },
      { text: "C. Host a community job fair.", points: 5 },
      { text: "D. Do nothing.", points: -10 }
    ]
  },
  {
    problem: "The school roof is leaking, and students are getting wet!",
    choices: [
      { text: "A. Tell students to bring umbrellas.", points: -10 },
      { text: "B. Close the school without making another plan.", points: -5 },
      { text: "C. Arrange temporary safe classrooms and repair the roof.", points: 10 },
      { text: "D. Put buckets under the leaks.", points: 5 }
    ]
  },
  {
    problem: "Our water supply looks dirty!",
    choices: [
      { text: "A. Tell everyone to keep drinking it.", points: -10 },
      { text: "B. Investigate the water, warn residents, and provide safe drinking water.", points: 10 },
      { text: "C. Tell people to buy bottled water themselves.", points: -5 },
      { text: "D. Ask residents to report any sickness.", points: 5 }
    ]
  },
  {
    problem: "My elderly neighbor lives alone and can’t get groceries!",
    choices: [
      { text: "A. Create a volunteer grocery delivery program.", points: 10 },
      { text: "B. Tell the neighbor to ask family members.", points: -5 },
      { text: "C. Give the neighbor a list of delivery services.", points: 5 },
      { text: "D. Ignore it.", points: -10 }
    ]
  },
  {
    problem: "There are potholes everywhere, and cars keep getting damaged!",
    choices: [
      { text: "A. Tell drivers to avoid the roads.", points: -5 },
      { text: "B. Repair the most dangerous potholes first and create a road maintenance plan.", points: 10 },
      { text: "C. Put up warning signs.", points: 5 },
      { text: "D. Wait until someone gets hurt.", points: -10 }
    ]
  },
  // Round 2: Emergencies and disasters
  {
    problem: "A huge storm is coming, and nobody knows what to do!",
    choices: [
      { text: "A. Create an emergency alert and evacuation plan.", points: 10 },
      { text: "B. Tell everyone not to worry.", points: -10 },
      { text: "C. Post a storm warning on social media.", points: 5 },
      { text: "D. Wait until the storm arrives.", points: -5 }
    ]
  },
  {
    problem: "A fire has damaged several homes!",
    choices: [
      { text: "A. Blame the homeowners.", points: -10 },
      { text: "B. Help families find shelter and provide emergency supplies.", points: 10 },
      { text: "C. Tell everyone to contact insurance companies.", points: 5 },
      { text: "D. Ask residents to rebuild on their own.", points: -5 }
    ]
  },
  {
    problem: "The electricity has been out for two days!",
    choices: [
      { text: "A. Tell everyone to use candles.", points: -5 },
      { text: "B. Contact utility crews and open a charging and cooling center.", points: 10 },
      { text: "C. Wait for the electricity to return.", points: -10 },
      { text: "D. Give residents updates about repair progress.", points: 5 }
    ]
  },
  {
    problem: "A tree fell across the main road!",
    choices: [
      { text: "A. Organize safe removal and arrange an alternative route.", points: 10 },
      { text: "B. Tell drivers to push it out of the way.", points: -10 },
      { text: "C. Put up road closure signs.", points: 5 },
      { text: "D. Ignore it.", points: -5 }
    ]
  },
  {
    problem: "There is a heat wave, and people are getting sick!",
    choices: [
      { text: "A. Open cooling centers and provide water to vulnerable residents.", points: 10 },
      { text: "B. Tell everyone to stay inside.", points: 5 },
      { text: "C. Tell people to deal with the heat.", points: -10 },
      { text: "D. Cancel outdoor town events but provide no other help.", points: -5 }
    ]
  },
  {
    problem: "A family lost everything in a house fire!",
    choices: [
      { text: "A. Start a donation and emergency housing program.", points: 10 },
      { text: "B. Tell them to start over.", points: -10 },
      { text: "C. Give them a list of charities.", points: 5 },
      { text: "D. Ask them to wait for insurance.", points: -5 }
    ]
  },
  {
    problem: "The river is rising, and our homes might flood!",
    choices: [
      { text: "A. Tell residents the river will probably go down.", points: -10 },
      { text: "B. Provide evacuation warnings, safe routes, and emergency shelters.", points: 10 },
      { text: "C. Put up flood warning signs.", points: 5 },
      { text: "D. Wait until water enters the homes.", points: -5 }
    ]
  },
  {
    problem: "An emergency shelter is overcrowded!",
    choices: [
      { text: "A. Find additional safe shelter locations and organize supplies.", points: 10 },
      { text: "B. Turn people away.", points: -10 },
      { text: "C. Ask families to share space.", points: -5 },
      { text: "D. Bring in extra blankets and food.", points: 5 }
    ]
  },
  {
    problem: "The town’s emergency siren isn’t working!",
    choices: [
      { text: "A. Repair the siren and set up backup emergency alerts.", points: 10 },
      { text: "B. Ignore it until the next emergency.", points: -10 },
      { text: "C. Tell residents to watch the news.", points: 5 },
      { text: "D. Put a sign on the siren saying it’s broken.", points: -5 }
    ]
  },
  {
    problem: "People are panicking because nobody knows where to get help!",
    choices: [
      { text: "A. Tell everyone to calm down.", points: -5 },
      { text: "B. Open an emergency information center and share regular updates.", points: 10 },
      { text: "C. Post one announcement and stop giving updates.", points: 5 },
      { text: "D. Avoid talking about the emergency.", points: -10 }
    ]
  },
  // Round 3: Community and relationships
  {
    problem: "Kids in our neighborhood are being bullied!",
    choices: [
      { text: "A. Ignore it because kids will be kids.", points: -10 },
      { text: "B. Create anti-bullying programs and safe ways to report problems.", points: 10 },
      { text: "C. Tell parents to handle it themselves.", points: -5 },
      { text: "D. Organize a school meeting about bullying.", points: 5 }
    ]
  },
  {
    problem: "People in our town keep arguing and fighting!",
    choices: [
      { text: "A. Organize community meetings and conflict-resolution activities.", points: 10 },
      { text: "B. Arrest everyone who argues.", points: -10 },
      { text: "C. Tell people to stop talking to each other.", points: -5 },
      { text: "D. Put up signs asking everyone to be kind.", points: 5 }
    ]
  },
  {
    problem: "There is nowhere for teenagers to hang out safely!",
    choices: [
      { text: "A. Build a youth center with activities and supervision.", points: 10 },
      { text: "B. Tell teenagers to stay home.", points: -5 },
      { text: "C. Organize occasional youth events.", points: 5 },
      { text: "D. Ban teenagers from gathering in public.", points: -10 }
    ]
  },
  {
    problem: "Our town doesn’t include people with disabilities!",
    choices: [
      { text: "A. Make public spaces more accessible and ask residents what they need.", points: 10 },
      { text: "B. Tell them to find another place to go.", points: -10 },
      { text: "C. Add a few accessibility signs.", points: 5 },
      { text: "D. Promise to fix it someday.", points: -5 }
    ]
  },
  {
    problem: "Our community doesn’t have activities for families!",
    choices: [
      { text: "A. Organize affordable community events for all ages.", points: 10 },
      { text: "B. Tell families to entertain themselves.", points: -10 },
      { text: "C. Host one small community event.", points: 5 },
      { text: "D. Make events expensive so the town earns money.", points: -5 }
    ]
  },
  {
    problem: "Our local library might close because it doesn’t have enough funding!",
    choices: [
      { text: "A. Find funding and organize community support for the library.", points: 10 },
      { text: "B. Let it close without trying to help.", points: -10 },
      { text: "C. Ask residents to donate books.", points: 5 },
      { text: "D. Replace it with a parking lot.", points: -5 }
    ]
  },
  {
    problem: "New families moving here don’t feel welcome!",
    choices: [
      { text: "A. Create a welcoming program and community introductions.", points: 10 },
      { text: "B. Tell them to figure things out themselves.", points: -5 },
      { text: "C. Give them a town information guide.", points: 5 },
      { text: "D. Refuse to help newcomers.", points: -10 }
    ]
  },
  {
    problem: "Our town has no safe place for homeless people to sleep!",
    choices: [
      { text: "A. Develop safe emergency shelter and connect people with support services.", points: 10 },
      { text: "B. Move homeless people out of town.", points: -10 },
      { text: "C. Give out a list of shelters in nearby towns.", points: 5 },
      { text: "D. Tell them to sleep somewhere else.", points: -5 }
    ]
  },
  {
    problem: "People feel lonely, and nobody checks on them!",
    choices: [
      { text: "A. Start neighborhood check-in and community volunteer programs.", points: 10 },
      { text: "B. Tell people to make friends.", points: -5 },
      { text: "C. Host a community gathering.", points: 5 },
      { text: "D. Ignore the problem.", points: -10 }
    ]
  },
  {
    problem: "Our town’s community center is falling apart!",
    choices: [
      { text: "A. Inspect it, repair safety problems, and create a maintenance plan.", points: 10 },
      { text: "B. Close it forever.", points: -5 },
      { text: "C. Put up a fresh coat of paint without checking the building.", points: -10 },
      { text: "D. Ask residents to help with a cleanup day.", points: 5 }
    ]
  },
  // Round 4: Money, health, and education
  {
    problem: "My family can’t afford the medicine we need!",
    choices: [
      { text: "A. Connect families with affordable healthcare and assistance programs.", points: 10 },
      { text: "B. Tell them to stop buying medicine.", points: -10 },
      { text: "C. Give them information about available health resources.", points: 5 },
      { text: "D. Ignore their request.", points: -5 }
    ]
  },
  {
    problem: "Our school doesn’t have enough books and supplies!",
    choices: [
      { text: "A. Create a school supply donation program and seek education funding.", points: 10 },
      { text: "B. Tell students to share one pencil.", points: -5 },
      { text: "C. Ask local businesses to donate supplies.", points: 5 },
      { text: "D. Stop buying school supplies.", points: -10 }
    ]
  },
  {
    problem: "Many families are struggling to pay their rent!",
    choices: [
      { text: "A. Connect families with housing assistance and emergency rent support.", points: 10 },
      { text: "B. Tell landlords to kick everyone out.", points: -10 },
      { text: "C. Give families information about assistance programs.", points: 5 },
      { text: "D. Tell everyone to find cheaper homes.", points: -5 }
    ]
  },
  {
    problem: "Our town doesn’t have enough doctors or healthcare services!",
    choices: [
      { text: "A. Work to attract healthcare providers and improve access to clinics.", points: 10 },
      { text: "B. Tell residents to travel to another town.", points: -5 },
      { text: "C. Share information about nearby healthcare services.", points: 5 },
      { text: "D. Pretend there isn’t a problem.", points: -10 }
    ]
  },
  {
    problem: "Students are falling behind in school!",
    choices: [
      { text: "A. Create tutoring programs and provide extra learning support.", points: 10 },
      { text: "B. Tell students they aren’t trying hard enough.", points: -5 },
      { text: "C. Give students extra homework without support.", points: -10 },
      { text: "D. Organize a volunteer tutoring day.", points: 5 }
    ]
  },
  {
    problem: "Small businesses are losing money and might close!",
    choices: [
      { text: "A. Create small-business support programs and connect owners with resources.", points: 10 },
      { text: "B. Tell businesses to close if they can’t survive.", points: -10 },
      { text: "C. Organize a town shopping day to support local businesses.", points: 5 },
      { text: "D. Ignore their concerns.", points: -5 }
    ]
  },
  {
    problem: "Some children don’t have internet access for school!",
    choices: [
      { text: "A. Create free public internet access and device lending programs.", points: 10 },
      { text: "B. Tell them to use a neighbor’s internet.", points: -5 },
      { text: "C. Open the library for internet access.", points: 5 },
      { text: "D. Tell students to stop using computers.", points: -10 }
    ]
  },
  {
    problem: "The town is spending too much money, and people are worried!",
    choices: [
      { text: "A. Review the budget openly and prioritize essential services.", points: 10 },
      { text: "B. Spend more money without checking the budget.", points: -10 },
      { text: "C. Stop all town spending immediately.", points: -5 },
      { text: "D. Hold a public meeting about the budget.", points: 5 }
    ]
  },
  {
    problem: "Children are going hungry during school breaks!",
    choices: [
      { text: "A. Provide free meal programs during school holidays.", points: 10 },
      { text: "B. Tell parents to pack extra food.", points: -5 },
      { text: "C. Share information about local food banks.", points: 5 },
      { text: "D. Close the school cafeteria permanently.", points: -10 }
    ]
  },
  {
    problem: "Our town needs better transportation for people who can’t drive!",
    choices: [
      { text: "A. Improve public transportation and accessible transport services.", points: 10 },
      { text: "B. Tell them to walk.", points: -10 },
      { text: "C. Create a volunteer ride-sharing program.", points: 5 },
      { text: "D. Ask people to use taxis.", points: -5 }
    ]
  },
  // Round 5: Long-term resilience and tough choices
  {
    problem: "Our town keeps flooding every year. We need a permanent solution!",
    choices: [
      { text: "A. Invest in drainage improvements, flood prevention, and emergency planning.", points: 10 },
      { text: "B. Rebuild everything exactly the same way.", points: -10 },
      { text: "C. Put up more flood warning signs.", points: 5 },
      { text: "D. Tell residents to get used to flooding.", points: -5 }
    ]
  },
  {
    problem: "There aren’t enough trees, and our town is getting hotter!",
    choices: [
      { text: "A. Start a tree-planting and green-space improvement program.", points: 10 },
      { text: "B. Cut down more trees to build parking lots.", points: -10 },
      { text: "C. Plant a few trees in the town square.", points: 5 },
      { text: "D. Ignore the temperature problem.", points: -5 }
    ]
  },
  {
    problem: "People are worried about crime in our neighborhood!",
    choices: [
      { text: "A. Improve neighborhood safety, lighting, community support, and prevention programs.", points: 10 },
      { text: "B. Tell everyone to buy security cameras.", points: -5 },
      { text: "C. Organize a neighborhood safety meeting.", points: 5 },
      { text: "D. Ignore their concerns.", points: -10 }
    ]
  },
  {
    problem: "Our town’s bridge is old and might be unsafe!",
    choices: [
      { text: "A. Arrange an engineering inspection and close it if necessary until it is safe.", points: 10 },
      { text: "B. Keep it open and hope nothing happens.", points: -10 },
      { text: "C. Put up a warning sign but take no further action.", points: -5 },
      { text: "D. Ask residents to avoid using it.", points: 5 }
    ]
  },
  {
    problem: "Our town is running out of money, but people still need help!",
    choices: [
      { text: "A. Protect essential services, review spending, and seek additional funding.", points: 10 },
      { text: "B. Cancel all support programs immediately.", points: -10 },
      { text: "C. Ask residents to donate money.", points: 5 },
      { text: "D. Spend the remaining money on decorations.", points: -5 }
    ]
  },
  {
    problem: "People are losing hope after so many problems in our town!",
    choices: [
      { text: "A. Bring residents together, celebrate progress, and create a recovery plan.", points: 10 },
      { text: "B. Tell everyone to stop complaining.", points: -10 },
      { text: "C. Give a motivational speech without taking action.", points: -5 },
      { text: "D. Organize a community celebration.", points: 5 }
    ]
  },
  {
    problem: "A lot of families are moving away because they don’t feel safe or supported!",
    choices: [
      { text: "A. Listen to residents and develop a long-term plan to improve safety and services.", points: 10 },
      { text: "B. Tell them they are free to leave.", points: -10 },
      { text: "C. Offer a town welcome-back event.", points: 5 },
      { text: "D. Lower taxes without checking the budget.", points: -5 }
    ]
  },
  {
    problem: "Our town isn’t prepared for another major disaster!",
    choices: [
      { text: "A. Build an emergency response plan, train volunteers, and stock essential supplies.", points: 10 },
      { text: "B. Hope another disaster never happens.", points: -10 },
      { text: "C. Print emergency information leaflets.", points: 5 },
      { text: "D. Wait until a disaster happens before preparing.", points: -5 }
    ]
  },
  {
    problem: "Residents feel like the mayor never listens to them!",
    choices: [
      { text: "A. Hold town meetings, listen to concerns, and share updates about actions taken.", points: 10 },
      { text: "B. Tell everyone that the mayor is always right.", points: -10 },
      { text: "C. Put a suggestion box in town hall.", points: 5 },
      { text: "D. Stop holding community meetings.", points: -5 }
    ]
  },
  {
    problem: "Mayor, our town has been through so much. How will you make sure we can recover and stay strong?",
    choices: [
      { text: "A. Work together, prepare for future challenges, support citizens, and learn from mistakes.", points: 10 },
      { text: "B. Promise that nothing bad will ever happen again.", points: -10 },
      { text: "C. Focus only on rebuilding buildings.", points: -5 },
      { text: "D. Tell everyone to solve their own problems.", points: -10 }
    ]
  }
];

// VARIABLES:
// Tracks which scenario the player is currently on and the starting resilience score.
let currentIndex = 0;
let resilienceScore = 50;
// VARIABLES:
// Tracks the current Town Tier and the maximum points needed to upgrade.
let townTier = 1;
let maxResilience = 100;

const tierNames = [
  "Tier 1: Small Town",
  "Tier 2: Growing Town",
  "Tier 3: Bustling City",
  "Tier 4: Resilient Metropolis"
];

// FUNCTION:
// Displays the current citizen's problem and fills the 4 dialogue buttons.
function loadScenario() {
  const current = scenarios[currentIndex];

  // Update the round counter and speech bubble text
  document.getElementById("roundText").textContent =
    "Citizen " + (currentIndex + 1) + " of " + scenarios.length;
  document.getElementById("problemText").textContent = current.problem;

  // Fill each of the 4 buttons with the scenario's dialogue choices
  const buttons = document.querySelectorAll(".choice-btn");
  buttons.forEach((button, index) => {
    button.textContent = current.choices[index].text;
  });
}

// Run loadScenario() when the page loads so Citizen 1 appears immediately
loadScenario();
// FUNCTION:
// Updates the Town Resilience Meter bar, number, and status badge (clamped between 0 and 100).
// FUNCTION:
// Updates the Town Resilience Meter bar, percentage width, and status badge.
function updateMeter() {
  // Prevent the score from dropping below 0 or exceeding the current tier max
  if (resilienceScore > maxResilience) {
    resilienceScore = maxResilience;
  }
  if (resilienceScore < 0) {
    resilienceScore = 0;
  }

  // Calculate percentage so the bar fills smoothly regardless of maxResilience
  const percent = Math.round((resilienceScore / maxResilience) * 100);

  // Update the tier label, score numbers, and progress bar width
  const tierLabel = tierNames[townTier - 1] || "Tier " + townTier + ": Mega City";
  document.getElementById("tierText").textContent = tierLabel;
  document.getElementById("scoreText").textContent = resilienceScore;
  document.getElementById("maxScoreText").textContent = maxResilience;

  const meterFill = document.getElementById("meterFill");
  meterFill.style.width = percent + "%";

  // Update the Town Status label based on percentage filled
  const statusText = document.getElementById("statusText");
  if (percent >= 80) {
    statusText.textContent = "Strong Town";
    meterFill.style.backgroundColor = "#06d6a0";
  } else if (percent >= 50) {
    statusText.textContent = "Recovering Town";
    meterFill.style.backgroundColor = "#ffd166";
  } else if (percent >= 20) {
    statusText.textContent = "Struggling Town";
    meterFill.style.backgroundColor = "#f77f00";
  } else {
    statusText.textContent = "Crisis";
    meterFill.style.backgroundColor = "#ef476f";
  }
}

// FUNCTION:
// Runs when the player clicks one of the 4 choice buttons and checks for a Town Upgrade.
function handleChoice(choiceIndex) {
  const current = scenarios[currentIndex];
  const selectedChoice = current.choices[choiceIndex];
  const points = selectedChoice.points;

  // Add or subtract points from the resilience meter
  resilienceScore += points;

  const reactionText = document.getElementById("reactionText");
  const citizenMouth = document.getElementById("citizenMouth");
  let upgradeMessage = "";

  // Check if the player maxed out the current meter to trigger a Town Upgrade!
  if (resilienceScore >= maxResilience) {
    townTier++;
    maxResilience += 50; // Makes the next tier harder to fill (100 -> 150 -> 200)
    resilienceScore = Math.round(maxResilience / 2); // Start new tier half-full
    upgradeMessage =
      " TOWN UPGRADED to " +
      (tierNames[townTier - 1] || "Tier " + townTier) +
      "! New meter max: " +
      maxResilience +
      "!";
  }

  updateMeter();

  // Pick the funny reaction message and SVG mouth shape based on the points
  if (points === 10) {
    reactionText.textContent = "(+10) \"You’re the best mayor ever!\"" + upgradeMessage;
    citizenMouth.setAttribute("d", "M 40 34 Q 50 44 60 34");
  } else if (points === 5) {
    reactionText.textContent = "(+5) \"Thanks, mayor! That’s a start!\"" + upgradeMessage;
    citizenMouth.setAttribute("d", "M 42 35 Q 50 40 58 35");
  } else if (points === -5) {
    reactionText.textContent = "(-5) \"Umm… I don’t think that will work.\"";
    citizenMouth.setAttribute("d", "M 42 38 Q 50 34 58 38");
  } else {
    reactionText.textContent = "(-10) \"MAYOR! WHAT ARE YOU DOING?!\"";
    citizenMouth.setAttribute("d", "M 40 40 Q 50 30 60 40");
  }

  // Show the reaction box and disable the 4 buttons until Next Citizen is clicked
  document.getElementById("reactionBox").classList.remove("hidden");
  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = true;
  });
}

// EVENT LISTENER:
// Advances to the next citizen when the Next Citizen button is clicked.
document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex++;

  // Hide the reaction box and reset the citizen mouth for the next visitor
  document.getElementById("reactionBox").classList.add("hidden");
  document.getElementById("citizenMouth").setAttribute("d", "M 42 36 Q 50 32 58 36");

  // Re-enable the 4 buttons and load the next scenario
  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = false;
  });

  if (currentIndex < scenarios.length) {
    loadScenario();
  }
});
// FUNCTION:
// Hides the question scene and shows the final Win/Lose summary screen.
function showEndScreen(didLoseEarly) {
  document.querySelector(".visitor-area").classList.add("hidden");
  document.getElementById("reactionBox").classList.add("hidden");
  document.getElementById("choicesContainer").classList.add("hidden");

  const endScreen = document.getElementById("endScreen");
  const endTitle = document.getElementById("endTitle");
  const endMessage = document.getElementById("endMessage");

  // Decide the final outcome message based on the rules
  if (didLoseEarly || resilienceScore === 0) {
    endTitle.textContent = "Town Crisis! You Lost!";
    endMessage.textContent =
      "Your Town Resilience Meter dropped to 0. The town could not recover!";
  } else if (resilienceScore >= 80) {
    endTitle.textContent = "You Won! Strong Town!";
    endMessage.textContent =
      "Amazing job, Mayor! You finished all 50 problems with " +
      resilienceScore +
      " resilience points!";
  } else {
    endTitle.textContent = "Term Complete!";
    endMessage.textContent =
      "You finished all 50 problems with " +
      resilienceScore +
      " points. Reach 80+ next time for a Strong Town victory!";
  }

  endScreen.classList.remove("hidden");
}

// EVENT LISTENER:
// Checks for early loss (0 points) or advances to the next citizen.
document.getElementById("nextBtn").addEventListener("click", () => {
  // End immediately if the meter reached 0
  if (resilienceScore === 0) {
    showEndScreen(true);
    return;
  }

  currentIndex++;

  // Hide the reaction box and reset the citizen mouth for the next visitor
  document.getElementById("reactionBox").classList.add("hidden");
  document.getElementById("citizenMouth").setAttribute("d", "M 42 36 Q 50 32 58 36");

  // Re-enable the 4 buttons and load the next scenario, or end after question 50
  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = false;
  });

  if (currentIndex < scenarios.length) {
    loadScenario();
  } else {
    showEndScreen(false);
  }
});

// EVENT LISTENER:
// Resets all game variables and UI elements when Play Again is clicked.
document.getElementById("restartBtn").addEventListener("click", () => {
  currentIndex = 0;
  resilienceScore = 50;
  updateMeter();

  document.getElementById("endScreen").classList.add("hidden");
  document.querySelector(".visitor-area").classList.remove("hidden");
  document.getElementById("choicesContainer").classList.remove("hidden");
  document.getElementById("citizenMouth").setAttribute("d", "M 42 36 Q 50 32 58 36");

  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = false;
  });

  loadScenario();
});
// EVENT LISTENER:
// Resets all game variables (including Town Tier and maxResilience) when Play Again is clicked.
document.getElementById("restartBtn").addEventListener("click", () => {
  currentIndex = 0;
  townTier = 1;
  maxResilience = 100;
  resilienceScore = 50;
  updateMeter();

  document.getElementById("endScreen").classList.add("hidden");
  document.querySelector(".visitor-area").classList.remove("hidden");
  document.getElementById("choicesContainer").classList.remove("hidden");
  document.getElementById("citizenMouth").setAttribute("d", "M 42 36 Q 50 32 58 36");

  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = false;
  });

  loadScenario();
});