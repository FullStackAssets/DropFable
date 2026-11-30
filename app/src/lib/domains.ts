export interface DomainMove {
  theme: string;
  action: string;
  artifact: string;
  evidence: string;
}

export interface DomainSeed {
  id: string;
  test: (niche: string) => boolean;
  situation: string;
  constraint: string;
  outcome: string;
  materials: string[];
  boundary: string;
  groups: string[];
  moves: DomainMove[];
}

const move = (theme: string, action: string, artifact: string, evidence: string): DomainMove => ({
  theme,
  action,
  artifact,
  evidence,
});

const veganMoves: DomainMove[] = [
  move("Breakfasts you already cook", "Name three vegan breakfasts you already know how to cook. List the pans and containers those breakfasts use, then shop only those items.", "Breakfast card and shopping list", "The list has three breakfasts and no extra ingredients."),
  move("Lentil soup for two dinners", "Cook one pot of vegan lentil soup that can be dinner twice. Cool it before it goes in the fridge.", "Pot of lentil soup", "You can point to two labeled dinners from the same pot."),
  move("A pot of grains", "Cook one pot of rice or quinoa while you wash containers. That grain is the base for three vegan lunches.", "Cooked grains", "Three lunch containers have the same grain and different toppings."),
  move("Labels and dates", "Wash eight containers. Put the vegan meal name and the cook date on each one with tape.", "Dated containers", "Every container in the fridge has a name and a date."),
  move("Chickpea salad jars", "Assemble two chickpea salad jars with a dressing kept on the side so the vegan lunch does not go soggy.", "Two salad jars", "The jars are closed and the dressing is separate."),
  move("Baked tofu", "Press tofu for ten minutes, then bake it until the edges are firm enough to add to a vegan bowl.", "Tray of baked tofu", "The tofu is cooked through and cooled before you pack it."),
  move("Shop the list only", "Take the vegan shopping list to the store and buy nothing that is not on it.", "Receipt next to the list", "Every item on the receipt is on the list."),
  move("Peanut noodles", "Boil noodles and stir in peanut butter, soy sauce, and lime for one vegan dinner plus one leftover lunch.", "Noodle container", "Tomorrow's lunch is already packed."),
  move("Freeze two portions", "Freeze two vegan portions you will not eat within three days. Write the food and date on the bag.", "Two freezer bags", "The bags are flat, labeled, and in the freezer."),
  move("Black bean tacos", "Warm black beans with cumin and pack vegan taco shells or tortillas beside them, not on top.", "Bean and tortilla box", "The shells are still dry when you open the box."),
  move("Roasted vegetables", "Cut one tray of vegetables, oil them, and roast them until the edges brown. Use them in a vegan bowl.", "Roasted vegetable tray", "The vegetables are browned, not still raw in the middle."),
  move("Hummus wraps", "Spread hummus on two wraps, add crunchy vegetables, and roll them for a vegan lunch that does not need reheating.", "Two wraps", "Both wraps are rolled and in the fridge."),
  move("Leftover check", "Open the fridge and throw out any vegan leftover older than four days. Keep the dated ones.", "Cleared shelf", "Nothing left on the shelf is undated or past four days."),
  move("Veggie chili", "Simmer a vegan chili with beans and tomatoes. Cool it, then split it into three containers.", "Three chili containers", "Three dated containers are in the fridge or freezer."),
  move("Overnight oats", "Stir oats, plant milk, and fruit into two jars tonight so vegan breakfast is ready in the morning.", "Two oat jars", "The jars are in the fridge before you go to sleep."),
  move("Restock what you used", "Write down only the vegan staples you actually finished: grains, beans, plant milk, or fruit.", "Restock list", "The list has items you finished, not a new cuisine."),
  move("Sheet-pan dinner", "Put tofu and vegetables on one pan and roast one vegan dinner. Save half for tomorrow.", "Half-eaten pan packed away", "Tomorrow's portion is packed before you sit down."),
  move("Roasted chickpea snack", "Toss chickpeas with oil and salt and roast them for a vegan snack you can keep in a jar.", "Snack jar", "The chickpeas are crisp and the jar is closed."),
  move("One fridge shelf", "Clear one shelf that will hold only this week's vegan meals. Put today's containers on it.", "Meal shelf", "That shelf has only dated meals."),
  move("Soup from leftovers", "Simmer leftover vegan vegetables with water and salt into a small soup. Do not buy a new vegetable for it.", "Small pot of soup", "The soup used food you already had."),
  move("Tonight's lunch pack", "Pack tomorrow's vegan lunch before you eat dinner, using food that is already cooked.", "Lunch bag", "The bag is closed and in the fridge."),
  move("A meal to drop", "Name one vegan meal you will not cook again this month and remove its ingredients from the next list.", "Dropped-meal note", "The next shopping list does not include that meal."),
  move("No extra shopping", "Cook only from what is already in the kitchen. If something is missing, skip that vegan recipe.", "Meal from the cupboard", "You did not go to the store today."),
  move("Double a dinner you liked", "Cook a double batch of the vegan dinner you would eat again. Freeze one batch.", "Fresh batch and frozen batch", "One batch is for this week and one is frozen."),
  move("Shared vegetable", "Pick one vegetable and plan three vegan dinners that use it so you buy one bag, not three.", "Three-dinner note", "The note names one vegetable and three meals."),
  move("Even portions", "Spoon one vegan meal into equal containers and eat one so you know the portion is enough.", "Portioned containers", "The containers hold about the same amount."),
  move("Next week's breakfasts", "Write next week's three vegan breakfasts before you write any other meal.", "Next breakfast card", "The card has three breakfasts and their pans."),
  move("Lunch you can eat cold", "Assemble one vegan lunch that is fine cold, for a day you cannot heat food.", "Cold lunch box", "The lunch needs no microwave."),
  move("Spice check", "Taste one vegan pot and add salt, acid, or heat until you would serve it to yourself again.", "Tasted pot", "You can say what you added."),
  move("Repeat the short list", "Rewrite the vegan shopping list from the meals you will cook next week, then stop.", "Next shopping list", "Every line on the list belongs to a named meal."),
];

