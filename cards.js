// W.i.s.dom Web Portal — cards
// Every card lives here. The map, search, card strip and accordion list all read from this list.
//
// TEMPLATE — copy this block to add a card:
// {
//   id: 'my-card',             // lowercase-with-dashes; also its web address: portal.html#my-card
//                              // (must be unique on the page — avoid 'main' and 'map')
//   title: 'My Card',
//   summary: 'One line shown on the small card.',
//   type: 'alchemy',           // OPTIONAL: makes it an Inner Sense Alchemy card (its own color + label)
//   size: 30,                  // OPTIONAL: circle size on the map (default is 20)
//   x: 500, y: 300,            // position on the map (the map is 1300 wide × 680 tall)
//   links: ['huestory'],       // ids of cards this connects to — map lines draw automatically
//   body: `
//     <p>Text…</p>
//     <img src="/images/photo.jpg" alt="Describe the image">
//     <div class="video-embed"><iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe></div>
//     <audio controls src="/audio/clip.mp3"></audio>
//     <p>Link to another card: <a href="#huestory">Huestory</a></p>
//   `,
// },
//
// A link only needs to be listed on ONE of the two cards — the line and the
// "Connected" buttons appear on both.
 
window.PORTAL_CARDS = [
  {
    id: 'wisdom',
    added: '2026-11-13',
    updated: '',
    title: 'W.i.s.dom',
    summary: 'The W.i.s.e Journey: nurturing home within ourselves, within our spaces, and over time.',
    hub: true,
    size: 40,
    x: 650, y: 320,
    links: ['huestory', 'wellness', 'umoja'],
    body: `
      <p>W.i.s.dom is a process of nurturing home, no matter where we are. We call it the <strong>W.i.s.e Journey</strong>, and its vitals are going, being, and always home.</p>
 
      <h3><a class="heading-link" href="#wellness">Home within yourself: Wellness</a></h3>
      <p>Being home within yourself is <a href="#wellness">wellness</a>. And this isn’t a wellness that you seek. This is a wellness that you discover within yourself, at all times, and that we can guarantee is always available to you.</p>
      <p>To move through the process of anchoring into this always-accessible wellness, we offer a <a href="https://journeyhomevitals.com/be-portal" target="_blank" rel="noopener">free portal through Journey Home Vitals</a>.</p>
 
     <h3><a class="heading-link" href="#interconnection">Home within your space: Interconnection</a></h3>
      <p>The next version of home is a home inside of your space: your mental space, your physical space, even your digital space. This is recognizing how your space impacts you, how you impact it, and how you can bring it into alignment with this deep wellness anchor that’s always accessible to you. We call this interconnection.</p>
 
      <h3><a class="heading-link" href="#sovereignty">Home over time: Sovereignty</a></h3>
      <p>The third level is becoming more and more systematic about how you nurture wellness inside of your spaces, even spaces you haven’t come across yet, and even things you can’t prepare for. This anchors you into time, both the future and the past. The more systematic you are about anchoring into your wellness, in how you move and how you think, the more you’ll be able to access that home no matter where you are and what ways you or others reflect on who you are. This is what we call sovereignty.</p>
 
      <blockquote>Wellness, interconnection, and sovereignty are the words underlying how we define w.i.s.dom or the w.i.s.e journey.</blockquote>
    `,
  },
  {
    id: 'huestory',
    added: '2026-11-11',
    updated: '',
    title: 'Huestory',
    summary: 'A unique perspective of the journey of our species.',
    x: 430, y: 110,
    links: ['wisdom', 'huemnity'],
    body: `
      <h3 class="dialog-heading">Our Distinct Sacralized Huestory</h3>
 
      <p>The genesis of the huestory underlying The Wellsprings of Umoja Foundation started with the creation of the first <a href="#huemnity">Hue’m’n</a> by the Creator of the Universe, as affirmed in the many huestorical religious texts throughout time. This distinct religious huestory continued through the wholistic interpretations of <a href="#huemnity">hue’m’ns</a> as our abstractions became more and more removed from our physical reality throughout our collective evolutions and we began to hold a bird’s-eye view of the world we were co-creating.</p>
 
      <p>The theory we are referencing that may have made it so that we were able to attain this bird’s-eye view is a theory of evolution based in the book <em>Blood, Bread, and Roses</em> by Judy Grahn.</p>
 
      <h3>Abstractions of Time</h3>
 
      <p>In this book, Judy Grahn presents what she calls the Metaformic theory, which is a physically referential perspective on our <a href="#huemnity">hue’m’n</a> awakening as a species. This awakening, she posits, was by way of a wom’n menstruating in a time before we were <a href="#huemnity">hue’m’n</a>, which means it was a time before we had words to describe experiences. She posits that, in bleeding in these times, we had to separate ourselves from our band, going high in a tree or deep in a sand pit. We had to stay quiet until the bleeding stopped. And in these times, she envisions us looking up and seeing the dark sky and noticing that it was dark whenever these bleeding times would occur. (In this being before words or ideas, we wouldn’t have separated the concept of sun and moon, so it would have simply been noticing when there was no light in the sky.) She also envisioned us seeing other wom’n having that same experience in our bands. In this way, our minds linked red thighs, dark skies, and other wombs.</p>
        <div class="video-embed">
        <video controls playsinline preload="metadata"  poster="/images/SacredWomb.jpg">
          <source src="/video/RedMoon.mp4" type="video/mp4">
          Your browser can't play this video. <a href="/videos/WellBreath.mp4">Download it here</a>.
        </video>
      </div>
 
      <p>Judy’s theory is that we used this sense of a connection with our bleeding bodies and the rhythms of life to create metaforms. WellU’s Council of Guides interpreted this evolutionary process as methods of integrating the abstraction of time as our first thought within our budding <a href="#huemnity">hue’m’nity</a>.</p>
 
      <h3>Abstractions of Space</h3>
 
      <p>This theory continues to talk about how we created more and more complex metaforms that congregated all of the ideas around menstruation, darkness, women, and earth to eventually create the Great Goddess. This Great Goddess had many rituals that we performed in order to “create the world” or, that is, our awareness of the rhythms of the world. With this novel awareness we were able to remember more about the rhythms of life, the seasons and storms, the herbs and safe spaces and – by this – we were able to grow and migrate as a species. Within these migrations and growths we eventually came to a novel experience of scarcity within this novel <a href="#huemnity">hue’m’n</a> awareness. This was when, for the first time, the rituals of the Great Goddess didn’t maintain our awareness of the world that we awoke in, because this world was no longer accessible to us. In this context, we created new rituals to deal with the hard reality of scarcity. Opposite metaforms. Instead of the women, Source became a man. Instead of darkness and the earth here, there was a world somewhere else that was always light. Instead of menstruation and blood and the death implications, there was a world where no one ever got hurt or died. These abstractions were our first time creating abstractions based in space in addition to time.</p>
 
      <h3>The Bird’s-Eye View and the Choice</h3>
 
      <p>This is where the Metaformic theory ends and where WellU’s Council of Guides takes over in interpreting the theory. Many people in the feminist studies world think that the moment of us creating these male-centered metaforms was when Patriarchy took over the world and everything went bleak. However, the Guides of WellU’s Council agree that this moment could be seen from a different angle. This moment could be interpreted as us getting a new capacity as a species to see outside of our environment, and as we acted from the metaform of “Other” instead of “Mother” and maintained a sense of separation from this world, over time we could begin to see that that way of relating to the world doesn’t actually work to maintain an experience of home on this planet.</p>
 
      <p>Upon it becoming clear that many of the problems in the world are based in the actions of <a href="#huemnity">hue’m’ns</a>, and that the deepest shifts we are being called to make are fundamentally on a contextual level – moving from boxing and judging to orienting by wellness anchored in the universal, primal, and physically referential experience of being gestated in the <a href="#womb">womb</a> – this distinct religion began to form in the minds of our Council of Guides.</p>
 
      <p>Further, we declare and affirm that this Wellsprings of Umoja Foundation Establishment Affidavit serves as a continued testament to the legitimacy of the Living Source’s huestorical legacy of seeking this return to a collective co-creation of a nourished, whole, and all-inclusive orientation towards wellness as alluded to by many shamans, saints, and sublime mediators throughout <a href="#huemnity">hue’m’n-kind’s</a> huestory.</p>
    `,
  },
  {
    id: 'wellness',
    added: '2026-11-13',
    updated: '',
    title: 'Wellness',
    summary: 'Why we orient by wellness: a physical reference that is always accessible.',
    x: 370, y: 260,
    links: ['well-breath', 'wisdom'],
    body: `
      <p>There’s a reason, a really specific reason, why we use the word <em>wellness</em>, and not good, or light, or love, or any of the many other abstractions.</p>
 
      <p>Wellness is a physical reference. It’s anchored in your physical body. If someone asks, “Do you feel well?” most people instantly sense within themselves.</p>
 
      <p>Wellness is self-referential and physically referential. It isn’t based on an instruction.</p>
 
      <p>And we say that it’s always accessible because it’s based simply in the choice to nurture wellness, even the choice to breathe with wellness. You can try it right now with <a href="#well-breath">the Well Breath</a>.</p>
    `,
  },
 
  {
    id: 'huemnity',
    added: '2026-11-11',
    updated: '',
    title: 'Hue’m’nity',
    summary: 'Another way to write “humanity” — communicating two points.',
    x: 900, y: 140,
    links: ['umoja', 'womb', 'wisdom'],
    body: `
      <h3>Hue</h3>
      <img src="https://i0.wp.com/wellspringsofumoja.site/wp-content/uploads/2025/10/Earth-Spectrum-no-words-scaled.png?fit=800%2C232&ssl=1" alt="An earth spectrum of hues, from rich soil to golden clay to warm sand">
      <p>We are all people of color. A beautiful earth spectrum of rich soil, golden clay, and warm sand, to name a few.</p>
 
      <h3>’M’N / “Am in.”</h3>
      <img src="https://i0.wp.com/wellspringsofumoja.site/wp-content/uploads/2025/10/Womb.png?fit=776%2C635&ssl=1" alt="An illustration of the womb">
      <p>We can choose to anchor into the creation imprint of our original gestation: being nourished within the wholeness of the womb and co-create a reality where we are held within a womb-like wholeness in this moment.</p>
    `,
  },
 
  {
    id: 'umoja',
    added: '2026-11-11',
    updated: '',
    title: 'Umoja',
    summary: 'A Swahili word that means Unity.',
    x: 1150, y: 300,
    links: ['wisdom', 'interconnection', ],
    body: `
      <p>Umoja is a Swahili word that means Unity. We engage this word because beyond its definition, it implies an interconnection based in Blackness that we think is foundational for us all to really embrace this principle.</p>
             <details class="sub-accordion">
        <summary>Read the poem: It’s All Black</summary>
        <div class="poem">
        <div class="side-by-side">
         <img class="accordion-img" src="images/itsallblack.png" alt="motherland, womb, soil, cosmos">
          <blockquote>
            Cuz whether its<br>
            motherland<br>
            or womb information<br>
            mama eart's rich soil<br>
            or cosmic aspirations
          </blockquote>
          </div>
 
          <p>Its all black, feel me?</p>
 
          <blockquote>
            Cuz whether its<br>
            motherland<br>
            or womb information<br>
            mama eart's rich soil<br>
            or cosmic aspirations<br>
            It's all black<br>
            in a way that can hold all.
          </blockquote>
 
          <p>
            Think about it<br>
            Go back far enough and all our ancestors black<br>
            Not even just back, but predominantly in fact<br>
            Cuz for the majority of our existence as homo sapiens<br>
            we was stationed in the savannah,<br>
            identified as Africans
          </p>
 
          <p>
            But this evolution narrative aint gotta be our only glue<br>
            Cuz if you look to our gestation theres an even-deeper clue<br>
            a soothing soothe of wholeness-nourishing<br>
            we all sensed as dark<br>
            our first spark of home<br>
            a deeply informed start
          </p>
 
          <p>
            &amp; then, the love affair -<br>
            I have, you have, we have<br>
            Sun water animals air<br>
            coming together as one.<br>
            In perfect balance enough to grow good food<br>
            You know that dark.-soil, be just-'right, for dem roots
          </p>
 
          <p>
            Eyes up to the sky, toward infinite universe<br>
            rising minds high, peeked to fly, an eagle perched<br>
            but no matter dawn or dusk, we know the further we go<br>
            is a cosmos steeped in mystery, dark matter and dark holes
          </p>
 
          <blockquote>
            Cuz whether its<br>
            motherland<br>
            or womb information<br>
            mama eart's rich soil<br>
            or cosmic aspirations
          </blockquote>
 
          <p>Its all black, feel me?</p>
 
          <blockquote>
            Cuz whether its<br>
            motherland<br>
            or womb information<br>
            mama eart's rich soil<br>
            or cosmic aspirations<br>
            It's all black
          </blockquote>
 
          <p>
            But it's hard to talk about blk w/out talking bout white<br>
            classic oppressor oppressed context at the root of so much spite<br>
            But in reality, abstractions be relatively, defined.<br>
            dont gotta accept past down concepts as we reclaiming our minds
          </p>
 
          <p>
            So who does it serve to call yourself or another white?<br>
            to have' a section of earth spectrum stuck outside of the plight<br>
            Of the rest of the colored folks<br>
            as if we aint all colored in<br>
            with skins the hues of soil, clay, and sand, we undeniably kin
          </p>
 
          <p>
            And our collective home, this earth, is activating our cells<br>
            to get beyond false separation and step out scarcity based hell<br>
            and co-create a common nation breaking outdated spells<br>
            We spelling our true relation into every bloom and shell
          </p>
 
          <p>
            But this isn't meant to erase' struggles. people face<br>
            my intent is just to move the conversation beyond race<br>
            Recognizing the true problem as scarcity, fear, and separation<br>
            And standing strong in these proclamations as a pill to heal all our relations
          </p>
 
          <p><strong>Chorus</strong></p>
 
          <p>
            So who here black?<br>
            You are!<br>
            We are!<br>
            They are!<br>
            Cuz black be the root of us all!
          </p>
 
          <p>
            We all got lineages with common roots<br>
            With that universal itch to be a blooming shoot,<br>
            but if white exists then black subsists<br>
            and we all downgraded,<br>
            but if black is all<br>
            then there is no fall<br>
            and we as one elevated
          </p>
        </div>
      </details>
    
    `,
  },
  {
    id: 'well-breath',
    added: '2026-11-13',
    updated: '2026-12-08',
    title: 'The Well Breath',
    type: 'alchemy',
    summary: 'A breath you can always choose, even in your final one.',
    x: 130, y: 340,
    links: ['wisdom', 'wellness'],
    body: `
      <p>You can take a deep breath at any moment. Most people will tell you, “Take a deep breath.” But what if you breathed in as if you were smelling something you love, and breathed out as if you were blowing toward a candle whose flame you didn’t want to put out?</p>
 
      <p>This is a type of breath that is the deepest choice to choose wellness. It’s something you always have access to, even in your final breath.</p>
 
      <h3>The practice</h3>
      <ol>
        <li><strong>Breathe in deeply</strong>, and release.</li>
        <li><strong>Breathe in again</strong>, as if you’re smelling something you love, and release.</li>
        <li><strong>Breathe in</strong> as if you’re smelling something you love, and this time <strong>breathe out</strong> as if you’re blowing toward a candle whose flame you don’t want to put out.</li>
      </ol>
 
      <p>Sit with that something you love. Notice that this choice can be the deepest something you love: the choice to anchor into your wellness.</p>
 
      <ol start="4">
        <li><strong>Breathe in</strong> as if you, and your making of this choice, are the something you love. <strong>Breathe out</strong> as if you don’t want to blow out that flame.</li>
      </ol>
          <div class="video-embed">
        <video controls playsinline preload="metadata" poster="/images/WellBreathPoster.jpg">
          <source src="/video/WellBreath.mp4" type="video/mp4">
          Your browser can't play this video. <a href="/videos/WellBreath.mp4">Download it here</a>.
        </video>
      </div>
    `,
  },
 
  {
    id: 'interconnection',
    added: '2026-11-14',
    updated: '',
    title: 'Interconnection',
    summary: 'Home within your space: how we impact our environments, and how they impact us.',
    x: 430, y: 490,
    links: ['wisdom', 'wellness'],
    body: `
      <p>Interconnection is about how we impact our environment, and how our environment impacts us. This is an environment that affects us on a mental level, a physical level, and even a digital level. It’s all connected.</p>
 
      <p>As we begin to anchor inside of this felt sense of <a href="#wellness">wellness</a>, we can begin to qualify whether all of the things we’re connected to, even our own thoughts, are in alignment with that felt sense of wellness. If they are, wonderful. If they’re not, then it’s our opportunity to refine them, or even remove them and replace them with something that is in alignment with that felt sense of wellness.</p>
 
      <p>This is an infinite process. It’s truly about being within where you are, transforming and evolving it, and being proactive in how you co-create your reality, all while coming from that deep anchor of wellness.</p>
 
      <h3>One-on-one support</h3>
      <p>This is something I can support you with one-on-one, in any of the realms of your life. I’ve been doing this for close to 20 years, and it’s where my one-on-one support lives.</p>
      <p><a href="https://journeyhomevitals.com/be" target="_blank" rel="noopener">Explore one-on-one support through Journey Home Vitals</a></p>
    `,
  },
 
  {
    id: 'sovereignty',
    added: '2026-11-14',
    updated: '',
    title: 'Sovereignty',
    summary: 'Home over time: systems that return us to wellness, no matter where we are.',
    x: 880, y: 490,
    links: ['wisdom', 'interconnection'],
    body: `
      <p>Sovereignty is how we begin to systematize, more and more, the ways we relate to the environments we’re in, and even the environments we’re yet to be in. It’s also the ways we think about ourselves, and allow other people to think about us, in alignment with our felt sense of <a href="#wellness">wellness</a>.</p>
 
      <p>This is about becoming so systematic that we’re confident that no matter the situation we’re in, or who we’re talking to, whether that’s others or even ourselves, we know we can anchor in wellness, and that we’ll be supported to do so.</p>
 
      <p>This is also an infinite process, one that builds on <a href="#interconnection">interconnection</a>. You create a system, and then you create other systems, so that even if one system fails, you have other options. You keep building until you have so many options that you know you could show up in the middle of nowhere with nothing and have everything you need to feel well. And yes, fundamentally that’s within. But ever increasingly, it’s also a reflection of the spaces you’re in, even when they’re new spaces.</p>
 
      <h3>The deep choice</h3>
      <p>Sovereignty is also fundamentally about the choice: the deep choice that returns you back to wellness. You can always choose to identify with, and anchor into, that felt sense of wellness you’ve found within yourself. Sovereignty is about making that choice easier and easier.</p>
 
      <p>It’s also about honoring that other people have that choice too. And if they choose not to make it, then it’s for you to find ways and create systems that make it easier for you to navigate them, until they do orient to their wellness, or even if they never do.</p>
 
      <blockquote>How can you stay centered in your wellness no matter the situation you’re in, no matter who you’re around, no matter anything?</blockquote>
    `,
  },
 
  {
    id: 'womb',
    added: '2026-11-17',
    updated: '',
    title: 'Womb',
    summary: 'The anchor underlying our faith: the one story every hue’m’n shares.',
    x: 650, y: 570,
    links: ['wisdom', 'huestory', 'huemnity', 'wellness', 'interconnection', 'sovereignty'],
    body: `
      <p>The womb is the main anchor underlying our faith. It’s why we call our work faith-based.</p>
 
      <h3>The one story we all share</h3>
      <p>We believe that Source, the Creator underlying all of life and everything that exists, brought every <a href="#huemnity">hue’m’n</a>, every story-creating <a href="#huemnity">hue’m’n</a>, through the same story: the story of being gestated in a womb.</p>
      <p>In the womb, we were nourished to life, and therefore <a href="#wellness">well</a>.</p>
      <p>We were connected to everything contained in that wholeness, and therefore <a href="#interconnection">interconnected</a>.</p>
      <p>And we were given an experience that no one can take away, one we can always choose to reference as an anchor for everything else. This is our <a href="#sovereignty">sovereignty</a>.</p>
 
      <p>We see this nourishing wholeness, a universal, primary, physically referential, and experiential foundation that we all share, as an affirmation of the <a href="#wisdom">w.i.s.e</a> principles. It’s a gift woven into the nature of life itself. Source gave us this imprint so that we could recognize it as a potential.</p>
 
      <h3>Guided from within</h3>
      <p>At the deepest level, the womb is how we embrace wholeness as a guiding principle, and being guided from within as a guiding principle, instead of being guided externally by abstractions that we each define differently. This is how we go deep enough to move beyond the stories we used to create these ideas in the first place.</p>
 
      <h3>Bringing it all together</h3>
      <p>As we explore in <a href="#huestory">Huestory</a>, we needed the abstraction of space to see outside of our environment. Now we can use that same capacity for abstract space to consciously choose to apply the womb.</p>
      <p>We needed the abstraction of time to see the rhythms of life and begin to create anything at all. Now we can create our rhythms consciously, rather than reactively, by anchoring them in the rhythm of the womb instead of the rhythms we experience in the world.</p>
      <p>Instead of reacting, we can proactively co-create, grounded not in more ideas, but in an experience, with our ideas growing from that experience. This is how it all comes together.</p>
 
      <h3>Children of the womb</h3>
      <p>This is different from much of the womb w.i.s.dom spoken of today, which often centers the woman’s body as a kind of magic that every woman simply has access to. This is not that. This isn’t about elevating the woman’s body above all else. It’s about honoring all of us as children of the womb.</p>
      <p>And the beautiful thing about the womb is that every life gestated within it began with the union of the sacred masculine and the sacred feminine. So this is truly an honoring of the divine union, the perfect balance of life.</p>
 
      <blockquote>That’s why we embrace womb.</blockquote>
    `,
  },
 
  {
    id: 'soft-lips',
    added: '2026-11-17',
    updated: '',
    title: 'Soft Lips',
    type: 'alchemy',
    summary: 'Find the wellspring beneath any tension, and let it rise as a kiss.',
    x: 180, y: 560,
    links: ['mwa', 'wellness'],
    body: `
      <h3>The practice</h3>
      <ol>
        <li><strong>Go down into your body</strong>, into any tensions, into any feelings.</li>
        <li><strong>Qualify what your lips feel like</strong> in this moment. Are they tight? Are they dry? Are they squeezed together?</li>
        <li><strong>Imagine you can go all the way to the depth</strong> of wherever that tension is, and find a little wellspring there: one that softens your lips, and almost feels like a kiss.</li>
        <li><strong>See if you can bring that sense of a kiss up</strong> through that tension, up through that sensation, even through a thought or anything you’re processing.</li>
      </ol>
 
      <blockquote>Can you hold these soft, kissing lips?</blockquote>
 
      <p>Explore the kiss more deeply in <a href="#mwa">Mwa*</a>.</p>
    `,
  },
 
  {
    id: 'mwa',
    added: '2026-11-17',
    updated: '',
    title: 'MW*',
    summary: 'Womb backwards: the kiss of the womb, and the kiss to the womb.',
    x: 420, y: 620,
    links: ['womb', 'soft-lips'],
    body: `
      <p>MW* (pronouced mwah!) is <a href="#womb">womb</a> backwards. Spell womb as W-M, then turn it around: M-W. MW*.</p>
 
      <p>When you put them together, it’s the kiss of the womb, the kiss to the womb. It’s recognizing that this sense of affection, love, and connection is always there, and that separation and duality can come together, just like two lips come together as a kiss.</p>
 
      <p>This is something we reference sometimes in meditation, with our mantra <em>WombMwa / WMMW*</em>, moving back and forth between the two like the tides of the ocean.</p>
 
      <p>Feel it in your body with the <a href="#soft-lips">Soft Lips</a> practice.</p>
 
      <h3>Listen</h3>
          <iframe title="W-OM-B by ShepsuMa’at" loading="lazy"
              style="border: 0; width: 100%; height: 120px; border-radius: 14px;"
              src="https://bandcamp.com/EmbeddedPlayer/track=1879473865/size=large/bgcol=ffffff/linkcol=b47c0c/tracklist=false/artwork=small/transparent=true/"
              seamless><a href="https://shepsumaat.bandcamp.com/track/w-om-b">W-OM-B by ShepsuMa’at</a></iframe>
    `,
  },
    {
    id: 'power-triangle',
    added: '2026-11-18',
    updated: '',
    title: 'The Power Triangles',
    summary: 'From power over (victim, villain, vindicator) to power with: Source through us, as us, and by us.',
    x: 1120, y: 520,
    links: ['wisdom', 'sovereignty', 'interconnection', 'disease'],
    body: `
      <p>When it comes to relating from a place of <a href="#wisdom">w.i.s.dom</a>, especially when navigating people who don’t understand this way of being, it’s important to remember the power triangle.</p>
 
   <div class="side-by-side">
        <img src="images/power.png" alt="Visualization of power-over vs power-with">
      <p>Knowing the power triangles helps us realize when people are trying to exercise these roles in a <a href="#disease">d.i.s.easeful</a>, often unconsciously, and when we are. Then we can bring it to consciousness and transform it into w.i.s.dom.</p></div>
 
      <h3>Power over</h3>
      <p>On the d.i.s.eaful side of the power triangles is power over. This is the <strong>victim</strong>, the <strong>villain</strong>, and the <strong>vindicator</strong>.</p>
 
      <p>This can be confusing. The villain is clearly power over; it’s obvious to most people when someone is trying to have power over someone else. But the victim and the vindicator can seem righteous. How could those be power over?</p>
 
      <p>It’s because each one negates the innate power we all have.</p>
      <p><strong>The victim</strong> acts as if someone took their power from them, as if that were possible.</p>
      <p><strong>The vindicator</strong> acts as if someone else had their power taken from them, and that they need to do something about it.</p>
 
      <p>When there’s conflict, this is what most people step into: <em>I’m a victim, you’re a villain, I need to vindicate some victim, I need to write my villanious ways, etc.</em></p>
 
      <h3>Power with</h3>
      <p>The w.i.s.e side is power with. Power with is recognizing the power we all have innately within us: the Source presence we always have access to. This is Source <strong>through</strong> us, <strong>as</strong> us, and <strong>by</strong> us.</p>
 
      <p><strong>Through us:</strong> this is something that happens sometimes. Maybe not all the time, but we are always available to this Source quality arising within us.</p>
 
      <p><strong>As us:</strong> Source is us, but without a co-creative relationship to it. We’re simply subject to it; this is just what it is.</p>
 
      <p><strong>By us:</strong> this calls in the co-creation we have with Source energy, and the ways we can call it in, nurture it, and even support it.</p>
 
      <blockquote>All of them are valuable. Each is an expression of acknowledging Source’s presence as a power that’s available to us, one we can share in acknowledgment when seeking co-creativesolutions to our problems.</blockquote>
    `,
  },
   {
    id: 'disease',
    added: '2026-11-18',
    updated: '',
    title: 'D.i.s.ease',
    summary: 'D.i.s.ease: the delusion of division, the invocation of illness, and the sustaining of scarcity.',
    x: 150, y: 130,
    links: ['wisdom', 'interconnection', 'wellness', 'huestory', 'power-triangle'],
    body: `
      <p><strong>D.i.s.ease</strong> stands for the <strong>d</strong>elusion of division, the <strong>i</strong>nvocation of illness, and the <strong>s</strong>ustaining of scarcity.</p>
 
      <p>This is ultimately the “bad” box: the one we acknowledge. And fundamentally, it’s because it’s based in illusions.</p>
 
      <h3>The delusion of division</h3>
      <p>We are <a href="#interconnection">interconnected</a>. But when we think that we’re separate, when we hold that delusion, we act very differently than when we honor that we’re all connected.</p>
 
      <h3>The invocation of illness</h3>
      <p>When we invoke illness, it’s as if, because we believe we’re separate, whether from another person or even from a part of ourselves, that person or that part deserves toxicity, deserves sickness, deserves something that doesn’t feel well. The opposite of <a href="#wellness">wellness</a>, in some way.</p>
 
      <h3>The sustaining of scarcity</h3>
      <p>Many of us do this because we’re trying to sustain scarcity, to sustain a state we’re actually afraid of. We hold onto it because we think that if we don’t maintain scarcity, then it will prove real, and someone will get the thing that we can’t have. It comes from a place of fear, from thinking there is not enough because of the scarcity we once lived through.</p>
 
      <h3>There is more than enough</h3>
      <p>We know now that there is more than enough. We know now that we can co-create a symbiotic abundance with this earth. We do not have to react the way we did through <a href="#huestory">our journey of hue’m’nity</a>.</p>
 
      <p>Instead, we can come from a place of co-creating wholeness, relating to our environment in ways that maintain balance. And we can think on such a large scale, truly a worldwide, earthwide scale, that we can make sure we all have what we need, if we just work together to do it. That’s where <a href="#wisdom">w.i.s.dom</a> comes in.</p>
 
      <blockquote>It’s really important to recognize, as often as possible, when we’re standing outside of w.i.s.dom and in d.i.s.ease.</blockquote>
    `,
  },
    {
    id: 'wombverse',
    added: '2026-12-08',
    updated: '',
    title: 'The WombVerse Meditation',
    type: 'alchemy',
    summary: 'A journey through color, from the darkness of the womb to your own unmistakable bloom.',
    x: 260, y: 430,
    links: ['well-breath', 'soft-lips', 'wellness'],
    body: `
      <p>A journey through color, from the darkness of the <a href="#womb">womb</a> where you were first nourished, to your own unmistakable bloom. Listen to the recording, read it slowly, or both. Find a comfortable seat, take a <a href="#well-breath">Well Breath</a>, and linger wherever it feels good.</p>
 
      <p>I always knew I wanted to begin in the womb and move through the rainbow. But it was my son who brought in the star and the bloom – and when he did, the whole thing became complete. Together we have used this visualization to anchor ourselves before muscle testing, to tend our energy field, and sometimes simply to settle his nervous system when his breath felt tight. He often falls asleep somewhere around green.</p>
 
      <p>We call it the WombVerse Meditation. From black through green, you are nurturing the love that grounds you. In the light blue and indigo, you are speaking and seeing your intention clearly. In the purple and the prayer, you are calling in Source. And in the white, the star, and the bloom – you receive. You glow by that light, fully supported, fully held, ready.</p>
 
      <!-- Put the recording in your audio folder with this exact name -->
      <audio controls preload="none" src="/audio/WombVerse-Meditation.mp3"></audio>
 
      <p><em>Open each color in order, read it slowly (or listen), and let it land before moving to the next.</em></p>
 
      <div class="wombverse">
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#4a0080"></span>Black: the womb</summary>
          <div>
            <p>Close your eyes. See the first color you saw as you were being nourished within the greater wholeness of the womb. This is where you began. Not in struggle, in pure unconditional nourishment. You were held in wholeness here. Loved here, before you had done a single thing to earn it. Let the black hold you the way it held you then.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#b71c1c"></span>Red: the liquid of life</summary>
          <div>
            <p>The blood that poured with you out of your mother's womb as you were born. The blood that is contained inside your body right now, moving through you in this very moment. Feel it in the seat of your being – your root chakra – the very foundation of your presence here. The blood that reminds you that you are always connected to that great common Source, the sea that underlies all living things. This is the liquid of life. The liquid spark of life that has been with us since primordial times. Our inner ocean always moving, always staying, always ours. This is the blood that connects you through your lineage into all lineages, because we all come from the same great mother. This is the blood that connects you to every sister and every brother, every sea-star and every sea-bling, you share throughout all of <a href="#huemnity">hue'm'nity</a> and all of life. You did not arrive alone. You arrived carrying all of them with you. Feel the belonging in that. You are not separate. You never were.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#e65100"></span>Orange: blood becoming clay</summary>
          <div>
            <p>Feel the red begin to slightly harden and shift into something malleable. Something you can begin to form with your creativity. Feel it in your lower belly – your sacral chakra – the seat of your capacity to create, to mold, to form the world around you with your hands. Feel the joy in that. You have planted a seed within your fertile clay. This is a blessing of your life.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#f57f17"></span>Yellow: sun warming the seed</summary>
          <div>
            <p>And now the sun. Golden rays pouring down through you, warming everything that has formed. Feel it in your upper belly – your hara chakra – the center of your will, your confidence, your fire. This is the love that believes in you, that says you have what you need, that you are enough. Feel your confidence here not as something you manufactured, but as something the love of Source is offering you. You are warmed. You are ready. Your seed is nourished.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#2e7d32"></span>Green: the seed grows</summary>
          <div>
            <p>That seed grows. A small, tender plant pushing up toward the light. Feel it open in your heart – your heart chakra – the center of all love and connection. This green is love in its most relational form. Love for yourself. Love for all of your relations. Love for the web of living things you are inseparably woven into. Let yourself feel how that love moves, not just inward, but outward, in every direction. You are loved. You are loving. The centering is complete.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#0277bd"></span>Light blue: breathe and speak</summary>
          <div>
            <p>As that plant grows taller, it begins to feel the air moving around it. Light blue air, the breath of life. Feel it in your throat – your throat chakra – the center of your voice, your expression, your capacity to cocreate with your words. And here we begin to speak. But first – notice your breath. Because we cocreate not only with our words but with every breath we take. We can choose shallow, tight breaths that close us in. Or we can choose to breathe as if we are breathing in something we love the smell of – deep, delicious, full breaths that open us wide. Take one of those breaths now. Breathe in as if something you love is right in front of you. Let it fill you completely. Now, as you breathe, speak this truth either aloud or within yourself: This practice is in service of my wellness. My deepest yes. My most nourishing yum. Let the light blue carry those words. Let them be real. Let them be yours.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#1565c0"></span>Indigo: breathe in the whole sky</summary>
          <div>
            <p>Now breathe wider. Breathe in the whole sky. Let the deep indigo blue of space fill you, expansive, boundless, full of possibility. Feel it between your eyebrows – your third eye chakra – the seat of your inner sight, your intuition, your capacity to see beyond what is visible. And here we see. Not just with your eyes, but with your thoughts. With the full capacity of your mind turned toward what is possible for you. See yourself well. See your energy field flowing freely. Let your thoughts open you all the way to the great mystery – orienting by your wellspring.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#7b1fa2"></span>Purple: calling in Source</summary>
          <div>
            <p>With your eyes wide open, witness the red of your origin rising up to meet the indigo of your expansive sight and becoming purple. Feel it on the top of your head – your crown chakra – the portal through which you connect to Source, to all that is above and beyond and within. The color of remembrance. The affirmation that you came from Source, that you are held by Source, that you have never for a single moment been separate from Source. And now we call in. Offer your prayer now in whatever form is true for you. Ask Source to support this process. Take as long as you need.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#fffde0"></span>White: you are the star</summary>
          <div>
            <p>Celestial white light. And here is the thing I want you to feel most deeply – this light is not coming from outside of you. It is glowing from inside you. You are the star. Source is responding to your call. And understand this: this light shines ever more brightly being held in the deep, dark blackness of the WombVerse we are all contained within. You are not generating this. You are glowing by it. Let the light draw up anything not serving you – gently, returning it to the earth as compost, as nourishment for what is next.</p>
          </div>
        </details>
 
        <details class="sub-accordion">
          <summary><span class="swatch" style="--swatch:#f48fb1"></span>Bloom: you are held</summary>
          <div>
            <p>Your bloom. This is the moment of the fullest arrival – the place where everything you have moved through becomes something living and flowering and unmistakably yours. See your beautiful blooming unfold. Hear the soft sounds of its petals opening. Smell its fragrance – your particular, unreplicable fragrance. Taste its sweetness. Feel the softness of each petal. This bloom rises through you, wrapping around you, becoming a luminous cocoon. Source has answered. You are held.</p>
          </div>
        </details>
      </div>
 
      <blockquote>You are centered. You are held. You are ready. Open your eyes when you feel complete.</blockquote>
    `,
  },
 
  {
    id: 'sense-the-point',
    added: '2026-12-10',
    updated: '',
    title: 'Sense the (Conception) Point',
    summary: 'The point by which all life is created: a place of pure pleasure, and a source of guidance toward wellness.',
    x: 1150, y: 110,
    links: ['womb', 'wisdom'],
    body: `
      <p>There is a profound magic in the majestic quality of life that brings in more life.</p>
 
      <p>Most of us get caught up in stories around this conception point, as if it’s something sinful, something we should ignore, exploit, or objectify. But if you take all of those stories away, you simply have the point by which all <a href="#huemnity">hue’m’n</a> life is created.</p>
 
      <p>And there is a deep pleasure in that place. A pure pleasure. It doesn’t have to be demonized, and it doesn’t even have to be used for conception. At its deepest level, it can be used for guidance: guidance based in the sip of pleasure, the sip of deliciousness, the sip of awareness of this place that is the first expression of our common Source, the <a href="#womb">womb</a>.</p>
 
      <h3>Sensing the point</h3>
      <p>Sensing the point is recognizing that there is a place within you that is tactile, palpable, and pleasurable. If you listen to that place, if you sense it, if you bring all of your senses to it and truly give it your attention, you may be surprised by the insights, the guidance, and the clarity you can gain simply by bringing your presence there.</p>
 
      <p>This is the first voice, the first mouth of the womb, in a sense.</p>
 
      <h3>A place beyond our control</h3>
      <p>For a woman, this is the place the blood comes from: blood that has the capacity to entrain with the moon and with other women. Blood that was likely the <a href="#huestory">foundation of our hue’m’n awakening</a>. A majestic experience, one that can be seen as holy, if given the space to be seen that way. Something happens here through our bodies that has nothing to do with our control. If we don’t block it and simply allow it, it happens for a significant portion of our lives, and it can offer us many insights.</p>
 
      <p>For a man, this is the place a seed comes from that can spark a whole other life. A profound place, one that rises and falls pretty much on its own.</p>
 
      <p>If we were simply to see it as sacred, it would be an opportunity to connect with a w.i.s.dom deeper than we can even fathom. But if we separate ourselves from it, if we try to exploit it, or use it to find a fulfillment we can only find from within, we’ll never feel connected to it, and we’ll have missed out.</p>
 
      <h3>The point of life</h3>
      <p>So sensing the point is both: feeling into this place within our beings and our bodies, and recognizing that this is, in a way, the purpose of our life. It’s allowing ourselves to be guided toward our <a href="#wellness">wellness</a>, a wellness based in pleasure, deliciousness, yum.</p>
 
      <p>The point of life is recognizing that everything is connected, all contained in a wholeness, and that the purpose of our day in and day out is to find a way to nourish ourselves within this larger context.</p>
 
      <blockquote>That’s the point. Get it. Perceive it.</blockquote>
    `,
  },
 
];
 
 