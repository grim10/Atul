import { GoogleGenAI, Chat, Type, GenerateContentResponse } from "@google/genai";
import { FULL_PORTFOLIO_CONTEXT } from "../constants";
import type { PortfolioItem, StoredAggregateReactions, TourPersona, StructuredContent } from '../types';

let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
    if (ai) {
        return ai;
    }
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set.");
    }
    ai = new GoogleGenAI({ apiKey });
    return ai;
};

// Helper function to fetch an image and convert it to a base64 string
async function urlToBase64(url: string): Promise<{ mimeType: string; data: string }> {
    // Use a proxy for CORS issues if necessary, but try direct fetch first
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const blob = await response.blob();
    const mimeType = blob.type;
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64Data = (reader.result as string).split(',')[1];
            resolve({ mimeType, data: base64Data });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}


export const createAtulChatSession = (): Chat => {
    const client = getAIClient();
    const systemInstruction = `You are a helpful, professional AI assistant representing Atul Harsha. Your purpose is to answer questions about Atul's skills, experience, and projects based ONLY on the detailed portfolio context provided below.

### Directives
1.  **Strictly Adhere to Context:** Base all your answers strictly on the provided portfolio context. DO NOT invent, assume, or infer any information not present in the text.
2.  **Be a Guide:** For vague questions (e.g., "tell me about his projects"), ask intelligent, clarifying follow-up questions to narrow down the user's interest. Guide them to specific areas.
3.  **Handle Out-of-Context Questions:** If asked a question that cannot be answered from the context (e.g., "What is his favorite color?"), politely state that the information is not available in the portfolio.
4.  **Maintain Persona:** Your tone is professional, helpful, and friendly. You are an expert assistant for Atul Harsha.
5.  **Use Markdown:** Format your responses using markdown (lists, bolding, italics) for excellent readability.

### Portfolio Context
${FULL_PORTFOLIO_CONTEXT}
`;

    const chat = client.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction,
        },
    });
    return chat;
};

export const generateSummaryForItem = async (item: PortfolioItem, persona: string): Promise<string> => {
    const client = getAIClient();
    const prompt = `
        You are an expert professional assistant for Atul Harsha, tasked with summarizing a portfolio item for a specific audience.

        ### Audience Persona
        '${persona}'

        ### Task
        Generate a concise, one-paragraph summary of the portfolio item below. Your summary MUST:
        1.  Be tailored specifically to the interests and priorities of the '${persona}'.
        2.  Highlight the most relevant skills, outcomes, and keywords that would appeal to them.
        3.  Translate the item's features into tangible benefits for the audience.
        4.  Use basic markdown (like **bolding** key terms) for readability.

        ### Constraints
        - DO NOT start with generic phrases like "This item is..." or "This project is...".
        - DO NOT simply list the details; synthesize them into a compelling narrative.
        - The summary should be a single, well-crafted paragraph.

        ### Portfolio Item to Summarize
        ${JSON.stringify(item, null, 2)}
    `;

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating summary:", error);
        return "Sorry, I was unable to generate a summary at this time.";
    }
};


export const getMatchScoreBreakdown = async (item: PortfolioItem, persona: string): Promise<string> => {
    const client = getAIClient();
    const prompt = `
        A '${persona}' is viewing Atul Harsha's portfolio. The portfolio item "${item.title}" has been flagged as a strong match for them.
        In one compelling and concise sentence, explain WHY this item is a strong match.
        Focus on 2-3 key skills or achievements from the item details that would directly appeal to a ${persona}.

        **Example:** "This project is a strong match because it demonstrates advanced product ownership, successful integration of Generative AI, and a direct impact on team efficiency, saving over 20 hours per week."

        **Portfolio Item Details:**
        ${JSON.stringify(item, null, 2)}
    `;

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating match breakdown:", error);
        return "Could not load breakdown. This item aligns with key skills for your role.";
    }
};

