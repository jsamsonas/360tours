// =====================================================================
// THE FIRST INDUSTRIAL REVOLUTION: 360 TOUR CONTENT
// Edit the text below to change what students read. Each hotspot's x and
// y are pixel positions on that scene's panorama image.
// To link to another scene inside any text, use:
//   <button class="jump" data-scene="N">Scene name</button>
// where N is the scene's position in the list, starting at 0.
// =====================================================================

export const TOUR_TITLE = 'The First Industrial Revolution';

export const WELCOME = `
  <div class="card">
    <div class="kicker">A 360° tour</div>
    <h2>The First Industrial Revolution</h2>
    <p>Between about 1750 and 1850, Britain became the first country in the world to industrialize. In this tour you will visit seven places, moving forward in time from the 1780s to the 1840s, and see how changes in farming, fuel, machines, and transportation fit together.</p>
    <ol class="scene-list">
      <li><b>A Midlands farm</b>, c. 1785</li>
      <li><b>A weaver's cottage</b>, c. 1780</li>
      <li><b>A coal mine</b>, c. 1790</li>
      <li><b>An ironworks</b>, c. 1800</li>
      <li><b>A cotton mill</b>, c. 1815–1820</li>
      <li><b>The canal and the railway</b>, 1831</li>
      <li><b>A Manchester court</b>, early 1840s</li>
    </ol>
    <p><b>How to explore:</b> drag to look around, and click the numbered markers to learn about what you see. Visited markers turn green. Use the scene bar at the bottom to move between places.</p>
    <button class="start" type="button" data-scene="0">Begin the tour</button>
    <p class="note">Every scene is an AI-generated reconstruction, not a photograph. Each was checked against what historians know about the period, but details are approximate.</p>
  </div>`;

export const REFLECTION = `
  <div class="card">
    <div class="kicker">End of the tour</div>
    <h2>Putting It Together</h2>
    <p>You have followed the First Industrial Revolution from the fields to the city. Use evidence from the scenes to answer these questions.</p>
    <ol>
      <li>Coal appears in almost every scene. Trace its role from the mine (Scene 3) to the Manchester court (Scene 7).</li>
      <li>Choose one person from the weaver's cottage (Scene 2) and one from the cotton mill or the Manchester court (Scenes 5 and 7). How did industrialization change the way they worked and lived?</li>
      <li>Who benefited most from the First Industrial Revolution, and who paid the costs? Use evidence from at least three scenes.</li>
      <li>Which conditions in the Manchester court help explain the rise of reform movements, labor unions, and the ideas of Marx and Engels?</li>
    </ol>
    <button class="start" type="button" data-welcome="1">Back to the start</button>
  </div>`;