const adhdMoves: DomainMove[] = [
  move("Seven-day due list", "Write every class assignment due in the next seven days for this ADHD college week. One line each: course, task, day.", "Due list", "Each line has a course and a day."),
  move("One card for the next deadline", "Put only the next due date on an index card and place it where you start homework.", "Deadline card", "The card names one course and one date."),
  move("Twenty-five minute reading", "Set a 25-minute timer and read only the next assigned section. Stop when the timer ends.", "Timer and page number", "You can say the page you reached."),
  move("Library start", "Go to a library desk or a quiet room and open the assignment before you check messages.", "Open assignment", "The file or book is open before your phone is."),
  move("Bag check", "Put charger, pen, water, and the deadline card in your bag the night before class.", "Packed bag", "Those four items are in the bag."),
  move("One class folder", "Make one folder for one course and put this week's notes in it. Leave the other courses alone.", "Single course folder", "The folder has only that course."),
  move("Start sentence", "Write the first sentence of the assignment. Do not outline the whole paper.", "First sentence", "A sentence exists in the document."),
  move("Body-double hour", "Ask a classmate or use a library table and work beside them for one hour on the same due list.", "Hour log", "You wrote the start and stop time."),
  move("Capture stray tasks", "Empty your head onto paper: every school task you are afraid of forgetting. Do not rank them yet.", "Capture page", "The page is a list, not a plan."),
  move("Pick three", "Circle three items from the capture page that are due soonest. Cross out the rest for today.", "Three circled tasks", "Only three items are circled."),
  move("Lecture questions", "Write two questions during one lecture. Ask one, or email it the same day.", "Two questions", "Both questions are written down."),
  move("Assignment name in the file", "Save the document with the course and the assignment name so you can find it tomorrow.", "Named file", "The file name includes the course."),
  move("Stop at the timer", "When the 25-minute timer ends, write one line about what is left, then stand up.", "Leftover line", "The line says what is unfinished."),
  move("Office hours question", "Write one specific question for office hours. Include the assignment name.", "Office-hours question", "The question names the assignment."),
  move("Reading page goal", "Choose a page number you can finish today. Stop at that page even if you want to continue.", "Page goal", "You stopped at the page you named."),
  move("Materials on the desk", "Put only the book, notes, and pen for one course on the desk. Move the other stacks away.", "Clear desk", "One course is on the desk."),
  move("Email the professor", "If a due date is unclear, send a two-sentence email that asks for the date. Do not apologize for having ADHD.", "Sent email", "The email asks one question."),
  move("Break food and water", "Drink water and eat something you already have before the next study block.", "Empty glass", "You ate and drank before the timer."),
  move("Submit the small piece", "Turn in the worksheet, quiz, or paragraph that is actually due today. Do not upgrade it.", "Submission receipt", "You can see that it was submitted."),
  move("Week calendar boxes", "Draw seven boxes and put one school task in each box. Leave a box empty if that day is full.", "Seven boxes", "No box has more than one task."),
  move("Notes from one lecture", "Copy the three headings from one lecture into your folder. Add one example under each.", "Three headings", "Each heading has an example."),
  move("Phone in another room", "Put your phone in a bag across the room for one 25-minute block.", "Phone across the room", "The block finished before you picked it up."),
  move("Restart ritual", "After a missed day, open the due list and do the smallest item that is still on time.", "Restart checkmark", "One on-time item is checked."),
  move("Cite as you go", "Add the source under the sentence you just wrote so you do not hunt for it later.", "Source under the sentence", "The sentence has a source."),
  move("Study partner text", "Text one classmate the time you will be in the library. Go even if they cannot.", "Sent text", "The text names a time and a place."),
  move("Print or download", "Download the reading or print the worksheet before the study block starts.", "File on the device", "You can open it without wifi if the reading is local."),
  move("Quiz yourself", "Close the notes and answer two questions out loud. Open the notes and fix one mistake.", "Two spoken answers", "You corrected one mistake."),
  move("Pack for tomorrow's class", "Set out the folder for tomorrow's first class before you leave the desk.", "Folder by the door", "The folder matches tomorrow's course."),
  move("One reward after", "After the block, do one short thing you like. Then stop working for the night.", "End time", "You wrote the time you stopped."),
  move("Next three dues", "Rewrite the next three due dates on a fresh card for the coming week.", "Fresh due card", "The card has three dates."),
];

