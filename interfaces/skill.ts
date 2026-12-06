export type Skill = {
    name: string,
    values: string[]
}

export const AI_SKILL = 'AI'
export const MICROSERVICES_SKILL = 'Microservices'

/** Habilidades que se traducen en la página (clave en about.json); el resto son nombres propios */
export const TranslatedSkills: Record<string, string> = {
    [AI_SKILL]: 'ai',
    [MICROSERVICES_SKILL]: 'microservices'
}

/** Tecnologías que se destacan en "Enfoque actual" y en magenta dentro de su grupo */
export const FocusSkills: string[] = [MICROSERVICES_SKILL, 'Node.js', 'AWS', AI_SKILL, 'Elasticsearch', 'Redis']

export const Skills: Skill[] = [
    {
        name: 'cloud_infrastructure',
        values: ['AWS', 'Azure', 'DigitalOcean', 'Heroku']
    },
    {
        name: 'databases',
        values: ['Elasticsearch', 'Redis', 'DynamoDB', 'Postgres', 'MongoDB', 'SQL Server', 'MySQL']
    },
    {
        name: 'web_technologies',
        values: ['Node.js', 'Nest.js', 'React', 'Next.js', 'Angular', 'HTML', 'CSS']
    },
    {
        name: 'programming_languages',
        values: ['TypeScript', 'JavaScript', 'Python']
    },
    {
        name: 'others',
        values: [AI_SKILL, 'Docker', 'Kubernetes', 'Kafka', 'Jenkins', 'Git', 'REST', 'Jest', 'WebExtensions']
    },
    {
        name: 'operative_systems',
        values: ['macOS', 'Linux']
    }
]
