/**
 * Order history events arrive from the API with English titles and descriptions
 * and with UTC timestamps ("yyyy-MM-dd HH:mm"). These helpers map the known events
 * to i18n keys and show the time in the user's time zone.
 */

const TITLE_KEYS = {
    'Order created': 'created',
    'File attached': 'fileAttached',
    'Under review': 'underReview',
    'Approved': 'approved',
    'Rejected': 'rejected'
};

const DESCRIPTION_PATTERNS = [
    {pattern: /^Order (.+) has been created for (.+)\.$/, key: 'created', params: ([, code, project]) => ({code, project})},
    {pattern: /^File (.+) attached to the order\.$/, key: 'fileAttached', params: ([, name]) => ({name})},
    {pattern: /^The order is under review by the warehouse area\.$/, key: 'underReview'},
    {pattern: /^The order was approved\.$/, key: 'approved'},
    {pattern: /^The order was rejected\.$/, key: 'rejected'}
];

/** Notes saved by earlier versions of the app in either language. */
const SAVED_NOTES = {
    'Solicitud aprobada': 'approved',
    'Request approved': 'approved',
    'Se solicitaron cambios': 'changes',
    'Changes requested': 'changes',
    'Solicitud rechazada': 'rejected',
    'Request rejected': 'rejected'
};

/**
 * @param {string} title - Event title as stored by the API.
 * @param {Function} t - vue-i18n translate function.
 * @returns {string} Translated title, or the original text when it is not a known event.
 */
export function translateTimelineTitle(title, t) {
    const key = TITLE_KEYS[title];
    return key ? t(`orders.timeline.titles.${key}`) : title;
}

/**
 * @param {string} description - Event description as stored by the API.
 * @param {Function} t - vue-i18n translate function.
 * @returns {string} Translated description, or the original text when it was written by a user.
 */
export function translateTimelineDescription(description, t) {
    if (!description) return '';
    if (SAVED_NOTES[description]) return t(`orders.detail.notes.${SAVED_NOTES[description]}`);
    for (const {pattern, key, params} of DESCRIPTION_PATTERNS) {
        const match = description.match(pattern);
        if (match) return t(`orders.timeline.descriptions.${key}`, params ? params(match) : {});
    }
    return description;
}

/**
 * @param {string} value - UTC timestamp in "yyyy-MM-dd HH:mm" or ISO format.
 * @param {string} [timeZone='America/Lima'] - Time zone used to display the value.
 * @returns {string} Local "yyyy-MM-dd HH:mm", or the original value when it cannot be parsed.
 */
export function formatTimelineDate(value, timeZone = 'America/Lima') {
    if (!value) return '';
    const iso = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(value) ? `${value.replace(' ', 'T')}:00Z` : value;
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return value;
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
        timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(date).map(part => [part.type, part.value]));
    return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}
