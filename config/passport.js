const { ExtractJwt, Strategy: JwtStrategy } = require('passport-jwt');
require('dotenv').config();

module.exports = function(passport) {
  const opts = {};
  opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
  opts.secretOrKey = process.env.JWT_SECRET || 'your_jwt_secret';

  passport.use(
    new JwtStrategy(opts, (jwt_payload, done) => {
      // Minimal: accept the payload as the authenticated user.
      return done(null, jwt_payload);
    })
  );
};
