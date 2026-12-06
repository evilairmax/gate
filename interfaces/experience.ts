export type Role = {
    position: string,
    jobDescription: string,
    /** Inicio en formato YYYY-MM */
    start: string,
    /** Fin en formato YYYY-MM; sin valor = cargo actual */
    end?: string
}

export type Experience = {
    company: string,
    logo: string,
    /** Tamaño del logo dentro del círculo (background-size); por defecto 55% */
    logoSize?: string,
    /** Cargos en la empresa, del más reciente al más antiguo */
    roles: Role[]
}

export const Experiences: Experience[] = [
    {
        company: 'Coca-Cola Andina',
        logo: '/img/coca-cola-andina.png',
        logoSize: '86%',
        roles: [
            {
                position: 'IT Sr. Solution Developer',
                jobDescription: 'cocacola_b2b_desc',
                start: '2024-11'
            },
            {
                position: 'Full-stack engineer',
                jobDescription: 'cocacola_desc',
                start: '2023-06',
                end: '2024-10'
            }
        ]
    },
    {
        company: 'Walmart Chile',
        logo: '/img/walmart.png',
        roles: [
            {
                position: 'Cloud Engineer',
                jobDescription: 'walmart_desc',
                start: '2020-12',
                end: '2023-05'
            }
        ]
    },
    {
        company: 'Dataria SpA',
        logo: '/img/rocket.png',
        roles: [
            {
                position: 'Front-end JavaScript developer',
                jobDescription: 'dataria_desc',
                start: '2020-06',
                end: '2020-09'
            }
        ]
    },
    {
        company: 'Forcast',
        logo: '/img/forcast.png',
        roles: [
            {
                position: 'Full-stack JavaScript developer',
                jobDescription: 'forcast_desc',
                start: '2019-06',
                end: '2020-06'
            }
        ]
    },
    {
        company: 'Inmob. Beltes',
        logo: '/img/beltes.png',
        roles: [
            {
                position: 'Full-stack developer',
                jobDescription: 'beltes_desc',
                start: '2018-07',
                end: '2018-10'
            }
        ]
    },
    {
        company: 'Habtium',
        logo: '/img/habtium.png',
        roles: [
            {
                position: 'Full-stack developer',
                jobDescription: 'habtium_desc',
                start: '2014-02',
                end: '2016-12'
            }
        ]
    }
]
