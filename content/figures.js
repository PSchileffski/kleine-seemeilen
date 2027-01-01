// Skizzen zu einzelnen Nuggets (eingebettetes SVG, selbst erstellt, keine Seekarten).
// Schlüssel = ID der Nugget. Keine Backticks in den Texten verwenden.

window.FIGURES = {

  n01: {
    caption: "Schematische Skizze der Stationen, keine Seekarte. Die Reihenfolge folgt den Wegpunkten eurer Route.",
    svg: `<svg viewBox="0 0 380 510" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Schematische Routenskizze">
<line x1="40" y1="30" x2="40" y2="480" stroke="#1b6ca8" stroke-width="4"/>
<line x1="40" y1="390" x2="40" y2="435" stroke="#0b2a4a" stroke-width="9"/>
<g fill="#fff" stroke="#0b2a4a" stroke-width="3">
<circle cx="40" cy="30" r="8"/><circle cx="40" cy="75" r="8"/><circle cx="40" cy="120" r="8"/>
<circle cx="40" cy="165" r="8"/><circle cx="40" cy="210" r="8"/><circle cx="40" cy="255" r="8"/>
<circle cx="40" cy="300" r="8"/><circle cx="40" cy="345" r="8"/><circle cx="40" cy="390" r="8"/>
<circle cx="40" cy="435" r="8"/><circle cx="40" cy="480" r="8"/>
</g>
<g font-size="15" font-weight="700" fill="#1d2630">
<text x="60" y="35">Port Zeelande</text><text x="60" y="80">Stellendam</text><text x="60" y="125">IJmuiden</text>
<text x="60" y="170">Den Helder</text><text x="60" y="215">Vlie</text><text x="60" y="260">Borkum</text>
<text x="60" y="305">Helgoland</text><text x="60" y="350">Cuxhaven</text><text x="60" y="395">Brunsbüttel</text>
<text x="60" y="440">Holtenau</text><text x="60" y="485">Großenbrode</text>
</g>
<g font-size="12" fill="#5b6876">
<text x="60" y="49">Start im Grevelingen</text><text x="60" y="94">Deltagebiet, Küste bei Stellendam</text><text x="60" y="139">IJmuiden, Etappenstopp</text>
<text x="60" y="184">Den Helder, Hafen-Etappe</text><text x="60" y="229">Vlie (Seegatt)</text><text x="60" y="274">Nördlich der Watteninseln</text>
<text x="60" y="319">Hochsee, Seegang</text><text x="60" y="364">Elbmündung, Ebbstrom</text><text x="60" y="409">Eingang NOK, ca. 98 km Kanal</text>
<text x="60" y="454">Ausgang NOK</text><text x="60" y="499">Ziel an der Ostsee</text>
</g>
</svg>`
  },

  n05: {
    caption: "Der Winkel zählt vom Bug aus. Auf der Backbordseite gilt dasselbe spiegelbildlich.",
    svg: `<svg viewBox="0 0 400 310" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Kurse zum Wind">
<text x="10" y="18" font-size="12" fill="#5b6876">Wind von Steuerbord, Bug oben</text>
<circle cx="150" cy="150" r="100" fill="none" stroke="#b8c4d0" stroke-width="2" stroke-dasharray="4 4"/>
<text x="150" y="104" text-anchor="middle" font-size="12" fill="#5b6876">Bug</text>
<polygon points="150,118 140,162 160,162" fill="#0b2a4a"/>
<g fill="#1b6ca8"><circle cx="220.7" cy="79.3" r="5"/><circle cx="250" cy="150" r="5"/><circle cx="220.7" cy="220.7" r="5"/><circle cx="150" cy="250" r="5"/></g>
<g font-size="14" font-weight="700" fill="#1d2630">
<text x="232" y="74">Am Wind</text><text x="262" y="146">Halber Wind</text><text x="232" y="236">Raumschots</text>
<text x="150" y="284" text-anchor="middle">Vor dem Wind</text>
</g>
<g font-size="12" fill="#5b6876">
<text x="232" y="90">ca. 40–45°</text><text x="262" y="162">90°</text><text x="232" y="252">ca. 135°</text>
<text x="150" y="300" text-anchor="middle">180°</text>
</g>
</svg>`
  },

  n09: {
    caption: "Vereinfachter Verlauf eines Tidenzyklus über 12 Stunden. In Wirklichkeit dauert er ca. 12 h 25 min. Die echten Zeiten stehen in der Gezeitentafel.",
    svg: `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Tidenverlauf">
<g stroke="#b8c4d0" stroke-width="2" stroke-dasharray="6 5">
<line x1="20" y1="50" x2="380" y2="50"/><line x1="20" y1="170" x2="380" y2="170"/>
</g>
<text x="388" y="54" font-size="12" fill="#5b6876">HW</text>
<text x="388" y="174" font-size="12" fill="#5b6876">NW</text>
<polyline points="20,170 50,162 80,140 110,110 140,80 170,58 200,50 230,58 260,80 290,110 320,140 350,162 380,170" fill="none" stroke="#1b6ca8" stroke-width="4" stroke-linejoin="round"/>
<g fill="#0b2a4a"><circle cx="20" cy="170" r="4"/><circle cx="200" cy="50" r="4"/><circle cx="380" cy="170" r="4"/></g>
<g font-size="12" fill="#5b6876">
<text x="20" y="200">0 h</text><text x="200" y="200" text-anchor="middle">6 h</text><text x="380" y="200" text-anchor="end">12 h</text>
</g>
<text x="200" y="222" text-anchor="middle" font-size="12" fill="#1d2630">Tidenhub = HW minus NW</text>
</svg>`
  },

  n10: {
    caption: "Beispiel Tidenhub 3 m: Ein Zwölftel sind 0,25 m. Nach der ersten Stunde steigt das Wasser also um 0,25 m, in der dritten und vierten Stunde je um 0,75 m.",
    svg: `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Zwölftelregel">
<line x1="20" y1="190" x2="340" y2="190" stroke="#5b6876" stroke-width="2"/>
<g fill="#1b6ca8">
<rect x="40" y="170" width="40" height="20"/><rect x="94" y="150" width="40" height="40"/>
<rect x="148" y="130" width="40" height="60"/><rect x="202" y="130" width="40" height="60"/>
<rect x="256" y="150" width="40" height="40"/><rect x="310" y="170" width="40" height="20"/>
</g>
<g font-size="13" font-weight="700" fill="#1d2630" text-anchor="middle">
<text x="60" y="163">1/12</text><text x="114" y="143">2/12</text><text x="168" y="123">3/12</text>
<text x="222" y="123">3/12</text><text x="276" y="143">2/12</text><text x="330" y="163">1/12</text>
</g>
<g font-size="12" fill="#5b6876" text-anchor="middle">
<text x="60" y="208">1. h</text><text x="114" y="208">2. h</text><text x="168" y="208">3. h</text>
<text x="222" y="208">4. h</text><text x="276" y="208">5. h</text><text x="330" y="208">6. h</text>
</g>
<text x="180" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#1d2630">Summe: 12/12 = ganzer Tidenhub</text>
</svg>`
  },

  n13: {
    caption: "Die Karte zeigt die Tiefe unter dem Seekartennull. Dazu kommt der Pegel, also der Wasserstand über dem Seekartennull.",
    svg: `<svg viewBox="0 136 380 166" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Wassertiefe aus Kartentiefe und Pegel">
<defs><marker id="a13" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d2630"/></marker></defs>
<rect x="160" y="150" width="220" height="80" fill="#dcecf8"/>
<rect x="160" y="230" width="220" height="30" fill="#e7d9b8"/>
<line x1="160" y1="150" x2="380" y2="150" stroke="#1b6ca8" stroke-width="2"/>
<line x1="160" y1="190" x2="380" y2="190" stroke="#0b2a4a" stroke-width="2" stroke-dasharray="6 4"/>
<g font-size="13" fill="#1d2630" text-anchor="end">
<text x="150" y="154">Wasserstand jetzt</text><text x="150" y="194">Seekartennull</text><text x="150" y="248">Seeboden</text>
</g>
<line x1="215" y1="150" x2="215" y2="190" stroke="#1d2630" stroke-width="2" marker-start="url(#a13)" marker-end="url(#a13)"/>
<line x1="215" y1="190" x2="215" y2="230" stroke="#1d2630" stroke-width="2" marker-start="url(#a13)" marker-end="url(#a13)"/>
<line x1="180" y1="150" x2="180" y2="230" stroke="#1f7a4d" stroke-width="2" marker-start="url(#a13)" marker-end="url(#a13)"/>
<g font-size="13" fill="#1d2630">
<text x="225" y="174">Pegel 2 m</text><text x="225" y="214">Kartentiefe 2 m</text>
</g>
<text x="190" y="285" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2630">Wassertiefe = Kartentiefe + Pegel = 2 m + 2 m = 4 m</text>
</svg>`
  },

  n14: {
    caption: "Einfahrt von See: Rote Tonnen (Zylinder) bleiben links, grüne (Kegel) rechts. Die Skizze zeigt den Blick in Fahrtrichtung.",
    svg: `<svg viewBox="0 0 380 270" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" role="img" aria-label="Seitenmarken Region A bei Einfahrt von See">
<defs><marker id="a14" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0b2a4a"/></marker></defs>
<rect x="0" y="0" width="380" height="270" fill="#eef6fb"/>
<text x="190" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2630">Fahrwasser</text>
<line x1="182" y1="45" x2="182" y2="210" stroke="#b8c4d0" stroke-width="2" stroke-dasharray="6 6"/>
<text x="12" y="120" font-size="13" font-weight="700" fill="#b3261e">Rot</text>
<text x="12" y="138" font-size="13" fill="#1d2630">Backbord (links)</text>
<text x="252" y="120" font-size="13" font-weight="700" fill="#1f7a4d">Grün</text>
<text x="252" y="138" font-size="13" fill="#1d2630">Steuerbord (rechts)</text>
<g fill="#b3261e"><rect x="122" y="78" width="16" height="20"/><rect x="122" y="128" width="16" height="20"/><rect x="122" y="178" width="16" height="20"/></g>
<g fill="#1f7a4d"><polygon points="242,58 234,78 250,78"/><polygon points="242,108 234,128 250,128"/><polygon points="242,158 234,178 250,178"/></g>
<line x1="182" y1="250" x2="182" y2="214" stroke="#0b2a4a" stroke-width="3" marker-end="url(#a14)"/>
<text x="182" y="264" text-anchor="middle" font-size="13" fill="#1d2630">von der See</text>
</svg>`
  }

};
