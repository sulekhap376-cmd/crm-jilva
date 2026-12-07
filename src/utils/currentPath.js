// Current URL path without a trailing slash: "/contact/" -> "/contact", "/" stays "/".
export const getCurrentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