const realtyMoves: DomainMove[] = [
  move("Open-house names", "Write the name, phone, and property address for every person who signed in at the last open house.", "Sign-in list", "Each row has a name and an address."),
  move("One follow-up text", "Send one follow-up text that names the property address and asks what they want to see next. Promise no price outcome.", "Sent text", "The text names the address and makes no income claim."),
  move("Public facts packet", "Collect the public list price, beds, baths, and lot size for one listing. Do not draft a contract.", "Fact sheet", "The sheet uses figures you can point to on the listing."),
  move("Calendar the next showing", "Put the next showing on a calendar with the address and the drive time.", "Calendar entry", "The entry has an address and a time."),
  move("Questions buyers ask", "Write the five questions buyers asked this week and a one-sentence factual answer for each.", "Question list", "Each answer is a fact, not a prediction."),
  move("Photo check", "Look at the listing photos and note one room that needs a light on or a counter cleared before the next showing.", "Photo note", "The note names a room."),
  move("Neighborhood route", "Drive or walk the route from the listing to the nearest grocery store and write the minutes.", "Route note", "The note has a number of minutes."),
  move("Seller update", "Send the seller a three-line update: who came, what they asked, and the next appointment. No legal advice.", "Seller update", "The update has those three lines."),
  move("CRM row", "Add one new contact with source, address, and the date you will follow up.", "CRM row", "The follow-up date is filled in."),
  move("Lockbox test", "Check that you can open the lockbox before the showing, and text the seller if you cannot.", "Lockbox check", "You know whether it opened."),
  move("Comparable list", "List three nearby sold or active homes with their public prices. Do not tell the client what their home will sell for.", "Three-home list", "Each home has a public price."),
  move("Showing kit", "Pack cards, shoe covers, a flashlight, and the fact sheet.", "Showing bag", "Those four items are in the bag."),
  move("After-showing notes", "Within an hour of a showing, write what the buyer said about the kitchen and the street.", "Showing notes", "The notes quote a room and the street."),
  move("Unanswered leads", "Find every lead with no contact in seven days and send one factual follow-up.", "Follow-up batch", "Each message names a property."),
  move("Open-house signs", "Write where you will put signs and what time you will pick them up.", "Sign plan", "The plan has places and a pickup time."),
  move("Disclosure folder", "Confirm the seller's disclosure packet is in the house. Do not fill it out for them.", "Disclosure check", "You know whether the packet is present."),
  move("Buyer must-haves", "Ask one buyer for three must-haves and write them in their words.", "Must-have list", "The list uses the buyer's words."),
  move("Schedule buffer", "Leave 30 minutes between two showings and write the buffer on the calendar.", "Buffered calendar", "The gap is visible."),
  move("Price-change log", "If a list price changed, write the old public price, the new public price, and the date.", "Price log", "Both prices and the date are written."),
  move("Thank-you note", "Send one thank-you that names the property and offers the fact sheet. Do not claim a sale.", "Thank-you", "The note names the property."),
  move("Farm street", "Pick one street and note ten houses you could introduce yourself to. Do not promise results.", "Street list", "Ten addresses are listed."),
  move("Weekly pipeline", "Sort contacts into met, showed, and follow-up due. Move nobody into a made-up sold column.", "Pipeline page", "Every name is in one of those three groups."),
  move("Lighting plan", "Turn on the lights you are allowed to use and open blinds before guests arrive.", "Lights on", "The main rooms are lit."),
  move("Feedback form", "Hand one buyer a card with three questions: layout, location, and whether they want another showing.", "Feedback card", "The card has those three questions."),
  move("Broker questions", "Write one process question for your broker. Do not guess at contract language.", "Broker question", "The question is about process, not a clause you invented."),
  move("Ad copy facts", "Rewrite one listing blurb so every sentence is a fact a buyer can verify.", "Fact blurb", "You removed unsupported adjectives."),
  move("Key return", "Return keys or lock the box and text the seller that the house is secure.", "Secure-house text", "The seller has the text."),
  move("Next open house", "Pick the date for the next open house and put the setup time 45 minutes earlier.", "Open-house date", "Setup time is on the calendar."),
  move("Contact cleanup", "Delete or archive contacts who asked you to stop. Keep a note of the request.", "Clean contact list", "The stop request is recorded."),
  move("Week review", "Count showings, follow-ups sent, and conversations. Do not estimate income.", "Count sheet", "The sheet has three counts and no dollar promise."),
];

