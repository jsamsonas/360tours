// =====================================================================
// THE WAR OF 1812: 360 TOUR CONTENT
// Edit the text below to change what students read. Each hotspot's x and
// y are pixel positions on that scene's panorama image.
//
// source: 'photo' = a real 360° photo of the site today (give a credit)
//         'ai'    = an AI-generated reconstruction
// pending: true  = the AI image hasn't been made yet (shows a placeholder)
// views: a scene can have more than one image (e.g. gun deck / top deck).
//        Each hotspot's view: says which image it sits on (0 is the first).
//
// To link to another scene inside any text, use:
//   <button class="jump" data-scene="N">Scene name</button>
// where N is the scene's position in the list, starting at 0.
// To switch to another view of the same scene:
//   <button class="jump" data-view="N">View name</button>
// =====================================================================

export const TOUR_TITLE = 'The War of 1812';

export const WELCOME = `
  <div class="card">
    <div class="kicker">A 360° tour · Early American History, Unit 7</div>
    <h2>The War of 1812</h2>
    <p>In June 1812, the United States declared war on Great Britain, the most powerful nation on Earth. In this tour you will visit eight places, from a ship stopped at sea in 1811 to the room where President Madison approved the peace in 1815.</p>
    <ol class="scene-list">
      <li><b>Impressment at sea</b>, 1811 <span class="src">· AI</span></li>
      <li><b>USS Constitution</b>, 1812 <span class="src">· Photo</span></li>
      <li><b>Fort Meigs, Ohio</b>, 1813 <span class="src">· Photo</span></li>
      <li><b>The Battle of Lake Erie</b>, 1813 <span class="src">· AI</span></li>
      <li><b>The President's House</b>, 1814 <span class="src">· AI</span></li>
      <li><b>Fort McHenry</b>, 1814 <span class="src">· Photo</span></li>
      <li><b>The Battle of New Orleans</b>, 1815 <span class="src">· Photo</span></li>
      <li><b>Peace at the Octagon</b>, 1815 <span class="src">· AI</span></li>
    </ol>
    <p><b>Two kinds of scenes.</b> <b>Photo</b> scenes are real 360° photos of places that still exist, as they look today. <b>AI</b> scenes are reconstructions of moments no camera was there to capture. As you explore, notice what each kind of image can and can't show you.</p>
    <p><b>How to explore:</b> drag to look around, and click the numbered markers to learn about what you see. Visited markers turn green. Use the scene bar at the bottom to move between places.</p>
    <button class="start" type="button" data-scene="0">Begin the tour</button>
    <p class="note">The 360° photos were taken by visitors and shared on Google Maps. Each is credited in its scene. The AI scenes were checked against what historians know, but their details are approximate.</p>
  </div>`;

export const REFLECTION = `
  <div class="card">
    <div class="kicker">End of the tour</div>
    <h2>Putting It Together</h2>
    <p>You have followed the War of 1812 from the Atlantic to the Great Lakes to the Gulf of Mexico. Use evidence from the scenes to answer these questions.</p>
    <ol>
      <li>Water shows up again and again in this tour: the Atlantic, Lake Erie, Baltimore's harbor, the Mississippi. Using at least three scenes, explain why control of water mattered so much in this war.</li>
      <li>Ordinary people appear all through the tour: a pressed sailor, the rowers in Perry's boat, Paul Jennings, Grace Wisher, the free men of color at New Orleans. Choose two. How might the war have looked from their point of view?</li>
      <li>The war started partly over impressment, but the peace treaty never mentioned it. Using at least three scenes, explain why Americans still felt proud of how the war turned out.</li>
      <li>Compare the photo scenes and the AI scenes. What can a photo of a place today teach you that an AI scene can't? What can an AI scene show that a photo can't? Which do you trust more, and why?</li>
    </ol>
    <button class="start" type="button" data-welcome="1">Back to the start</button>
  </div>`;

