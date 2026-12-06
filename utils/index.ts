export const yearsOld = (): number => {
    const today: Date = new Date();
    const birthDate: Date = new Date(1996, 1, 5);
    let age: number = today.getFullYear() - birthDate.getFullYear();
    const monthDiff: number = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

/** Años completos trabajando como desarrollador, contando desde jul. 2018 */
export const yearsOfExperience = (): number => {
    const start: Date = new Date(2018, 6, 1);
    const today: Date = new Date();
    let years: number = today.getFullYear() - start.getFullYear();
    if (today.getMonth() < start.getMonth()) {
        years--;
    }
    return years;
}

/** Formatea 'YYYY-MM' como "jun 2023" / "Jun 2023" según el idioma */
export const formatMonth = (value: string, locale: string = 'en'): string => {
    const [year, month] = value.split('-').map(Number);
    return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
        .format(new Date(Date.UTC(year, month - 1, 1)))
        .replace('.', '');
}