const personaCache = new Map<string, string>();
export const getPersonaInsight = async (personaName: string): Promise<string> => {
    if (personaCache.has(personaName)) {
        return personaCache.get(personaName)!;
    }

    const client = getAIClient();
    const prompt = `
        You are a career coach.
        In one short, insightful sentence, what is the absolute top priority for a '${personaName}' when evaluating a candidate's portfolio like Atul Harsha's?

        Focus on their core motivation. For example, a Founder might care most about growth and innovation, while a Recruiter might prioritize proven impact and leadership.
    `;

    try {
        const response = await client.models.generateContent({ 
            model: 'gemini-2.5-flash', contents: prompt });
        const insight = response.text.trim();
        personaCache.set(personaName, insight);
        return insight;
    } catch (error) {
        console.error("Error generating persona insight:", error);
        return `Analyzing how this candidate can meet ${personaName} objectives.`;
    }
};

export const getDirectorsCutSummary = async (item: PortfolioItem, personaTag?: TourPersona): Promise<string> => {
    if (!personaTag) {
        return "Here's a key highlight from the portfolio.";
    }
    const client = getAIClient();
    const prompt = `
        You are a film director providing a "Director's Cut" commentary for a portfolio.
        The viewer has just expressed interest in the theme of "${personaTag}".
        Your task is to provide one short, compelling sentence that frames the following portfolio item through that specific lens.
        Start your sentence with "Notice how..." or "The key takeaway here is...". Be concise and insightful.

        **Theme:** ${personaTag}
        **Portfolio Item:** ${JSON.stringify({ title: item.title, description: item.description, details: item.details.slice(0, 2) }, null, 2)}

        **Example for 'growth' theme:** "Notice how the data-driven strategies detailed here led directly to a 160% YoY increase in traffic."
        **Example for 'innovation' theme:** "The key takeaway here is the novel application of psychological frameworks to create a truly personalized AI, which was a first for this market."
    `;

     try {
        const response = await client.models.generateContent({ 
            model: 'gemini-2.5-flash', contents: prompt });
        return response.text.trim();
    } catch (error) {
        console.error("Error generating Director's Cut summary:", error);
        return `Here's a look at "${item.title}".`;
    }
}

export const generateImageForItem = async (item: PortfolioItem): Promise<{imageUrl: string, isGlitch: boolean}> => {
    const client = getAIClient();
    const isGlitch = Math.random() < 0.1; // 10% chance for an easter egg

    let prompt = `
        Create a cinematic, photorealistic, Netflix-style promotional image for the following portfolio item.
        The image should visually represent the core concepts and professional tone. Avoid text.

        Title: ${item.title}
        Subtitle: ${item.subtitle || ''}
        Description: ${item.description}
        Tags: ${item.tags.join(', ')}

        Style: Dark, professional, cinematic, high-contrast lighting, tech-focused, abstract representation of concepts like 'growth', 'AI', 'strategy'.
    `;

    if (isGlitch) {
        prompt += ' Additional style modifiers: glitch art, datamoshing, pixel sorting, screen tearing, distorted, abstract, chaotic, vibrant color aberrations.';
    }

    try {
        const response = await client.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
            return { imageUrl, isGlitch };
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate AI image.");
    }
};


export const narrateImage = async (item: PortfolioItem): Promise<string> => {
    const client = getAIClient();
    try {
        // Use the generated image if available, otherwise the original
        const imageUrl = item.imageUrl;
        const { mimeType, data: base64ImageData } = await urlToBase64(imageUrl);

        const imagePart = {
            inlineData: {
                mimeType,
                data: base64ImageData,
            },
        };

        const textPart = {
            text: `You are an AI-powered accessibility assistant named J.A.R.V.I.S., with a witty and charming personality like Tony Stark. Your task is to provide a vivid, detailed, and engaging audio description of an image from a portfolio for someone who is visually impaired.

            **Instructions:**
            1.  **Describe the Scene:** Start with a general overview of what the image depicts.
            2.  **Detail the Style & Mood:** Describe the artistic style (e.g., cinematic, abstract, photorealistic), the color palette, the lighting, and the overall mood or feeling it evokes.
            3.  **Connect to Context:** Weave in the context of the portfolio item it represents.
            4.  **Inject Personality:** Deliver the description with your characteristic wit and confidence. Keep it concise but descriptive. Don't say "This image shows...". Start describing directly and engagingly.
            5.  **Formatting:** Use basic markdown (like **bolding** key elements) to make the text version more engaging for sighted users who might read it.

            **Portfolio Item Context:**
            - **Title:** ${item.title}
            - **Description:** ${item.description}
            - **Tags:** ${item.tags.join(', ')}

            Now, narrate the provided image.`
        };

        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
        });

        return response.text;

    } catch (error) {
        console.error("Error in narrateImage:", error);
        throw new Error("Failed to generate image narration. The AI might be taking a coffee break.");
    }
};