export const SCENES = [
  // -------------------------------------------------------------------
  {
    id: 'impressment', file: '1-impressment.jpg', short: 'Impressment', date: '1811',
    title: 'Impressment at Sea', place: 'Off the coast of New York, 1811',
    source: 'ai', yaw: -1.05, pitch: -0.18, pitchLimit: 1.2,
    intro: `<p>Britain was fighting a long war against Napoleon's France, and its huge navy always needed more sailors. Thousands of British sailors had quit and gone to work on American merchant ships. So British warships stopped American ships at sea and took sailors off them, claiming they were British deserters. Many of the men they took were American citizens. This was called <b>impressment</b>.</p>
           <p>You are standing on the deck of an American merchant ship that a British warship has just stopped.</p>`,
    questions: [
      'Look closely at the sailors from both ships. Why would it be hard to tell an American sailor from a British one?',
      'Why might Americans see this as an insult to their whole country, not just to the sailors who were taken?'
    ],
    hotspots: [
      {
        id: 'warship', x: 400, y: 290, kicker: 'The Royal Navy',
        title: 'The British Warship',
        body: `<p>This black-and-yellow ship is a British warship. In 1811, Britain's Royal Navy was the most powerful navy in the world, with hundreds of ships fighting Napoleon's France all over the globe.</p>
               <p>Running all those ships took well over 100,000 sailors. Life aboard was harsh and dangerous, the pay was low, and many men deserted whenever they got the chance. The navy was always short of sailors.</p>`
      },
      {
        id: 'boat', x: 350, y: 405, kicker: 'Impressment',
        title: 'The Boarding Party',
        body: `<p>The warship has sent a boat with an officer and armed sailors to board this ship. A boarding party might take one man or a dozen.</p>
               <p>Once a man was rowed back to the warship, he could be kept for years, whipped if he tried to escape, and sent into battle against the French. His family might not find out what had happened to him for months.</p>`
      },
      {
        id: 'officer', x: 527, y: 472, kicker: 'Impressment',
        title: "The Officer's Choice",
        body: `<p>The British officer decides who goes. He listens to each man's accent, looks at hands toughened by rope work, and asks where each one was born.</p>
               <p>Britain did not accept that a man born British could ever become a citizen of another country: once a British subject, always a British subject. So even a sailor who had legally become an American could be taken.</p>`,
        think: 'Was it fair for Britain to say a person could never stop being British? Why might Britain have insisted on it?'
      },
      {
        id: 'lookalike', x: 590, y: 422, kicker: 'The People',
        title: 'Spot the Difference',
        body: `<p>Compare these British sailors with the American crew. Same kind of clothes, same work, same language.</p>
               <p>That made it hard to tell a British deserter from an American citizen, and easy for an officer who needed men to decide that a strong, skilled sailor "sounded British."</p>`,
        think: 'If you were an American sailor, how could you prove where you were born?'
      },
      {
        id: 'papers', x: 447, y: 508, kicker: 'Evidence',
        title: 'Protection Papers',
        body: `<p>This sailor is holding out his <b>protection certificate</b>. Starting in 1796, the U.S. government gave merchant sailors papers stating they were American citizens. Each paper described the man: his height, hair, and complexion, even his scars and tattoos.</p>
               <p>Many British officers paid no attention to them, saying the descriptions were too vague and the papers too easy to fake.</p>`
      },
      {
        id: 'crew', x: 480, y: 400, kicker: 'The People',
        title: 'An American Crew',
        body: `<p>In the early 1800s, close to one in five American sailors was Black, most of them free men. Sailing was one of the few jobs open to free Black men that paid the same as it paid white men.</p>
               <p>For a free Black sailor, papers proving who he was mattered even more. A Black man without proof of his freedom could be seized and sold into slavery.</p>`
      },
      {
        id: 'captain', x: 287, y: 478, kicker: 'The People',
        title: 'The Captain Protests',
        body: `<p>The captain can argue, but he can't stop what is happening. A merchant ship like his has no guns that could stand up to a warship.</p>
               <p>Losing even a few skilled sailors could leave his ship dangerously short of hands for the rest of its voyage.</p>`
      },
      {
        id: 'flag', x: 45, y: 290, kicker: 'Neutral Rights',
        title: 'A Neutral Ship',
        body: `<p>This ship flies the American flag. The United States was neutral in the war between Britain and France, and Americans believed a neutral flag should protect a ship and everyone on it.</p>
               <p>Britain and France both disagreed. Each seized American ships that traded with its enemy, and Britain kept taking sailors.</p>`
      },
      {
        id: 'cargo', x: 700, y: 565, kicker: 'Trade',
        title: 'Trade and Profit',
        body: `<p>Below this hatch is the cargo hold. With Europe at war, American merchants made big profits carrying goods across the Atlantic.</p>
               <p>All that trade needed sailors, and American ships paid much better than the Royal Navy. That is why so many British sailors had come to work on American ships in the first place.</p>`
      },
      {
        id: 'coast', x: 1100, y: 345, kicker: 'The Big Picture',
        title: 'Right Off the Coast',
        body: `<p>British warships waited just outside American harbors like New York to stop ships coming and going.</p>
               <p>In 1807, the British warship <i>Leopard</i> even fired on the U.S. Navy ship <i>Chesapeake</i> off the coast of Virginia, killing three sailors, and took four men off it. Americans were furious.</p>`,
        connect: `<b>Look ahead:</b> In May 1811, the British warship <i>Guerriere</i> stopped an American ship off New Jersey and took one of its sailors. A year later she met <button class="jump" data-scene="1">USS Constitution</button>.`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'constitution', short: 'Constitution', date: '1812',
    title: 'USS Constitution', place: 'Boston, Massachusetts',
    source: 'photo', credit: 'Google Maps',
    views: [
      { file: '2-constitution-gun-deck.jpg', label: 'Gun deck', yaw: 0.395, pitchLimit: 1.57 },
      { file: '2-constitution-top-deck.jpg', label: 'Top deck', yaw: -0.704, pitchLimit: 1.57 }
    ],
    intro: `<p>When the war began, the U.S. Navy had only 22 ships. Britain's Royal Navy had hundreds. Yet in 1812, American frigates won a string of one-on-one battles at sea, and the most famous of them was this ship, <b>USS Constitution</b>.</p>
           <p>She was launched in Boston in 1797, and she is still afloat there today. This is the real ship. Use the <b>Gun deck / Top deck</b> buttons at the top of the screen to move between decks.</p>`,
    questions: [
      'How was this ship both a weapon and a home for hundreds of men?',
      'What details on these decks show how dangerous a sea battle could be?'
    ],
    hotspots: [
      {
        id: 'longgun', view: 0, x: 1690, y: 730, kicker: 'Weapons',
        title: 'The Long Guns',
        body: `<p>This is a <b>24-pounder</b>, named for the weight of the iron ball it fired. In 1812, Constitution carried 30 of these "long guns" on this deck, 15 on each side.</p>
               <p>It took a whole team of men to load, aim, and fire each gun. When every gun on one side fired at once, it was called a <b>broadside</b>.</p>`,
        think: 'Why would a captain want all the guns on one side to fire at the same moment?'
      },
      {
        id: 'gunport', view: 0, x: 1765, y: 650, kicker: 'Weapons',
        title: 'Gun Ports',
        body: `<p>Each gun points out through a square opening in the side of the ship called a <b>gun port</b>. Before a battle, the crew opened the ports and rolled the guns forward until their muzzles stuck out over the water.</p>
               <p>Because the guns faced sideways, a captain had to turn his whole ship to aim at the enemy. Much of a sea battle was a contest to get your broadside pointed at the other ship first.</p>`
      },
      {
        id: 'breeching', view: 0, x: 1960, y: 830, kicker: 'Danger',
        title: 'Taming the Recoil',
        body: `<p>When a cannon fired, it slammed backward. The thick rope looped around the back of the gun, called the <b>breeching</b>, stopped it before it could crash across the deck. The smaller ropes and pulleys let the crew haul the heavy gun back into place to fire again.</p>
               <p>A cannon that broke loose and rolled around the deck could crush anyone in its path. That danger is where the saying "a loose cannon" comes from.</p>`
      },
      {
        id: 'shot', view: 0, x: 150, y: 725, kicker: 'Weapons',
        title: 'Round Shot',
        body: `<p>These iron balls are <b>round shot</b>, the most common kind of ammunition. Gun crews also fired other kinds, like two balls joined by a chain, which spun through the air to rip apart an enemy's sails and ropes.</p>
               <p>Gunpowder was kept far below in a guarded room called the magazine. Boys called <b>powder monkeys</b> ran it up to the guns during battle.</p>`
      },
      {
        id: 'capstan', view: 0, x: 960, y: 650, kicker: 'Life Aboard',
        title: 'The Capstan',
        body: `<p>This big wooden drum is the <b>capstan</b>. Sailors slid long wooden bars into slots around its top, then pushed and walked in a circle to wind up the heavy anchor cable.</p>
               <p>In July 1812, just weeks into the war, the capstan helped save the ship.</p>`,
        connect: `<b>Find out how:</b> go up to the <button class="jump" data-view="1">top deck</button> and look for marker 9, "The Great Escape."`
      },
      {
        id: 'ironsides', view: 0, x: 1990, y: 590, kicker: 'The Battle',
        title: '"Old Ironsides"',
        body: `<p>Constitution's sides are about 21 inches thick, built partly from live oak, an extremely hard wood. Much of that oak was cut by enslaved workers in the South.</p>
               <p>On August 19, 1812, she battled the British frigate <b>HMS Guerriere</b>. British cannonballs seemed to bounce off her, and one American sailor reportedly shouted, "Huzzah! Her sides are made of iron!" The nickname "Old Ironsides" stuck. Guerriere was so badly wrecked that the Americans burned her.</p>`,
        connect: `<b>Payback:</b> In May 1811, the Guerriere had stopped an American ship off New Jersey and taken one of its crew. See <button class="jump" data-scene="0">Scene 1: Impressment at Sea</button>.`
      },
      {
        id: 'modern', view: 0, x: 1230, y: 595, kicker: 'Then and Now',
        title: 'Spot the Modern Stuff',
        body: `<p>This is the real ship, but she has been repaired many times since 1797. One big restoration (1927–1930) replaced about 85 percent of her.</p>
               <p>Look for things sailors in 1812 never saw: the red fire extinguisher, exit signs, electric lights, and display cases. In 1812 this deck would have been dim, smoky, and crowded with men.</p>`,
        think: 'If most of the wood has been replaced, is this still the "real" Constitution? Explain your thinking.'
      },
      {
        id: 'carronade', view: 1, x: 820, y: 700, kicker: 'Weapons',
        title: 'Carronades',
        body: `<p>The short, stubby guns up here are <b>carronades</b>. Each fired a heavy 32-pound ball, but they weighed much less than the long guns below, so a ship could carry more of them. Constitution had 22 on this deck.</p>
               <p>Their weakness: they only worked at close range. A captain with carronades wanted to get right up next to the enemy.</p>`,
        connect: `<b>Compare:</b> the long guns on the <button class="jump" data-view="0">gun deck</button>.`
      },
      {
        id: 'escape', view: 1, x: 2050, y: 520, kicker: 'The Battle',
        title: 'The Great Escape',
        body: `<p>In July 1812, five British warships chased Constitution, and then the wind died. To keep moving, the crew rowed the ship's boats ahead with an anchor, dropped it, and hauled the whole ship up to it with the capstan, over and over. This trick is called <b>kedging</b>.</p>
               <p>They also soaked the sails so they would catch more of the light breeze, and pumped out about 2,300 gallons of drinking water to make the ship lighter. After 57 hours, the British gave up.</p>`,
        think: 'What does this escape tell you about the skill and teamwork of the crew?'
      },
      {
        id: 'nettings', view: 1, x: 1300, y: 650, kicker: 'Life Aboard',
        title: 'Hammock Nettings',
        body: `<p>Sailors slept in canvas hammocks on a deck below. Each morning they rolled them up tight and stuffed them into rope nets along the rail, like the one here.</p>
               <p>In battle, the packed hammocks made a padded wall that helped stop musket balls and flying wooden splinters. Splinters from smashed wood were one of the deadliest dangers in a sea battle.</p>`
      },
      {
        id: 'rigging', view: 1, x: 2515, y: 420, kicker: 'Technology',
        title: 'Wind Power',
        body: `<p>Constitution has no engine. Three tall masts carry her sails, and the web of ropes around you, called the <b>rigging</b>, holds the masts up and controls the sails.</p>
               <p>Sailors climbed the rigging in every kind of weather to set and furl the sails. In battle, sharpshooters perched high up in the rigging and fired down onto the enemy's deck.</p>`
      },
      {
        id: 'shock', view: 1, x: 400, y: 640, kicker: 'The Big Picture',
        title: 'A Shock to Britain',
        body: `<p>Constitution won again in December 1812, defeating HMS Java off the coast of Brazil, and in February 1815 she captured two British warships in a single battle.</p>
               <p>Britain had been winning sea battles against France for years, so these losses shocked the British public and thrilled Americans. The Royal Navy was still far bigger, though, and it soon trapped most American warships in port with a blockade.</p>`,
        think: 'The U.S. Navy could never defeat the whole Royal Navy. So why did a few single-ship victories matter so much?'
      },
      {
        id: 'navy', view: 1, x: 860, y: 380, kicker: 'Then and Now',
        title: 'Still in the Navy',
        body: `<p>That crane belongs to the old Charlestown Navy Yard in Boston, where Constitution is docked today. She is the oldest commissioned warship in the world that is still afloat.</p>
               <p>Her crew of about 75 are all active-duty U.S. Navy sailors. In 1812 she carried around 450 men, packed into the same space.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'fort-meigs', file: '3-fort-meigs.jpg', short: 'Fort Meigs', date: '1813',
    title: 'Fort Meigs', place: 'Perrysburg, Ohio',
    source: 'photo', credit: 'Madison Stockman, via Google Maps',
    yaw: 0.078, pitchLimit: 1.57,
    intro: `<p>In the West, the war started badly. In August 1812, the British captured Detroit, and British soldiers and their Native American allies threatened the Ohio frontier.</p>
            <p>In early 1813, General <b>William Henry Harrison</b> built Fort Meigs on a bluff above the Maumee River, in what is now Perrysburg, Ohio. That spring and summer, the British and their allies attacked it twice. Today it is a historic site you can visit.</p>`,
    questions: [
      'Why would the Americans build such a large fort at this spot?',
      'How did the soldiers inside protect themselves from cannon fire?'
    ],
    hotspots: [
      {
        id: 'why', x: 960, y: 504, kicker: 'Geography',
        title: 'Why Here?',
        body: `<p>The fort sat at the rapids of the Maumee River, close to Lake Erie and on the way to Detroit. Harrison needed a strong base to protect Ohio's settlers and to store supplies for an army that could take back Detroit.</p>
               <p>As long as Fort Meigs held, the British could not push into Ohio.</p>`,
        connect: `<b>Look ahead:</b> Without good roads, moving an army and its supplies was slow. The real key to the region was Lake Erie. See <button class="jump" data-scene="3">Scene 4: The Battle of Lake Erie</button>.`
      },
      {
        id: 'stockade', x: 1450, y: 531, kicker: 'The Fort',
        title: 'The Stockade',
        body: `<p>A wall of upright logs and earth, about 15 feet high, surrounded almost 10 acres. That made Fort Meigs the largest wooden-walled fort in North America.</p>
               <p>Inside were seven blockhouses and five raised platforms for cannons, called batteries.</p>`
      },
      {
        id: 'blockhouse', x: 1115, y: 536, kicker: 'The Fort',
        title: 'Blockhouses',
        body: `<p>This two-story log building is a <b>blockhouse</b>. Blockhouses were built into the fort's wall. Soldiers inside could fire through the small openings, and from the corners they could shoot along the outside of the wall at anyone trying to climb it.</p>`
      },
      {
        id: 'earthworks', x: 160, y: 542, kicker: 'The Siege',
        title: 'Walls of Dirt',
        body: `<p>Grassy mounds like this one are earthworks. In late April 1813, the British set up cannons across the river and began firing on May 1. Harrison's men had already piled up huge walls of dirt inside the fort.</p>
               <p>Dirt soaks up a cannonball much better than wood does. The bombardment went on for five days and did little damage.</p>`,
        think: 'Why would a pile of dirt protect soldiers better than a log wall?'
      },
      {
        id: 'dudley', x: 1350, y: 488, kicker: 'The Siege',
        title: 'Disaster Across the River',
        body: `<p>On May 5, 1813, about 1,200 Kentucky militiamen arrived to help. Some charged across the river and captured the British cannons. But instead of coming back, many chased the enemy into the woods and were ambushed.</p>
               <p>Nearly 600 Americans were killed or captured, the bloodiest day of the siege. Afterward, when some warriors began killing American prisoners, Tecumseh stepped in and stopped it.</p>`,
        think: 'What does Tecumseh\'s choice to stop the killing of prisoners tell you about him as a leader?'
      },
      {
        id: 'tecumseh', x: 1975, y: 504, kicker: 'The People',
        title: 'Tecumseh',
        body: `<p>The Shawnee leader <b>Tecumseh</b> fought here as an ally of the British, along with about 1,200 warriors from the Wyandot, Shawnee, Potawatomi, Odawa, and Ojibwe nations. He hoped a British victory would stop Americans from taking Native lands.</p>
               <p>In July 1813, during a second siege, Tecumseh tried a trick. His warriors staged a fake battle in the woods to make it look like American reinforcements were under attack, hoping the soldiers would rush out of the fort. The Americans didn't take the bait.</p>`,
        connect: `<b>Remember:</b> Tecumseh and Harrison had met as enemies before. In 1811, Harrison marched on Prophetstown, the headquarters of Tecumseh's confederacy, and after the Battle of Tippecanoe his soldiers burned it.`
      },
      {
        id: 'rebuilt', x: 875, y: 566, kicker: 'Then and Now',
        title: 'Rebuilt, Not Original',
        body: `<p>Almost nothing you see is from 1813. After the sieges, the fort was torn down and rebuilt smaller as a supply depot, and it was abandoned after the war.</p>
               <p>The Ohio Historical Society reconstructed the fort starting in the late 1960s, and the walls were rebuilt again with fresh logs between 2000 and 2003. The person walking in the photo is a modern visitor.</p>`,
        think: 'Why do you think people go to the trouble and expense of rebuilding a fort like this one?'
      },
      {
        id: 'monument', x: 237, y: 429, kicker: 'Memory',
        title: 'The Monument',
        body: `<p>The tall stone obelisk was dedicated in 1908 to the soldiers who died defending Fort Meigs.</p>
               <p>After Perry's victory on Lake Erie, Harrison invaded Canada and won the Battle of the Thames on October 5, 1813, where Tecumseh was killed. Harrison's war fame later helped him win the presidency in 1840.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'lake-erie', file: '4-lake-erie.jpg', short: 'Lake Erie', date: 'Sept. 1813',
    title: 'The Battle of Lake Erie', place: 'Lake Erie, near Put-in-Bay, Ohio',
    source: 'ai', yaw: -0.85, pitchLimit: 1.2,
    intro: `<p>In a region with almost no roads, Lake Erie was the best highway for moving soldiers and supplies. In 1813, 28-year-old <b>Oliver Hazard Perry</b> built a small American fleet at Erie, Pennsylvania, and sailed out to fight the British squadron.</p>
            <p>On September 10, 1813, the two fleets met near Put-in-Bay, Ohio. You are in a small rowboat in the middle of the battle.</p>`,
    questions: [
      'Why would Perry risk his life to get from one ship to another in the middle of a battle?',
      'Look all the way around. What makes a battle between sailing ships different from a battle on land?'
    ],
    hotspots: [
      {
        id: 'lawrence', x: 350, y: 275, kicker: 'The Battle',
        title: 'The Lawrence',
        body: `<p>This battered two-masted ship is the <i>Lawrence</i>, Perry's flagship, which he has just left. She led the American attack and took most of the British fire. By about 2:30 in the afternoon, every gun on her fighting side was knocked out, and four of every five men aboard were killed or wounded.</p>
               <p>Perry left a wounded lieutenant in command. Soon after the rowboat pulled away, the <i>Lawrence</i> lowered her flag in surrender.</p>`,
        think: 'Look at the Lawrence. Why couldn\'t Perry keep fighting from her?'
      },
      {
        id: 'perry', x: 425, y: 365, kicker: 'The People',
        title: 'Oliver Hazard Perry',
        body: `<p>Perry was 28 years old, from Rhode Island. In 1813 he was sent to Erie, Pennsylvania, to finish building a fleet almost from scratch, out of timber cut from the nearby forests. His ships were ready by late summer.</p>
               <p>Paintings of this moment usually show him standing up in the boat as cannonballs splash around him. No one can be sure he really stood, but everyone agrees the half-mile row through heavy fire was a huge risk.</p>`,
        think: 'What might have happened to the battle if Perry had been hit during this row?'
      },
      {
        id: 'pennant', x: 395, y: 440, kicker: 'The Flag',
        title: '"Don\'t Give Up the Ship"',
        body: `<p>Under Perry's arm is his blue battle flag. Its white letters read DONT GIVE UP THE SHIP. Those were the dying words of Captain James Lawrence, killed three months earlier when the British captured his ship, the <i>Chesapeake</i>. Perry named his flagship after him.</p>
               <p>Margaret Forster Steuart and her family in Erie sewed the flag in just a few days. Perry took it down and carried it with him in the boat. The original is displayed today at the U.S. Naval Academy in Annapolis, Maryland.</p>`,
        connect: `<b>Remember the <i>Chesapeake</i>?</b> She was the same ship the British warship <i>Leopard</i> fired on in 1807. See <button class="jump" data-scene="0">Scene 1: Impressment at Sea</button>.`
      },
      {
        id: 'rowers', x: 900, y: 470, kicker: 'The People',
        title: 'The Rowers',
        body: `<p>Perry's crews were a mix of sailors, soldiers, and volunteers. Historians estimate that one in ten or more of his men were Black. A later account names one of the oarsmen in this boat as Hannibal Collins, a freed slave from Newport, Rhode Island, though the records can't confirm it.</p>
               <p>Before the battle, Perry complained that the men sent to him were "a motley set, blacks, Soldiers, and boys." His commander, Isaac Chauncey, wrote back that he had "yet to learn that the Color of the skin, or cut and trimmings of the coat, can effect a man's qualifications or usefulness."</p>`,
        think: 'What does Chauncey\'s answer tell you about how he judged his sailors?'
      },
      {
        id: 'british', x: 690, y: 265, kicker: 'The Enemy',
        title: 'The British Squadron',
        body: `<p>The two big three-masted ships are the British flagship <i>Detroit</i> and the <i>Queen Charlotte</i>. Their commander, Robert Barclay, was a veteran of the wars against Napoleon. His ships were short of trained sailors, so many of the men aboard were soldiers.</p>
               <p>Both ships had taken a pounding from the <i>Lawrence</i>. Barclay was badly wounded, and the captain of the <i>Queen Charlotte</i> was killed.</p>`
      },
      {
        id: 'niagara', x: 1150, y: 270, kicker: 'The Battle',
        title: 'The Niagara',
        body: `<p>Half a mile ahead is the <i>Niagara</i>, the <i>Lawrence</i>'s twin, almost untouched. Her commander, Jesse Elliott, had kept her back from the fight. Some officers accused him of holding back on purpose; Elliott blamed confusing signals. People argued about it for years.</p>
               <p>Perry climbed aboard, took command, and sailed the <i>Niagara</i> straight through the British line, firing from both sides at once. The <i>Detroit</i> and <i>Queen Charlotte</i> had tangled together while trying to turn and could barely fight back.</p>`,
        connect: `<b>Then and now:</b> A reconstruction of the <i>Niagara</i> still sails out of Erie, Pennsylvania.`
      },
      {
        id: 'schooners', x: 1300, y: 315, kicker: 'The Battle',
        title: 'The Small Ships',
        body: `<p>Perry had nine ships against the British six. Besides the two brigs, most of his were small schooners like these, some carrying only one or two big guns.</p>
               <p>When Perry reached the <i>Niagara</i>, Jesse Elliott rowed off to bring these schooners into the fight, and they joined the final attack.</p>`
      },
      {
        id: 'highway', x: 1010, y: 345, kicker: 'Geography',
        title: 'A Highway Made of Water',
        body: `<p>In 1813 the land around Lake Erie had almost no roads. Soldiers, food, cannons, and gunpowder moved fastest by water. The British army at Detroit and Tecumseh's warriors depended on supplies shipped across this lake.</p>
               <p>Whoever controlled Lake Erie controlled the whole region.</p>`
      },
      {
        id: 'victory', x: 865, y: 300, kicker: 'The Result',
        title: '"We Have Met the Enemy"',
        body: `<p>A few minutes after 3 o'clock, the four largest British ships surrendered one by one, and the two smallest were caught trying to escape.</p>
               <p>Perry wrote a short report to General Harrison: "We have met the enemy and they are ours; two ships, two brigs, one schooner and one sloop." (He actually got the count of ship types slightly wrong.)</p>`,
        connect: `<b>What came next:</b> With the lake in American hands, Harrison carried his army across to Canada. See the last hotspot in <button class="jump" data-scene="2">Scene 3: Fort Meigs</button>.`
      },
      {
        id: 'islands', x: 30, y: 335, kicker: 'Then and Now',
        title: 'Put-in-Bay Today',
        body: `<p>Low islands like these mark the western end of Lake Erie. Perry's fleet anchored at Put-in-Bay, Ohio, on South Bass Island, before the battle.</p>
               <p>Today a 352-foot column, Perry's Victory and International Peace Memorial, stands at Put-in-Bay. It honors the battle and the lasting peace between the United States, Britain, and Canada. Three American and three British officers killed in the battle are buried beneath it.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'presidents-house', file: '5-presidents-house.jpg', short: 'Washington', date: 'Aug. 1814',
    title: "The President's House", place: 'Washington, D.C., August 24, 1814',
    source: 'ai', yaw: -0.45, pitchLimit: 1.2,
    intro: `<p>In August 1814, a British army landed in Maryland and marched toward Washington, D.C. On August 24 it defeated the American militia at Bladensburg, just a few miles from the capital.</p>
            <p>At the President's House, the table had been set for a 3 o'clock dinner. Then word came that the army was retreating. You are in the dining room as the house is being abandoned.</p>`,
    questions: [
      'If you had only minutes, what in this room would you try to save, and why?',
      'Two people who were there told different stories about this afternoon. How can historians decide whom to believe?'
    ],
    hotspots: [
      {
        id: 'table', x: 1000, y: 480, kicker: 'The Day',
        title: 'A Dinner Never Eaten',
        body: `<p>Paul Jennings later remembered that he set this table himself for a 3 o'clock dinner. President Madison was expected back with members of his Cabinet and army officers, so Jennings brought up ale, cider, and wine and put them in coolers.</p>
               <p>None of them ever sat down to it. Hours later, British officers ate the dinner and drank the wine themselves.</p>`
      },
      {
        id: 'bladensburg', x: 980, y: 315, kicker: 'The Battle',
        title: 'Bad News from Bladensburg',
        body: `<p>That afternoon, American militia met the British army at Bladensburg, Maryland, a few miles away. President Madison himself rode out to watch. The Americans broke and ran so fast that people later mocked the battle as the "Bladensburg Races."</p>
               <p>Around 3 o'clock, James Smith, a free Black man who had ridden out with the President, galloped up to the house shouting that the army was retreating.</p>`
      },
      {
        id: 'portrait', x: 370, y: 185, kicker: 'The Portrait',
        title: "Washington's Portrait",
        body: `<p>This huge painting is a copy of Gilbert Stuart's famous full-length portrait of George Washington. Historians still argue over whether Stuart painted this copy himself.</p>
               <p>Washington had died only 15 years earlier, and he was the nation's greatest hero. Letting the British carry off his portrait as a trophy would have been a humiliation.</p>`,
        connect: `<b>Then and now:</b> The portrait survived. It hangs today in the East Room of the White House.`
      },
      {
        id: 'who', x: 600, y: 260, kicker: 'Evidence',
        title: 'Who Saved the Portrait?',
        body: `<p>Two people who were there tell different stories. In a letter, Dolley Madison wrote that the portrait was screwed to the wall, so "I have ordered the frame to be broken, and the canvass taken out." That story made her a national heroine.</p>
               <p>Paul Jennings wrote in 1865 that the idea of Mrs. Madison cutting it out herself was "totally false. She had no time for doing it." He said the doorkeeper, Jean Pierre Sioussat, and the gardener, Thomas Magraw, took it down. Dolley's original letter is lost, and the version we have may have been polished for publication years later.</p>`,
        think: 'Use HIPP: think about each writer\'s purpose and point of view. Why might Dolley Madison and Paul Jennings tell this story differently?'
      },
      {
        id: 'jennings', x: 1172, y: 430, kicker: 'The People',
        title: 'Paul Jennings',
        body: `<p>This teenager stands for Paul Jennings, about 15 years old, who was enslaved by the Madisons from his birth at their Virginia plantation, Montpelier, in 1799.</p>
               <p>In 1847, Senator Daniel Webster paid for his freedom, and Jennings worked off the cost. The next year he helped plan the largest escape attempt by enslaved people in American history, aboard a ship called the <i>Pearl</i>. His 1865 memoir, <i>A Colored Man's Reminiscences of James Madison</i>, is considered the first White House memoir.</p>`
      },
      {
        id: 'silver', x: 1290, y: 368, kicker: 'The Day',
        title: 'Saving the Silver',
        body: `<p>As the household fled, servants grabbed whatever valuables they could. According to Jennings, Dolley Madison left in her carriage with only the silver she could fit into her reticule (a small handbag).</p>
               <p>After she was gone, a crowd ran through the house stealing silver and anything else they could carry, before the British even arrived.</p>`
      },
      {
        id: 'wagon', x: 850, y: 320, kicker: 'The Portrait',
        title: 'The Getaway Wagon',
        body: `<p>Jennings said the portrait was sent off in a wagon, along with some large silver urns and other valuables.</p>
               <p>Two men from New York, Jacob Barker and Robert De Peyster, took charge of the painting and hid it outside the city until the danger had passed.</p>`
      },
      {
        id: 'mistake', x: 1117, y: 360, kicker: 'AI Check',
        title: 'Spot the Mistake',
        body: `<p>AI images can get small details wrong. Look at the bottles on the sideboard: they look like modern wine bottles with paper labels.</p>
               <p>In 1814, bottles were hand-blown from dark glass and rarely had labels, and wine was usually poured into glass decanters, like the one on the table, before it was served.</p>`,
        think: 'What else in this scene would you want to check before you trusted it?'
      },
      {
        id: 'burning', x: 722, y: 420, kicker: 'That Night',
        title: "The President's House Burns",
        body: `<p>The British army reached Washington that evening. Led by Admiral George Cockburn and General Robert Ross, soldiers entered this house, ate the dinner, piled up the furniture, and set it on fire. They burned the Capitol and other government buildings too.</p>
               <p>The next day a violent storm swept through the city and helped put out some of the fires. Only the scorched stone walls of the President's House were left standing.</p>`,
        connect: `<b>Look ahead:</b> Ross marched on Baltimore next. See <button class="jump" data-scene="5">Scene 6: Fort McHenry</button>. With their house destroyed, the Madisons moved to <button class="jump" data-scene="7">the Octagon</button>.`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'fort-mchenry', file: '6-fort-mchenry.jpg', short: 'Fort McHenry', date: 'Sept. 1814',
    title: 'Fort McHenry', place: 'Baltimore, Maryland',
    source: 'photo', credit: 'Amy Pietrowski, via Google Maps',
    yaw: 0.179, pitchLimit: 1.57,
    intro: `<p>Less than three weeks after burning Washington, the British went after Baltimore, one of the largest cities in the country. To reach it by water, their warships had to get past <b>Fort McHenry</b>.</p>
            <p>On the morning of September 13, 1814, they began firing bombs and rockets at the fort. You are standing on the fort's walls, looking out over the water where the British fleet anchored.</p>`,
    questions: [
      'Why couldn\'t the fort\'s guns simply sink the British ships?',
      'How could a fort "win" a battle without destroying a single enemy ship?'
    ],
    hotspots: [
      {
        id: 'star', x: 520, y: 578, kicker: 'The Fort',
        title: 'A Star-Shaped Fort',
        body: `<p>From above, Fort McHenry is shaped like a five-pointed star. Each point let soldiers fire along the walls beside it, so attackers had no blind spot to hide in.</p>
               <p>The fort was built around 1800 and named for James McHenry, who had been George Washington's Secretary of War.</p>`
      },
      {
        id: 'fleet', x: 1300, y: 536, kicker: 'The Attack',
        title: 'Where the Fleet Waited',
        body: `<p>The British bomb ships and a rocket ship anchored about two miles out across this water. From there they could hit the fort, but the fort's guns could not reach them.</p>
               <p>For 25 hours they fired 200-pound exploding bombs from huge mortars, along with rockets that streaked across the sky. The defenders could do little but take cover and wait.</p>`,
        connect: `<b>Listen for it:</b> "The rockets' red glare, the bombs bursting in air" describes exactly what happened here.`
      },
      {
        id: 'channel', x: 1650, y: 534, kicker: 'The Defense',
        title: 'Blocking the Harbor',
        body: `<p>To keep British warships from sailing up to the city, Baltimore's defenders sank a line of eight to ten merchant ships across the narrowest part of the channel and stretched a heavy chain across it.</p>
               <p>The British fleet never got past the fort.</p>`
      },
      {
        id: 'flag', x: 148, y: 374, kicker: 'The Flag',
        title: 'The Great Garrison Flag',
        body: `<p>The fort's commander, Major George Armistead, wanted a flag so big the British could not miss it. Mary Pickersgill, a Baltimore flag maker, sewed it with her daughter, two nieces, and <b>Grace Wisher</b>, a 13-year-old African American indentured servant (a girl bound by contract to work in Pickersgill's household). It was 30 by 42 feet, with 15 stars and 15 stripes, and each stripe was two feet wide.</p>
               <p>During the rainy bombardment, a smaller "storm flag" probably flew. On the morning of September 14, the giant flag was flying. The flag here today is a replica. The real one is in the Smithsonian.</p>`
      },
      {
        id: 'key', x: 1900, y: 525, kicker: 'The People',
        title: 'Francis Scott Key',
        body: `<p>Key, a lawyer, had sailed out to the British fleet to win the release of an American prisoner, Dr. William Beanes. The British agreed but held Key with their fleet until the attack was over, so he watched the bombardment from a ship out on the water.</p>
               <p>At dawn he saw the big flag still flying over the fort and wrote a poem called "Defence of Fort M'Henry." Set to music, it became "The Star-Spangled Banner." Congress made it the national anthem in 1931.</p>`
      },
      {
        id: 'guns', x: 1100, y: 556, kicker: 'Then and Now',
        title: 'Wrong Guns!',
        body: `<p>These giant cannons are <b>Rodman guns</b>, made around the time of the Civil War, about 50 years after the British attack. They were not here in 1814.</p>
               <p>The fort's defenders in 1814 used smaller cannons, many of them in batteries along the water.</p>`,
        think: 'Why is it important to know which parts of a historic site are from the time you are studying?'
      },
      {
        id: 'baltimore', x: 255, y: 497, kicker: 'The Big Picture',
        title: 'Baltimore',
        body: `<p>In 1814, Baltimore was the third-largest city in the United States. Its shipyards built fast ships, and its <b>privateers</b> (privately owned armed ships) captured hundreds of British merchant ships. The British wanted to punish the city.</p>
               <p>While the fleet attacked the fort, a British army marched toward the city by land. Its commander, General Robert Ross, was killed on the way, and once the fleet failed to get past the fort, the army turned back. Ross was the same general who had burned Washington.</p>`,
        connect: `<b>Look back:</b> <button class="jump" data-scene="4">Scene 5: The President's House</button>.`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'chalmette', file: '7-chalmette.jpg', short: 'New Orleans', date: 'Jan. 1815',
    title: 'The Battle of New Orleans', place: 'Chalmette, Louisiana',
    source: 'photo', credit: 'Google Maps',
    yaw: -0.068, pitchLimit: 1.57,
    intro: `<p>In late 1814, a large British army sailed into the Gulf of Mexico to capture <b>New Orleans</b>, the port that controlled trade on the Mississippi River. General <b>Andrew Jackson</b> gathered a mixed army to stop them.</p>
            <p>On the morning of January 8, 1815, the British attacked Jackson's line here, on plantation fields a few miles downriver from the city.</p>`,
    questions: [
      'Look across the field. Why was attacking straight across it so dangerous?',
      'Who was in Jackson\'s army, and what does that tell you about New Orleans?'
    ],
    hotspots: [
      {
        id: 'line', x: 900, y: 850, kicker: 'The Defense',
        title: "Jackson's Line",
        body: `<p>This raised, board-lined strip is a rebuilt section of Jackson's line. The Americans dug out an old ditch called the Rodriguez Canal and piled the mud behind it into a wall about shoulder high, thick enough to stop a cannonball.</p>
               <p>The line stretched about a mile, from the Mississippi River to a cypress swamp, so the British could not simply go around it.</p>`
      },
      {
        id: 'canal', x: 1260, y: 730, kicker: 'The Defense',
        title: 'The Canal',
        body: `<p>In front of the wall ran the canal, which Jackson's men widened, deepened, and partly filled with water.</p>
               <p>To reach the defenders, attackers first had to cross the ditch and then climb a slippery mud wall while men on top fired down at them. Some British soldiers carried ladders and bundles of sticks to help them cross.</p>`
      },
      {
        id: 'field', x: 1080, y: 655, kicker: 'The Attack',
        title: 'The Open Field',
        body: `<p>The British attacked across this flat field, with almost nothing to hide behind. Morning fog hid them at first, but when it lifted they were in plain view.</p>
               <p>American cannons and rifles tore into their ranks. Most of the fighting was over in about 30 minutes, and more than 2,000 British soldiers were killed, wounded, or captured. The Americans reported only 13 killed.</p>`,
        think: 'Imagine you are a British soldier at the edge of this field. What would you be thinking?'
      },
      {
        id: 'british', x: 700, y: 650, kicker: 'The People',
        title: 'The British Army',
        body: `<p>Many of the British soldiers were experienced veterans who had fought Napoleon's armies in Spain. Their commander, General Sir Edward Pakenham, was killed leading the attack.</p>
               <p>Experience did not help them here. Marching in close ranks across open ground toward a dug-in enemy was a recipe for disaster.</p>`
      },
      {
        id: 'army', x: 330, y: 760, kicker: 'The People',
        title: "Jackson's Army",
        body: `<p>Jackson's defenders were one of the most mixed armies in American history: U.S. Army regulars, riflemen from Tennessee and Kentucky, New Orleans militia, battalions of free men of color, Choctaw warriors, and Baratarian pirates who served under Jean Lafitte and were expert gunners.</p>
               <p>Many of them did not speak the same language, and some had been enemies of the U.S. government only weeks before.</p>`,
        think: 'Why would Jackson accept help from pirates? What did each group have to gain by fighting?'
      },
      {
        id: 'builders', x: 2200, y: 860, kicker: 'The People',
        title: 'Who Dug the Line?',
        body: `<p>Soldiers did not build this line alone. Enslaved people from nearby plantations were put to work digging the canal and piling up the mud wall, alongside soldiers and free men of color.</p>`,
        think: 'Enslaved men helped build the wall that defended the United States. How might they have felt about that work?'
      },
      {
        id: 'treaty', x: 1500, y: 640, kicker: 'The Big Picture',
        title: 'Two Weeks Too Late',
        body: `<p>The Treaty of Ghent had been signed in Europe on December 24, 1814, but news crossed the ocean by sailing ship, which took weeks. Nobody here knew.</p>
               <p>The battle did not change the treaty, but it changed how Americans remembered the war.</p>`,
        connect: `<b>Look ahead:</b> <button class="jump" data-scene="7">Scene 8: Peace at the Octagon</button>.`
      },
      {
        id: 'jackson', x: 600, y: 640, kicker: 'The People',
        title: 'A National Hero',
        body: `<p>The victory made Andrew Jackson, already nicknamed "Old Hickory," the most famous man in America. He rode that fame all the way to the White House in 1828.</p>`,
        connect: `<b>Look ahead:</b> Jackson is at the center of Unit 8, Jacksonian America.`
      },
      {
        id: 'monument', x: 1985, y: 560, kicker: 'Memory',
        title: 'The Chalmette Monument',
        body: `<p>Louisiana began building this stone obelisk in 1855 to honor the battle, but money ran out and the Civil War got in the way. It was not finished until 1908.</p>`
      },
      {
        id: 'later', x: 1795, y: 592, kicker: 'Then and Now',
        title: 'What Came Later',
        body: `<p>The white house in the distance, the Malus-Beauregard House, was built around 1833, almost 20 years after the battle. Nearby is a national cemetery started in 1864 for Union soldiers of the Civil War. The tall smokestack on the horizon belongs to modern industry.</p>
               <p>On January 8, 1815, you would have seen only flat fields, the river levee, and the edge of the swamp.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'octagon', file: '8-octagon.jpg', short: 'Octagon House', date: 'Feb. 1815',
    title: 'Peace at the Octagon', place: 'Washington, D.C., February 17, 1815',
    source: 'ai', yaw: -0.1, pitchLimit: 1.2,
    intro: `<p>With the President's House burned, James and Dolley Madison moved into a house nearby called the Octagon. In December 1814, American and British diplomats signed a peace treaty in the city of Ghent, in present-day Belgium. The treaty took almost two months to cross the ocean, and it reached Washington after the news of Jackson's victory at New Orleans.</p>
            <p>On February 16, 1815, the Senate approved the treaty. On February 17, President Madison approved it in this round upstairs room.</p>`,
    questions: [
      'The treaty put things back the way they were before the war. So why were Americans celebrating?',
      'Which earlier scene in this tour do you think mattered most to how the war ended? Defend your choice.'
    ],
    hotspots: [
      {
        id: 'house', x: 945, y: 300, kicker: 'The Place',
        title: 'The Octagon',
        body: `<p>The Octagon was the winter townhouse of John Tayloe III, a wealthy Virginia planter. It was designed by William Thornton, the first architect of the U.S. Capitol. Despite its name, the house doesn't actually have eight sides.</p>
               <p>The Madisons moved in on September 8, 1814, two weeks after the fire, and President Madison set up his office in this round study above the front door. Today the house is a museum.</p>`
      },
      {
        id: 'messenger', x: 368, y: 380, kicker: 'The People',
        title: 'News Travels Slowly',
        body: `<p>The treaty was signed in Ghent on December 24, 1814, but a copy had to cross the Atlantic by sailing ship. It reached Washington in mid-February, almost two months later, and after the news of Jackson's victory at New Orleans.</p>
               <p>Paul Jennings remembered the night the news of peace arrived. A family member ran to the head of the stairs crying "Peace! Peace!", wine was handed out to the servants, and Jennings played the "President's March" on his violin.</p>`,
        connect: `<b>Look back:</b> <button class="jump" data-scene="4">Scene 5: The President's House</button> and <button class="jump" data-scene="6">Scene 7: The Battle of New Orleans</button>.`
      },
      {
        id: 'monroe', x: 505, y: 360, kicker: 'The People',
        title: 'James Monroe',
        body: `<p>As Secretary of State, James Monroe handled the treaty. On February 17 he exchanged the signed copies with the British minister in Washington, and the war officially ended. (No record tells us exactly who stood in this room that day. The AI image is a reasonable guess.)</p>
               <p>Monroe still dressed in the old-fashioned knee breeches of the Revolution. Two years later he was elected president in a landslide.</p>`,
        connect: `<b>Look ahead:</b> Monroe's presidency became the "Era of Good Feelings," in Section 5 of your notes.`
      },
      {
        id: 'madison', x: 640, y: 400, kicker: 'The People',
        title: 'President Madison',
        body: `<p>James Madison was 63 years old, about 5 feet 4 inches tall and slight. He was the smallest president in American history, and he almost always dressed in black.</p>
               <p>He had asked Congress to declare war in 1812. Critics called it "Mr. Madison's War." Now, after his capital had been burned, he was signing the peace.</p>`
      },
      {
        id: 'treaty', x: 720, y: 455, kicker: 'The Treaty',
        title: 'The Treaty of Ghent',
        body: `<p>The treaty put things back the way they were before the war. No land changed hands, and the border with Canada stayed where it was. The Senate approved it without a single vote against it on February 16, 1815.</p>
               <p>The treaty never mentioned impressment, one of the main reasons the war began. But Napoleon had been defeated in 1814, so Britain no longer needed so many sailors, and impressment stopped anyway.</p>`,
        think: 'Why would the United States agree to a peace treaty that said nothing about impressment?'
      },
      {
        id: 'hartford', x: 1040, y: 300, kicker: 'Politics',
        title: 'Bad Timing',
        body: `<p>While Madison was approving the treaty, a group of New England Federalists was in Washington. They brought complaints from the Hartford Convention, a meeting held to protest the war and the British blockade that was ruining New England's trade.</p>
               <p>They arrived just as the city was celebrating New Orleans and the peace. Their protest now looked disloyal, and the Federalist Party never recovered.</p>`
      },
      {
        id: 'capital', x: 1300, y: 280, kicker: 'The Capital',
        title: 'A Capital in Ruins',
        body: `<p>Outside these windows, Washington was still a small town of muddy streets, scattered houses, and empty lots. A few blocks away stood the burned shells of the President's House and the Capitol.</p>
               <p>After the fire, some members of Congress wanted to move the capital to another city. Congress decided to stay and rebuild. The President's House was not ready to live in again until 1817.</p>`
      },
      {
        id: 'whowon', x: 680, y: 330, kicker: 'The Big Picture',
        title: 'Who Won the War?',
        body: `<p>Neither the United States nor Britain gained any land. But Americans came out proud that they had stood up to the world's strongest nation again, and many called it the "Second War for Independence."</p>
               <p>The biggest losers were Native nations. Tecumseh was dead, his confederacy was broken, and Britain no longer backed Native resistance south of the Great Lakes. American settlers poured into the lands of the Old Northwest.</p>`,
        think: 'Did the United States win the War of 1812, or was it a tie? Who do you think really lost?'
      }
    ]
  }
];
