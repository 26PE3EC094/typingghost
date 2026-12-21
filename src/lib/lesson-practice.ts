/** Authored practice. The first four lessons use fixed-width key pairs without spaces. */
export type PracticeSet = { warmup: string; drill: string; transfer: string; groupSize?: number };

export const LESSON_PRACTICE: Record<string, PracticeSet> = {
  "first-keystrokes": {
    warmup: "fjjfffjjfjjffffjjjjf",
    drill: "ffjffjjjjffffjjfjjff",
    transfer: "jffjffjjjffffjjfjjff",
    groupSize: 2,
  },
  "home-row": {
    warmup: "ffjjfjjffffjjjjffjff",
    drill: "jfjjfjffjfjjfffjjfjj",
    transfer: "fjjfffjjfjjfjjffjffj",
    groupSize: 2,
  },
  "left-home-row": {
    warmup: "aassddffassddffasafd",
    drill: "adsfdafsaassddffasfd",
    transfer: "afdssadfadfsasdfsafa",
    groupSize: 2,
  },
  "right-home-row": {
    warmup: "jjkkll;;jkkll;;jkjlk",
    drill: "jlk;lj;kjjkkll;;jkl;",
    transfer: "kl;jjlk;kjlkj;kl;ljk",
    groupSize: 2,
  },
  "g-and-h": {
    warmup: "fg gf jh hj gh hg fg jh",
    drill:
      "had has ash shag flash dash half hall flag glad glass salad dad fad gas gala ash sash flask fall hall half dash flash",
    transfer:
      "a dad has a flag a lad has a salad a lass has a glass a dad has a flask a lad asks dad a lass adds a dash a dad has a half glass a lad has a flag a dad has a flag a lad has a glass a lass has a dash dad adds a half glass a sad lad asks dad a glad lass has a flag a lad asks dad",
  },
  "home-row-words": {
    warmup: "af sd df fg hj jk kl l;",
    drill:
      "ask fall flask glad flag salad half hall dash flash lash add dad sad all lass shall glass asks falls dads lads",
    transfer:
      "a lad asks dad a lass has a flask a glad lad has a glass dad adds a dash a lass asks dad a lad falls as a lass falls a sad lad asks dad a glad lass has a flag a lad has a flask dad adds a dash a lass shall add a glass",
  },
  "top-row-ei": {
    warmup: "de ed ki ik ei ie de ki",
    drill:
      "eel lie see feel fill fell heel hill shell skill seal sell file side said sail deal die led lid seed seek",
    transfer:
      "a seal fell ill she feels ill dad fills a glass she files a deal a seed fell she sees a seed a seal is idle as she lies she feels glad a seed fell as dad fills a glass she sees a seal she feels glad as she files a deal",
  },
  "top-row-ru": {
    warmup: "fr rf ju uj ru ur fr ju",
    drill: "fur rug rue use sure rule lure rural ruse sure user furs rugs use sure rule",
    transfer:
      "she is sure a user is sure she uses a rule a user is sure she uses a ruler she uses a ruler as she reads a rule a user is sure she uses a ruler she sees a ruler a user uses a ruler she reads a rule a user is sure she uses a ruler a user is sure she uses a rule as she sees a rule",
  },
  "top-row-ty": {
    warmup: "ft tf jy yj ty yt ft jy",
    drill: "the they yet yes try test rest trust duty study dusty rusty jury just jet yet trusty",
    transfer:
      "they study the test as they try a duty they trust the jury she is sure the test is just they stay steady as they study the test she tries the test as they study the test they trust her as she reads the test they study the test they study the test she is sure the test is just they stay steady",
  },
  "left-reach": {
    warmup: "aq qa sw ws qw wq aq sw",
    drill:
      "we was well will wall walk wish wash saw sew west sew quiet quite quake quill aqua square quash",
    transfer:
      "we walk a quiet way we will write a quiet rule as we wait we wish we saw the water as we walk we were quite sure the way was easy we will write as we wait we saw a quiet way as we walk we write we walk a quiet way as we write",
  },
  "top-row-op": {
    warmup: "lo ol pi ip op po lo pi",
    drill:
      "pool loop poll pop top pot pour poor rope pore roll toll oil dip drop trip prop port poet power proper",
    transfer:
      "the writer will type a proper reply the loop of rope fell to the floor pour the oil as the pot stops we wrote a quiet reply as we wrote the rope fell to the floor we will stop at the port as we pour the oil as the pot rests",
  },
  "top-row-words": {
    warmup: "type write power tower quiet route",
    drill:
      "type write power tower quiet route pretty equip output pour our out top row writer typewriter query retry",
    transfer:
      "the writer will type a quiet reply we wrote a query as we wrote the tower is quiet at the quiet hour we will prepare the reply after work the quiet writer will write a proper query as we wait the writer will write a quiet reply as we write a report after work",
  },
  "top-row-review": {
    warmup: "we were write quite quiet type",
    drill:
      "write writer type typist quiet quite query route tower power pour reply retry we were your type pretty proper equip",
    transfer:
      "we were quite ready to write the report the writer will type a reply to your query our route was quiet we will stop at the tower after work the writer will read your reply the writer will read your reply we were quite ready to write the report",
  },
  "lower-row": {
    warmup: "az za sx xs zx xz az sx",
    drill: "zoo zip zap zest fox fix six taxi exit axis wax sax zip zoo exit taxi zero",
    transfer:
      "a taxi waits at the zoo the fox is at the exit we will fix the zip at the zoo stop six people will exit here please wait at the safe exit a taxi will stop at the zoo the fox is safe at the exit the taxi will stop at the exit the fox will zip past the taxi",
  },
  "lower-cvb": {
    warmup: "dc cd fv vf fb bf cv vb",
    drill:
      "cab cave civic vice verb cover curve brave boxer brick back bake cork vibe cab cover curve brave brick",
    transfer:
      "a brave visitor is back at the cave the driver will cover the box we will lift the brick back to the cab before the visit a civic club is safe at the cave the driver will cover the box at the cab a visitor is back at the cave we will visit the civic club the brave visitor is back the driver will cover the box",
  },
  "lower-nm": {
    warmup: "jn nj jm mj nm mn jn jm",
    drill:
      "man men name nine mine mane many mean manner mum numb mimic minim rum can name mine many men",
    transfer:
      "many men came to the mine a man made a new name for the team nine members came in the morning we can name the main item and move on a man made a new name for the team nine members came in the morning we can name the main item and move on a new member made a name tag",
  },
  "reach-return": {
    warmup: "az sx dc fv fb jn jm",
    drill:
      "mix box van can cab ban name zoom zone brace brave climb move next civic voice mince brave box",
    transfer:
      "a brave visitor can move the box back to the van we can combine the new items and review the final count then return to the main entrance the team can review the map and name the next stop a brave guide will lead the group back to the hill we can move the boxes to the van",
  },
  "bottom-patterns": {
    warmup: "zx xz cv vc vb bv nm mn",
    drill:
      "mix max box van can cab ban name zoom zone brace brave climb civil voice mince move next zoom",
    transfer:
      "we can mix the new material in a box the van will move across the zone a brave climber can climb the next hill and return before noon a calm guide will lead the team across the next zone we can mix the new material in a box the van will move across the hill before noon",
  },
  "lower-row-words": {
    warmup: "can van mix zone brave name",
    drill:
      "can van mix zone brave number climb zoom brace mince voice civil civil move next box fix zip name",
    transfer:
      "the team can move the boxes to the van a brave climber will return to the hill we can review the new numbers and name the next zone a visitor can review the map and name the next stop the brave guide will lead the group back to the hill we can move the boxes before noon",
  },
  "bottom-row-review": {
    warmup: "az sx dc fv fb jn jm",
    drill:
      "brave fox climb hill calm move box zone mix max brace next exit zip civic civil name number voice",
    transfer:
      "the team will move the boxes to the van a visitor can review the map and name the next stop the brave guide will lead the group back to the hill the team will review the map before the next visit a calm guide will lead the group back to the hill we can name the next stop",
  },
  "all-letters": {
    warmup: "asdf jkl; qwer uiop zxcv nm",
    drill:
      "the quick brown fox jumps over the lazy dog pack my box with five dozen bright blue glass jars the quiet writer types every letter",
    transfer:
      "a quick check of the alphabet helps us find a missing letter the quiet writer packed a box of mixed tools and left the heavy jars on the shelf by the window a quick check helps us find a missing letter the quiet writer packed mixed tools and left the bright blue jars on the shelf by the window",
  },
  "word-building": {
    warmup: "the then there their other",
    drill:
      "the other there another then these those their time when they had own heart matter hear three other teacher another there",
    transfer:
      "people learn when they practice a little each day the other group heard their teacher explain the next task there was time to hear the reason for each step the other group heard the teacher explain the next task there was time to hear the reason for each step they had time to read the note",
  },
  "words-to-phrases": {
    warmup: "learn a little every day",
    drill:
      "learn a little every day a steady hand builds a useful skill one step at a time read ahead then type the next word",
    transfer:
      "a steady hand builds a useful skill learn a little every day and the keys will feel like home read the next short phrase then type it with a calm rhythm read the next short phrase then type it with a calm rhythm one step at a time makes a long way easy learn a little every day",
  },
  "frequent-pairs": {
    warmup: "th he in er an re on at",
    drill:
      "the there then their when other another under enter reason remain rate rather heart hear near year later after",
    transfer:
      "there is another reason to remain patient enter the other room when the meeting ends the learner heard the teacher explain the plan and then wrote a note when the meeting ends enter the other room the learner heard the teacher explain the plan and then wrote a note there is another reason to remain patient",
  },
  "three-letter-patterns": {
    warmup: "the ing and ion ent her",
    drill:
      "the thing bring string sing along strong things went under outer enter her ring spring learning reading typing",
    transfer:
      "the learner is reading the next line and bringing the ideas together a strong opening helps the reader follow the argument and understand the rest of the writing the learner is reading the next line and bringing the ideas together a strong opening helps the reader follow the argument and understand the rest",
  },
  "same-alternating-patterns": {
    warmup: "level people minimum rhythm",
    drill:
      "minimum people level rhythm mama papa peep loom noon pop lull live idea water type word move calm team",
    transfer:
      "a careful typist lets both hands work together people notice a level rhythm when they read the line use the next word to practise a light and even movement notice same hand patterns then switch to a steady rhythm people remember a level line the minimum of wasted motion helps each hand share the work",
  },
  "tricky-patterns": {
    warmup: "th gh igh ough",
    drill:
      "right tight sight great through thought light night might fight eight caught taught brought tough rough enough though",
    transfer:
      "the bright light through the window caught her eye she thought the rough draft was ready enough for a careful review the writer brought it to the group that night the bright light through the window caught her eye she thought the rough draft was ready enough for a careful review the writer brought it to the group",
  },
  "mixed-alphabet-review": {
    warmup: "the quick learner finds rhythm",
    drill:
      "quick learner better rhythm clear words steady thoughtful practice right rate great quiet write letter mixed alphabet",
    transfer:
      "a good habit grows when clear words feel natural the quick learner finds a better rhythm through steady practice pause when a word feels difficult then read ahead and continue pause reset fingers then read ahead calmly a good habit grows when clear words feel natural the quick learner finds a better rhythm through steady practice",
  },
  "capital-letters": {
    warmup: "Aa Ss Dd Ff Jj Kk Ll",
    drill: "Aa Ss Dd Ff Jj Kk Ll Gg Hh Qq Ww Ee Rr Tt Yy Uu Ii Oo Pp Zz Xx Cc Vv Bb Nn Mm",
    transfer:
      "A calm hand can type well Dad asked a good question Maya and Ravi read a note Write a short reply Today we will practise with both hands Keep your shoulders relaxed A clear note helps the team plan the next step A calm hand can type well Dad asked a good question Maya and Ravi read a note Write a short reply Today we will practise with both hands Keep your shoulders relaxed A clear note helps the team plan the next step",
  },
  "capitals-across-keyboard": {
    warmup: "Qw Er Ty Ui Op As Df",
    drill: "Qw Er Ty Ui Op As Df Gh Jk Lz Xc Vb Nm Za Qs We Dr Ft Gy Hu Ji Ko Pl Bn Cv Mx Zc",
    transfer:
      "Write a short note with both hands Zip your jacket and wear a warm cap A quiet evening in town gives us time to read Maya will write the first line and Ravi will check it The group will review the plan before the meeting Write a short note with both hands Zip your jacket and wear a warm cap A quiet evening in town gives us time to read Maya will write the first line and Ravi will check it The group will review the plan before the meeting",
  },
  "names-sentence-starts": {
    warmup: "Maya Ravi London Friday Delhi",
    drill:
      "Maya Ravi London Friday Delhi India Monday Sunday Lagos Perth Oslo Kabul Quito Turin Monday Maya Friday Ravi Delhi",
    transfer:
      "Maya and Ravi learn together On Friday they will meet in London Ravi will write a note to Maya On Monday the group will read it together and share a clear reply In Delhi the class will meet after lunch Maya and Ravi learn together On Friday they will meet in London Ravi will write a note to Maya On Monday the group will read it together and share a clear reply In Delhi the class will meet after lunch",
  },
  punctuation: {
    warmup: "., ,. .. , ,.",
    drill:
      "one, two, three. wait, watch, type. rest, breathe, continue. slow, steady, smooth. practice, pause, repeat. one step, then two, then three.",
    transfer:
      "A small step, taken each day, can build a lasting skill. Sit tall, relax your hands, and read ahead. Type, check, correct, and move on. Calm hands, clear words, quiet wins. Plan each step, then pause. A calm pace builds good habits. Read the task, then begin. Read the next word, then type it. Pause when you need to, and check the line.",
  },
  "question-exclamation-apostrophe": {
    warmup: "?! '' ?! '! ?'",
    drill:
      "is it ready? yes! don't stop! can we go? wait! why not? it's fine! who's there? what's next? keep it up!",
    transfer:
      "Don't rush! Can you keep it steady? Yes! It's a calm pace, and it works. Who's typing now? I am! Wasn't that easier than it looked? Isn't practice useful? Ask a question, read the reply, and keep going when you're ready! What's the next step? Let's check! Is the note ready? Let's read it again! You're ready to continue.",
  },
  "quotation-colon-semicolon-hyphen": {
    warmup: '"" :: ;; -- ":; -',
    drill:
      'Maya said: "Begin." Wait; read first. A well-timed note helps. Ravi said: "Ready?" Check the draft; then send it. A short-term plan works.',
    transfer:
      'Maya said, "Take a well-timed break; then begin." Ravi replied: "The first draft is ready." Check the note: is the date correct? Read the short-term plan; then share it with the team. The note is clear: review the draft; send the reply. Read the note: "The plan is ready." Check it; then send it.',
  },
  "mixed-punctuation-sentences": {
    warmup: "., ?! '' \"\" :; --",
    drill:
      'Ready, set, breathe. Is it steady? Yes! Don\'t look down; read ahead. Check: is the draft clear? A well-paced lesson helps. Say "start" and begin.',
    transfer:
      '"It\'s a calm, well-paced lesson," Maya said. Ravi asked, "Can we pause?" Yes! Read the note: it is ready. Keep the plan short; then send it to the team. Check the draft, add a note, and share the final version. Read the next sentence. Pause if needed, then continue. Read the next sentence. Pause if needed, then continue. Check the note before you share it.',
  },
  "punctuation-review": {
    warmup: "., ?! '' \"\" :; --",
    drill:
      'Can a clear sentence stay calm? Yes, it can! Don\'t rush; read ahead. Check: is the note ready? Begin: "The draft is clear."',
    transfer:
      'Ravi asked, "Can we pause, breathe, and begin again?" Maya wrote: "Yes, we can." A calm, well-timed note helps the team. Check the draft; then send a clear reply to everyone. Read it once more: is the meaning clear? Read the note once more; then send your reply. Read the note once more; then send your reply. Check the wording before you share it.',
  },
  numbers: {
    warmup: "1 2 3 4 5 15 24 35",
    drill: "1 2 3 4 5 15 24 35 42 51 12345 54321 12 23 34 45 11 22 33 44 55 12 24 35 51 43",
    transfer:
      "Order 3 pens and 5 pads. Room 5 has 4 desks and 2 lamps. Page 4, line 2: note the 35 items. Read 12 lines, then 24 more. The desk has 3 pens and 4 pads. Check the order for 5 pads and 3 pens. Read 12 lines, then 24 more. Check the order for 5 pads and 3 pens. The list has 3 items. A desk needs 4 lamps and a room needs 5 chairs. Check page 2 and read 3 more lines before you place the order. The first order has 2 pens and 4 pads. Review the list with the team. Check the list before placing the order. The desk needs 3 pens and the room needs 5 pads. Read page 4, then read line 2. The team will check the count before the next order. Ask for the number of items on each desk.",
  },
  "number-row-right": {
    warmup: "6 7 8 9 0 67 78 89",
    drill: "6 7 8 9 0 67 78 89 90 67890 09876 66 77 88 99 00 60 70 80 90 67 89 70 96",
    transfer:
      "Room 8 has 9 chairs and 0 spare desks. Flight 607 leaves from gate 7. Seat 89 is ready. Call 90 for a table. Read 6 pages, then 8 more. Row 9 has 7 seats. Check the gate and seat before you leave. Read 6 pages, then 8 more. Row 9 has 7 seats. The room has 8 seats and the hall has 9. Read 6 pages before you leave. Check row 7 and note seat 90 on the list. The desk has 6 spare chairs. The next room has 8 seats for the team. Check the room number and the seat number before you leave. The next flight uses gate 8 and the last flight uses gate 9. Read the page number and note the row for the team. The desk has 6 spare chairs for the next group.",
  },
  "mixed-numbers": {
    warmup: "12 34 56 78 90 21 43 65",
    drill:
      "12345 67890 2026 314159 8080 90210 007 24-7 360 720 1080 42 99 101 202 303 404 505 606 707 808 909",
    transfer:
      "A total of 42 learners joined 3 groups of 14. The year 2026 has 365 days. Room 101 is on floor 9. Seat 8080 is ready. The order has 24 items, not 42. Check the total. Read page 12 before you start. The order has 24 items, not 42. Check the total. Read the order again and check the total. The first group has 24 learners and the next group has 18. The room number is 102 and the session has 3 parts. Note the number of pages in the next report. Read the order again and check the total. The first group has 24 learners and the next group has 18. The room number is 102 and the session has 3 parts. Note the number of pages in the next report. Check the total with the team before you share the list.",
  },
  "numbers-in-context": {
    warmup: "05/17 9:30 3.50 12.75 $5",
    drill:
      "05/17 9:30 3.50 12.75 $1.50 $8.50 7:45 10:30 $2.99 $0.75 12/25 6:00 1.25 45.10 99.99 $50 3:15 9.99",
    transfer:
      "The meeting is 05/17 at 9:30; lunch costs $12.75. The fee is $9.99. Bus 24/7 runs at 7:45, 10:30, and 3:15. The total is $45.10. Record 06/22 at 8:15; the fee is $18.75. Check the date and time before you pay the fee. Check the date and time before you pay the fee. The next class starts at 10:30 on 06/22. A notebook costs $3.50 and a pen costs $1.25. The receipt shows $4.75. Check the time and the total before you pay the fee. The next class starts at 10:30 on 06/22. A notebook costs $3.50 and a pen costs $1.25. The receipt shows $4.75. Check the time and the total before you pay the fee. Read the date on the receipt and check the price of each item. The next bus leaves at 9:15, so leave time to reach the stop.",
  },
  symbols: {
    warmup: "@ # $ % & * ( )",
    drill: "@home $5 &6 *7 50% $8 #2 (2) (3) 100% 25% (a) (b) @work $25 &up *ok 99% #1 $100",
    transfer:
      "A 50% offer costs $8; use code #2. Write to me @home, meet @work at 5. Bring $25 & a pen. Rate: 99% (a)*, and (b) & up. Save 25% on #1. Check the total of $100. Record the price and check the discount before you pay. Record the price and check the discount before you pay. The first task is #1 and the next is #2. A 25% discount takes $5 off a $20 order. Check the price & the total before you send the request. The first task is #1 and the next is #2. A 25% discount takes $5 off a $20 order. Check the price & the total before you send the request. The note is @home and the file is @work. Use (a) and (b) to label the options. Check each symbol before you move on.",
  },
  "digital-formats": {
    warmup: '@ . / _ - : " ( )',
    drill:
      'maya@example.com example.com https://example.com first_last@site.org file_2.txt 2026/04/19 8:30 /docs /help 12:00 console.log("score") file_name user_id',
    transfer:
      'Open https://example.com/course-part-1 and read /docs/file_2.txt. Write to first_last@site.org before 8:30. Use console.log("score") to print the score. Save the note as file_2.txt and check the address. Set user_id in the next line and read the result. Send the link to maya@example.com. Save the file as file_2.txt. Use console.log("score") for the score. Check each part. Use the name file_name for the file and user_id for the user. Open /docs and read the page at https://example.com before you send the link. Check the email address before you send the link. Read the web address one part at a time. The slash separates the path from the site name. Use an underscore in file_name and user_id. In console.log("score"), the word score is the value shown in the example. Check the quotes and parentheses as you type the line.',
  },
  "messages-emails": {
    warmup: "Hi Maya, Hello Ravi, Thanks",
    drill:
      "Hi Maya, I hope your day is going well. Hello Ravi, I can join the study group at 4. See you soon, Maya. Thanks for the note; it helped a lot!",
    transfer:
      "Hello Ravi, I can join the study group at 4. See you soon, Maya. Dear team, the draft is ready; please review it. Hi Maya, thanks for the note. Let me know if the time changes. I will bring the notes to our next meeting. Please let me know if the time changes. I will bring the notes to our next meeting.",
  },
  "study-work-paragraphs": {
    warmup: "plan task focus review pause",
    drill:
      "A clear plan makes a busy day easier to manage. Break a large task into small steps, focus on one part, and take a short pause when you need it.",
    transfer:
      "Good work begins with a clear plan. Break a large task into small steps, focus on one part, and take a short pause when you need it. Steady effort helps the team finish the project on time. Review the notes before the next study session. Review the notes before the next study session.",
  },
  "forms-addresses": {
    warmup: "Name: City: email: phone:",
    drill:
      "Name: Maya Rao; email: maya@example.com; address: 18 Lake Road. City: Perth; postcode: 6015; phone: (08) 9300 5555. Order #3, ship by 05/17.",
    transfer:
      "Name: Ravi Shah; email: ravi@example.com; address: 24 Park Road. City: Perth; postcode: 6015; phone: (08) 9300 5555. Order #4, ship by 06/22; total $45.10. Check each field before you send the form. Review the address and confirm the phone number before you send it. Check the order and the date once more. The form needs a name, a street address, and a phone number. Review the fields before you submit the form. Check that the order number matches the receipt.",
  },
  "practical-mixed-review": {
    warmup: "Plan, pause, and continue.",
    drill:
      'On 12 May, Maya sent a clear note: "The first draft is ready. Please review it by 3:30." Ravi read it at 4:15 and sent 2 fixes.',
    transfer:
      'On 13 May, Ravi wrote: "The report is ready." Maya checked the 3 pages, added 2 notes, and filed the copy. The total was $45.10; the team had finished 50% of the work. Check the next deadline before sharing the report. Check the next deadline before sharing the report. The team reviewed the first draft and sent a reply. Check the date, the total, and the time before you share the next version.',
  },
  "speed-builder": {
    warmup: "calm rhythm steady pace",
    drill:
      "Keep a calm rhythm; let the next word arrive in time. Fast typing grows from patient practice. Keep the rhythm even, look ahead, and let speed follow control.",
    transfer:
      "When the hands stay light and the eyes stay ahead, words become easier to type. Read the next phrase before you begin. If a key feels awkward, pause, return to home, and continue at a comfortable pace. Let the next line follow naturally. Let the next line follow naturally.",
  },
  "accuracy-loop": {
    warmup: "slow calm clear steady",
    drill:
      "Repeat a short word slowly, then type it in a phrase. Notice one key, correct it, and move on. Steady, gentle, accurate. Read the next word and keep your hands loose.",
    transfer:
      "Pick one word at a time, type it slowly, then type it again at a normal pace. Notice the movement that feels uncertain. A comfortable rhythm helps you keep the letters in order and finish the sentence clearly. Choose one key to review tomorrow. Choose one key to review tomorrow.",
  },
  endurance: {
    warmup: "breathe evenly sit comfortably",
    drill:
      "Breathe evenly, sit comfortably, and keep your eyes on the next phrase. Rest when your hands feel tired; short, regular sessions beat rare marathons.",
    transfer:
      "Consistent practice turns careful technique into a useful habit. Sit comfortably, keep your shoulders relaxed, and let your eyes move a few words ahead. When a mistake appears, stay calm, correct the pattern, and return your attention to the next phrase. Take a break whenever you need one. Take a break whenever you need one.",
  },
  "final-transfer-challenge": {
    warmup: "clear message calm rhythm",
    drill:
      "A new skill grows with practice. I can type a clear message, review a detail, and keep a calm rhythm. Read the first line, pause if needed, and continue with the next sentence.",
    transfer:
      "Progress is personal. I will notice what feels steady, choose one useful goal, and continue learning one step at a time. A clear message helps my team understand the next task. I can practise that skill again tomorrow. I will review my notes after the meeting. The team will share the final notes after the meeting. I can review the details, write a clear reply, and choose a useful goal for my next session.",
  },
};