const petMoves: DomainMove[] = [
  move("Opening food count", "Count the bags of the best-selling pet food before the shop opens and write the number.", "Opening count", "The count is written before the door unlocks."),
  move("Water bowls", "Empty, wash, and refill the water bowls in the shop or adoption area.", "Clean bowls", "Every bowl has fresh water."),
  move("Sick animal call", "If an animal looks ill, call a veterinarian. Do not diagnose or sell a treatment.", "Vet call note", "The note has the time you called."),
  move("Price tags", "Check ten shelf tags against the current price list and fix any mismatch.", "Corrected tags", "The ten tags match the list."),
  move("Litter and bedding", "Replace soiled bedding and scoop litter. Wash your hands before you handle food.", "Clean enclosure", "The enclosure has fresh bedding."),
  move("Delivery check", "Match today's delivery to the invoice. Note any missing pet-food case.", "Invoice note", "Shortages are written on the invoice."),
  move("Expired stock", "Pull pet food or treats past the date and put them in the discard bin. Do not discount them.", "Discard bin", "Dated-out items are off the shelf."),
  move("Adoption hours", "Write today's adoption or visiting hours on the door sign.", "Door sign", "The sign matches today's hours."),
  move("Staff handoff", "Tell the next person which animals were fed and which cages still need a clean.", "Handoff note", "The note names cages, not guesses."),
  move("Customer food question", "When a customer asks what to feed a pet, read the bag's feeding table. Refer medical diets to a vet.", "Bag table", "You used the printed table."),
  move("Floor walk", "Walk the aisles for spills, open bags, and blocked exits. Clean one hazard.", "Hazard note", "One hazard is gone."),
  move("Reorder point", "If a staple food is down to two bags, add it to the order list.", "Order list", "The item and the count are on the list."),
  move("Temperature", "Check the thermostat in the animal area and write the reading.", "Temperature log", "The log has a number and a time."),
  move("Label bulk bins", "Confirm bulk bins are labeled with the product name. Fix any unlabeled scoop.", "Labeled bins", "Every open bin has a name."),
  move("Return policy", "Read the shop's return rule once and use those words if a customer asks.", "Policy card", "You can repeat the rule without inventing one."),
  move("Close the register", "Count the drawer at close and write the total. Bag the deposit if that is your job.", "Drawer total", "The total is written."),
  move("Night lock", "Lock doors, turn off the open sign, and confirm animals have water for the night.", "Closing check", "Doors are locked and bowls are full."),
  move("New arrival", "Unpack one animal shipment using the supplier's checklist. Quarantine if the sheet says to.", "Arrival checklist", "The supplier steps are checked off."),
  move("Toy safety", "Remove chewed or broken toys from the sales floor.", "Broken-toy bin", "Broken pieces are off the floor."),
  move("Staff break", "Schedule one person to stay with the animals during a delivery so the floor is not empty.", "Floor coverage", "A name is assigned."),
  move("Recall notice", "Look up one current pet-food recall from the supplier and pull a matching lot if you have it.", "Recall check", "You wrote the lot or 'none on hand'."),
  move("Signage", "Put a 'wash hands' note by the animal area.", "Hand-wash note", "The note is posted."),
  move("Special order", "Write a customer's special order with the product, the phone number, and the date to call them.", "Special-order slip", "All three fields are filled."),
  move("Shelf front", "Pull the remaining bags to the front of one shelf so the count is visible.", "Faced shelf", "You can see the count without moving bags."),
  move("Cleaning chemical", "Store cleaners away from pet food. Wipe the prep table before food touches it.", "Separated chemicals", "Cleaners are not beside food."),
  move("Adoption profile", "Update one animal's cage card with age and sex from the shelter sheet, not from memory.", "Cage card", "The card matches the sheet."),
  move("Vendor pickup", "Set the time the food vendor will arrive and clear the back door.", "Vendor time", "The time is on the board."),
  move("Training class list", "Write the names signed up for the next class and the room you will use.", "Class list", "Names and a room are written."),
  move("Lost-pet call", "If someone calls about a lost pet, write the description and the number. Do not promise you have the animal.", "Lost-pet note", "Description and number are on the note."),
  move("Tomorrow's open", "List the first three tasks for tomorrow's open: count, water, and one order.", "Tomorrow card", "The card has those three tasks."),
];

