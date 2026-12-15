var e=`---
title: "Choosing a grade"
summary: "Kindergarten to Grade 5 explained: how a birth year suggests a level, why you can always pick another one, and how each level follows the syllabus."
lang: en
slug: choosing-a-grade
category: start
order: 2
---
## The levels on the site

Mathematics is split into levels that follow the school years. The first level, Kindergarten, is for ages 4 to 6 and covers the pre-school and kindergarten years together: playing with numbers up to 10, shapes, sizes and patterns. Then come Grades 1 to 5, each covering roughly one school year, up to ages 10 to 11. A Grade 6 level also exists as an optional bridge towards middle school. It does not hold anyone back.

Each level has its own short description of what it covers. Grade 1, for example, is about counting and adding within 20 and reading the clock, while Grade 3 brings multiplication, division and first fractions.

## How the birth year is used

When you add a child, you can enter a year of birth. The site uses it to suggest a grade. The school year is taken to begin on 1 September, and a child is placed in Grade 1 in the school year in which they turn six. Younger children are placed at the pre-school level, which appears as Kindergarten, and older ones stop at Grade 5.

The year must be a real year, not in the future and not more than 20 years back. Because the grade is calculated from the year, it moves up on its own as the child grows older. You never have to update it by hand.

The birth year is optional. Without it, the profile shows "No grade set". Everything stays open; you simply choose the level yourself. You can add the year at any time in the Parent Area, where the progress overview also uses it to show what is expected at that age.

## You can always choose a different level

The suggested grade is only a starting point. Children do not all progress at the same speed, and a level that is too easy or too hard is a poor fit whatever the calendar says. Use the previous and next grade buttons on the syllabus page to move around. During an activity you can also ask for an easier or a harder level of the same topic when one exists.

## Matching the syllabus

Every skill belongs to a topic and a level, so the Syllabus tab reads like a checklist for the school year. It shows how many skills are passed out of the total, and you can filter to see only those passed or not yet passed. For a child who is ahead, look at the next level. For a child who is finding things hard, go back one level and rebuild confidence there, which is not a step backwards.

**Related:** [Getting started in five minutes](/en/docs/first-steps) · [Reading your child's progress](/en/docs/reading-progress)
`,t=`---
title: "Encrypted backup to your GitHub account"
summary: "An optional way to keep an encrypted copy of your children's progress in your own GitHub account, and to restore it on a new device. What you need, and what to keep safe."
lang: en
slug: encrypted-backup
category: family
order: 7
---
## What it does

The Parent Area has a Backup page. It encrypts all your children's profiles and results in your browser, then stores the encrypted text as a private gist in your own GitHub account. We never receive it. It is optional: nothing is sent unless you press the button.

## Create a token

You need a free GitHub account. In GitHub, open Settings, then Developer settings, then Personal access tokens, then Tokens (classic), and generate a new classic token.

- Tick **only** the \`gist\` scope. Nothing else is needed.
- Choose a short expiry, for example 30 days. You can make a new token whenever you back up.
- Copy the token once and paste it into the Backup page. The site keeps it in memory only, so it is forgotten when you close the page.

## Choose a passphrase

The passphrase is what encrypts your data. Pick one that is long and that you will remember. **If you lose it, the backup cannot be recovered**, by you or by us. Write it down somewhere safe.

## Back up

Enter the token and the passphrase twice, then press the backup button. Backing up again updates the same gist.

Be aware that GitHub keeps the earlier revisions of a gist. An older revision stays encrypted with the passphrase you used at that time, so changing your passphrase does not re-protect old copies. You can delete the gist from your GitHub account if you want it gone.

## Restore on a new device

Open the Backup page on the new device, paste a token with the \`gist\` scope, enter your passphrase and press restore. Your children's profiles and results come back. If a profile already exists there, the site asks what to do before changing anything.

## What is and is not protected

The contents (nicknames, results) are unreadable without the passphrase. GitHub can still see that a gist exists, when it changed and roughly how large it is.

**Related:** [Saving and moving progress](/en/docs/saving-and-moving-progress) · [Privacy at home](/en/docs/privacy-at-home)
`,n=`---
title: "Getting started in five minutes"
summary: "Add your child with just a first name, pick a subject and a level, and play a first activity. No account, no password and no email address needed."
lang: en
slug: first-steps
category: start
order: 1
---
## Add your child

Open the home page and look for the card called "Add your first child". Type your child's first name or a nickname and, if you like, their year of birth (for example 2019). Then press "Add child".

There is nothing to sign up for. No email address and no password are asked for, and the name does not have to be real: a nickname works just as well. You can add as many children as you like, for instance several siblings or a whole class.

The year of birth is optional. If you give it, the site works out a suitable grade for you. If you leave it out, the profile simply shows "No grade set" and you can still choose any level yourself. You can add the year later from the Parent Area.

## Choose a subject

Once a child is added, the home page lists the subjects. Mathematics is the one available to practise today, and the other subjects are marked as coming soon. Press "Start practising" on Mathematics.

Each child can also pick a small picture of their own: tap the round avatar next to their name and choose one. It helps young children recognise their own profile on a shared device.

## Pick a level, a topic and an activity

Mathematics is organised the way a school year is. First you choose a level, from Kindergarten up to Grade 5, with an optional Grade 6 for those who want to look ahead. Inside a level you find topics such as number sense, operations, time or shapes. Each topic holds several skills, and each skill has one or more activities.

For a first try, the simplest path is to follow the level suggested for your child's age and pick any skill that looks fun. Short games with instant feedback work better than one long first session, so stop whenever your child has had enough. The "Activity" and "Syllabus" tabs show the same material in two ways: playable tiles, or a map of what the level covers.

## Come back later

Your child's profile and results stay on your device, in your browser, so the next visit starts where the last one stopped. To change who is playing, press "Who's learning?" at the top of the page and pick another child. The Parent Area, found in the menu, shows progress and lets you save a copy of it.

Because everything is kept in the browser, it is worth reading how to save and move progress before you rely on it for a long time.

**Related:** [Choosing a grade](/en/docs/choosing-a-grade) · [How activities work](/en/docs/how-activities-work)
`,r=`---
title: "How activities work"
summary: "Topics hold skills and skills hold short playful activities. See what your child will meet, how answers are checked and what happens after a mistake."
lang: en
slug: how-activities-work
category: practise
order: 3
---
## Topics, skills and activities

The site is built in three layers. A topic is a broad area, such as number sense, time, money or shapes and angles. A topic contains skills, which are specific things a child should be able to do, for example counting to 30. Each skill has one or more activities, which are the games and exercises your child actually plays.

Activities are meant to be played, not only answered. Depending on the skill, a child may drag cards into order, set the hands of a clock, count objects in a picture or pick the right answer from a few choices. Some skills offer several different activities, plus a "Random" choice that picks one for you.

## A session, step by step

An activity is a short session of several questions. At the top, the child sees their place ("Question 2 of ...") and a bar that fills as they go. A countdown shows how much time is left on the current question, which is 30 seconds.

The child answers either by typing a number and pressing Submit, or by choosing and placing things on the screen. The answer is checked straight away. A correct answer shows "Correct!". A wrong answer shows the right answer, so the child learns from it, and some activities add a short explanation for the specific mistake.

If time runs out, the question counts as missed and the right answer is shown. The site then asks "Are you still here?", and the child presses "I'm here!" to carry on. This stops a session from running on if a child has wandered off.

## The end of a session

When the last question is done, the child sees how many stars they earned out of the total. Then they get one clear next step, with a few options: next activity, next skill, a harder level, another topic, play again or back to the list.

## What parents can do

You do not need to sit beside your child, but sitting nearby for the first session helps younger ones. Praise effort rather than stars, and let them repeat an activity as often as they like. Results are saved on your device and feed the progress views in the Parent Area. A skill is marked Passed once the combined results of its activities reach the pass mark, and Not yet until then.

The countdown can feel fast for a beginner. If your child is rushing, a calm "take your time, it is only a game" works wonders. A missed question is simply a chance to see the answer and try the next one.

**Related:** [Reading your child's progress](/en/docs/reading-progress) · [Choosing a grade](/en/docs/choosing-a-grade)
`,i=`---
title: "Switching between English and French"
summary: "The whole site works in English and in French. See where the language button is, what changes when you press it, and why your child's progress does not."
lang: en
slug: language-settings
category: family
order: 7
---
## Two languages, one site

learnCoreSkills is available in English and in French. This is more than a translated menu: the names and descriptions of topics, skills and activities, the messages your child sees during a game and the help pages you are reading now all exist in both languages. It is handy for families who speak both, for children in a French-immersion class, or for a child who is practising in the language they study in at school.

## How to switch

Look at the top bar of any page. Next to the "Who's learning?" button there is a small flag with the name of the language currently in use. Press it. You are taken to the home page, where a card called "Switch language" appears with the two choices, English and French. Pick one, and the site changes straight away.

The language is also part of the page address, which begins with /en for English or /fr for French. If you share a link with a friend or a teacher, they see the page in the same language as you do. Changing the language in the address bar works too.

## What changes

- The menu, buttons, headings and messages.
- The names and descriptions of topics, skills and activities.
- The feedback messages during a game, such as "Correct!" or the sentence that shows the right answer after a mistake.
- The mental-maths sheet, the Parent Area, these help pages and the legal pages.

The rest stays the same. The mathematics are the same, the levels are the same, and the scoring is the same.

## What does not change

Your child's profile and progress are not tied to a language. If you play a skill in English on Monday and in French on Tuesday, the result is counted under the same child and the same skill. This also means you can use one language for yourself in the Parent Area and the other for your child during games, simply by switching before you hand over the device.

## Remembering your choice

Your language choice is remembered in your browser, so that the next time you open the site by its plain address, it opens in the language you used last. As with the profiles, that memory is stored on your device only. If you clear your browser data, the site returns to its default language and you can choose again in a couple of seconds.

**Related:** [Getting started in five minutes](/en/docs/first-steps) · [Using it in class](/en/docs/using-in-class)
`,a=`---\r
title: "The printable mental-maths sheet"\r
summary: "A fresh sheet of 100 mental-maths questions, with answers on a separate page, ready to print for the kitchen table, homework or a quick classroom warm-up."\r
lang: en\r
slug: printable-mental-maths\r
category: practise\r
order: 4\r
---\r
## What you get\r
\r
The mental-maths page produces a printable sheet of 100 exercises. They mix addition, subtraction, multiplication and division, and each one is written out as a short calculation with a blank to fill in, such as "12 + 7 = _______".\r
\r
At the top of the sheet there is room to write the date, the start time, the end time and a score out of 100. These blanks make it easy to time a child and to see over several days whether they are getting quicker or more accurate. After the exercises comes a separate answers page, so a parent or teacher can mark the sheet quickly.\r
\r
The sheet does not need a child profile, and nothing you do on it is saved. It is simply a page to print.\r
\r
## How to open it\r
\r
Open the menu at the top of the site and choose "Mental math sheet". The page shows the sheet straight away, with two buttons above it: "Print" and "New sheet". A "Grade" drop-down picks the level (K to 6).\r
\r
## Printing it\r
\r
Press "Print". Your browser opens its normal print window, where you can pick a printer, or choose to save the sheet as a PDF if you prefer to keep a copy. Check the preview before printing. The exercises and the answers are separate sections, so you can print only the first page for the child and keep the answers for yourself.\r
\r
## One sheet a day, or a new one when you want\r
\r
The same sheet is shown all day, which is handy if everyone in the family or the class should work on the same one. When the date changes, you get a different sheet. If you want another sheet right now, press "New sheet" and a fresh set of exercises appears. That way you can print one for practice and another for a quick check later.\r
\r
## Ideas for using it\r
\r
- Set a friendly target time and let the child note the start and end times themselves.\r
- Ask them to do the easy ones first, then return to the harder ones.\r
- Mark the sheet together using the answers page, and talk about the ones that were tricky.\r
- Use it as a calm five-minute start to a lesson or homework session.\r
\r
The sheet is a complement to the on-screen activities, not a replacement. It trains quick recall, while the activities build understanding. A mix of both works well.\r
\r
**Related:** [How activities work](/en/docs/how-activities-work) · [Using it in class](/en/docs/using-in-class)\r
\r
**Learn the tricks first:** the [Math tips](/mathematics/math-tips) lessons (82 techniques and 21 reviews, 103 lessons in all) teach the shortcuts that make these sheets faster.\r

**Practise or print each trick:** every Math tips lesson also has a Practise button (a free timed run of 10, 20 or 30 questions) and a Print button (a 100-question worksheet with an answers page, ready to save as PDF). Review lessons print a mix of the earlier tricks.
`,o=`---
title: "Privacy at home"
summary: "No accounts, no emails from children, and results that stay on your device. A plain summary of who sees what, including the ads parents may notice."
lang: en
slug: privacy-at-home
category: privacy
order: 8
---
## What stays on your device

Children do not create accounts. There is no sign-up, no password and no email address collected from a child. When you add a child, the site stores only a nickname, an optional picture, a birth year or grade, and the practice results. All of it is saved in your own browser, on your own device. We do not receive it, we cannot read it and we do not keep a copy on a server.

The flip side is that clearing your browser data removes it. The Parent Area lets you export a child's progress to a file and import it again, and that file goes only where you choose to save it.

## What other companies receive

Some parts of the site are provided by other companies, and they may use cookies or similar identifiers, or receive technical details such as your IP address and browser type.

- **Hosting.** The site is served by GitHub Pages, which receives ordinary web-server information, such as your IP address, when your browser asks for a page.
- **Fonts.** The typefaces are hosted on our own servers. No request is made to Google Fonts.
- **Analytics.** Google Tag Manager measures how adult-facing pages are used: the home page before a child is selected, the Parent Area, the help pages, the articles and the information pages. It is never loaded once a child is selected, on the skill and activity lists, or inside an activity. In the European Economic Area, the United Kingdom and Switzerland, it stores nothing until you agree.
- **Advertising.** Some parent-facing pages show an ad from Google AdSense: below articles, on the skill and activity lists that parents browse, and on the home page before a child is selected. Ads never appear inside an activity, during practice, in the progress report or on any screen a child uses to practise.

## How the ads are handled

Because the site is meant for children, we ask Google to treat every ad request as coming from a child-directed service. In practice the ads are contextual and not personalised: they relate to the page, not to a profile of you, and no interest-based advertising or remarketing is used. Google may still use cookies or identifiers to measure, to prevent fraud and to limit how often an ad is shown.

In the European Economic Area, the United Kingdom and Switzerland, a consent message appears the first time you open a page that can show an ad or is measured. You can reopen it at any time with the "Privacy choices" link in the footer of pages where it is available. You can also block or delete cookies in your browser settings, and the practice activities work without them.

## What to do as a parent

Use a nickname rather than a full name if you prefer, since the name is only used to tell profiles apart. Export a backup file only to places you trust, because it holds your child's profile and results. If you write to us by email, we use your message only to answer you.

This page is a friendly summary. The full details, including your choices and how to contact us, are on the [Privacy page](/en/privacy), and that page is the reference if anything differs.

**Related:** [Saving and moving progress](/en/docs/saving-and-moving-progress) · [When something does not work](/en/docs/troubleshooting)
`,s=`---
title: "Reading your child's progress"
summary: "The Parent Area turns practice into charts and lists. Learn what Passed and Not yet really mean, and how to read the results without turning them into pressure."
lang: en
slug: reading-progress
category: family
order: 5
---
## Where to look

Open "Parent Area" from the menu. It shows the progress of the child who is currently active, so pick the right child first with "Who's learning?" at the top of the page. If your child has no year of birth yet, you will see a short form to add it, which lets the charts show what is expected at their age.

You will find a skill map, a mathematics chart, a report with "Doing well" and "Needs more practice" sections, and a table of skills. Nothing is made up: a skill that has not been played yet simply shows as not played yet.

## Passed and Not yet

Each skill has one or more activities. The skill's progress is the average of its activities, each counted according to its weight, and an activity that has not been started counts as 0%. This is why a skill can look low at first even if your child did well in the one activity they tried: the others have not been played.

A skill shows Passed once that average reaches the pass mark. Until then it shows Not yet. Notice the wording. It does not say failed, and it does not say never. It says not yet, which is a good way to talk about it at home too. If a topic says "Not enough attempts yet", there is simply too little practice to say anything useful.

## What "mastered" means here

When we say mastered, we mean a child has answered enough questions on a skill, correctly enough, to reach the pass mark. It is a snapshot of recent practice, not a verdict on ability and not a school grade. Practise a little more, and a Not yet can turn into a Passed.

The syllabus page for each level also shows how many skills are passed out of the total, and an information button next to each score explains how it was worked out.

## Reading it without pressure

- Look at the "Doing well" section first and say something specific about it.
- Treat "Needs more practice" as a list of next games, not a list of weaknesses.
- Compare your child with their own earlier results, never with a sibling or a classmate.
- Don't check every day. Once a week is plenty.
- Remember that stars and percentages come from short games. A tired child plays worse than a rested one.

The results exist to help you choose what to practise next. If they make a child anxious, put them away for a while and play something just for fun.

**Related:** [How activities work](/en/docs/how-activities-work) · [Saving and moving progress](/en/docs/saving-and-moving-progress)
`,c=`---
title: "Saving and moving progress"
summary: "Your child's progress lives in your browser, not on our servers. Export a backup file in one click, restore it on another device, and know what clearing data erases."
lang: en
slug: saving-and-moving-progress
category: family
order: 6
---
## Where progress is kept

There are no accounts on learnCoreSkills. When you add a child and they practise, the profile and the results are saved in your own browser, on the device you are using. We do not receive them and we do not keep a copy on a server. That is good for privacy, but it means the progress belongs to that browser on that device, and it does not follow your child to a tablet, a school computer or a different browser by itself.

## Saving a copy: export

Open the Parent Area from the menu and make sure the right child is active. Press "Export this child's data". Your browser downloads a file named after the child. It contains the profile and the practice results, and it goes only where you choose to keep it, for example your downloads folder, a memory stick or your own cloud storage.

Make a habit of exporting now and then, especially after a good run of practice or before changing devices. It takes a few seconds.

## Moving to another device: import

On the other device, open the Parent Area and press "Import a child's data". This works even if no child exists there yet. Choose the file you exported earlier. The profile and the results appear, and your child can carry on where they stopped.

If a profile with the same name already exists on that device, the site asks what you want to do. You can import the file as a new profile, replace the data of the existing profile, or cancel. Pick "new profile" if you are not sure, since it never overwrites anything.

If the file cannot be used, the site tells you, for example when it is not a genuine export or when it comes from a newer version of the site. In that case nothing is added.

## What is lost when browser data is cleared

Clearing your browser's site data or cookies, using a cleaning tool, resetting the browser, or a school computer that wipes itself at logout will remove the children's profiles and all their progress. The same applies to the "Delete this child" button, which asks for confirmation first because it cannot be undone. Without an export, there is no way for us to bring it back, since we never had a copy.

A private or incognito window behaves the same way, and the data is gone as soon as the window closes. Switching to a different browser or a different browser profile on the same computer also starts you from a blank page.

## A simple routine

Export once a month, or whenever your child has made visible progress. Keep the file somewhere you will find it. If you ever lose your data, import the latest file and you are back, only missing what happened since.

**Related:** [Encrypted backup to GitHub](/en/docs/encrypted-backup) · [When something does not work](/en/docs/troubleshooting) · [Privacy at home](/en/docs/privacy-at-home)
`,l=`---
title: "When something does not work"
summary: "Progress not saved, a page that will not load, or a message about storage? Quick checks that fix the usual causes, in the order worth trying."
lang: en
slug: troubleshooting
category: help
order: 10
---
## Progress is not being saved

The site shows a message, "Progress may not be saved on this device right now", when it cannot reach its storage in your browser. Take it seriously: results from that visit may be lost. The most common reasons are the following.

- You are in a private or incognito window, which forgets everything when it closes.
- The browser blocks site data or cookies, or is set to clear them whenever it closes.
- A privacy tool, a cleaning app or a school or work setting wipes browser data.

Open the site in a normal window, allow it to keep data, and try again. If your child's profile has disappeared, check that you are in the same browser and on the same device as before. Another browser, or another user account on the computer, has its own separate data. If you have an exported file, you can restore a profile from the Parent Area.

## A page does not load

Start with the simple things. Check your internet connection, then refresh the page. If one page fails, go back to the home page and navigate from there. If you opened an old bookmark or a link that was shared with you, try the home page, since an address may have changed. Trying another browser, or restarting the device, solves most remaining cases. Documentation and articles show a short "temporarily unavailable" message if they cannot be fetched, so wait a moment and try again.

## It loads slowly

The site loads its content over the internet, so a slow connection can mean a short wait, especially the first time you open something. Moving to a stronger Wi-Fi signal, closing other tabs and apps that are using the connection, and waiting a few seconds before pressing again all help.

## Using it offline

There is no offline mode. The site needs an internet connection to open, and we cannot promise that a session will keep working if the connection drops. If your connection is unreliable, open the activity while you are connected and stay on that screen. For travel, the printable mental-maths sheet is a good alternative: print or save it as a PDF beforehand.

## Still stuck

Try a different browser, make sure it is up to date, and try again. If something remains unexplained, the Contact page tells you how to write to us. Please tell us the device, the browser and what you saw on screen. Meanwhile, if your child's progress matters to you, export a backup file from the Parent Area first.

**Related:** [Saving and moving progress](/en/docs/saving-and-moving-progress) · [Privacy at home](/en/docs/privacy-at-home)
`,u=`---
title: "Using it in class"
summary: "Shared tablets, one profile per pupil, plans built from grade and skill, and printed sheets for quiet moments: how teachers can fit the site into a school day."
lang: en
slug: using-in-class
category: help
order: 9
---
## One profile per pupil

The site is free, with no accounts and no sign-up, so you can set it up in minutes. Give each pupil their own profile on the device they use: a first name or a nickname is enough, and a short nickname is kinder to anyone who might glance at the screen. Pupils can pick a small picture of their own, which helps younger ones find their profile quickly.

On a shared device, a pupil presses "Who's learning?" at the top of the page, then chooses their name. Results are then saved to that profile, so each child's progress stays separate from their neighbour's. Remind pupils to pick their own name before they start. The next child then simply selects theirs.

## Remember where the data lives

Profiles and results are stored in the browser of the device. A pupil who uses the classroom tablet on Monday and a library computer on Tuesday has two separate sets of progress, unless you move it with export and import from the Parent Area. If the school computers wipe their data at logout, or pupils work in private windows, nothing will be kept. Test this before the first lesson with one profile, and ask your IT contact to keep the site's data if it is cleared automatically.

## Plan by grade and skill

Mathematics follows the school years from Kindergarten to Grade 5, with an optional Grade 6. For a lesson, open the level that matches your class, then choose a topic and a skill that fits your plan. The Syllabus tab lists every skill with its status, and you can search or filter by passed and not yet. A pupil who is ahead can open the next level, and one who needs support can go back one.

Activities are short sessions with instant feedback, so they suit a ten-minute station, a warm-up or a plenary. Each skill can have several activities, so pupils on the same skill are not always seeing the same game. The Parent Area shows the progress of whichever pupil is active, and it works equally well for a teacher checking one child at a time.

## Printing

The mental-maths sheet gives you 100 exercises on one printable page, with an answers page for marking. Open it from the menu, press "Print" and choose a printer or save a PDF. The same sheet shows all day, so the whole class can work on it together, and "New sheet" gives you another one. The page also has blanks for the date, start time, end time and score, which suit timed practice.

## Language

Both English and French are available, which helps in immersion and bilingual classes. Switch with the flag at the top of the page. You can send a pupil a link in the language you want them to see.

**Related:** [Reading your child's progress](/en/docs/reading-progress) · [The printable mental-maths sheet](/en/docs/printable-mental-maths)
`,d=`---
title: "Choisir un niveau"
summary: "De la maternelle au niveau 5 : comment l'année de naissance suggère un niveau, pourquoi vous pouvez toujours en choisir un autre et comment suivre le programme."
lang: fr
slug: choosing-a-grade
category: start
order: 2
---
## Les niveaux du site

Les mathématiques sont divisées en niveaux qui suivent les années scolaires. Le premier niveau, la maternelle, s'adresse aux 4 à 6 ans et regroupe les années préscolaires et la maternelle : jouer avec les nombres jusqu'à 10, les formes, les tailles et les suites. Viennent ensuite les niveaux 1 à 5, qui couvrent chacun à peu près une année scolaire, jusqu'à 10-11 ans. Un niveau 6 existe aussi, comme passerelle facultative vers le collège ; il ne bloque personne.

Chaque niveau a sa courte description. Le niveau 1, par exemple, porte sur le fait de compter et d'additionner jusqu'à 20 et de lire l'heure, tandis que le niveau 3 apporte la multiplication, la division et les premières fractions.

## Comment l'année de naissance est utilisée

En ajoutant un enfant, vous pouvez indiquer son année de naissance. Le site s'en sert pour suggérer un niveau. L'année scolaire est supposée commencer le 1er septembre, et un enfant est placé en niveau 1 pendant l'année scolaire de ses six ans. Les plus jeunes sont placés au niveau préscolaire, qui apparaît comme la maternelle, et les plus âgés s'arrêtent au niveau 5.

L'année doit être une vraie année, pas dans le futur et pas plus de 20 ans en arrière. Comme le niveau est calculé à partir de l'année, il monte tout seul à mesure que l'enfant grandit : vous n'avez jamais à le mettre à jour.

L'année de naissance est facultative. Sans elle, le profil affiche « Aucun niveau défini » et tout reste accessible ; il suffit de choisir le niveau vous-même. Vous pouvez l'ajouter à tout moment dans l'espace parent, où la vue d'ensemble de la progression s'en sert aussi pour montrer ce qui est attendu à cet âge.

## Vous pouvez toujours changer de niveau

Le niveau suggéré n'est qu'un point de départ. Les enfants n'avancent pas tous au même rythme, et un niveau trop facile ou trop difficile convient mal, quoi qu'en dise le calendrier. Utilisez les boutons de niveau précédent et suivant sur la page du programme pour vous déplacer. Pendant une activité, vous pouvez aussi demander un niveau plus facile ou plus difficile du même thème lorsqu'il existe.

## Suivre le programme

Chaque compétence appartient à un thème et à un niveau ; l'onglet « Programme » se lit donc comme une liste de contrôle de l'année scolaire. Il indique combien de compétences sont réussies sur le total, et vous pouvez filtrer pour ne voir que les réussies ou celles qui ne le sont pas encore. Pour un enfant en avance, regardez le niveau suivant. Pour un enfant qui peine, revenez d'un niveau et reconstruisez la confiance : ce n'est pas un recul.

**Related:** [Démarrer en cinq minutes](/fr/docs/first-steps) · [Lire la progression de votre enfant](/fr/docs/reading-progress)
`,f=`---
title: "Sauvegarde chiffrée sur votre compte GitHub"
summary: "Une façon facultative de garder une copie chiffrée de la progression de vos enfants dans votre propre compte GitHub, et de la restaurer sur un nouvel appareil. Ce qu'il faut et ce qu'il faut garder en lieu sûr."
lang: fr
slug: encrypted-backup
category: family
order: 7
---
## À quoi ça sert

L'espace parent comporte une page Sauvegarde. Elle chiffre dans votre navigateur tous les profils et résultats de vos enfants, puis dépose le texte chiffré dans un gist privé de votre propre compte GitHub. Nous ne le recevons jamais. C'est facultatif : rien n'est envoyé tant que vous n'appuyez pas sur le bouton.

## Créer un jeton

Il vous faut un compte GitHub gratuit. Dans GitHub, ouvrez Settings, puis Developer settings, puis Personal access tokens, puis Tokens (classic), et générez un nouveau jeton classique.

- Cochez **uniquement** la portée \`gist\`. Rien d'autre n'est nécessaire.
- Choisissez une courte durée de validité, par exemple 30 jours. Vous pouvez créer un nouveau jeton à chaque sauvegarde.
- Copiez le jeton une seule fois et collez-le dans la page Sauvegarde. Le site ne le garde qu'en mémoire : il est oublié à la fermeture de la page.

## Choisir une phrase secrète

La phrase secrète chiffre vos données. Choisissez-en une longue dont vous vous souviendrez. **Si vous la perdez, la sauvegarde est irrécupérable**, pour vous comme pour nous. Notez-la en lieu sûr.

## Sauvegarder

Saisissez le jeton et la phrase secrète deux fois, puis appuyez sur le bouton de sauvegarde. Une nouvelle sauvegarde met à jour le même gist.

Sachez que GitHub conserve les anciennes révisions d'un gist. Une ancienne révision reste chiffrée avec la phrase secrète utilisée à ce moment-là : changer de phrase secrète ne protège donc pas à nouveau les anciennes copies. Vous pouvez supprimer le gist de votre compte GitHub si vous voulez l'effacer.

## Restaurer sur un nouvel appareil

Ouvrez la page Sauvegarde sur le nouvel appareil, collez un jeton avec la portée \`gist\`, saisissez votre phrase secrète et appuyez sur restaurer. Les profils et résultats de vos enfants reviennent. Si un profil existe déjà, le site demande quoi faire avant de rien modifier.

## Ce qui est protégé, ou non

Le contenu (surnoms, résultats) est illisible sans la phrase secrète. GitHub peut toutefois voir qu'un gist existe, quand il a changé et sa taille approximative.

**Related:** [Sauvegarder et transférer la progression](/fr/docs/saving-and-moving-progress) · [La vie privée à la maison](/fr/docs/privacy-at-home)
`,p=`---
title: "Démarrer en cinq minutes"
summary: "Ajoutez votre enfant avec un simple prénom, choisissez une matière et un niveau, puis lancez une première activité. Sans compte, sans mot de passe, sans courriel."
lang: fr
slug: first-steps
category: start
order: 1
---
## Ajouter votre enfant

Sur la page d'accueil, repérez la carte « Ajoutez votre premier enfant ». Saisissez le prénom ou le surnom de votre enfant et, si vous le souhaitez, son année de naissance (par exemple 2019). Appuyez ensuite sur « Ajouter l'enfant ».

Il n'y a rien à créer : ni inscription, ni adresse courriel, ni mot de passe. Le prénom n'a pas besoin d'être le vrai, un surnom fait très bien l'affaire. Vous pouvez ajouter autant d'enfants que vous voulez, par exemple tous les enfants de la maison ou toute une classe.

L'année de naissance est facultative. Si vous la donnez, le site en déduit un niveau adapté. Sinon, le profil affiche « Aucun niveau défini » et vous choisissez vous-même le niveau qui convient. Vous pourrez l'ajouter plus tard dans l'espace parent.

## Choisir une matière

Une fois l'enfant ajouté, la page d'accueil présente les matières. Les mathématiques sont la seule matière disponible pour l'instant ; les autres sont annoncées comme à venir. Appuyez sur « Commencer à s'entraîner » dans la carte des mathématiques.

Chaque enfant peut aussi choisir sa petite image : touchez la pastille ronde à côté de son prénom et sélectionnez-en une. C'est pratique pour que les plus jeunes retrouvent leur profil sur un appareil partagé.

## Choisir un niveau, un thème et une activité

Les mathématiques suivent le rythme d'une année scolaire. On choisit d'abord un niveau, de la maternelle au niveau 5, avec un niveau 6 facultatif pour ceux qui veulent prendre de l'avance. Dans chaque niveau, on trouve des thèmes comme le sens du nombre, les opérations, le temps ou les formes. Chaque thème regroupe plusieurs compétences, et chaque compétence propose une ou plusieurs activités.

Pour un premier essai, le plus simple est de suivre le niveau proposé pour l'âge de votre enfant et de choisir une compétence qui lui plaît. De courts jeux avec une réponse immédiate valent mieux qu'une longue première séance : arrêtez-vous dès que votre enfant en a assez. Les onglets « Activité » et « Programme » présentent la même matière de deux façons : des tuiles à jouer, ou une carte de ce que couvre le niveau.

## Revenir plus tard

Le profil de votre enfant et ses résultats restent sur votre appareil, dans votre navigateur ; la prochaine visite reprend donc là où la dernière s'est arrêtée. Pour changer d'enfant, appuyez sur « Qui apprend ? » en haut de la page et choisissez un autre profil. L'espace parent, accessible depuis le menu, montre la progression et permet d'en conserver une copie.

Comme tout est gardé dans le navigateur, il vaut la peine de lire comment sauvegarder et transférer la progression avant de compter dessus à long terme.

**Related:** [Choisir un niveau](/fr/docs/choosing-a-grade) · [Comment fonctionnent les activités](/fr/docs/how-activities-work)
`,m=`---
title: "Comment fonctionnent les activités"
summary: "Des thèmes, des compétences et de courtes activités ludiques : voyez ce que votre enfant va rencontrer, comment les réponses sont vérifiées et ce qui suit une erreur."
lang: fr
slug: how-activities-work
category: practise
order: 3
---
## Thèmes, compétences et activités

Le site s'organise en trois couches. Un thème est un grand domaine, comme le sens du nombre, le temps, l'argent ou les formes et les angles. Un thème contient des compétences, c'est-à-dire des choses précises qu'un enfant doit savoir faire, par exemple compter jusqu'à 30. Chaque compétence propose une ou plusieurs activités : ce sont les jeux et exercices auxquels votre enfant joue vraiment.

Les activités sont faites pour être jouées, pas seulement pour y répondre. Selon la compétence, l'enfant peut glisser des cartes pour les ranger dans l'ordre, placer les aiguilles d'une horloge, dénombrer des objets sur une image ou choisir la bonne réponse parmi quelques propositions. Certaines compétences offrent plusieurs activités, ainsi qu'un choix « Aléatoire » qui en sélectionne une pour vous.

## Une séance, pas à pas

Une activité est une courte séance de plusieurs questions. En haut de l'écran, l'enfant voit où il en est (« Question 2 sur ... ») et une barre qui se remplit au fil des questions. Un compte à rebours indique le temps qui reste pour la question en cours : 30 secondes.

L'enfant répond soit en saisissant un nombre et en appuyant sur « Valider », soit en choisissant et en plaçant des éléments à l'écran. La réponse est vérifiée tout de suite. Une bonne réponse affiche « Correct ! ». Une mauvaise réponse montre la bonne réponse, pour que l'enfant apprenne de son erreur, et certaines activités ajoutent une courte explication adaptée à l'erreur commise.

Si le temps est écoulé, la question compte comme manquée et la bonne réponse s'affiche. Le site demande alors « Es-tu toujours là ? », et l'enfant appuie sur « Je suis là ! » pour continuer. Cela évite qu'une séance se poursuive toute seule si l'enfant s'est éloigné.

## La fin d'une séance

Quand la dernière question est terminée, l'enfant voit combien d'étoiles il a gagnées sur le total. Il reçoit ensuite une suite claire, avec quelques choix : activité suivante, compétence suivante, niveau plus difficile, un autre thème, rejouer ou retour à la liste.

## Ce que les parents peuvent faire

Il n'est pas nécessaire de rester à côté de votre enfant, mais votre présence pendant la première séance rassure les plus jeunes. Félicitez l'effort plutôt que les étoiles, et laissez-le refaire une activité autant qu'il le souhaite. Les résultats sont enregistrés sur votre appareil et alimentent les vues de progression de l'espace parent. Une compétence est marquée comme réussie lorsque les résultats combinés de ses activités atteignent le seuil de réussite, et « pas encore » d'ici là.

Le compte à rebours peut sembler rapide à un débutant. Si votre enfant se précipite, un « prends ton temps, ce n'est qu'un jeu » dit calmement fait des merveilles. Une question manquée est simplement l'occasion de voir la réponse et de passer à la suivante.

**Related:** [Lire la progression de votre enfant](/fr/docs/reading-progress) · [Choisir un niveau](/fr/docs/choosing-a-grade)
`,h=`---
title: "Passer de l'anglais au français"
summary: "Tout le site existe en anglais et en français. Voyez où se trouve le bouton de langue, ce qui change et pourquoi la progression de votre enfant, elle, ne change pas."
lang: fr
slug: language-settings
category: family
order: 7
---
## Deux langues, un seul site

learnCoreSkills est offert en anglais et en français. Ce n'est pas qu'un menu traduit : les noms et les descriptions des thèmes, des compétences et des activités, les messages que votre enfant voit pendant un jeu et les pages d'aide que vous lisez en ce moment existent dans les deux langues. C'est pratique pour les familles bilingues, pour les enfants d'une classe d'immersion ou pour un enfant qui s'exerce dans la langue dans laquelle il étudie à l'école.

## Comment changer de langue

Regardez la barre du haut de n'importe quelle page. À côté du bouton « Qui apprend ? », un petit drapeau indique la langue utilisée. Appuyez dessus. Vous arrivez sur la page d'accueil, où une carte « Changer de langue » propose les deux choix, anglais et français. Choisissez-en un : le site change aussitôt.

La langue fait aussi partie de l'adresse de la page, qui commence par /en pour l'anglais ou par /fr pour le français. Si vous partagez un lien avec une amie ou un enseignant, la personne voit la page dans la même langue que vous. Modifier la langue dans la barre d'adresse fonctionne aussi.

## Ce qui change

- Le menu, les boutons, les titres et les messages.
- Les noms et les descriptions des thèmes, des compétences et des activités.
- Les messages de réaction pendant un jeu, comme « Correct ! » ou la phrase qui donne la bonne réponse après une erreur.
- La feuille de calcul mental, l'espace parent, ces pages d'aide et les pages juridiques.

Le reste ne bouge pas. Les mathématiques sont les mêmes, les niveaux sont les mêmes et le calcul des scores est le même.

## Ce qui ne change pas

Le profil et la progression de votre enfant ne sont pas liés à une langue. Si vous jouez une compétence en anglais le lundi et en français le mardi, le résultat est compté pour le même enfant et la même compétence. Vous pouvez donc aussi utiliser une langue pour vous dans l'espace parent et l'autre pour votre enfant pendant les jeux, en changeant simplement de langue avant de lui passer l'appareil.

## Mémoriser votre choix

Votre choix de langue est mémorisé dans votre navigateur : la prochaine fois que vous ouvrirez le site par son adresse simple, il s'affichera dans la dernière langue utilisée. Comme pour les profils, cette mémoire reste uniquement sur votre appareil. Si vous effacez les données du navigateur, le site revient à sa langue par défaut et vous pouvez choisir de nouveau en quelques secondes.

**Related:** [Démarrer en cinq minutes](/fr/docs/first-steps) · [Utiliser le site en classe](/fr/docs/using-in-class)
`,g=`---\r
title: "La feuille de calcul mental à imprimer"\r
summary: "Une nouvelle feuille de 100 calculs mentaux, avec les réponses sur une page à part, prête à imprimer pour la table de cuisine, les devoirs ou un échauffement en classe."\r
lang: fr\r
slug: printable-mental-maths\r
category: practise\r
order: 4\r
---\r
## Ce que vous obtenez\r
\r
La page de calcul mental produit une feuille imprimable de 100 exercices. Ils mélangent addition, soustraction, multiplication et division, et chacun est présenté comme un petit calcul avec un espace à remplir, comme « 12 + 7 = _______ ».\r
\r
En haut de la feuille, il y a de la place pour écrire la date, l'heure de début, l'heure de fin et un score sur 100. Ces espaces permettent de chronométrer facilement un enfant et de voir, au fil des jours, s'il devient plus rapide ou plus précis. Après les exercices vient une page de réponses distincte, pour qu'un parent ou un enseignant corrige rapidement la feuille.\r
\r
La feuille ne demande aucun profil d'enfant, et rien de ce que vous y faites n'est enregistré. C'est simplement une page à imprimer.\r
\r
## Comment l'ouvrir\r
\r
Ouvrez le menu en haut du site et choisissez « Calcul mental ». La feuille s'affiche aussitôt, avec deux boutons au-dessus : « Imprimer » et « Nouvelle feuille ». Une liste déroulante « Niveau » permet de choisir le niveau (de K à 6).\r
\r
## L'imprimer\r
\r
Appuyez sur « Imprimer ». Votre navigateur ouvre sa fenêtre d'impression habituelle, où vous pouvez choisir une imprimante, ou enregistrer la feuille en PDF si vous préférez en garder une copie. Vérifiez l'aperçu avant d'imprimer. Les exercices et les réponses forment deux sections distinctes : vous pouvez donc n'imprimer que la première page pour l'enfant et garder les réponses pour vous.\r
\r
## Une feuille par jour, ou une nouvelle à la demande\r
\r
La même feuille s'affiche toute la journée, ce qui est pratique si toute la famille ou toute la classe doit travailler sur la même. Quand la date change, une autre feuille apparaît. Si vous en voulez une autre tout de suite, appuyez sur « Nouvelle feuille » : de nouveaux exercices s'affichent. Vous pouvez ainsi en imprimer une pour s'exercer et une autre pour un petit contrôle plus tard.\r
\r
## Idées d'utilisation\r
\r
- Fixez un temps cible raisonnable et laissez l'enfant noter lui-même l'heure de début et de fin.\r
- Demandez-lui de faire d'abord les calculs faciles, puis de revenir aux plus difficiles.\r
- Corrigez la feuille ensemble avec la page de réponses et parlez des calculs qui ont posé problème.\r
- Servez-vous-en comme d'un début de séance tranquille de cinq minutes, avant une leçon ou les devoirs.\r
\r
La feuille complète les activités à l'écran sans les remplacer. Elle entraîne le rappel rapide des faits numériques, tandis que les activités construisent la compréhension. Un mélange des deux fonctionne bien.\r
\r
**Related:** [Comment fonctionnent les activités](/fr/docs/how-activities-work) · [Utiliser le site en classe](/fr/docs/using-in-class)\r
\r
**Apprendre les astuces d'abord :** les leçons [Astuces de maths](/mathematics/math-tips) (82 techniques et 21 révisions, soit 103 leçons) enseignent les raccourcis qui rendent ces feuilles plus rapides.\r

**S'entraîner ou imprimer chaque astuce :** chaque leçon des Astuces de maths a aussi un bouton S'entraîner (une série libre chronométrée de 10, 20 ou 30 questions) et un bouton Imprimer (une feuille de 100 questions avec page de réponses, prête à enregistrer en PDF). Les révisions impriment un mélange des astuces précédentes.
`,_=`---
title: "La vie privée à la maison"
summary: "Pas de compte, pas de courriel pour les enfants, des résultats qui restent sur votre appareil. Un résumé simple de qui voit quoi, y compris les annonces pour parents."
lang: fr
slug: privacy-at-home
category: privacy
order: 8
---
## Ce qui reste sur votre appareil

Les enfants ne créent pas de compte. Il n'y a ni inscription, ni mot de passe, ni adresse courriel demandée à un enfant. Lorsque vous ajoutez un enfant, le site ne conserve qu'un surnom, une image facultative, une année de naissance ou un niveau, ainsi que les résultats d'entraînement. Tout est enregistré dans votre propre navigateur, sur votre propre appareil. Nous ne le recevons pas, nous ne pouvons pas le lire et nous n'en gardons aucune copie sur un serveur.

Revers de la médaille : effacer les données de votre navigateur les supprime. L'espace parent permet d'exporter la progression d'un enfant dans un fichier, puis de l'importer à nouveau ; ce fichier va uniquement où vous choisissez de l'enregistrer.

## Ce que reçoivent d'autres entreprises

Certaines parties du site sont fournies par d'autres entreprises, qui peuvent utiliser des témoins (cookies) ou des identifiants semblables, ou recevoir des informations techniques comme votre adresse IP et le type de navigateur.

- **Hébergement.** Le site est servi par GitHub Pages, qui reçoit les informations habituelles d'un serveur web, comme votre adresse IP, quand votre navigateur demande une page.
- **Polices.** Les polices de caractères sont hébergées sur nos propres serveurs. Aucune requête n'est envoyée à Google Fonts.
- **Mesure d'audience.** Google Tag Manager mesure l'utilisation des pages destinées aux adultes : la page d'accueil avant le choix d'un enfant, l'espace parent, les pages d'aide, les articles et les pages d'information. Il n'est jamais chargé une fois un enfant sélectionné, sur les listes de compétences et d'activités, ni dans une activité. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, il n'enregistre rien tant que vous n'avez pas donné votre accord.
- **Publicité.** Certaines pages destinées aux parents affichent une annonce de Google AdSense : sous les articles, dans les listes de compétences et d'activités que consultent les parents, et sur la page d'accueil avant le choix d'un enfant. Aucune annonce n'apparaît dans une activité, pendant l'entraînement, dans le rapport de progression ni sur un écran que l'enfant utilise pour s'exercer.

## Comment la publicité est encadrée

Le site s'adressant aux enfants, nous demandons à Google de traiter toute demande d'annonce comme provenant d'un service destiné aux enfants. Concrètement, les annonces sont contextuelles et non personnalisées : elles se rapportent à la page, non à un profil de vous, et aucune publicité ciblée selon les centres d'intérêt ni aucun reciblage n'est utilisé. Google peut tout de même recourir à des témoins ou à des identifiants pour mesurer, prévenir la fraude et limiter la fréquence d'une annonce.

Dans l'Espace économique européen, au Royaume-Uni et en Suisse, un message de consentement s'affiche la première fois que vous ouvrez une page pouvant afficher une annonce ou faisant l'objet d'une mesure. Vous pouvez le rouvrir à tout moment avec le lien « Choix de confidentialité » au bas des pages où il est offert. Vous pouvez aussi bloquer ou supprimer les témoins dans les paramètres de votre navigateur ; les activités d'entraînement fonctionnent sans eux.

## Que faire en tant que parent

Utilisez un surnom plutôt qu'un nom complet si vous le préférez, puisque le nom ne sert qu'à distinguer les profils. N'enregistrez un fichier de sauvegarde que dans des endroits de confiance, car il contient le profil et les résultats de votre enfant. Si vous nous écrivez par courriel, nous n'utilisons votre message que pour vous répondre.

Cette page est un résumé en langage simple. Le détail complet, y compris vos choix et la façon de nous joindre, se trouve sur la [page Confidentialité](/fr/privacy), qui fait foi en cas de divergence.

**Related:** [Sauvegarder et transférer la progression](/fr/docs/saving-and-moving-progress) · [Quand quelque chose ne fonctionne pas](/fr/docs/troubleshooting)
`,v=`---
title: "Lire la progression de votre enfant"
summary: "L'espace parent transforme l'entraînement en graphiques et en listes. Que signifient « réussi » et « pas encore » ? Lisez les résultats sans mettre de pression."
lang: fr
slug: reading-progress
category: family
order: 5
---
## Où regarder

Ouvrez « Espace parent » depuis le menu. Il montre la progression de l'enfant actuellement actif : choisissez donc d'abord le bon enfant avec « Qui apprend ? » en haut de la page. Si votre enfant n'a pas encore d'année de naissance, un court formulaire vous invite à l'ajouter, ce qui permet aux graphiques d'afficher ce qui est attendu à son âge.

Vous y trouverez une carte des compétences, un graphique de mathématiques, un bulletin avec les sections « Points forts » et « À pratiquer davantage », ainsi qu'un tableau des compétences. Rien n'est inventé : une compétence qui n'a pas encore été jouée est simplement indiquée comme telle.

## Réussi et pas encore

Chaque compétence compte une ou plusieurs activités. La progression de la compétence est la moyenne de ses activités, chacune comptée selon son poids, et une activité pas encore commencée compte pour 0 %. C'est pourquoi une compétence peut sembler basse au début, même si votre enfant a bien réussi la seule activité essayée : les autres n'ont pas encore été jouées.

Une compétence est marquée « Réussie » dès que cette moyenne atteint le seuil de réussite. D'ici là, elle reste « Pas encore ». Remarquez la formulation : on ne dit ni échec, ni jamais. On dit pas encore, et c'est une bonne façon d'en parler à la maison aussi. Quand un thème indique « Pas encore assez d'essais », c'est simplement qu'il y a trop peu d'entraînement pour en dire quoi que ce soit d'utile.

## Ce que « maîtrisé » veut dire ici

Lorsque nous parlons de maîtrise, cela signifie qu'un enfant a répondu à assez de questions sur une compétence, assez correctement, pour atteindre le seuil de réussite. C'est un instantané de l'entraînement récent, pas un verdict sur ses capacités et pas une note scolaire. En s'exerçant un peu plus, un « pas encore » peut devenir une réussite.

La page du programme de chaque niveau indique aussi combien de compétences sont réussies sur le total, et un bouton d'information à côté de chaque score explique comment il a été calculé.

## Lire sans mettre de pression

- Regardez d'abord la section « Points forts » et dites quelque chose de précis à ce sujet.
- Voyez « À pratiquer davantage » comme une liste de prochains jeux, pas comme une liste de faiblesses.
- Comparez votre enfant à ses propres résultats précédents, jamais à ceux d'un frère, d'une sœur ou d'un camarade.
- Inutile de consulter les résultats chaque jour : une fois par semaine suffit largement.
- Rappelez-vous que les étoiles et les pourcentages viennent de courts jeux. Un enfant fatigué joue moins bien qu'un enfant reposé.

Ces résultats servent à choisir ce qu'il faut pratiquer ensuite. S'ils rendent un enfant anxieux, mettez-les de côté un moment et jouez simplement pour le plaisir.

**Related:** [Comment fonctionnent les activités](/fr/docs/how-activities-work) · [Sauvegarder et transférer la progression](/fr/docs/saving-and-moving-progress)
`,y=`---
title: "Sauvegarder et transférer la progression"
summary: "La progression vit dans votre navigateur, pas sur nos serveurs. Exportez une copie en un clic, restaurez-la ailleurs et sachez ce qu'efface le nettoyage des données."
lang: fr
slug: saving-and-moving-progress
category: family
order: 6
---
## Où la progression est conservée

learnCoreSkills n'a pas de comptes. Lorsque vous ajoutez un enfant et qu'il s'entraîne, son profil et ses résultats sont enregistrés dans votre propre navigateur, sur l'appareil que vous utilisez. Nous ne les recevons pas et nous n'en gardons aucune copie sur un serveur. C'est excellent pour la vie privée, mais cela veut dire que la progression appartient à ce navigateur sur cet appareil : elle ne suit pas votre enfant, d'elle-même, sur une tablette, un ordinateur d'école ou un autre navigateur.

## Garder une copie : l'export

Ouvrez l'espace parent depuis le menu et vérifiez que le bon enfant est actif. Appuyez sur « Exporter les données de cet enfant ». Votre navigateur télécharge un fichier portant le nom de l'enfant. Il contient le profil et les résultats d'entraînement, et il va uniquement là où vous décidez de le ranger : votre dossier de téléchargements, une clé USB ou votre propre espace infonuagique.

Prenez l'habitude d'exporter de temps en temps, surtout après une belle série d'entraînement ou avant de changer d'appareil. Cela prend quelques secondes.

## Passer à un autre appareil : l'import

Sur l'autre appareil, ouvrez l'espace parent et appuyez sur « Importer les données d'un enfant ». Cela fonctionne même si aucun enfant n'existe encore sur cet appareil. Choisissez le fichier exporté plus tôt. Le profil et les résultats apparaissent, et votre enfant peut reprendre là où il s'était arrêté.

Si un profil du même nom existe déjà sur cet appareil, le site vous demande que faire. Vous pouvez importer le fichier comme nouveau profil, remplacer les données du profil existant, ou annuler. En cas de doute, choisissez « nouveau profil » : cela n'écrase rien.

Si le fichier est inutilisable, le site vous le dit, par exemple lorsqu'il ne s'agit pas d'un véritable export ou qu'il provient d'une version plus récente du site. Dans ce cas, rien n'est ajouté.

## Ce que fait perdre l'effacement des données du navigateur

Effacer les données de site ou les témoins (cookies) du navigateur, utiliser un outil de nettoyage, réinitialiser le navigateur, ou travailler sur un ordinateur d'école qui se vide à chaque fermeture de session supprime les profils des enfants et toute leur progression. Il en va de même du bouton « Supprimer cet enfant », qui demande d'abord une confirmation parce que l'action est irréversible. Sans export, nous ne pouvons rien récupérer, puisque nous n'avons jamais eu de copie.

Une fenêtre privée ou de navigation incognito se comporte de la même façon : les données disparaissent dès que la fenêtre se ferme. Passer à un autre navigateur, ou à un autre profil de navigateur sur le même ordinateur, vous ramène aussi à une page blanche.

## Une routine simple

Exportez une fois par mois, ou chaque fois que votre enfant a fait des progrès visibles. Rangez le fichier à un endroit où vous le retrouverez. Si vous perdez un jour vos données, importez le dernier fichier et tout revient, à l'exception de ce qui s'est passé depuis.

**Related:** [Sauvegarde chiffrée sur GitHub](/fr/docs/encrypted-backup) · [Quand quelque chose ne fonctionne pas](/fr/docs/troubleshooting) · [La vie privée à la maison](/fr/docs/privacy-at-home)
`,b=`---
title: "Quand quelque chose ne fonctionne pas"
summary: "Progression non enregistrée, page qui ne s'affiche pas, message sur le stockage ? Des vérifications rapides pour les causes habituelles, dans l'ordre où les essayer."
lang: fr
slug: troubleshooting
category: help
order: 10
---
## La progression n'est pas enregistrée

Le site affiche le message « La progression pourrait ne pas être enregistrée sur cet appareil pour le moment » lorsqu'il ne parvient pas à utiliser son espace de stockage dans votre navigateur. Prenez-le au sérieux : les résultats de cette visite pourraient être perdus. Voici les causes les plus courantes.

- Vous êtes dans une fenêtre privée ou de navigation incognito, qui oublie tout à sa fermeture.
- Le navigateur bloque les données de site ou les témoins (cookies), ou il est réglé pour les effacer à chaque fermeture.
- Un outil de confidentialité, une application de nettoyage ou un réglage de l'école ou du travail efface les données du navigateur.

Ouvrez le site dans une fenêtre normale, autorisez-le à conserver des données et réessayez. Si le profil de votre enfant a disparu, vérifiez que vous utilisez le même navigateur, sur le même appareil, qu'auparavant. Un autre navigateur, ou une autre session d'utilisateur sur l'ordinateur, a ses propres données. Si vous avez un fichier exporté, vous pouvez restaurer un profil depuis l'espace parent.

## Une page ne s'affiche pas

Commencez par le plus simple. Vérifiez votre connexion internet, puis actualisez la page. Si une seule page échoue, retournez à la page d'accueil et naviguez à partir de là. Si vous avez ouvert un ancien signet ou un lien qu'on vous a transmis, essayez la page d'accueil, car une adresse peut avoir changé. Essayer un autre navigateur ou redémarrer l'appareil règle la plupart des autres cas. La documentation et les articles affichent un court message « temporairement indisponible » quand ils ne peuvent pas être récupérés ; patientez un instant et réessayez.

## Le chargement est lent

Le site charge son contenu par internet : une connexion lente peut donc entraîner une courte attente, surtout la première fois que vous ouvrez quelque chose. Se rapprocher du routeur Wi-Fi, fermer les autres onglets et applications qui utilisent la connexion, et patienter quelques secondes avant d'appuyer de nouveau aident généralement.

## L'utiliser hors ligne

Il n'existe pas de mode hors ligne. Le site a besoin d'une connexion internet pour s'ouvrir, et nous ne pouvons pas promettre qu'une séance continuera de fonctionner si la connexion est coupée. Si votre connexion est instable, ouvrez l'activité tant que vous êtes connecté et restez sur cet écran. Pour un voyage, la feuille de calcul mental à imprimer est une bonne solution de rechange : imprimez-la ou enregistrez-la en PDF à l'avance.

## Toujours bloqué

Essayez un autre navigateur, vérifiez qu'il est à jour et réessayez. Si un problème reste inexpliqué, la page Contact indique comment nous écrire. Dites-nous l'appareil, le navigateur et ce que vous avez vu à l'écran. En attendant, si la progression de votre enfant compte pour vous, commencez par exporter un fichier de sauvegarde depuis l'espace parent.

**Related:** [Sauvegarder et transférer la progression](/fr/docs/saving-and-moving-progress) · [La vie privée à la maison](/fr/docs/privacy-at-home)
`,x=`---
title: "Utiliser le site en classe"
summary: "Tablettes partagées, un profil par élève, planification par niveau et par compétence, feuilles imprimées : comment intégrer le site à une journée de classe."
lang: fr
slug: using-in-class
category: help
order: 9
---
## Un profil par élève

Le site est gratuit, sans compte ni inscription : vous pouvez le préparer en quelques minutes. Donnez à chaque élève son propre profil sur l'appareil qu'il utilise. Un prénom ou un surnom suffit, et un court surnom est plus discret pour quiconque jetterait un œil à l'écran. Les élèves peuvent choisir leur petite image, ce qui aide les plus jeunes à retrouver vite leur profil.

Sur un appareil partagé, l'élève appuie sur « Qui apprend ? » en haut de la page, puis choisit son nom. Les résultats sont alors enregistrés dans ce profil, et la progression de chaque enfant reste distincte de celle de son voisin. Rappelez aux élèves de choisir leur propre nom avant de commencer. L'élève suivant n'a qu'à sélectionner le sien.

## Savoir où se trouvent les données

Les profils et les résultats sont conservés dans le navigateur de l'appareil. Un élève qui utilise la tablette de la classe le lundi et un ordinateur de la bibliothèque le mardi a deux progressions séparées, à moins que vous ne les déplaciez par export et import depuis l'espace parent. Si les ordinateurs de l'école effacent leurs données à la fermeture de session, ou si les élèves travaillent dans des fenêtres privées, rien ne sera conservé. Faites un essai avec un profil avant la première leçon, et demandez à votre responsable informatique de conserver les données du site si elles sont effacées automatiquement.

## Planifier par niveau et par compétence

Les mathématiques suivent les années scolaires, de la maternelle au niveau 5, avec un niveau 6 facultatif. Pour une leçon, ouvrez le niveau qui correspond à votre classe, puis choisissez un thème et une compétence qui s'intègrent à votre planification. L'onglet « Programme » liste chaque compétence avec son état, et vous pouvez rechercher ou filtrer selon les compétences réussies ou pas encore. Un élève en avance peut ouvrir le niveau suivant, et celui qui a besoin de soutien peut revenir d'un niveau.

Les activités sont de courtes séances avec une réponse immédiate : elles conviennent à un atelier de dix minutes, à un échauffement ou à une mise en commun. Une compétence peut avoir plusieurs activités ; des élèves travaillant la même compétence ne voient donc pas toujours le même jeu. L'espace parent montre la progression de l'élève actif, et il convient tout aussi bien à un enseignant qui vérifie un enfant à la fois.

## Imprimer

La feuille de calcul mental offre 100 exercices sur une page imprimable, avec une page de réponses pour la correction. Ouvrez-la depuis le menu, appuyez sur « Imprimer » et choisissez une imprimante ou un enregistrement en PDF. La même feuille s'affiche toute la journée, de sorte que toute la classe peut y travailler ensemble, et « Nouvelle feuille » en donne une autre. La page prévoit aussi des espaces pour la date, l'heure de début, l'heure de fin et le score, utiles pour un entraînement chronométré.

## Langue

L'anglais et le français sont tous deux offerts, ce qui aide dans les classes d'immersion et bilingues. Changez de langue avec le drapeau en haut de la page. Vous pouvez envoyer à un élève un lien dans la langue que vous voulez qu'il voie.

**Related:** [Lire la progression de votre enfant](/fr/docs/reading-progress) · [La feuille de calcul mental à imprimer](/fr/docs/printable-mental-maths)
`,S=[`start`,`practise`,`family`,`privacy`,`help`],C=Object.assign({"./guides/en/choosing-a-grade.md":e,"./guides/en/encrypted-backup.md":t,"./guides/en/first-steps.md":n,"./guides/en/how-activities-work.md":r,"./guides/en/language-settings.md":i,"./guides/en/printable-mental-maths.md":a,"./guides/en/privacy-at-home.md":o,"./guides/en/reading-progress.md":s,"./guides/en/saving-and-moving-progress.md":c,"./guides/en/troubleshooting.md":l,"./guides/en/using-in-class.md":u,"./guides/fr/choosing-a-grade.md":d,"./guides/fr/encrypted-backup.md":f,"./guides/fr/first-steps.md":p,"./guides/fr/how-activities-work.md":m,"./guides/fr/language-settings.md":h,"./guides/fr/printable-mental-maths.md":g,"./guides/fr/privacy-at-home.md":_,"./guides/fr/reading-progress.md":v,"./guides/fr/saving-and-moving-progress.md":y,"./guides/fr/troubleshooting.md":b,"./guides/fr/using-in-class.md":x});function w(e){let t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(t===null)return{data:{},body:e};let n={};for(let e of(t[1]??``).split(/\r?\n/)){let t=/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(e);if(t===null)continue;let r=(t[2]??``).trim();if(r.length>=2&&(r[0]===`"`||r[0]===`'`)&&r.endsWith(r[0]??``)){let e=r[0];r=r.slice(1,-1),e===`"`&&(r=r.replace(/\\"/g,`"`).replace(/\\/g,`\\`))}n[t[1]]=r}return{data:n,body:t[2]??``}}function T(e){return S.includes(e??``)}function E(e){return e.split(/\s+/).filter(e=>e.length>0).length}function D(e){return Number.isFinite(e)?Math.max(1,Math.round(e/200)):1}function O(e){let t=[];for(let n of Object.values(e)){let{data:e,body:r}=w(n),{title:i,summary:a,lang:o,slug:s,category:c}=e;if(!i||!s||o!==`en`&&o!==`fr`||!T(c))continue;let l=Number(e.order);t.push({slug:s,lang:o,title:i,summary:a??``,category:c,order:Number.isFinite(l)?l:0,body:r,words:E(r)})}return t}function k(e){return[...e].sort((e,t)=>S.indexOf(e.category)-S.indexOf(t.category)||e.order-t.order||e.slug.localeCompare(t.slug))}var A=O(C);function j(e,t=A){return k(t.filter(t=>t.lang===e))}function M(e,t,n=A){return n.find(n=>n.slug===e&&n.lang===t)}function N(e,t,n=A){let r=M(e,t,n);return r!==void 0&&r.lang===t&&r.slug===e?r:void 0}function P(e,t,n=A){let r=j(t,n),i=r.findIndex(t=>t.slug===e);return i<0?{}:{prev:r[i-1],next:r[i+1]}}function F(e,t){let n=t.trim().toLowerCase();return n===``?e:e.filter(e=>`${e.title} ${e.summary}`.toLowerCase().includes(n))}export{P as a,j as i,F as n,D as o,N as r,S as t};