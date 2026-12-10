export function getAuthenticatedUser(req) {
    if (!req.session || !req.session.user || !req.session.user.id) {
        return null;
    }
    return req.session.user;
}

export function requireAuth(req, res, next) {
    const user = getAuthenticatedUser(req);
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    req.authUser = user;
    next();
}