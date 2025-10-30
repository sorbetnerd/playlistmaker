// Each inner array represents a separate "database" of possible songs
const songDatabases = [
  ["Hitchin' a Ride"],
  ["Jesus of Suburbia"],
  ["King For a Day / Shout", "King For a Day"],
  ["The Static Age", "When I Come Around"],
  ["East Jesus Nowhere", "¡Viva La Gloria!"],
  ["Ignorance", "All I Wanted", "Careful"],
  ["American Idiot", "Holiday", "Boulevard of Broken Dreams", "Are We The Waiting / St Jimmy", "St Jimmy", "Give Me Novacaine / She's a Rebel", "Letterbomb", "Wake Me Up When September Ends", "Homecoming", "Whatsername", "Too Much Too Soon"],
  ["Burnout", "Having a Blast", "Chump", "Longview", "Welcome to Paradise", "Pulling Teeth", "Basket Case", "She", "Sassafras Roots", "When I Come Around", "Coming Clean", "In The End", "F.O.D", "All By Myself"],
  ["Song of the Century + 21st Century Breakdown", "Know Your Enemy", "Before the Lobotomy", "Christian's Inferno", "Last Night on Earth", "Peacemaker", "Last of the American Guys", "Murder City", "Restless Heart Syndrome", "Horseshoes and Handgrenades", "21 Guns", "American Eulogy", "See the Light"],
  ["Nice Guys Finish Last", "Scattered", "The Grouch", "Redundant", "All the Time", "Worry Rock", "Platypus (I Hate You)", "Uptight", "Last Ride In", "Jinx", "Haushinka", "Walking Alone", "Reject", "Take Back", "Good Riddance", "Prosthetic Head"],
  ["Armatage Shanks", "Brat", "Stuck With Me", "Geek Stink Breath", "No Pride", "Bab's Uvula Who?", "86", "Panic Song", "Stuart and the Ave", "Brain Stew + Jaded", "Westbound Sign", "Tight Wad Hill", "Walking Contradiction", "Minority", "Jackass", "Fast In My Car", "Now", "Grow Up", "Daydreaming", "Ain't it Fun", "Still into You", "Anklebiters", "Proof", "Hate to See Your Heart Break", "(One of Those) Crazy Girls", "Be Alone"],
  ["The American Dream is Killing Me", "Look Ma, No Brains!", "Bobby Sox", "1981", "Coma City", "Corvette Summer", "Suzie Chapstick", "Strange Days are Here to Stay", "Living in the 20s", "Saviors", "Fancy Sauce"],
  ["Smells Like Teen Spirit", "Come As You Are", "In Bloom", "Breed", "Lithium", "Polly", "Territorial Pissings", "Drain You", "Lounge Act", "Stay Away", "On A Plain", "Something in the Way"],
  ["Smells Like Teen Spirit", "Come As You Are", "In Bloom", "Breed", "Lithium", "Polly", "Territorial Pissings", "Drain You", "Lounge Act", "Stay Away", "On A Plain", "Something in the Way", "Man Who Sold The World", "Where Did You Sleep Last Night", "Serve the Servants", "Scentless Apprentice", "Heart-Shaped Box", "Rape Me", "Dumb", "Very Ape", "Milk It", "Pennyroyal Tea", "Radio Friendly Unit Shifter", "Tourette's", "All Apologies"],
  ["Serve the Servants", "Scentless Apprentice", "Heart-Shaped Box", "Rape Me", "Dumb", "Very Ape", "Milk It", "Pennyroyal Tea", "Radio Friendly Unit Shifter", "Tourette's", "All Apologies"],
  ["Careful", "Ignorance", "Playing God", "Brick by Boring Brick", "Turn It Off", "The Only Exception", "Feeling Sorry", "Looking Up", "Where the Lines Overlap", "All I Wanted"],
  ["For A Pessimist, I'm Pretty Optimistic", "That's What You Get", "Hallelujah", "Misery Business", "When It Rains", "Let The Flames Begin", "Miracle", "crushcrushcrush", "We Are Broken", "Fences", "Born for This"],
  ["All We Know", "Pressure", "Emergency", "Brighter", "Here We Go Again", "Never Let This Go", "Whoa", "Conspiracy", "Stuck On You", "Fast In My Car", "Now", "Grow Up", "Daydreaming", "Ain't it Fun", "Still into You", "Anklebiters", "Proof", "Hate to See Your Heart Break", "(One of Those) Crazy Girls", "Be Alone"],
  ["Come Out and Play (Keep 'em Separated)", "Original Prankster", "Want You Bad", "Staring at the Sun", "Hammerhead", "Hit That", "Bad Habit", "Gotta Get Away", "Gone Away", "Why Don't You Get a Job?", "Pretty Fly (for a White Guy)", "The Kids Aren't Alright", "You're Gonna Go Far, Kid", "Self Esteem", "Say It Ain't So", "Island in the Sun", "Undone (The Sweater Song)", "Buddy Holly", "I Just Threw Out the Love of My Dreams", "El Scorcho", "Hash Pipe", "Beverly Hills", "Pork and Beans", "My Name is Jonas", "Pink Triangle", "Perfect Situation", "The Good Life"],
  ["Nuclear Family", "Stay the Night", "Let Yourself Go", "Kill the DJ", "Troublemaker", "Angel Blue", "Rusty James", "Oh Love", "Stop When the Red Lights Flash", "Lazy Bones (Otis Mix)", "Wow! That's Loud", "Brutal Love", "Missing You", "Amanda", "At the Library", "Don't Leave Me", "I Was There", "Disappearing Boy", "Going to Pasalacqua", "16", "Road to Acceptance", "Paper Lanterns", "409 in Your Coffeemaker", "Knowledge", "Dry Ice"],
  ["2000 Light Years Away", "One for the Razorbacks", "Christie Road", "Private Ale", "Dominated Love Slave", "One of My Lies", "Who Wrote Holden Caulfield?"],
  ["Rock 'n' Roll Star", "Shakermaker", "Live Forever", "Columbia", "Supersonic", "Bring It On Down", "Cigarettes and Alcohol", "Slide Away", "Married with Children", "Hello", "Roll With It", "Wonderwall", "Don't Look Back in Anger", "Hey Now!", "Bonehead's Bank Holiday", "Some Might Say", "Cast No Shadow", "She's Electric", "Morning Glory", "Champagne Supernova", "Acquiesce", "Half The World Away", "Fade Away", "The Masterplan", "Round Are Way", "D'yer Wanna Be A Spaceman", "Headshrinker", "Rockin' Chair", "D'You Know What I Mean?", "The Swamp Song", "I Hope I Think I Know"],
  ["I Wanna Be Yours", "505", "Do I Wanna Know?", "Why'd You Only Call Me When You're High?", "R U Mine?", "Snap Out of It", "Knee Socks", "Fluorescent Adolescent", "Arabella", "I Bet You Look Good On The Dancefloor", "From the Ritz to the Rubble", "Crying Lightning", "Fireside", "Four Out of Five"],
  ["Angel of Harlem", "Zoo Station", "Even Better Than the Real Thing", "One", "Until the End of the World", "Who's Gonna Ride Your Wild Horses?", "So Cruel", "The Fly", "Mysterious Ways", "Tryin' To Throw Your Arms Around the World", "Ultraviolet (Light My Way)", "With or Without You", "I Still Haven't Found What I'm Looking For", "Beautiful Day", "Where the Streets Have No Name", "Sunday Bloody Sunday", "Pride (In The Name Of Love)", "Vertigo", "Hold Me Thrill Me Kiss Me Kill Me", "Lemon", "Stay (Faraway, So Close!)", "Daddy's Gonna Pay for Your Crashed Car", "Enjoy the Silence", "World in My Eyes", "Never Let Me Down Again", "Personal Jesus", "Policy of Truth", "Strangelove", "Just Can't Get Enough", "Everything Counts", "People are People", "Blasphemous Rumours", "Master and Servant", "Shake the Disease", "Take Me Out", "This Fffire", "Walk Away", "No You Girls", "Dark of the Matinee", "Darts of Pleasure", "Lucid Dreams", "Auf Achse", "Jacqueline", "Ulysses", "Bite Hard"],
  ["Can't Stop", "Californication", "Otherside", "Scar Tissue", "Snow (Hey Oh)", "Dani California", "By The Way", "Zephyr Song", "Give It Away", "Suck My Kiss", "Welcome to the Black Parade", "Teenagers", "Helena", "I Don't Love You", "I'm Not Okay (I Promise)", "The Sharpest Lives", "Na Na Na (Na Na Na Na Na Na Na Na Na)", "The End / Dead", "Cancer", "The Ghost of You", "Famous Last Words", "Sugar", "Prison Song", "Violent Pornography", "Song 2", "Girls & Boys", "Parklife", "Coffee & TV", "Charmless Man", "Country House", "Beetlebum", "Tender", "For Tomorrow", "All the Small Things", "What's My Age Again?", "First Date", "The Rock Show", "Dumpweed", "Feeling This", "Creep", "Electioneering", "No Surprises", "Exit Music (For A Film)", "Karma Police", "Paranoid Android", "Fake Plastic Trees", "High and Dry", "Let Down", "All I Need", "Pictures of You", "Just Like Heaven", "Boys Don't Cry", "Friday I'm in Love", "Close to Me", "In Between Days", "Lullaby", "Lovesong", "Why Can't I Be You?", "Plainsong", "There is a Light That Never Goes Out", "Heaven Knows I'm Miserable Now", "How Soon Is Now", "Bigmouth Strikes Again", "The Boy With the Thorn in His Side", "Frankly Mr Shankly", "London Calling", "Should I Stay or Should I Go", "Clampdown", "Spanish Bombs", "American Jesus", "Perfect", "I'm Just a Kid", "Addicted", "Everlong", "Monkey Wrench", "5:15", "Squeeze Box", "Alive", "Black", "Jeremy", "Everyday I Love You Less and Less", "Ruby", "I Predict a Riot", "Never Miss a Beat", "Love's Not a Competition", "Knowledge (Op Ivy)", "Sound System", "Take Warning", "Unity", "The Crowd", "Bad Town", "Freeze Up", "Paint It, Black", "I Can't Get No Satisfaction", "Jumpin' Jack Flash", "Gimme Shelter", "You Can't Always Get What You Want", "Black Hole Sun", "Spoonman", "Someday", "Come Together", "Octopus' Garden", "Eleanor Rigby", "Helter Skelter", "Bullet With Butterfly Wings"]
];

// Select DOM elements
const songList = document.getElementById('song-list');
const generateBtn = document.getElementById('generate-btn');

function generateSongs() {
  songList.innerHTML = ''; // clear the current list

  songDatabases.forEach((songs, index) => {
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    const li = document.createElement('li');
    li.textContent = `${randomSong}`;
    songList.appendChild(li);
  });
}

// Generate once on load
generateSongs();

// Regenerate when button is clicked
generateBtn.addEventListener('click', generateSongs);

function copyContent() {
  const textElement = document.getElementById('textToCopy');
  const text = textElement.innerText; // Or .value if it's an input/textarea

  navigator.clipboard.writeText(text)
    .then(() => {
      alert('Text copied to clipboard!');
    })
    .catch(err => {
      console.error('Failed to copy text: ', err);
      alert('Failed to copy text. Please try again.');
    });
}