# Builds landing/specialoffer.html from landing/index.html: the same homepage,
# with the network's offer (3 months at 99 TND, annual at 312 TND) (served at /specialoffer, not indexed).
#   python3 landing/build_special.py landing/index.html landing/specialoffer.html
import sys
SRC, DST = sys.argv[1], sys.argv[2]
s = open(SRC, encoding="utf-8").read()

def rep(old, new):
    global s
    n = s.count(old)
    if n != 1:
        sys.exit(f"MANQUANT/AMBIGU ({n}x): {old[:90]}")
    s = s.replace(old, new)

# Private link for the network: keep it out of search engines.
rep('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,nofollow">')

rep('<b>Essai gratuit&nbsp;: 15 jours offerts</b> · <a href="/signup" data-cta="announce">Commencer maintenant →</a>',
    '<b>Offre réseau&nbsp;: 3 mois à 99&nbsp;TND au lieu de 117</b> · <a href="/signup?plan=palier2" data-cta="special-announce">J\'en profite →</a>')
rep('<span class="plan-badge">Tout compris</span>', '<span class="plan-badge">Offre réseau</span>')
# Monthly price stays 39 TND. Added: a 3-month pack, then the annual box at -20 %.
rep('<div class="plan-annual">\n            <span class="plan-annual-label">Ou payez à l\'année</span>',
    '<div class="plan-annual">\n            <span class="plan-annual-label">Pack 3 mois</span>\n'
    '            <p class="plan-annual-price"><s>117 TND</s> <b>99 TND</b> <span>/ 3 mois</span></p>\n'
    '            <span class="plan-annual-save">33 TND / mois</span>\n          </div>\n'
    '          <div class="plan-annual">\n            <span class="plan-annual-label">Ou payez à l\'année</span>')
rep('<s>468 TND</s> <b>390 TND</b> <span>/ an</span>', '<s>468 TND</s> <b>312 TND</b> <span>/ an</span>')
rep('<span class="plan-annual-save">2 mois offerts</span>', '<span class="plan-annual-save">2 mois offerts + 20&nbsp;% de remise&nbsp;: 26 TND / mois</span>')
rep('href="/signup?plan=palier2" data-cta="plan2"', 'href="/signup?plan=palier2" data-cta="special-plan2"')
rep('à 39&nbsp;TND par mois (ou 390&nbsp;TND par an, soit 2 mois offerts)&nbsp;:',
    'à 39&nbsp;TND par mois, ou 99&nbsp;TND pour 3 mois, ou 312&nbsp;TND par an (2 mois offerts + 20&nbsp;% de remise, offre réseau)&nbsp;:')

open(DST, "w", encoding="utf-8").write(s)
print("OK", DST, len(s))
