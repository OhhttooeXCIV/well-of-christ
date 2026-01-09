## Content Management Guide

This guide explains how to add new lessons, sermons, or modules to the application.

## How Content is Stored

All content lives in src/data/manualData.js. This is a structured text file that the app reads to display information.

## Adding a New Lesson

To add a lesson, you must find the correct Module (e.g., "Warfare") inside manualData.js and add a new entry to its lessons list.

## Lesson Structure Template

Copy and paste this block to create a new lesson:

{
    id: 'unique_id_here', // e.g., 'war1'
    title: 'Title of Lesson',
    source: 'Source CSV Name', // e.g., 'Sermons 2.csv'
    duration: '20 min',
    content: [
        { type: 'header', text: "Main Heading" },
        { type: 'text', value: "Paragraph text goes here..." },
        { type: 'scripture', text: "Scripture text...", reference: "John 3:16" },
        
        // INTERACTIVE BLOCKS
        { 
            type: 'research-task', 
            id: 'res_unique_id', 
            title: "Assignment Title", 
            instruction: "What should the user do?", 
            reveal: "The answer/insight.", 
            explanation: "Why this matters." 
        },
        
        { 
            type: 'reflection', 
            id: 'ref_unique_id', 
            prompt: "Question for the user...", 
            anchorPrompt: "Find a scripture...", 
            anchorExample: { text: "Example Verse", justification: "Why this fits." } 
        }
    ],
    conclusion: {
        summary: "Brief summary.",
        takeaways: ["Point 1", "Point 2"],
        application: "Practical step.",
        reflections: { inward: "...", outward: "..." },
        callToAction: "...",
        prayer: "...",
        declaration: "..."
    }
}


## Formatting Rules

IDs: Must be unique. Use a prefix (e.g., war for Warfare, vis for Vision) + number.

Icons: Use the exact icon names found in Lucide React (e.g., Sword, Crown).

Language: Ensure Sesotho translations are added to src/data/translations.js for UI elements (buttons, headers).