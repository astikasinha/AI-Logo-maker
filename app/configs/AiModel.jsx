const AI_MODELS = [
    {
        id: 'gpt-4',
        name: 'GPT-4',
        provider: 'OpenAI',
        description: 'Advanced language model by OpenAI, suitable for complex tasks.',
        maxTokens: 8192,
    },
    {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        provider: 'OpenAI',
        description: 'Fast and cost-effective model for general tasks.',
        maxTokens: 4096,
    },
    {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        provider: 'Anthropic',
        description: 'Anthropic’s most capable model for nuanced understanding.',
        maxTokens: 200000,
    },
    {
        id: 'llama-3-70b',
        name: 'Llama 3 70B',
        provider: 'Meta',
        description: 'Large open-source model by Meta for versatile applications.',
        maxTokens: 8192,
    },
];

export const AIDesignIdea = AI_MODELS;
export default AI_MODELS;