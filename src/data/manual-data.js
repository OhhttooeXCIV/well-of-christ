export const manualData = {
    executiveSummary: {
        title: "From the Apostle's Desk",
        preview: "This manual is not a textbook; it is a map. A map from the dry lands of religion to the overflowing Well of Relationship...",
        fullText: "Beloved, this collection of 17 modules represents years of walking with the Lord. They are not random; they are a thread. The thread starts at 'The Well' (Identity), moves to 'Attributes' (Revelation), equips you with 'Prayer' (Communication), and arms you for 'Warfare' (Victory). My prayer is that as you navigate these zones, you will not just learn about God, but encounter Him."
    },
    genesis: {
        id: 'tab1',
        title: 'The Vision (WCM)',
        subtitle: 'The Source of Life',
        description: 'The foundational revelation of John 4:14. Moving from Cisterns to Wells.',
        lessons: [] 
    },
    zones: {
        foundation: { id: 'foundation', label: 'Foundation', color: 'from-blue-600 to-cyan-700', modules: ['tab2', 'tab6', 'tab7', 'tab8'] },
        intimacy:   { id: 'intimacy',   label: 'Intimacy',   color: 'from-amber-600 to-orange-700', modules: ['tab3', 'tab13', 'tab11'] },
        warfare:    { id: 'warfare',    label: 'Warfare',    color: 'from-red-700 to-rose-900',     modules: ['tab9', 'tab12', 'tab14'] },
        library:    { id: 'library',    label: 'Library',    color: 'from-emerald-700 to-teal-900', modules: ['tab4', 'tab5', 'tab10', 'tab15', 'tab16', 'tab17'] }
    },
    modules: [
        { id: 'tab2', title: "God's Attributes", subtitle: 'Seeing the Invisible', icon: 'Crown', description: 'Discover God in your profession and daily life.' },
        { id: 'tab3', title: "Fellowship (Prayer)", subtitle: 'The F.E.L.L.O.W.S.H.I.P Model', icon: 'Heart', description: 'Moving from dry monologue to dynamic dialogue.' },
        { id: 'tab4', title: "Kingdom Economics", subtitle: 'Laws of Overflow', icon: 'Coins', description: 'Understanding the biblical principles of wealth.' },
        { id: 'tab5', title: "Stories & Symbols", subtitle: 'Kingdom Parables', icon: 'ScrollText', description: 'The Ripped Map, The Wheelbarrow, and other stories.' },
        { id: 'tab6', title: "Salvation", subtitle: 'The New Birth', icon: 'Baby', description: 'The starting block of the believer.' },
        { id: 'tab7', title: "Holy Spirit", subtitle: 'The Helper', icon: 'Wind', description: 'Understanding the Parakletos.' },
        { id: 'tab8', title: "Foundations", subtitle: 'Core Doctrines', icon: 'Layers', description: 'Essential truths for stability.' },
        { id: 'tab9', title: "Warfare", subtitle: 'Battle Strategies', icon: 'Sword', description: 'Breaking chains and casting down strongholds.' },
        { id: 'tab10', title: 'Bible Survey', subtitle: 'Overview of the Word', icon: 'Book', description: 'A journey through the Gospels and Epistles.' },
        { id: 'tab11', title: 'Dreams & Signs', subtitle: 'Spiritual Language', icon: 'Eye', description: 'Interpreting the night parables.' },
        { id: 'tab12', title: 'Prayer Points', subtitle: 'Strategic Intercession', icon: 'Flame', description: 'Targeted prayers for specific results.' },
        { id: 'tab13', title: 'Heart Scriptures', subtitle: 'Verses of Power', icon: 'Heart', description: 'The anchors of the Apostle\'s soul.' },
        { id: 'tab14', title: 'Warfare Diagnostic', subtitle: 'Family Challenges', icon: 'ShieldAlert', description: 'Identifying the root of the attack.' },
        { id: 'tab15', title: '2019 Archive', subtitle: 'Sermon Log', icon: 'Archive', description: 'Historical teachings from the year of overflow.' },
        { id: 'tab16', title: 'Sermon Topics', subtitle: 'Teaching Themes', icon: 'List', description: 'A collection of sermon seeds.' },
        { id: 'tab17', title: 'References', subtitle: 'Quotes & Inserts', icon: 'Quote', description: 'Wisdom from other generals of the faith.' }
    ]
};