export const SCENES = [
  // -------------------------------------------------------------------
  {
    id: 'farm', file: '1-farm.jpg', short: 'Farm', date: 'c. 1785',
    title: 'A Midlands Farm', place: 'English Midlands, c. 1785',
    pitchLimit: 1.2,
    intro: `<p>Before the factories came, the way Britain farmed was already changing. New crops, new methods, and the enclosure of open land let fewer farmers grow more food. That food fed a fast-growing population, and the people no longer needed on the land became the workers of the new industries.</p>`,
    questions: [
      'How did changes on farms help make an industrial revolution possible?',
      'Compare the two sides of the lane. Who gained from enclosure, and who lost?'
    ],
    hotspots: [
      {
        id: 'openfield', x: 1200, y: 440, kicker: 'Before Enclosure',
        title: 'The Open Field',
        body: `<p>Across the lane is the old way of farming. For centuries, a village's farmland lay in a few huge, unfenced fields divided into long, narrow strips. Each family farmed strips scattered across the fields, and everyone grazed animals on the common land.</p>
               <p>The system shared good and bad land fairly, but it made change hard. Everyone had to plant the same crops at the same time, animals mixed freely, and no one could improve their own strips without the agreement of their neighbors.</p>`,
        think: 'Why would a farmer who wanted to try a new crop or machine find the open field frustrating?'
      },
      {
        id: 'enclosure', x: 400, y: 560, kicker: 'Enclosure',
        title: 'Hedges, Fences, and Enclosure',
        body: `<p>On this side of the lane, the land has been <b>enclosed</b>. The scattered strips and common land were combined into compact fields, each held by one farmer and fenced or hedged off. Between about 1750 and 1830, Parliament passed thousands of enclosure acts, usually at the request of the large landowners who held most of a parish's land.</p>
               <p>Enclosed farms were easier to drain, improve, and farm for profit, and harvests rose.</p>`,
        connect: `<b>Historians debate</b> how much enclosure drove people off the land. It created some new work (planting hedges, digging ditches, draining fields), but it ended many poor families' rights to graze animals and gather fuel on the commons.`
      },
      {
        id: 'family', x: 700, y: 430, kicker: 'The People',
        title: 'Leaving the Land',
        body: `<p>This cottager family is carrying what they own. Poor families often had no written proof of their right to use the commons, so enclosure could leave them with little or no compensation. Without a cow on the common or a strip to farm, many became wage laborers, and some moved to the growing towns.</p>
               <p>Together with a rising population, this created the large pool of workers that the new mines and factories needed.</p>`,
        connect: `<b>Look ahead:</b> Families like this one may end up in a court like the one in <button class="jump" data-scene="6">Scene 7: Manchester</button>.`
      },
      {
        id: 'drill', x: 490, y: 390, kicker: 'Technology',
        title: 'The Seed Drill',
        body: `<p>Traditionally, seed was scattered by hand ("broadcasting"). Much of it was wasted or eaten by birds, and the plants came up in a tangle. Jethro Tull's horse-drawn seed drill (about 1701) dropped seed at an even depth in straight rows.</p>
               <p>Straight rows wasted less seed, and workers could hoe between the rows to kill weeds. Tull promoted his methods in a 1731 book on what he called "horse-hoeing husbandry." Seed drills spread slowly, though, and many farmers were still sowing by hand in the 1780s.</p>`
      },
      {
        id: 'rotation', x: 230, y: 470, kicker: 'New Methods',
        title: 'Turnips, Clover, and Crop Rotation',
        body: `<p>These workers are hoeing turnips planted in rows. Under the old system, part of the land was left fallow (unplanted) each year to recover. The <b>Norfolk four-course rotation</b>, promoted in the 1730s by Charles "Turnip" Townshend, cycled wheat, turnips, barley, and clover instead, so no field had to sit idle.</p>
               <p>Clover enriched the soil (we now know it adds nitrogen), and turnips and clover fed animals through the winter. More animals meant more manure, and more manure meant better harvests.</p>`,
        think: 'How does this rotation create a cycle in which each improvement feeds the next?'
      },
      {
        id: 'livestock', x: 60, y: 395, kicker: 'New Methods',
        title: 'Selective Breeding',
        body: `<p>Robert Bakewell (1725–1795) of Dishley in Leicestershire bred only his best animals with each other, choosing them for traits he wanted, such as fast growth and plenty of meat. His New Leicester sheep and improved Longhorn cattle grew larger and fattened faster.</p>
               <p>Better winter feed from turnips and clover made it possible to keep more and bigger animals, and more meat reached the markets of the growing towns.</p>`
      },
      {
        id: 'farmer', x: 785, y: 470, kicker: 'The People',
        title: 'Farming for Profit',
        body: `<p>The man on horseback is a prosperous tenant farmer. Large landowners rented enclosed land in big farms to tenants like him. He hires laborers and farms to sell in the town markets, not just to feed his own family.</p>
               <p>Writers such as Arthur Young toured the country promoting the new methods, and "improving" landowners competed to raise their yields and rents.</p>`,
        think: 'Compare this farmer with the cottager family walking down the lane. Who gained the most from the agricultural revolution?'
      },
      {
        id: 'village', x: 1220, y: 345, kicker: 'Population',
        title: 'A Growing Population',
        body: `<p>England's population grew from about 5.8 million in 1751 to about 8.7 million in 1801, an increase of roughly half in fifty years, and it kept climbing.</p>
               <p>More food helped make that growth possible. Historians also point to falling death rates and to people marrying younger and having more children. A bigger population meant more workers for industry and more customers for goods like cheap cotton cloth.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'cottage', file: '2-cottage.jpg', short: 'Cottage', date: 'c. 1780',
    title: "A Weaver's Cottage", place: 'Pennine hills of Lancashire, c. 1780',
    pitchLimit: 1.2,
    intro: `<p>Before factories, most cloth in England was made in homes like this one. A merchant supplied the raw material, and the whole family worked together to turn it into cloth. This was the <b>domestic system</b>, also called the <b>putting-out system</b>. The machines that would eventually move this work into factories were invented to solve problems that families like this one faced.</p>`,
    questions: [
      'How was work organized before factories? Who controlled the pace of work?',
      'What bottleneck in this room did inventors try to solve?'
    ],
    hotspots: [
      {
        id: 'merchant', x: 715, y: 380, kicker: 'The Domestic System',
        title: 'The Putting-Out System',
        body: `<p>The man at the door is a merchant, sometimes called a putter-out. He owns the raw cotton. He "puts it out" to families like this one, collects the finished cloth, and pays them by the piece. Then he sells the cloth in the markets.</p>
               <p>The family owns its tools but not the materials, and earns only what the merchant pays. When trade was slow, merchants could cut the rate or stop sending work.</p>`,
        connect: `<b>Compare:</b> In <button class="jump" data-scene="4">Scene 5: the cotton mill</button>, the owner brings the workers to the machines instead of sending the work out to homes.`
      },
      {
        id: 'loom', x: 330, y: 400, kicker: 'Technology',
        title: 'The Handloom and the Flying Shuttle',
        body: `<p>The father is weaving cloth on a handloom, usually the job of the man of the house. John Kay's <b>flying shuttle</b> (1733) let a weaver knock the shuttle across the loom with a cord and a stick instead of passing it from hand to hand, so one weaver could make wider cloth much faster.</p>
               <p>Faster weaving created a new problem: weavers now used up thread faster than spinners could make it.</p>`
      },
      {
        id: 'wheel', x: 845, y: 450, kicker: 'Technology',
        title: 'The Spinning Wheel',
        body: `<p>The daughter spins on a spinning wheel, drawing out cotton fibers and twisting them into thread one strand at a time. Spinning was mostly women's and girls' work.</p>
               <p>After the flying shuttle, it took several spinners to keep one weaver supplied. This shortage of thread pushed inventors to find a way to spin more than one thread at a time.</p>`,
        think: 'Why do you think the shortage was in spinning and not in weaving?'
      },
      {
        id: 'jenny', x: 1080, y: 500, kicker: 'Technology',
        title: 'The Spinning Jenny',
        body: `<p>The mother is working a <b>spinning jenny</b>, invented by James Hargreaves around 1764 and patented in 1770. Turning the wheel spins a whole row of spindles at once, while she draws the sliding carriage along the frame to stretch and twist the threads. Early jennies had about eight spindles; later ones had eighty or more.</p>
               <p>The jenny was hand-powered and small enough for a cottage, so it fit the domestic system. But hand spinners feared it would take their work. In 1768, a crowd broke into Hargreaves's house and destroyed his machines.</p>`,
        connect: `<b>Look ahead:</b> The water frame needed water power and a large building. See <button class="jump" data-scene="4">Scene 5: the cotton mill</button>.`
      },
      {
        id: 'children', x: 1210, y: 480, kicker: 'The People',
        title: 'Children at Work',
        body: `<p>The children are <b>carding</b>: combing raw cotton between two hand cards to straighten the fibers before spinning.</p>
               <p>Child labor did not begin with the factories. In the domestic system, children worked as soon as they were able, but usually at home, alongside their parents, at the family's own pace.</p>`,
        connect: `<b>Compare:</b> In <button class="jump" data-scene="4">Scene 5: the cotton mill</button>, a carding engine does this job, and children work under an overlooker.`
      },
      {
        id: 'window', x: 540, y: 335, kicker: 'Daily Life',
        title: 'Working by Daylight',
        body: `<p>Weavers' cottages had wide windows to light the loom, and families worked mainly by daylight. They also set their own hours. Many weavers kept "Saint Monday," taking Monday off and then working very long hours later in the week to finish their cloth on time.</p>
               <p>That flexibility would disappear in the factory, where bells and machines set the hours.</p>`
      },
      {
        id: 'cotton', x: 445, y: 520, kicker: 'Materials',
        title: 'Cotton, Linen, and Fustian',
        body: `<p>Hand-spun cotton thread was soft but weak. It worked for the weft (the threads woven across), but it could not stand the strain of the warp (the tightly stretched lengthwise threads). So most "cotton" cloth woven in England at this time was really <b>fustian</b>, with a linen warp and a cotton weft.</p>
               <p>Strong all-cotton cloth became practical only after Richard Arkwright's water frame (1769) spun a tough cotton thread.</p>`
      },
      {
        id: 'hearth', x: 985, y: 380, kicker: 'Daily Life',
        title: 'Home and Workplace',
        body: `<p>Everything happens in one room: cooking, eating, carding, spinning, and weaving. Home and work were the same place, and the family worked as a team.</p>
               <p>Life was not easy. Hours could be long, pay was low, and rooms were cramped. But when work moved into factories, it pulled family members apart for most of the day and took work out of the home.</p>`,
        think: 'What did families lose when work moved out of the home? Did they gain anything?'
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'mine', file: '3-mine.jpg', short: 'Coal mine', date: 'c. 1790',
    title: 'A Coal Mine', place: 'Northeast England, c. 1790',
    pitchLimit: 1.2,
    intro: `<p>Coal was the fuel of the First Industrial Revolution, and Britain had plenty of it. But the deeper miners dug, the more their pits flooded. The first practical steam engines were built to solve that problem, and they began a cycle that would transform Britain: steam engines made it possible to mine more coal, and more coal fueled more steam engines.</p>`,
    questions: [
      'Why was coal so important to industrialization?',
      'How did the steam engine change mining, and how did mining shape the steam engine?'
    ],
    hotspots: [
      {
        id: 'enginehouse', x: 430, y: 300, kicker: 'Steam Power',
        title: 'The Atmospheric Engine',
        body: `<p>Inside this stone engine house is a steam engine of the kind Thomas Newcomen built in 1712 to drain a coal mine near Dudley Castle. Steam fills a large cylinder beneath a piston. A spray of cold water condenses the steam, creating a partial vacuum, and the weight of the atmosphere pushes the piston down. That pull rocks the great beam above.</p>
               <p>It was slow and burned enormous amounts of coal, but it was the first practical machine to turn heat into steady mechanical work.</p>`
      },
      {
        id: 'beam', x: 530, y: 250, kicker: 'Steam Power',
        title: 'The Beam and the Pump',
        body: `<p>As the beam rocks, its outer end raises and lowers heavy pump rods running down the shaft, lifting water out of the mine with every stroke. The water gushes out below.</p>
               <p>Notice the chain. A Newcomen engine could only pull, not push, so a chain was enough to connect the beam to the pump rods.</p>
               <p>Before steam, water was lifted by horse-powered pumps or drained through tunnels, which limited how deep a mine could go. Engines like this one let miners dig far deeper.</p>`,
        think: 'Why would a mine owner be willing to burn tons of coal just to pump out water?'
      },
      {
        id: 'boiler', x: 320, y: 425, kicker: 'Coal and Steam',
        title: 'Coal Feeds the Engine',
        body: `<p>The fire in this boiler house turns water into steam for the engine, and it burns coal from this very pit. James Watt patented a far more efficient engine with a separate condenser in 1769, but collieries kept using older Newcomen engines for decades. They could burn small, broken coal that was too poor to sell.</p>
               <p>This is a feedback loop at the heart of the Industrial Revolution: steam engines let mines produce more coal, and more coal powered more steam engines.</p>`,
        connect: `<b>Look ahead:</b> Watt's engines soon powered ironworks and mills. See the engine house in <button class="jump" data-scene="3">Scene 4: the ironworks</button>.`
      },
      {
        id: 'headframe', x: 1005, y: 410, kicker: 'Mining',
        title: 'The Winding Shaft',
        body: `<p>Coal is lifted out of this second shaft in large baskets, called corves, hanging from a rope that runs over the wheel at the top of the wooden headframe. Miners often rode up and down the shaft the same way, hanging onto the rope.</p>`
      },
      {
        id: 'gin', x: 1195, y: 400, kicker: 'Mining',
        title: 'The Horse Gin',
        body: `<p>Here the power is a horse. As it walks in a circle, a long arm turns the drum on top of the post, winding up the rope and lifting the coal.</p>
               <p>Horses had powered mines for centuries. By the late 1700s, more and more collieries were replacing horse gins with steam winding engines, which could lift more coal, faster, from deeper pits.</p>`
      },
      {
        id: 'children', x: 650, y: 470, kicker: 'The People',
        title: 'Children at the Pit',
        body: `<p>These children are picking stones and waste out of the coal by hand. Underground, the work was worse. Young children worked as <b>trappers</b>, sitting alone in the dark for twelve hours to open and close ventilation doors. Older children hauled coal through tunnels too low for adults.</p>
               <p>In 1842, a government report shocked the public with descriptions and drawings of children and women working underground. That same year, Parliament passed the <b>Mines Act</b>, banning all women and girls, and boys under 10, from working underground.</p>`
      },
      {
        id: 'miners', x: 860, y: 425, kicker: 'The People',
        title: 'Miners and Danger',
        body: `<p>Hewers, the men who cut the coal underground with picks, were often paid by how much coal they produced. The work was deadly. Roof falls, flooding, and explosions of firedamp (methane gas) killed miners regularly. In 1812, an explosion at Felling Colliery near Gateshead killed 92 men and boys.</p>
               <p>Disasters like Felling led to the invention of the Davy safety lamp in 1815.</p>`
      },
      {
        id: 'wagonway', x: 930, y: 520, kicker: 'Transportation',
        title: 'The Wagonway',
        body: `<p>A horse pulling a wagon on rails can move several times more weight than it could on a muddy road. Northeast collieries built networks of wagonways, at first with wooden rails, to carry coal downhill to rivers and ports. By the 1790s, some were switching to iron rails.</p>
               <p>Wagonways were the ancestors of the railways. George Stephenson, who built the first great public railways, began his career working engines at collieries near Newcastle.</p>`,
        connect: `<b>Look ahead:</b> <button class="jump" data-scene="5">Scene 6: the canal and the railway</button>.`
      },
      {
        id: 'coalfield', x: 630, y: 300, kicker: 'The Big Picture',
        title: 'A Coalfield Landscape',
        body: `<p>Smoking engine houses dot the hills. Britain had large coal deposits close to the surface and near rivers and the sea. Output rose roughly fivefold during the 1700s, to around 15 million tons a year by 1800.</p>
               <p>Coal replaced wood and charcoal as the main fuel for homes and industry, freeing Britain from the limits of its shrinking forests.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'ironworks', file: '4-ironworks.jpg', short: 'Ironworks', date: 'c. 1800',
    title: 'An Ironworks', place: 'Severn Gorge, Shropshire, c. 1800',
    pitchLimit: 0.85,
    intro: `<p>Iron was the other great material of the First Industrial Revolution. The Severn Gorge in Shropshire, around Coalbrookdale, was one of the places where cheap iron was born. Here, coal from the mines became coke, coke made iron, and iron built the engines, machines, and bridges of the new industrial age.</p>`,
    questions: [
      'How did coal change the way iron was made?',
      'How did the iron industry and the steam engine help each other grow?'
    ],
    hotspots: [
      {
        id: 'furnace', x: 950, y: 320, kicker: 'The Breakthrough',
        title: 'Coke and the Blast Furnace',
        body: `<p>For centuries, iron was smelted with charcoal, made from wood. As forests shrank, charcoal became scarce and expensive, which limited how much iron Britain could make.</p>
               <p>In 1709, at nearby Coalbrookdale, Abraham Darby I successfully smelted iron using <b>coke</b>, a fuel made by baking coal. Coal was plentiful, so coke-fired furnaces could make far more iron. By 1800, coke had largely replaced charcoal in British blast furnaces.</p>`
      },
      {
        id: 'charging', x: 1110, y: 215, kicker: 'Making Iron',
        title: 'Feeding the Furnace',
        body: `<p>Workers on the bridge tip barrows of three ingredients into the top of the furnace: <b>iron ore</b>; <b>coke</b>, the fuel; and <b>limestone</b>, which combines with impurities to form waste called slag.</p>
               <p>A blast furnace ran without stopping for months or even years. Letting it go cold meant costly repairs, so furnace crews worked long shifts around the clock.</p>`
      },
      {
        id: 'engine', x: 1260, y: 300, kicker: 'Steam Power',
        title: 'Steam Power for the Blast',
        body: `<p>A furnace needs a strong, steady blast of air. Waterwheels drove the bellows at first, but water ran low in dry seasons. In 1776, ironmaster John Wilkinson bought one of the first Boulton and Watt steam engines to blow his furnace at Willey, not far from here.</p>
               <p>Wilkinson's method of boring cannon also produced the accurate cylinders that Watt's engines needed. Iron made better steam engines, and steam engines made more iron.</p>`,
        connect: `<b>Look back:</b> Compare this engine with the pumping engine in <button class="jump" data-scene="2">Scene 3: the coal mine</button>.`
      },
      {
        id: 'tapping', x: 960, y: 460, kicker: 'Making Iron',
        title: 'Tapping the Furnace',
        body: `<p>When enough molten iron has collected at the bottom of the furnace, workers open a hole and let it run out across the sand floor. The glowing stream is well over 1,000 °C (1,800 °F).</p>
               <p>Molten iron could also be poured straight into molds to cast pots, pipes, and machine parts.</p>`
      },
      {
        id: 'pigs', x: 870, y: 535, kicker: 'Making Iron',
        title: 'Pig Iron',
        body: `<p>The molten iron runs into a main channel in the sand, with many short side channels branching off it. To ironworkers it looked like a row of piglets feeding from a sow, so the bars became known as "pigs" and the metal as <b>pig iron</b>.</p>
               <p>Pig iron is hard but brittle. To make tougher wrought iron, it was reheated and stirred by workers called puddlers, using a process Henry Cort patented in 1784.</p>`,
        connect: `<b>The result:</b> British iron production more than tripled between 1788 and 1806, from about 68,000 tons to about 250,000 tons a year.`
      },
      {
        id: 'breaking', x: 380, y: 640, kicker: 'The People',
        title: 'Breaking the Pigs',
        body: `<p>These furnacemen are breaking the cooled pigs apart with sledgehammers so they can be stacked, weighed, and shipped.</p>
               <p>Ironworking was hot, heavy, and dangerous. Burns from molten metal, crushed limbs, and exhaustion were constant risks.</p>`
      },
      {
        id: 'coke', x: 1600, y: 470, kicker: 'Fuel',
        title: 'Making Coke',
        body: `<p>These smoldering mounds are coal being turned into coke. The coal was piled up, set alight, and covered so it burned slowly with little air, driving off tar, gas, and water. What remained burned hotter and cleaner than raw coal.</p>
               <p>Smoke and fumes hung over the gorge day and night. Visitors around 1800 compared the glowing furnaces to scenes from hell, and artists came to paint them.</p>`
      },
      {
        id: 'goods', x: 1460, y: 700, kicker: 'Products',
        title: 'Cast Iron Everywhere',
        body: `<p>Cheap iron found its way into everything: cooking pots, wheels, water pipes, building columns, machine parts, and the cylinders of steam engines.</p>
               <p>The cast-iron columns holding up the floors of the cotton mill came from works like this one.</p>`,
        connect: `<b>Look ahead:</b> <button class="jump" data-scene="4">Scene 5: the cotton mill</button>.`
      },
      {
        id: 'rails', x: 1360, y: 555, kicker: 'Transportation',
        title: 'Iron Rails',
        body: `<p>Horses haul materials around the yard on rails. Coalbrookdale began making cast-iron rails in 1767 to replace wooden ones that wore out quickly. Iron rails would later carry the first steam locomotives.</p>`
      },
      {
        id: 'river', x: 200, y: 380, kicker: 'Transportation',
        title: 'The River Severn',
        body: `<p>The Severn was the gorge's highway. Sailing barges called trows carried iron goods downriver toward Bristol and the sea, far more cheaply than wagons on rough roads.</p>
               <p>Nearby stands the <b>Iron Bridge</b>, completed in 1779 and opened in 1781, the world's first major bridge made of cast iron. Its parts were cast at Coalbrookdale under Abraham Darby III, and it still stands today.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'mill', file: '5-mill.jpg', short: 'Cotton mill', date: 'c. 1815–20',
    title: 'A Cotton Mill', place: 'Water-powered mill, England, c. 1815–1820',
    pitchLimit: 0.85,
    intro: `<p>You are standing on the ground floor of a water-powered cotton spinning mill in an English river valley. Real mills put each stage of production on its own floor. This is the <b>card room</b>, where raw cotton was cleaned, combed, and prepared before going upstairs to be spun into thread.</p>`,
    questions: [
      'How did water power shape where the first factories were built, and who worked in them?',
      'How did one power source driving every machine change the way people worked?',
      'Trace the cotton in this room backward and forward: who handled it before it arrived here, and where did it go next?'
    ],
    hotspots: [
      {
        id: 'river', x: 1645, y: 345, kicker: 'Power',
        title: 'Why Build Here? The River',
        body: `<p>The river outside these windows is the mill's engine. The first large factories were built wherever falling water could turn a wheel, often in remote valleys of Lancashire, Derbyshire, and Cheshire. Richard Arkwright's mill at Cromford (1771) and Samuel Greg's Quarry Bank Mill (1784) are famous examples.</p>
               <p>Remote sites created a labor problem: there were few people nearby, so owners had to recruit workers from elsewhere and often build housing for them.</p>
               <p>Over the following decades, improved steam engines let mills move to towns and coalfields. By the 1830s, steam supplied most of the power in British cotton mills.</p>`,
        think: 'If steam engines already existed, why did so many early mills still rely on water?'
      },
      {
        id: 'shaft', x: 430, y: 560, kicker: 'Power',
        title: 'The Upright Shaft',
        body: `<p>This iron shaft rises from the wheelhouse below, where a large waterwheel turns. Gears speed up the wheel's slow, heavy rotation and send it up through every floor of the mill.</p>
               <p>Everything depended on the water. In a dry summer or a hard frost, the whole mill slowed or stopped, and workers could be made to "make up lost time" later with extra hours. Later Factory Acts specifically allowed water-powered mills to do this.</p>`,
        think: 'How would depending on the weather affect workers’ lives and earnings?'
      },
      {
        id: 'belts', x: 735, y: 290, kicker: 'Power',
        title: 'Line Shafting and Belts',
        body: `<p>The great ceiling gear turns iron shafts that run the length of the room. Pulleys on those shafts drive leather belts down to each machine.</p>
               <p>Because one power source ran every machine at once, the machines, not the workers, set the pace. Everyone had to arrive together, start together, and keep up with machines that never tired. This is the origin of <b>factory discipline</b>: bells, fixed hours, and fines.</p>
               <p>The belts and gears had no guards. Hair, sleeves, or aprons caught in them could cause terrible injuries.</p>`,
        connect: `<b>Compare:</b> In <button class="jump" data-scene="1">Scene 2: the weaver's cottage</button>, families worked at home and set their own pace. How is this different?`
      },
      {
        id: 'cotton', x: 570, y: 640, kicker: 'Global Connections',
        title: 'Raw Cotton',
        body: `<p>Cotton doesn't grow in Britain. Bales arrived through the port of Liverpool, and by the 1810s the United States had become Britain's largest supplier.</p>
               <p>That cotton was grown and picked by enslaved people on plantations in the American South. Eli Whitney's cotton gin (1793) made short-staple cotton profitable to clean, and the endless demand of mills like this one helped drive the expansion of slavery across the Deep South.</p>`,
        connect: `<b>Connect to Unit 2:</b> The Atlantic economy did not end with the slave trade. How does this basket link British factory workers to enslaved workers across the ocean?`
      },
      {
        id: 'carding', x: 790, y: 460, kicker: 'The Machines',
        title: 'The Carding Engine',
        body: `<p>Raw cotton is a tangled mass. Before it can be spun, its fibers must be combed straight. The carding engine does this with a large revolving cylinder covered in thousands of fine wire teeth, working against smaller wire-covered rollers.</p>
               <p>Out comes a thin, filmy web that is gathered into a soft, untwisted rope called a <b>sliver</b>.</p>
               <p>Carding had been slow hand work done at home with paddle-like hand cards. Richard Arkwright's 1775 patent on carding and preparation machinery helped turn it into a continuous, powered process that could keep up with factory spinning.</p>`,
        connect: `<b>Compare:</b> the children carding by hand in <button class="jump" data-scene="1">Scene 2: the weaver's cottage</button>.`
      },
      {
        id: 'cans', x: 895, y: 590, kicker: 'The Machines',
        title: 'Sliver Cans',
        body: `<p>Sliver from the carding engines coils into tall cans like these. Workers, often children, carried full cans to the next machine and brought empty ones back.</p>
               <p>Machines did the processing, but people still did much of the lifting, carrying, and feeding that kept material moving between them.</p>`
      },
      {
        id: 'frames', x: 1660, y: 545, kicker: 'The Machines',
        title: 'Drawing and Roving Frames',
        body: `<p>Sliver is still uneven, so <b>drawing frames</b> combine several slivers and pull them through pairs of rollers, each pair turning faster than the one before. This "roller drafting" makes the strand thinner and more even. The same principle is at the heart of Arkwright's water frame (patented 1769).</p>
               <p><b>Roving frames</b> then add a light twist and wind the strand, now called <b>roving</b>, onto bobbins. The roving goes upstairs to the spinning floors, where water frames or spinning mules turn it into thread.</p>`,
        connect: `<b>Compare:</b> The spinning jenny in <button class="jump" data-scene="1">Scene 2</button> was hand-cranked and small enough for a cottage. Why did the water frame require a factory?`
      },
      {
        id: 'overlooker', x: 680, y: 380, kicker: 'The People',
        title: 'The Overlooker',
        body: `<p>The man in the top hat is an overlooker, a supervisor who kept the room working. Overlookers enforced the mill's rules: arrive on time, don't talk, don't leave your machine. Breaking a rule usually meant a fine taken out of wages.</p>
               <p>Overlookers were under pressure to keep output high, and children could be beaten to keep them alert. Former child workers described beatings with straps in testimony to Parliament's Sadler Committee in 1832.</p>`,
        think: 'Why might mill owners rely on fines and rules rather than simply paying higher wages?'
      },
      {
        id: 'women', x: 1395, y: 560, kicker: 'The People',
        title: 'Women and Girls',
        body: `<p>In the early 1800s, women and children made up the majority of workers in British cotton mills. Owners hired them partly because they could be paid far less than men.</p>
               <p>Factory work also changed family life. Under the domestic system, a household worked together at home. In the mill, family members worked separate shifts under a stranger's supervision, and young women earned wages of their own outside the home.</p>`,
        think: 'Was mill work a step forward or a step backward for working women? What evidence would you need to decide?'
      },
      {
        id: 'children', x: 1035, y: 600, kicker: 'The People',
        title: 'Child Workers',
        body: `<p>Children worked as <b>scavengers</b>, sweeping and crawling under machines (often while they were running) to clear cotton waste, and as <b>piecers</b>, tying broken threads. Many were younger than ten.</p>
               <p>Remote water-powered mills often used <b>pauper apprentices</b>, poor and orphaned children sent from parish workhouses and bound to the mill until adulthood. Quarry Bank Mill housed dozens of them in an Apprentice House built in 1790.</p>
               <p>The Cotton Mills and Factories Act of 1819 banned children under 9 from cotton mills and limited those aged 9–16 to 12 hours a day. But no inspectors enforced it until the Factory Act of 1833.</p>`,
        think: 'Why would a law without inspectors have little effect?'
      },
      {
        id: 'fly', x: 1230, y: 800, kicker: 'Working Conditions',
        title: 'Cotton Fly',
        body: `<p>The white tufts on the floor are "fly," loose fibers thrown off by the machines. The card room was the dustiest room in the mill, and fine fibers hung in the air all day.</p>
               <p>Workers breathed them in for 12 hours or more, six days a week. Many developed chronic coughs and lung disease, a condition later named <b>byssinosis</b>.</p>`
      },
      {
        id: 'iron', x: 1262, y: 300, kicker: 'The Building',
        title: 'Iron Columns and the Danger of Fire',
        body: `<p>Cast-iron columns let builders create long, open floors for rows of machines. They are a reminder that the iron and textile industries grew together.</p>
               <p>Cotton fly, oily machinery, and candle or oil-lamp light on dark winter mornings made mills extremely flammable, and many burned. In response, builders began using iron beams as well as columns. Ditherington Flax Mill in Shrewsbury (1797) is considered the world's first iron-framed building, an ancestor of the modern skyscraper.</p>`,
        connect: `<b>Look back:</b> <button class="jump" data-scene="3">Scene 4: the ironworks</button>.`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'railway', file: '6-railway.jpg', short: 'Canal & railway', date: '1831',
    title: 'The Canal and the Railway', place: 'Sankey Viaduct, Lancashire, 1831',
    pitchLimit: 1.2,
    intro: `<p>You are on the towpath of the Sankey Canal, beneath the viaduct of the brand-new Liverpool and Manchester Railway. In one view you can see two transportation revolutions: the canals that carried Britain's coal and raw materials in the late 1700s, and the steam railway that would soon overtake them. Both lowered the cost of moving goods, and that helped industry grow.</p>`,
    questions: [
      'How did canals and railways lower the cost of moving goods?',
      'Which earlier scenes does this one connect? What is moving, and where is it going?'
    ],
    hotspots: [
      {
        id: 'viaduct', x: 470, y: 250, kicker: 'Engineering',
        title: 'The Sankey Viaduct',
        body: `<p>Engineer George Stephenson built this viaduct to carry the Liverpool and Manchester Railway across the Sankey valley. Completed in 1830, it stands about 70 feet high, tall enough for sailing barges on the canal below to pass underneath without lowering their masts.</p>
               <p>Railways needed gentle slopes, so engineers built viaducts, cuttings, embankments, and tunnels on a scale Britain had never seen.</p>`
      },
      {
        id: 'locomotive', x: 540, y: 180, kicker: 'Technology',
        title: 'The Locomotive',
        body: `<p>Early locomotives like this one had no cab: the driver and fireman stood in the open. In October 1829, the railway held a contest, the <b>Rainhill Trials</b>, to choose its engines. George and Robert Stephenson's <i>Rocket</i> won, reaching about 30 miles per hour.</p>
               <p>On the railway's opening day, 15 September 1830, the politician William Huskisson stepped onto the track and was struck by <i>Rocket</i>. He died that evening, one of the first widely reported railway deaths.</p>`
      },
      {
        id: 'passengers', x: 720, y: 200, kicker: 'Society',
        title: 'Passengers',
        body: `<p>The first-class carriages look like stagecoach bodies joined together, while second-class passengers rode in open wagons. The railway's backers expected to earn most of their money from freight, but passengers crowded onto the trains from the start.</p>
               <p>Fast, cheap travel changed ordinary life. People could visit, work, and trade far from home, and mail, newspapers, and fresh food moved quickly between towns.</p>`
      },
      {
        id: 'cotton', x: 880, y: 245, kicker: 'Trade',
        title: 'Cotton by Rail',
        body: `<p>These wagons carry bales of raw cotton. Liverpool was Britain's great cotton port, and Manchester was the center of cotton spinning. Merchants backed this railway because they were tired of the slow service and high charges of the canal companies.</p>
               <p>A barge could take a day or more to make the journey between the two cities. The train took about two hours.</p>`,
        connect: `<b>Connect:</b> This is how raw cotton reached mills like the one in <button class="jump" data-scene="4">Scene 5</button>.`
      },
      {
        id: 'canal', x: 600, y: 370, kicker: 'Canals',
        title: 'The Sankey Canal',
        body: `<p>The Sankey Canal opened in 1757 to carry coal from the St Helens coalfield toward Liverpool, and it is often called the first canal of the Industrial Revolution. In 1761, the Duke of Bridgewater's canal began carrying coal from his mines into Manchester, and the price of coal in the town fell by about half.</p>
               <p>A wave of canal building followed, linking rivers, mines, ports, and towns across England.</p>`
      },
      {
        id: 'horse', x: 595, y: 500, kicker: 'Canals',
        title: 'One Horse, Many Tons',
        body: `<p>On a road, a horse could pull a wagon carrying perhaps a ton or two. On a canal, the same horse could tow a boat carrying up to 30 tons. That is why canals cut the cost of moving heavy, bulky goods like coal, iron, and stone.</p>
               <p>Boys often led the towing horses along the towpath.</p>`,
        connect: `<b>Look back:</b> Compare this with the wagonway in <button class="jump" data-scene="2">Scene 3: the coal mine</button>.`
      },
      {
        id: 'competition', x: 780, y: 510, kicker: 'Canals',
        title: 'Canals Versus Railways',
        body: `<p>Canals and railways competed for the same traffic. Railways were faster and could go where water could not. Within a few decades, they had taken most of the canals' business, though many canals kept carrying coal and other heavy goods for years.</p>`,
        think: 'If you owned a coal mine in 1831, would you send your coal by canal or by railway? Why?'
      },
      {
        id: 'crowd', x: 430, y: 450, kicker: 'Society',
        title: 'Watching the Train',
        body: `<p>For people in 1831, a train was an astonishing sight: a machine moving faster than a galloping horse, pulled by no animal at all. Some were thrilled; others worried about noise, sparks, frightened livestock, and accidents.</p>
               <p>Within twenty years, Britain had about 6,000 miles of railway, much of it built during the "Railway Mania" investment boom of the 1840s.</p>`
      }
    ]
  },

  // -------------------------------------------------------------------
  {
    id: 'manchester', file: '7-manchester.jpg', short: 'Manchester', date: '1840s',
    title: 'A Manchester Court', place: 'Ancoats, Manchester, early 1840s',
    pitchLimit: 1.2,
    intro: `<p>By the 1840s, Manchester was the world's first great industrial city. Steam-powered mills had moved into town, and tens of thousands of workers crowded in to work them. You are standing in a <b>court</b> in Ancoats, a district of mills and workers' housing. Visitors came from all over the world to see Manchester, and many were shocked by what they found.</p>`,
    questions: [
      'What were the human costs of rapid industrial growth?',
      'Which problems in this court led to reforms, and to new ideas about society?'
    ],
    hotspots: [
      {
        id: 'passage', x: 720, y: 330, kicker: 'Housing',
        title: 'The Only Way In',
        body: `<p>This court is reached only by a low, covered passage from the street. Builders squeezed houses into every scrap of land behind the main streets to house mill workers as cheaply as possible.</p>
               <p>Manchester's population grew several times over in the first half of the 1800s, far faster than housing, water supplies, or drains could keep up.</p>`
      },
      {
        id: 'backtoback', x: 560, y: 230, kicker: 'Housing',
        title: 'Back-to-Back Houses',
        body: `<p>These houses are built back-to-back: each one shares its rear wall with another house facing the next court. There is no back door, no back window, and no fresh air flowing through. Many families lived in a single room.</p>
               <p>Fresh air, sunlight, and clean water were scarce, and disease spread easily from house to house.</p>`
      },
      {
        id: 'cellar', x: 1290, y: 500, kicker: 'Housing',
        title: 'Cellar Dwellings',
        body: `<p>These steps lead down to cellar dwellings: rooms below ground that were damp, dark, and liable to flood when it rained. Thousands of Manchester's poorest people, many of them Irish immigrants, lived in cellars like these.</p>`
      },
      {
        id: 'pump', x: 510, y: 440, kicker: 'Health',
        title: 'One Pump for the Whole Court',
        body: `<p>Every family in this court shares one pump. Water had to be carried home in buckets for drinking, cooking, and washing, and it was often polluted by nearby privies and drains.</p>
               <p>Cholera struck Manchester in 1832. Cholera and typhoid spread through contaminated water, and typhus through the lice that thrived in crowded, unwashed housing, though doctors at the time did not yet understand how these diseases spread.</p>`
      },
      {
        id: 'privy', x: 880, y: 440, kicker: 'Health',
        title: 'The Privy and the Rubbish',
        body: `<p>A single wooden privy (outdoor toilet) and an ash pit served the whole court, and they were rarely emptied. Waste seeped into the ground and the drains.</p>
               <p>In 1842, Edwin Chadwick's <i>Report on the Sanitary Condition of the Labouring Population</i> found that the average age at death in Manchester was 17 for laborers' families, compared with 38 for professional families. (These averages are low partly because so many children died young.)</p>`,
        connect: `<b>Reform:</b> The Public Health Act of 1848 began to give towns the power to build sewers and supply clean water.`
      },
      {
        id: 'pig', x: 995, y: 455, kicker: 'Witnesses',
        title: 'A Pig in the Court',
        body: `<p>Friedrich Engels, the son of a German textile manufacturer, lived in Manchester from 1842 to 1844, working for his family's cotton firm. In <i>The Condition of the Working Class in England</i> (1845), he described courts like this one, including pigs kept in the yards and rooting among the rubbish.</p>
               <p>Engels went on to write <i>The Communist Manifesto</i> (1848) with Karl Marx.</p>`,
        think: 'Engels was writing to persuade. How might that affect how historians use his book as evidence?'
      },
      {
        id: 'mills', x: 1000, y: 230, kicker: 'Industry',
        title: 'The Mills Next Door',
        body: `<p>Looming over the court are huge steam-powered cotton mills. Once steam engines freed mills from rivers, owners built them in towns, close to workers, coal, canals, and railways. Ancoats became one of the world's first industrial suburbs, packed with mills and housing for the people who worked in them.</p>
               <p>Their chimneys poured coal smoke over the district day and night, blackening buildings, laundry, and lungs.</p>`,
        connect: `<b>Compare:</b> the water-powered mill in a quiet valley in <button class="jump" data-scene="4">Scene 5</button>.`
      },
      {
        id: 'worker', x: 760, y: 410, kicker: 'Work',
        title: 'Long Hours',
        body: `<p>This young man is heading to his shift. In the 1840s, mill workers typically worked twelve hours a day or more, six days a week. Workers and reformers campaigned for shorter hours, and the <b>Ten Hours Act</b> of 1847 limited women and young people in textile mills to ten hours a day.</p>`
      },
      {
        id: 'children', x: 380, y: 430, kicker: 'The People',
        title: 'Childhood in the Court',
        body: `<p>Children here grew up amid mud, refuse, and smoke, and many died before their fifth birthday. Those who survived often started work young. After the Factory Act of 1833, children aged 9 to 13 could work up to nine hours a day in textile mills, and for the first time inspectors enforced the law.</p>`,
        think: 'Compare these children with the children in the weaver’s cottage. What changed for them, and what stayed the same?'
      }
    ]
  }
];
