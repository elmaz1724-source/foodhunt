# City selection and straight-line distances

The browse city filter persists locally. A GPS fix is requested only on demand and held in memory. Selecting a city uses an approximate central point. Opening Radar searches its selected area using the existing map provider. Browse GPS does not start a network search. Radar requires its own GPS action. Manual search in Radar supports other towns.

Existing Hamburg list entries without addresses use Hamburg as the default city. The city can be edited. The app does not rewrite existing spots on startup. A saved pin takes precedence, a changed name or address disables the default branch reference, and no distance is inferred from a restaurant's city alone. Branch references are approximate and must not be interpreted as the location of a particular reviewed visit.

City references: [Tetovo](https://www.geonames.org/785082/), [Gostivar](https://www.geonames.org/790295/gostivar.html) (GeoNames, CC BY 4.0), [Hamburg](https://www.latlong.net/place/hamburg-germany-8766.html).

Reference listings from My Guide Macedonia:
- https://www.myguidemacedonia.com/restaurants/das-donner-haus
- https://www.myguidemacedonia.com/restaurants/brumarte
- https://www.myguidemacedonia.com/restaurants/kod-steak-bar
- https://www.myguidemacedonia.com/restaurants/patara
- https://www.myguidemacedonia.com/restaurants/pizza-dolcino
- https://www.myguidemacedonia.com/restaurants/vitamin-aga-kebab-omer

Hamburg reference locations via Mapcarta, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL:
- https://mapcarta.com/W1000656486 (HOB’S)
- https://mapcarta.com/N12433168461 (Burger Loft)
- https://mapcarta.com/N5744159025 (Hardal)

Mobile-native guidance: native select, touch targets, wrapping, 16px inputs. CI exercises Chromium with mock location at 360 and 390px. Actual Safari hardware, GPS accuracy and third-party data availability require field verification.
