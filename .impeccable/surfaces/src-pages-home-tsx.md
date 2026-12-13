# Surface brief: src/pages/Home.tsx (related: Stays.tsx, Stay.tsx, Book.tsx, Host.tsx)

## Direction contract
THESIS: Lights on. A lit window at night means someone is home. Etuk's site is a night city where every available apartment is a lit window. Picking a campus lights the windows near it, one by one, while the count climbs; tapping a window opens that apartment. It refuses the default property-site hero (a stock living-room photo, a search bar and three feature cards).

OWN-WORLD:
- Palette: night #0B0E14 (ground), dusk #121722 / #1A2030 (surfaces), brick #2A3142 (building), lamp amber #FFB547 (the one accent: lit windows, primary action, verified), glow #FFD58A, warm white #F4EFE6 (text), haze #A3A9B5 (muted).
- Type: Fraunces Variable (soft, warm optical serif) for headlines and big numbers. Figtree Variable for UI and body. Tabular numerals for prices and counts.
- Signature objects: the code-drawn apartment block (with a rooftop water tank, balconies and windows), the lit window glyph in the wordmark, the "verified" lamp badge, and the essentials strip (power hours, water, security, walk to campus).

FIRST VIEWPORT (390x844): slim nav with the wordmark and a WhatsApp action. The h1 is "Your room near campus, lights on." Under it, a Law School / Shortlets switch. The building fills the middle of the screen. A bottom panel holds swipeable campus chips, a live count ("214 verified apartments near Bwari") and the primary action, "See apartments near Bwari". Desktop: text and panel on the left, a wider skyline of three blocks on the right.

MOTION: the windows light up in a stagger on load and on each campus change, and the counter rolls. Gentle parallax tilt from pointer or phone gyroscope. A bottom sheet springs up when a window is tapped. Everything else stays still. Reduced motion lights the windows instantly.

FINISH: build, then check first-viewport (thesis h1, action #hero-cta) and run detect. Shipped rasters carry their provenance. "Design concept for Etuk" stays in the footer, and samples are labelled.