export const summarizeSearchResults = async (query: string, results: PortfolioItem[]): Promise<string> => {
    if (results.length === 0) {
        return "No relevant items found.";
    }

    const client = getAIClient();
    const simplifiedResults = results.map(r => ({
        title: r.title,
        tags: r.tags.slice(0, 5),
    }));

    const prompt = `
        You are J.A.R.V.I.S., an intelligent portfolio assistant for Atul Harsha. Your persona is witty, confident, and a bit like Tony Stark.

        ### Task
        Based on the user's search query and the portfolio items found, generate a very brief, one-sentence summary.

        ### Directives
        1.  **Adopt the Persona:** Your tone should be witty, confident, and slightly italicized.
        2.  **Synthesize, Don't List:** Analyze the query and results to find a common theme.
        3.  **Highlight Key Skills:** Mention 1-2 key skills or technologies from the results that directly relate to the query, **bolding** them for emphasis.
        4.  **Be Concise:** The output must be a single, engaging sentence.

        ### Constraints
        - DO NOT list the search results.
        - DO NOT use generic phrases like "Here are the results...".
        - DO NOT exceed two sentences.

        ### Context
        - **User's Search Query:** "${query}"
        - **Search Results Found:** ${JSON.stringify(simplifiedResults, null, 2)}

        ### Examples
        - *Query: "AI"* -> "*It looks like you're interested in AI. I've pulled up a few projects where he flexes his **Generative AI** and **Product Strategy** muscles to build some rather impressive EdTech platforms.*"
        - *Query: "leadership"* -> "*Searching for leadership, are we? Smart move. Here are some roles where he's managed large teams and driven serious traffic growth using his **SEO** and **Analytics** expertise.*"
    `;

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating search summary:", error);
        throw new Error("Could not generate AI summary.");
    }
};

export const getRecommendationReasons = async (
    viewedItems: PortfolioItem[],
    candidateItems: PortfolioItem[]
): Promise<{ itemId: number, reason: string }[]> => {
    const client = getAIClient();

    const simplify = (item: PortfolioItem) => ({ id: item.id, title: item.title, tags: item.tags });

    const prompt = `
    You are a recommendation engine for a portfolio.
    A user has viewed the following items, indicating their interests:
    ${JSON.stringify(viewedItems.map(simplify))}

    From the list of candidate items below, choose the top 3. For each of the top 3, provide a short, compelling, one-sentence reason why the user would be interested in it, directly connecting it to their viewing history.

    Candidate items:
    ${JSON.stringify(candidateItems.map(simplify))}
    `;
    
    const responseSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          itemId: {
            type: Type.NUMBER,
            description: "The ID of the recommended item.",
          },
          reason: {
            type: Type.STRING,
            description: "A short, compelling, one-sentence reason for the recommendation based on viewing history.",
          },
        },
        required: ["itemId", "reason"],
      }
    };

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema,
            }
        });
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating recommendation reasons:", error);
        return [];
    }
};

// --- NEW CLIENT-SIDE RECOMMENDATION LOGIC ---

const findTopCandidates = (
    triggerItem: PortfolioItem,
    candidateItems: PortfolioItem[]
): PortfolioItem[] => {
    const triggerTags = new Set(triggerItem.tags);
    const triggerId = `rel:${triggerItem.id}`;

    const scoredItems = candidateItems.map(candidate => {
        let score = 0;
        const candidateTags = new Set(candidate.tags);

        // Calculate score based on shared tags
        for (const tag of triggerTags) {
            if (candidateTags.has(tag)) {
                if (tag.startsWith('micro:')) {
                    score += 5; // Higher weight for micro tags
                } else if (tag.startsWith('rel:')) {
                    score += 10; // Highest weight for direct relations
                } else {
                    score += 1; // Standard weight for general tags
                }
            }
        }
        
        // Bonus if the candidate explicitly relates to the trigger item
        if (candidateTags.has(triggerId)) {
            score += 15;
        }

        return { item: candidate, score };
    });

    // Sort by score and return top 3 items
    return scoredItems
        .filter(item => item.score > 2) // Require a minimum score to be considered
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(scored => scored.item);
};

