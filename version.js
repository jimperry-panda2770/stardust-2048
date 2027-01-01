// The ONE file to change for every update: raise "version" and add a note at the TOP of the list. "main" is the one line people see first.
// People see the newest note when an update is ready, and the whole list under Help > What's new.
self.APP = {
  id: 'stardust-2048',
  name: 'Stardust 2048',
  version: '1.9.3',
  url: 'https://jimperry-panda2770.github.io/stardust-2048/',
  // The address of the App Feedback script. It adds feedback and votes, and gives back only the ideas chosen for the voting list.
  inbox: 'https://script.google.com/macros/s/AKfycbxWFeZYZ_jLXmRfDBljal0DpfrA0Yle0DkfC4VlBH9cVe7kCep90bylw1IdiAhgvQhCvg/exec',
  // The address of the script that runs the optional rooms.
  rooms: 'https://script.google.com/macros/s/AKfycbxooPNQAr-S6WaeXrYqQezRkjRx44gpg6K7YKqqFYE4wNmQlAvtsazmpmdoW8B1iGic/exec',
  // The page that lists all the apps. The menu and About this app link to it.
  more: 'https://jimperry-panda2770.github.io/app-list/',
  // Words beside the box in Feedback that adds the screen, mode and settings.
  contextLabel: 'Include what I was playing',
  qr: 'qr.svg',
  // The picture for feedback leaves the pause screen out, so it shows the game behind it.
  leaveOut: '#menu',
  // The game's own buttons at the bottom: on the pause screen, in a game and in the walkthrough. Short messages stay above them.
  above: '#foot, #tools, #tourbar',
  notes: [
    { version: '1.9.3', date: 'January 1, 2027', main: 'Short messages no longer cover the buttons.', items: [
      'Messages such as Press back again to leave now sit above the buttons at the bottom.',
      'Tap a short message to close it, or have it read aloud.',
      'In How to play, the letter A with sound waves reads each step aloud, as on our other screens.'
    ] },
    { version: '1.9.2', date: 'December 31, 2026', main: 'From Pause, the picture in Feedback shows your game.', items: [
      'When you send feedback from Pause and add a picture, it shows your game instead of the Pause screen.',
      'Names and room codes are still covered, and it still goes only if you tick its box.'
    ] },
    { version: '1.9.1', date: 'December 30, 2026', main: 'Back closes a room’s screen the first time.', items: [
      'After you open a room’s link, your phone’s Back button closes the room’s screen the first time. Before, the screen could open again.'
    ] },
    { version: '1.9.0', date: 'December 30, 2026', main: 'Add a picture of the screen to your feedback.', items: [
      'Feedback can include a picture of the screen you were on. It goes only if you tick its box, and tapping it shows all of it first.',
      'Names and room codes are covered in the picture.'
    ] },
    { version: '1.8.0', date: 'December 30, 2026', main: 'Your phone’s Back button works, and Feedback is easier to reach.', items: [
      'Your phone’s Back button pauses the game, or closes what’s open. From the pause screen, press it twice to leave.',
      'Menus and messages can be System, Light or Dark, under Colors and text. System matches your phone, so menus may look lighter or darker than before. The board keeps its own colors.',
      'Feedback is on every screen, even the walkthrough and Colors and text. You can send another without starting over.',
      'Feedback can say which screen, mode and settings you were using. You see it first, and can untick it.',
      'Reading aloud uses only voices stored on your phone. If it has none, the button is hidden.'
    ] },
    { version: '1.7.0', date: 'December 30, 2026', main: 'Vote on what comes next.', items: [
      'Vote on ideas, on the pause screen: give a thumbs up or a thumbs down to ideas for the game. You have only a few thumbs up, so pick the ones you want most.',
      'The same screen shows what’s planned and what’s already here. The list can change every Sunday.',
      'Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.'
    ] },
    { version: '1.6.0', date: 'December 29, 2026', main: 'Feedback has a plain Comment choice.', items: [
      'Under Feedback, choose Comment when it isn’t an idea, a problem or a question.'
    ] },
    { version: '1.5.1', date: 'December 29, 2026', main: 'A warning if your phone can’t save.', items: [
      'A warning shows if your phone can’t save. Before, you weren’t told.',
      'If a save is ever damaged, a copy is put aside and a message tells you.',
      'The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.'
    ] },
    { version: '1.5.0', date: 'December 26, 2026', main: 'A clear message shows while a room connects.', items: [
      'Starting or joining a room, sending feedback and checking for updates show a message until they’re finished.',
      'A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.'
    ] },
    { version: '1.4.0', date: 'December 26, 2026', main: 'Numbers are easier to read.', items: [
      'The Red world (64) and Ocean world (128) now have black numbers on brighter colors.',
      'The Asteroid (16) is a little darker, so its light number stands out.',
      'The dark stripes on the Red world and Gas giant (1024) are lighter, so they don\u2019t hide the numbers.',
      'More of our apps is now its own choice in the menu. It opens the list of all our apps.',
      'Credits is now called About this app. It still shows who made it.'
    ] },
    { version: '1.3.1', date: 'December 26, 2026', main: 'A clearer read aloud button.', items: [
      'The read aloud button is now a letter A with sound waves, so it doesn\u2019t look like a volume switch.'
    ] },
    { version: '1.3.0', date: 'December 26, 2026', main: 'Play with friends, if you like, with a room code.', items: [
      'Play with friends: share a short code and everyone gets the same tiles on their own device. It’s optional, and it’s on the pause screen.',
      'Everyone picks their own goal, from a Moon at 32 to a Sun at 2048.',
      'Together shows only who has reached their goal. Friendly race also shows how far along everyone is, and anyone can keep theirs private.',
      'Start over as often as you like. Your other games and scores stay just as you left them.'
    ] },
    { version: '1.2.0', date: 'December 26, 2026', main: 'A Fantastic theme, sharing, backups and star ratings.', items: [
      'Fantastic, a new color theme with a rainbow stripe.',
      'Send feedback or a star rating from the speech bubble at the top. No name or email needed.',
      'Share the game with a link or a code to scan, and share your score when a game ends.',
      'Save a backup of your games, scores and settings, and bring it back on any phone. Backup is on the pause screen.',
      'Help has a search box and fits on one screen.',
      'Any screen can read itself aloud.',
      'Credits, with a link to all of our apps.',
      'The update message now shows which version you have and which one is ready.'
    ] },
    { version: '1.1.0', date: 'December 25, 2026', items: [
      'Colors and text: six color themes, four number sizes, four fonts and high contrast. Find it on the pause screen.',
      'The walkthrough can read itself aloud.',
      'Choose sound or quiet at the end of the walkthrough. The game now remembers your choice.',
      'A Welcome back screen when you return to a game.',
      'Stats for every mode: games, best score and top world.',
      'Games and scores from the old Claude version can come along through its We\u2019ve moved page.'
    ] },
    { version: '1.0.0', date: 'December 25, 2026', items: [
      'Stardust 2048 has its own home on the web. Install it on your phone and play without a signal.',
      'Seven ways to play, from a gentle Learn mode to Boss rounds.',
      'A Help menu behind the question mark, with a hands-on walkthrough.',
      'When there is an update, a message tells you what is new before you install it.'
    ] }
  ]
};
