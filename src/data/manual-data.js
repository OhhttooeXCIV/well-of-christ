export const manualData = {
    executiveSummary: {
        title: "From the Apostle's Desk",
        preview: "This manual is not a textbook; it is a map. A map from the dry lands of religion to the overflowing Well of Relationship...",
        fullText: "Beloved, this collection of 17 modules represents years of walking with the Lord. They are not random; they are a thread. The thread starts at 'The Well' (Identity), moves to 'Attributes' (Revelation), equips you with 'Prayer' (Communication), and arms you for 'Warfare' (Victory). My prayer is that as you navigate these zones, you will not just learn about God, but encounter Him. This is not for information, but for transformation."
    },
    genesis: {
        id: 'tab1',
        title: 'The Vision (WCM)',
        subtitle: 'The Source of Life',
        description: 'The foundational revelation of John 4:14. Moving from Cisterns to Wells.',
        lessons: [
            {
                id: 'vis1',
                title: 'The Well vs. The Cistern',
                source: "WCM.csv",
                duration: '35 min',
                content: [
                    { type: 'header', text: "The Theological Mandate" },
                    { type: 'text', value: "We begin at the very name of this house: The Well of Christ Ministries. This is not merely a label, but a prophetic declaration of our source. In a world full of 'Broken Cisterns'—systems, careers, and relationships that promise satisfaction but leak—we are called to be a different vessel. The Apostle founded this ministry on the revelation of John 4:14, establishing that true life is not found in external rituals (visiting a well) but in internal reality (becoming a well)." },
                    { type: 'decree', text: "I decree that you are not a tank that needs refilling; you are a Well connected to the Source! Spring up, Oh Well, within my soul!" },
                    { type: 'scripture', text: "But whosoever drinketh of the water that I shall give him shall never thirst; but the water I shall give him shall be in him a well of water springing up into everlasting life.", reference: "John 4:14 (KJV)" },
                    { type: 'case-study', title: "Case Study: The Two Waters", 
                      context: "Compare the interaction between the Samaritan Woman's reliance on tradition versus the internal reality Jesus offered.",
                      scenarioA: { title: "Jacob's Well (Religion)", desc: "This well represents tradition, ancestry, and human effort. It requires a bucket (tools) and hard labor to draw from. It is finite.", icon: "Bucket", scripture: "The woman said to Him, 'Sir, You have nothing to draw with, and the well is deep. Where then do You get that living water?'", reference: "John 4:11 (NKJV)" },
                      scenarioB: { title: "Christ's Well (Relationship)", desc: "This well represents Grace and the Holy Spirit. It requires no bucket, only thirst and belief. It is infinite and internal.", icon: "Waves", scripture: "If anyone thirsts, let him come to Me and drink. He who believes in Me... out of his heart will flow rivers of living water.", reference: "John 7:37-38 (NKJV)" }
                    },
                    { type: 'text', value: "The Samaritan woman had a bucket, but she had no peace. She had 5 husbands (seeking satisfaction in the world), but she was still dry. Jesus offered her a shift from *External Effort* to *Internal Overflow*." },
                    { type: 'research-task', id: 'res_vis1_1', title: "Assignment: The Broken Cisterns", instruction: "Open your Bible to Jeremiah 2:13. Read it carefully. Identify the two specific evils God's people committed.", reveal: "1. They comfortably forsook the Fountain of Living Waters (God). 2. They hewed out 'cisterns' (broken systems/idols) that can hold no water.", explanation: "Why this assignment? Because you cannot fill what is cracked. To understand the 'Well', you must first identify the 'Cistern'. We often try to mix God's water with our own broken systems. This task forces you to confront the cracks in your own foundation." },
                    { type: 'word-study', title: "Digging Deeper: Greek Analysis", words: [ { term: "Phrear", origin: "Greek", definition: "A cistern or pit dug to catch rainwater. Stagnant. Represents Religion.", application: "Trying to be good by your own power." }, { term: "Pēgē", origin: "Greek", definition: "A fountain gushing from the earth. Connected to a limitless source. Represents Grace.", application: "Allowing the Holy Spirit to flow through you." } ]},
                    { type: 'reflection', id: 'ref_vis1_1', prompt: "Be honest: What 'Broken Cisterns' have you been digging lately? (e.g., relying on money for peace, people for approval, or logic for direction).", anchorPrompt: "Find a scripture that promises God's supply or peace to replace this broken cistern.", anchorExample: { text: "\"And my God shall supply all your need according to His riches in glory by Christ Jesus.\" (Philippians 4:19, NKJV)", justification: "Why this verse? A 'broken cistern' is essentially a fear of lack—fear that if I don't store up water myself, I will die. Philippians 4:19 combats this directly by shifting the responsibility of supply from YOUR effort (the cistern) to GOD'S riches (the glory). It anchors the soul in the promise of divine provision, negating the need to strive." } },
                    { type: 'apostolic-guide', title: "Shepherd's Note", text: "Do not be discouraged if you found many broken cisterns in your life today. The fact that you see them means God is ready to heal them. You are not defined by your cracks, but by the Living Water that flows despite them. Drink deeply today." }
                ],
                conclusion: {
                    summary: "We have established that 'The Well' is not a physical location or a religious ritual, but an internal, self-sustaining relationship with the Holy Spirit (Pēgē). We moved from the bucket of effort (Jacob's Well) to the river of Grace.",
                    takeaways: [ "A Cistern (Phrear) is man-made, cracks easily, and holds stagnant water.", "A Well (Pēgē) is God-given, self-sustaining, and leaping with life.", "True satisfaction cannot be found in external achievements (5 husbands), only in the Internal Source." ],
                    application: "This week, identify one area where you are 'carrying a bucket'—trying to fix a situation by your own strength. Stop. Sit at the feet of Jesus, and ask for His living water instead.",
                    reflections: { inward: "Am I exhausted because I am drawing from a well that is deep, but I have nothing to draw with? Or am I resting in the overflow?", outward: "Does my life splash living water onto others, or am I dry and demanding from them?" },
                    callToAction: "Abandon the broken cistern of 'Self-Reliance' today.",
                    prayer: "Father, I repent for hewing out broken cisterns. I have tried to find peace in things that cannot hold water. Today, I return to the Fountain. I drop my bucket. I stop my striving. Fill me until I overflow.",
                    declaration: "I AM A CARRIER OF THE WELL. I do not visit the source; I carry the Source. Rivers of living water flow out of my belly. I shall never thirst again!"
                }
            }
        ]
    },
    zones: {
        foundation: { id: 'foundation', label: 'Foundation', color: 'from-blue-600 to-cyan-700', modules: ['tab2', 'tab6', 'tab7', 'tab8'] },
        intimacy:   { id: 'intimacy',   label: 'Intimacy',   color: 'from-amber-600 to-orange-700', modules: ['tab3', 'tab13', 'tab11'] },
        warfare:    { id: 'warfare',    label: 'Warfare',    color: 'from-red-700 to-rose-900',     modules: ['tab9', 'tab12', 'tab14'] },
        library:    { id: 'library',    label: 'Library',    color: 'from-emerald-700 to-teal-900', modules: ['tab4', 'tab5', 'tab10', 'tab15', 'tab16', 'tab17'] }
    },
    modules: [
        { id: 'tab2', title: "God's Attributes", subtitle: 'Seeing the Invisible', icon: "Crown", description: 'Discover God in your profession and daily life.', lessons: [/* Populated dynamically later */] },
        { id: 'tab3', title: "Fellowship (Prayer)", subtitle: 'The F.E.L.L.O.W.S.H.I.P Model', icon: "Heart", description: 'Moving from dry monologue to dynamic dialogue.', lessons: [/* Populated dynamically later */] },
        { id: 'tab4', title: "Kingdom Economics", subtitle: 'Laws of Overflow', icon: "Coins", description: 'Understanding the biblical principles of wealth.', lessons: [] },
        { id: 'tab5', title: "Stories & Symbols", subtitle: 'Kingdom Parables', icon: "ScrollText", description: 'The Ripped Map, The Wheelbarrow, and other stories.' },
        { id: 'tab6', title: "Salvation", subtitle: 'The New Birth', icon: "Baby", description: 'The starting block of the believer.' },
        { id: 'tab7', title: "Holy Spirit", subtitle: 'The Helper', icon: "Wind", description: 'Understanding the Parakletos.' },
        { id: 'tab8', title: "Foundations", subtitle: 'Core Doctrines', icon: "Layers", description: 'Essential truths for stability.' },
        { id: 'tab9', title: "Warfare", subtitle: 'Battle Strategies', icon: "Sword", description: 'Breaking chains and casting down strongholds.' },
        { id: 'tab10', title: "Bible Survey", subtitle: 'Overview of the Word', icon: "Book", description: 'A journey through the Gospels and Epistles.' },
        { id: 'tab11', title: "Dreams & Signs", subtitle: 'Spiritual Language', icon: "Eye", description: 'Interpreting the night parables.' },
        { id: 'tab12', title: "Prayer Points", subtitle: 'Strategic Intercession', icon: "Flame", description: 'Targeted prayers for specific results.' },
        { id: 'tab13', title: "Heart Scriptures", subtitle: 'Verses of Power', icon: "Heart", description: 'The anchors of the Apostle\'s soul.' },
        { id: 'tab14', title: "Warfare Diagnostic", subtitle: 'Family Challenges', icon: "ShieldAlert", description: 'Identifying the root of the attack.' },
        { id: 'tab15', title: '2019 Archive', subtitle: 'Sermon Log', icon: "Archive", description: 'Historical teachings from the year of overflow.' },
        { id: 'tab16', title: 'Sermon Topics', subtitle: 'Teaching Themes', icon: "List", description: 'A collection of sermon seeds.' },
        { id: 'tab17', title: 'References', subtitle: 'Quotes & Inserts', icon: "Quote", description: 'Wisdom from other generals of the faith.' }
    ]
};