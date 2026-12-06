export type ProjectType = 'api' | 'web' | 'extension'

export type Project = {
    name: string,
    icon: string,
    /** Tipo de proyecto; se traduce con la clave type_<tipo> */
    type: ProjectType,
    description: string,
    technologies: string[],
    repoUrl: string
}

export const ProjectsData: Project[] = [
    {
        name: 'Basic e-commerce/shop',
        icon: 'fa-shop',
        type: 'api',
        description: 'shop_desc',
        technologies: ['NestJS', 'Node.js'],
        repoUrl: 'https://github.com/evilairmax/shop'
    },
    {
        name: 'Car dealership',
        icon: 'fa-car',
        type: 'api',
        description: 'car_desc',
        technologies: ['NestJS', 'Node.js'],
        repoUrl: 'https://github.com/evilairmax/nest-car-dealership'
    },
    {
        name: 'Blog',
        icon: 'fa-book',
        type: 'api',
        description: 'blog_desc',
        technologies: ['Ruby', 'Rails 5', 'Postgres'],
        repoUrl: 'https://github.com/evilairmax/blog'
    },
    {
        name: 'Pokédex',
        icon: 'fa-mobile-retro',
        type: 'web',
        description: 'pokedex_desc',
        technologies: ['Angular', 'REST'],
        repoUrl: 'https://github.com/evilairmax/pokemon'
    },
    {
        name: 'Calculator.js',
        icon: 'fa-calculator',
        type: 'web',
        description: 'calculator_desc',
        technologies: ['JavaScript', 'CSS', 'HTML'],
        repoUrl: 'https://github.com/evilairmax/calculator'
    },
    {
        name: 'Cookie importer',
        icon: 'fa-cookie',
        type: 'extension',
        description: 'cookie_desc',
        technologies: ['WebExtensions', 'JavaScript'],
        repoUrl: 'https://github.com/evilairmax/cookie-importer'
    }
]