const hackerMoves: DomainMove[] = [
  move("One user problem", "Write the user problem in one sentence a stranger could repeat. Name the person and the task.", "Problem sentence", "A stranger can read it without you explaining."),
  move("Smallest slice", "Ship one slice a user can click today. Cut every extra screen.", "Live slice", "Someone besides you can open it."),
  move("One user conversation", "Talk to one real user for fifteen minutes. Write their words, not your pitch.", "User notes", "The notes contain a quote."),
  move("Support reply", "Answer one support message with the step you want them to try next.", "Sent reply", "The reply has a next step."),
  move("Setup notes", "Write the exact clicks a new user needs to reach the first result.", "Setup steps", "You followed the steps on a clean session."),
  move("Delete a feature", "Remove one control nobody used this week.", "Shorter screen", "The control is gone."),
  move("Error text", "Replace one error with a sentence that says what the user should do next.", "New error text", "The sentence names an action."),
  move("Time to first result", "Time how long a new user takes to finish the main task. Write the minutes.", "Timing note", "The note has a number of minutes."),
  move("Bug that blocks the task", "Fix or clearly fence the bug that stops the main task. Ignore cosmetic bugs today.", "Fixed path", "The main task completes."),
  move("Changelog line", "Write one line that says what changed and who it helps.", "Changelog line", "The line names a person and a change."),
  move("Empty state", "Put one sentence and one button on the empty screen so a new user knows the next click.", "Empty state", "The screen has a sentence and a button."),
  move("Sample data", "Load sample data that shows the product doing the real task, not lorem ipsum.", "Sample record", "The sample is a believable task."),
  move("Pricing page facts", "List what the user gets. Do not promise revenue or growth.", "Offer list", "Every line is a feature the product does today."),
  move("Onboarding email", "Send yourself the first email and delete any sentence that is not a step.", "Edited email", "The email is only steps."),
  move("Log the failure", "When the task fails, save the error and the step number.", "Failure note", "You can reproduce the step."),
  move("Keyboard path", "Complete the main task with the keyboard or the obvious buttons only.", "Path check", "You did not need a hidden menu."),
  move("Name the user", "Replace 'users' in one headline with the specific person, such as a shop owner or a student.", "Specific headline", "The headline names a person."),
  move("Cut the signup", "Let the person see the result before you ask for an account, if the product can do that.", "Result before signup", "The result is visible first, or you wrote why it cannot be."),
  move("Status page", "Write where the product is up and how you will know if it is down.", "Status note", "The note says how you check."),
  move("One metric", "Pick one count you will look at tomorrow, such as tasks completed. Ignore vanity charts.", "Metric line", "The line names one count."),
  move("Help sentence", "Add one help sentence beside the control people misread.", "Help sentence", "The sentence sits next to that control."),
  move("Export", "Make sure the person can take their data out in a file you can open.", "Exported file", "The file opens."),
  move("Mobile check", "Run the main task on a phone-sized window and fix the one overlap that blocks it.", "Phone pass", "The task finishes on a narrow window."),
  move("Thank a user", "Reply to one user with what you changed because of their words.", "Thank-you reply", "The reply names the change."),
  move("Stop a side project", "Pause one idea that is not the main task. Write it on a later list.", "Later list", "The idea is not in today's build."),
  move("README steps", "Put the run steps at the top of the README and follow them on a second machine or folder.", "README steps", "A second run worked."),
  move("Default that fits", "Change one default so the common case does not need a settings visit.", "New default", "The common case works without settings."),
  move("Security basic", "Confirm secrets are not in the client and the repo. Rotate one if you found it.", "Secret check", "No key is hard-coded in the client."),
  move("Tomorrow's slice", "Write the next slice in one sentence the same user would notice.", "Next slice", "The sentence describes something visible."),
  move("Ship note", "Post what shipped today and what you will not build this week.", "Ship note", "Both the change and the cut are written."),
];

