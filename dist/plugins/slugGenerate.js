const generateSlug = (str, options) => {
    let slug = str;
    if (options.lowercase) {
        slug = slug.toLowerCase();
    }
    if (options.removedspecial) {
        slug = slug.replace(/[^a-z0-9A-Z\s-]/g, '');
    }
    if (options.replacewithhyphens) {
        slug = slug.replace(/\s+/g, '-');
    }
    if (options.firstThreeUppercase) {
        let slugwith3 = str.slice(0, 3);
        slug = slugwith3.toUpperCase();
    }
    slug = slug.replace(/\s+/g, '_');
    return slug;
};
export default generateSlug;
