// Adonay: mount session middleware before these guards. Never trust a role from a request body.
export function requireAuth(req, res, next) {
  if (!req.user?.id) return res.status(401).json({error: {code:'LOGIN_REQUIRED'}})
  next()
}
export const requireRole = (...roles) => (req, res, next) =>
  requireAuth(req, res, () => roles.includes(req.user.role)
    ? next() : res.status(403).json({error:{code:'FORBIDDEN'}}))

export async function getChannel(client, id) {
  throw new Error('Channel lookup is not implemented yet')
}