function petTest(niche: string): boolean {
  return /pet shop|pet store|dog shop|cat shop/.test(niche);
}

export const DOMAIN_SEEDS: DomainSeed[] = [
  {
    id: "vegan-meal-prep",
    test: (niche) => /vegan/.test(niche) && /meal|prep|cook|food/.test(niche),
    situation: "Weeknight cooking with a small kitchen and a limited grocery run.",
    constraint: "Shop once from a short list and cook food you already know how to make.",
    outcome: "A fridge of dated vegan meals for the next few days.",
    materials: ["pans you already own", "containers with lids", "tape and a marker", "a short shopping list"],
    boundary: "This is ordinary cooking, not a medical diet or a nutrition prescription.",
    groups: ["Shop", "Cook", "Pack", "Store", "Repeat"],
    moves: veganMoves,
  },
  {
    id: "adhd-college",
    test: (niche) => /adhd/.test(niche) && /college|student|class|study/.test(niche),
    situation: "A college week with several due dates and a short attention span.",
    constraint: "Work in 25-minute blocks and keep only the next deadline in view.",
    outcome: "The next assignment is started, saved, and the due date is written down.",
    materials: ["index card", "timer", "one course folder", "the assignment page"],
    boundary: "This is a study setup, not medical treatment or medication advice.",
    groups: ["Capture", "Start", "Study", "Submit", "Reset"],
    moves: adhdMoves,
  },
  {
    id: "real-estate",
    test: (niche) => /real estate|realtor|listing agent/.test(niche),
    situation: "The week after an open house, with leads to follow up and showings to prepare.",
    constraint: "Use public facts and your own notes. Do not invent prices or contract terms.",
    outcome: "Every recent lead has a follow-up and the next showing is on the calendar.",
    materials: ["sign-in sheet", "calendar", "fact sheet", "phone"],
    boundary: "This is follow-up and showing prep, not legal advice, and it promises no income.",
    groups: ["Leads", "Showings", "Facts", "Follow-up", "Review"],
    moves: realtyMoves,
  },
  {
    id: "pet-shop",
    test: petTest,
    situation: "Opening and closing a small pet shop with animals, food, and customers.",
    constraint: "Follow the bag, the invoice, and the vet. Do not invent medical advice.",
    outcome: "The shop opens with counted food, fresh water, and a written handoff.",
    materials: ["price list", "invoice", "thermometer", "order list"],
    boundary: "Sick animals go to a veterinarian. This pack does not diagnose pets.",
    groups: ["Open", "Animals", "Stock", "Customers", "Close"],
    moves: petMoves,
  },
  {
    id: "indie-hacker",
    test: (niche) => /indie hacker|indiehack|self-taught/.test(niche),
    situation: "Building a small product alone and needing one user-visible result this week.",
    constraint: "Ship a slice a real person can use. Do not add a second product.",
    outcome: "One user can finish the main task, and you have their words written down.",
    materials: ["the live screen", "a notes file", "one user to talk to"],
    boundary: "This is product work, not a promise of revenue or growth.",
    groups: ["Problem", "Build", "Talk", "Fix", "Ship"],
    moves: hackerMoves,
  },
];

