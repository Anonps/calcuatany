// AdSense configuration. Everything AdSense-related is set from this one file.
//
// The site uses AUTO ads. Per Google's implementation guide, auto ads need only
// the AdSense code pasted into <head> - no ad unit code. Google then chooses the
// placements, so the manual slot below stays empty on purpose; filling it in
// would put a second, hand-placed ad on top of the automatic one.
//
// Serving begins only once the site is approved. Before that the tag loads and
// simply displays nothing.
//
// Still to do by hand, neither of which can be done from the repository:
//   - ads.txt at the domain root, using this same publisher ID
//   - AdSense -> Privacy & messaging -> European regulations message ON,
//     before any ad is served to the EEA, UK or Switzerland

export const ADSENSE = {
  publisherId: 'ca-pub-9400784357425139',

  // Left empty on purpose: auto ads place themselves.
  slotId: '',

  enabled: true,
};

export const adsenseOn = Boolean(ADSENSE.publisherId && ADSENSE.enabled);