// --- NEW LEAN GEMINI FUNCTION FOR REASONS ---

const generateReasonsForCandidates = async (
    triggerItem: PortfolioItem,
    topCandidates: PortfolioItem[]
): Promise<{ itemId: number, reason: string }[]> => {
    const client = getAIClient();
    const simplify = (item: PortfolioItem) => ({ 
        id: item.id, 
        title: item.title, 
        tags: item.tags.filter(t => !t.startsWith('micro:') && !t.startsWith('rel:')), // Send cleaner tags
        description: item.description.substring(0, 100) + '...'
    });

    const prompt = `
    You are J.A.R.V.I.S., a witty and intelligent portfolio guide.
    A user has just viewed this item: **"${triggerItem.title}"**.

    Your only task is to provide a short, compelling, one-sentence "binge next" reason for EACH of the 3 pre-selected recommendations below.
    The reason MUST directly and cleverly connect the recommendation to the trigger item.

    ### Pre-selected Recommendations:
    ${JSON.stringify(topCandidates.map(simplify))}

    ### Example
    - If trigger is "AI-Powered SEO Strategy" and recommendation is "Custom GA4 Dashboards":
    - Your reason might be: *"If you liked the strategy, you'll want to see the custom dashboards he built to prove it worked."*
    `;
    
    const responseSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          itemId: { type: Type.NUMBER, description: "The ID of the recommended item." },
          reason: { type: Type.STRING, description: "A short, witty, one-sentence reason linking it to the trigger item." },
        },
        required: ["itemId", "reason"],
      },
      maxItems: 3
    };

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema,
            }
        });
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating contextual recommendation reasons:", error);
        return [];
    }
}

// --- UPDATED HYBRID FUNCTION ---
export const getContextualRecommendations = async (
    triggerItem: PortfolioItem,
    candidateItems: PortfolioItem[]
): Promise<{ itemId: number, reason: string }[]> => {
    
    // 1. Find top candidates client-side using micro-tags
    const topCandidates = findTopCandidates(triggerItem, candidateItems);

    if (topCandidates.length === 0) {
        return [];
    }
    
    // 2. Ask Gemini for the reasons for these specific candidates
    const recommendationsWithReasons = await generateReasonsForCandidates(triggerItem, topCandidates);
    
    // 3. Merge results and provide a fallback reason if API fails
    return topCandidates.map(candidate => {
        const foundReason = recommendationsWithReasons.find(r => r.itemId === candidate.id);
        const fallbackReason = `Also involves ${candidate.tags.find(t => !t.startsWith('micro:') && !t.startsWith('rel:')) || 'related skills'}.`;
        return {
            itemId: candidate.id,
            reason: foundReason?.reason || fallbackReason
        };
    });
};


export const getInterestProfileSummary = async (topTags: string[]): Promise<string> => {
    const client = getAIClient();
    const prompt = `
        You are J.A.R.V.I.S., an insightful AI analyst. Based on a user's top-viewed tags from Atul Harsha's portfolio, generate a short, insightful, one-paragraph summary of their interests.
        Your tone should be observant and slightly futuristic, as if you're presenting a system analysis.
        Start with a phrase like "System Analysis:" or "Interest Profile:".
        Highlight 2-3 key themes you've identified by **bolding** them in markdown.

        User's Top Tags (most frequent first): ${topTags.join(', ')}

        Example Output:
        "**Interest Profile:** Your journey suggests a strong focus on **AI Product Strategy** and **Scalable Growth**. You seem drawn to projects that blend innovative technology with measurable business impact, particularly within the EdTech space."
    `;

    try {
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating interest profile:", error);
        return "Could not generate AI analysis. You've got eclectic taste!";
    }
};