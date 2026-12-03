export const displayDate = (date: Date, locale: string, displayWeekday = false): string => {
    return date.toLocaleDateString(locale, {
        // Event dates are plain days, parsed as UTC midnight.
        timeZone: "UTC",
        ...(displayWeekday && { weekday: 'long' }),
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export const prettifyUrl = (url: string): string => {
    return url.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split("/")[0];
}