export function matchDomain(niche: string): DomainSeed | null {
  const value = niche.toLowerCase();
  return DOMAIN_SEEDS.find((seed) => seed.test(value)) ?? null;
}

export function starterMoves(niche: string): DomainMove[] {
  const steps = [
    "Write one sentence that says what done looks like",
    "List three tools you already own",
    "Clear a space and put those tools where you can reach them",
    "Do the smallest real repetition once",
    "Write down what changed after that repetition",
    "Remove one step you did not need",
    "Repeat the useful step at the same time tomorrow",
    "Ask one person who lives this niche what they do first",
    "Save the result in a folder you can find tomorrow",
    "Name the constraint that stopped you today",
    "Prepare only the materials for the next repetition",
    "Time the repetition and write the minutes",
    "Fix one mistake you can see in the result",
    "Do the repetition without buying anything new",
    "Write the next action on a card and leave it out",
    "Compare today's result with yesterday's result",
    "Drop one habit that did not change the result",
    "Teach the step to someone in one minute",
    "Check the safety or quality boundary before you continue",
    "Pack the materials away so setup is faster tomorrow",
    "Write what you will not do this week",
    "Complete two repetitions back to back",
    "Record one piece of evidence a stranger could check",
    "Adjust one detail and keep everything else the same",
    "Review the last three results and keep the best version",
    "Schedule the next session before you stop",
    "Restate the outcome in the words of the person you serve",
    "Confirm the materials list still matches the work",
    "Do a final repetition and date the artifact",
    "Write next week's first action and the evidence you will accept",
  ];
  return steps.map((step, index) =>
    move(
      `Step ${index + 1} for ${niche}`,
      `${step} for ${niche}. Keep the work ordinary and finish it in one sitting.`,
      `Dated note ${index + 1} for ${niche}`,
      `A stranger can see the note for ${niche} and tell what you finished.`,
    ),
  );
}
