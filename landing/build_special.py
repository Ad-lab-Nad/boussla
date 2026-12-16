# Builds landing/specialoffer.html from landing/index.html: the same homepage,
# with the network's -20 % offer (served at /specialoffer, not indexed).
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
    '<b>Offre réseau&nbsp;: −20&nbsp;% sur votre abonnement</b> · <a href="/signup?plan=palier2" data-cta="special-announce">J\'en profite →</a>')
rep('<span class="plan-badge">Tout compris</span>', '<span class="plan-badge">Offre réseau −20&nbsp;%</span>')
rep('<p class="plan-price">39 <span>TND / mois</span></p>',
    '<p class="plan-price"><s class="plan-was">39</s> 31,20 <span>TND / mois</span></p>')
rep('<s>468 TND</s> <b>390 TND</b> <span>/ an</span>', '<s>468 TND</s> <b>312 TND</b> <span>/ an</span>')
rep('<span class="plan-annual-save">2 mois offerts</span>', '<span class="plan-annual-save">2 mois offerts + 20&nbsp;% de remise</span>')
rep('href="/signup?plan=palier2" data-cta="plan2"', 'href="/signup?plan=palier2" data-cta="special-plan2"')
rep('à 39&nbsp;TND par mois (ou 390&nbsp;TND par an, soit 2 mois offerts)&nbsp;:',
    'à 31,20&nbsp;TND par mois au lieu de 39 (ou 312&nbsp;TND par an au lieu de 468), grâce à l\'offre réseau de −20&nbsp;%&nbsp;:')
rep('  .plan-first{', '  .plan-was{ font-size:24px; font-weight:500; color:var(--muted); margin-right:6px; }\n  .plan-first{')

open(DST, "w", encoding="utf-8").write(s)
print("OK", DST, len(s))
