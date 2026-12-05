// External API used by the Daily Inspiration screen.
// DummyJSON provides free quotes with no API key: https://dummyjson.com/docs/quotes
export const QUOTES_BASE_URL = 'https://dummyjson.com/quotes';

export const RANDOM_QUOTE_URL = `${QUOTES_BASE_URL}/random`;
export const quotesListUrl = (limit = 15, skip = 0) => `${QUOTES_BASE_URL}?limit=${limit}&skip=${skip}`;
