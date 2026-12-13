// https://stackoverflow.com/questions/3452546/how-do-i-get-the-youtube-video-id-from-a-url
export function getYoutubeIdFromUrl(url) {
    return url.match(
        /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/,
    )?.[1] ?? '';
}

// Matches medal.tv clip links, e.g.
//   https://medal.tv/games/geometry-dash/clips/<id>?invite=...
//   https://medal.tv/clips/<id>/<slug>  |  https://medal.tv/clip/<id>
//   https://medal.tv/?contentId=<id>
export function getMedalIdFromUrl(url) {
    if (!isMedalUrl(url)) return '';
    return (
        url.match(/\/clips?\/([A-Za-z0-9_-]+)/)?.[1] ??
        url.match(/[?&]contentId=([A-Za-z0-9_-]+)/)?.[1] ??
        ''
    );
}

export function isMedalUrl(url) {
    return /^https?:\/\/(?:[\w-]+\.)?medal\.tv\//i.test(url ?? '');
}

export function embed(video) {
    if (isMedalUrl(video)) {
        return `https://medal.tv/clip/${getMedalIdFromUrl(video)}?autoplay=0&muted=0&loop=0&mobilebanner=0`;
    }
    return `https://www.youtube.com/embed/${getYoutubeIdFromUrl(video)}`;
}

export function localize(num) {
    return num.toLocaleString(undefined, { minimumFractionDigits: 3 });
}

export function getThumbnailFromId(id) {
    return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
}

// Medal has no public thumbnail URL, so clips get a neutral placeholder.
const MEDAL_PLACEHOLDER =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1b1b1f"/><polygon points="130,60 130,120 190,90" fill="#ffffff" opacity="0.85"/><text x="160" y="155" font-family="sans-serif" font-size="14" fill="#9a9aa5" text-anchor="middle">Medal clip</text></svg>',
    );

export function getThumbnail(url) {
    if (isMedalUrl(url)) return MEDAL_PLACEHOLDER;
    return getThumbnailFromId(getYoutubeIdFromUrl(url));
}

// https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
export function shuffle(array) {
    let currentIndex = array.length, randomIndex;

    // While there remain elements to shuffle.
    while (currentIndex != 0) {
        // Pick a remaining element.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex],
            array[currentIndex],
        ];
    }

    return array;
}
