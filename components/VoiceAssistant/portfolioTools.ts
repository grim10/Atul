import { FunctionDeclaration, Type } from '@google/genai';

export const portfolioTools: FunctionDeclaration[] = [
    {
        name: 'find_item_and_open',
        description: 'Finds a specific portfolio item (project, experience, or skill) by a search query and opens its detailed view. Use this when the user wants to see details about a specific item.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                query: {
                    type: Type.STRING,
                    description: 'The name or keyword of the item to find and open. For example, "CareerGuru AI" or "Shiksha".'
                }
            },
            required: ['query']
        }
    },
    {
        name: 'list_items',
        description: 'Lists portfolio items based on a category or a search query. Use this for general queries about types of work.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                category: {
                    type: Type.STRING,
                    description: 'The category to filter by. Can be "Experience", "Project", or "Skill".',
                    enum: ['Experience', 'Project', 'Skill']
                },
                query: {
                    type: Type.STRING,
                    description: 'A general search term to filter items by, e.g., "AI", "SEO", "leadership".'
                }
            }
        }
    },
    {
        name: 'summarize_skills',
        description: 'Provides a summary of skills within a specific domain.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                domain: {
                    type: Type.STRING,
                    description: 'The domain to summarize skills for, e.g., "Data Science", "Leadership", "Frontend".'
                }
            },
            required: ['domain']
        }
    },
    {
        name: 'navigate_to_page',
        description: 'Navigates the user to a specific page within the portfolio app.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                page: {
                    type: Type.STRING,
                    description: 'The name of the page to navigate to.',
                    enum: ['Home', 'Experience', 'Projects', 'Skills', 'My List', 'Hire Me', 'Resume']
                }
            },
            required: ['page']
        }
    },
    {
        name: 'add_to_my_list',
        description: "Finds a portfolio item by its title or a keyword and adds it to the user's 'My List' for later viewing.",
        parameters: {
            type: Type.OBJECT,
            properties: {
                query: {
                    type: Type.STRING,
                    description: 'The title or a keyword for the item to add. For example, "CareerGuru AI" or "Shiksha".'
                }
            },
            required: ['query']
        }
    },
    {
        name: 'remove_from_my_list',
        description: "Finds a portfolio item by its title or a keyword and removes it from the user's 'My List'.",
        parameters: {
            type: Type.OBJECT,
            properties: {
                query: {
                    type: Type.STRING,
                    description: 'The title or a keyword for the item to remove. For example, "AI Innovation Suite".'
                }
            },
            required: ['query']
        }
    },
    {
        name: 'get_interview_answer',
        description: "Retrieves a pre-prepared, in-depth 'Director's Cut' answer to a common interview question about a specific topic from the portfolio. Use this for deep-dive questions like 'Tell me about...' or 'Can you explain...'.",
        parameters: {
            type: Type.OBJECT,
            properties: {
                topic: {
                    type: Type.STRING,
                    description: 'A keyword or topic from the interview question, e.g., "leadership", "CareerGuru AI", "IELTS tools".'
                }
            },
            required: ['topic']
        }
    }
];
