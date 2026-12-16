# Importing the Margravine tree list

The trees on this map come from the **Margravine tree list**, a
spreadsheet that brings together the council's tree data, FOMC's own
records and iNaturalist observations. The map reads its own copy of the
data from a separate Google Sheet, in a slightly different format. A small
conversion script turns an export of the tree list into rows for the map's
Sheet.

This page explains what happens to each column on the way. It describes
the current import (the *13 December 2026* export). The mapping is still
being worked out while the data is checked, and some choices are
temporary.

## Duplicate rows

- **Rows in an older layout:** a row whose last column (`sortorder`) is
  empty is left over from an older layout of the list, pasted below the
  current rows. Its values sit a column or more to the right of where they
  belong. Each one copies a row that is also in the current layout, so these
  rows are dropped, and the report lists them.
- **Exact copies:** a row that is the same as another in every column is
  dropped.
- **Same ref, different values:** rows that share a `ref` but differ are all
  kept, and the report lists them so they can be checked. Since the
  13 December list, several records often share a ref on purpose (e.g. seven
  insect records on one poplar, all `3034D`).

## How an import works

1. Export the tree list's **Trees** tab as CSV.
2. Run the conversion script on that CSV. It writes the map's rows to a new
   CSV and prints a short report (trees skipped, trees moved, and any tags
   it doesn't recognise).
3. Replace all the tree rows in the map's Sheet with the new CSV.

Every import **replaces everything**, including any edits or photos added
in the map since the last import. While imports continue, the tree list is
the single source of truth: any correction should be made there, and it
reaches the map at the next import. Once the imports stop, trees will be
edited in the map or the Sheet instead.

## Column by column

### Columns that go straight across

| Tree list column             | Map column                 | Notes |
|------------------------------|----------------------------|-------|
| `Number`                     | Number                     | Shown in the tree's popup. |
| `Scientific name`            | Scientific name            | The first word (the genus) decides the marker colour. |
| `Common name`                | Common name                | The script also accepts the earlier spelling, `Commmon name`. |
| `Short name`                 | Short name                 | Decides the label next to each marker, and the Short name filter. |
| `group`                      | Group                      | A column of the map's own, after Short name. Shown in the popup and as a dropdown filter. |
| `where`                      | Where                      | A column of the map's own, after Longitude, e.g. `NE::171`. For reading the Sheet; not shown on the map. |
| `Other names`                | Other names                | Currently empty in the list. |
| `Latitude`, `Longitude`      | Latitude, Longitude        | See *Locations* below. |
| `Year planted`               | Year planted               | Currently empty in the list. |
| `Est. year planted`          | Est. year planted          | Currently empty in the list. |
| `Year died`                  | Year died                  | Any value also marks the tree as dead (see *Condition*). |
| `Form`                       | Form                       | Capitalised, e.g. `stump` → `Stump`. |
| `TSO link`                   | TSO link                   | |
| `Wikipedia link`             | Wikipedia link             | These are currently Google searches rather than Wikipedia pages, but the popup still labels them "Wikipedia". |
| `Identification link`        | Identification link        | Currently empty in the list. |

### Columns that are converted

| Tree list column             | What happens |
|------------------------------|--------------|
| `ref`                        | Added to the end of **Notes** as *"Ref: 3091D."*, so it can be found with the map's search. The map has its own Ref, which it calculates from each tree's location, so the list's refs don't need to be unique. A ref ending in `D` (or `D?`) also makes the record **Supplementary** (see *Tags*). |
| `feature_location_gr`        | An iNaturalist observation number there (e.g. `iNat189587854`) becomes the tree's **iNat link**, to the observation's page on iNaturalist ("iNat" in the popup), and gives the tree the *iNaturalist* tag. Older lists had this in `ref`, which the script still accepts. |
| `Description`                | Becomes **Description**, a column of the map's own after Notes, shown in the popup. The list's Markdown is tidied into plain text: `[text](link)` becomes *text (link)*, the `*` and `_` emphasis marks are removed, and paragraphs are run together. |
| `Photos_usable`              | Becomes the map's **Photos**, switched from iNaturalist's *medium* size (500 px) to *large* (1024 px). The `Photos` column is **not** used, because it includes photos with no licence or an unclear one. |
| `image_owner`, `license`     | When a tree has a photo, a credit is added to **Notes**, e.g. *"Photo: zepchick (CC-BY-NC), via iNaturalist."* CC-BY licences require this credit. |
| `height`                     | Becomes **Height**, tidied up: `05 to 9.99m` → *5–10 m*. |
| `spread`                     | Becomes **Spread** (the width of the canopy circle the map can draw), using the **top** of the council band, because the survey is several years old: `0 to 4.99m` → 5, `5 to 9.99m` → 10, `10 to 15m` → 15, `More than 15.1m` → 15 (that band has no top). The band itself is also added to **Notes**, e.g. *"Spread: 5–10 m (council survey band)."*, as a reminder that the circle is an estimate. |
| `Months (Seasonal interest)` | Month numbers become names: `5` → *May*. |
| `accuracy`                   | Added to **Notes** as *"Location accuracy: 5 m."* (including `0`), and the tree gets the *Accuracy* tag. |
| `obs_date`                   | Added to **Notes** as *"Observed: 31 Oct 2023."* |
| `changed`                    | Becomes a tag. See *Tags* below. |
| `Tags`                       | See *Tags* below. |
| `Notes`                      | Kept, with the additions above after it. |
| `gridref_gr`                 | Used to check, or supply, the tree's location (see *Locations*). A value that isn't a grid reference (some rows have the observation date here) is ignored, and the report lists it. |

### Columns not imported (yet)

`family`, `CF_location`, `CF_species`,
`LBHF_species`, `RSdoc_species_gr`, `RS_comment`, `inat_species`,
`identifier`, `notable`, `Google link`, `Map link`, `Google Maps link`,
`TR`, `CF_comment`, `Photos`, `sortorder`.

Some of these may appear on the map later, either as tags, in Notes, or
as fields of their own in the tree popup.

## Tags

On the map, tags become filters. In the Tags filter, ticking a tag shows
only the trees that have it. So ticking *Include* hides the supplementary
records, which helps when looking for near-duplicates.

| Tree list tag      | On the map |
|--------------------|------------|
| `Memorial`         | *Memorial* |
| `iNaturalist`      | *iNaturalist* (also added to every tree with an iNat link, since the 13 December list no longer carries this tag) |
| `species_assumed`  | *Species assumed* |
| `species_unsure`   | *Species unsure* |
| `species_checked`  | *Species checked* |
| `recent?`          | *Possibly recent planting* |
| `include`          | *Include* |
| `supplementary`    | *Supplementary* |
| `check_location`   | *Check location* |
| `check_now`        | *Check now* |
| `location_checked` | *Location checked* |
| `dead`             | Not a tag. The tree's **Condition** becomes *Dead*, which gives it a grey marker. |
| `small`, `medium`, `tall`, `bigger` | Left out. The council height band is shown under Height instead. |
| `added_species`, `added`, `changed`, `spelling`, `renamed`, `unsure` | Left out of Tags, because they repeat the `changed` column, which becomes the tags below. |
| `not_listed_by_RS`, `not_listed_in_2021`, `LBHF` | Left out (working notes). |

These tags come from other columns:

| From | On the map |
|------|------------|
| `accuracy` has a value | *Accuracy* |
| `notable` has a value (e.g. `TO/website`) | *Notable* |
| `changed` = `added_species` | *Changed: added species* |
| `changed` = `added` | *Changed: added* |
| `changed` = `changed` | *Changed: corrected* |
| `changed` = `spelling` | *Changed: spelling* |
| `changed` = `renamed` | *Changed: renamed* |
| `changed` = `unsure` | *Changed: unsure* |
| `ref` ends in `D` or `D?` | *Supplementary*. If the record is also tagged `include`, *Include* is removed, and the report lists it. |
| `feature_location_gr` holds an iNaturalist observation | *iNaturalist* |

The tree list used to have a `new` tag, now renamed `added_species`. It must
never reach the map as "new": any tag containing "New" marks a *newly
planted* tree with a diamond-shaped marker.

A tag the script doesn't recognise is kept as it is, and the report lists
it so the mapping can be updated.

## Possible duplicates: records close together

At each import the script lists the iNaturalist records that are within
**8 m** of another record (a council tree or another iNaturalist record),
where **neither ref has a D suffix**. Two "main" records this close may be
the same tree recorded twice. Records already marked D are left out on
both sides, because those pairs have been dealt with.

Distances use the locations as imported, before any trees are moved apart
(see *Locations*). The list is split in two:

- **Near a record of the same genus:** the likely duplicates. The table
  shows the nearest record of that genus.
- **Near other kinds of tree only:** probably separate trees growing close
  together, but worth a glance where locations are less accurate.

"Records within 8 m" counts every record that close, including those of
other kinds. The tables for the latest import are under that import below.

## Garbled characters

Some text in the list has been through the wrong character encoding on the
way, e.g. `â€“` instead of `–`, or `æ§²è•¨Miu` instead of `槲蕨Miu`. The
script repairs these in every column.

## Condition

A tree is marked **Dead** if it has the `dead` tag, a `Year died`, or
`dead` in the Condition column.

## Locations

- Trees with a latitude and longitude use them as they are.
- A tree with only an OS grid reference (`gridref_gr`) is converted to
  latitude/longitude. Checked against trees that have both, the conversion
  agrees to within about 2 m.
- A tree with neither is **skipped**, because it can't be placed on the map.
- Where a tree has both, the script checks that its latitude/longitude is
  within 20 m of its grid reference. If it isn't, the grid reference is
  used instead, and the tree is listed in the report. (Across the council
  trees the two agree to within about 3 m.)
- Stray punctuation after a coordinate (e.g. `51.48832,`) is removed, and
  the tree is listed in the report.
- If a tree's latitude and longitude are the wrong way round, the script
  swaps them back and lists the tree in its report.
- The map identifies each tree by its location, to about 1 m. Trees closer
  together than that would share an identity and sit exactly on top of
  each other, so only one could be clicked. The script moves each extra
  tree **about 1.4 m west** (further if needed) so each one can be clicked.

## The 13 December 2026 import

- 631 rows in the tree list. 92 were in the older layout (91 iNaturalist
  records still with `iNat…` refs, and one copy of council tree 130496), so
  they were dropped. **537 trees** on the map.
- **Ref ends in D but tagged include** (made Supplementary): 3216D
  *Crataegus wattiana*, 3271D? *Prunus avium*.
- **Same observation twice:** iNat404020770 (*Pinus*, ref 3027D) and
  iNat404306990 each appear in two rows with slightly different values.
  Both rows are on the map.
- **Observation date in `gridref_gr`** (ignored): 13 rows, e.g. 3200D,
  706.1, 3112D, 81708.
- **Skipped (no location):** 139716TR *Ailanthus altissima*, 139721TR
  *Prunus 'Pink Perfection'*.
- **Latitude and longitude swapped back:** 3182D *Populus x ontariensis*.
- **Coordinates tidied:** 81590 *Ulmus* (latitude `51.48832,`).
- **Placed from grid reference:** 3331.01FOMC *Crataegus monogyna* and
  3151.01RS *Prunus amygdalus*. Their longitudes in the list are still about
  178 m too far west, so their grid references are used instead.
- **Moved west** to separate them from a neighbour: 19 trees (below).
- 243 trees with photos; 218 with an iNat link; 136 with a Description;
  516 with a Where; 220 with an accuracy value; 315 with a Number; 20
  notable; 3 marked Dead.
- 31 of the trees with photos have no photographer or licence in the
  list, so their Notes carry no photo credit.

### Possible duplicates (iNaturalist records within 8 m, no D suffix)

#### Near a record of the same genus (32)

| Ref | Species | Nearest other record | Its species | Distance | Records within 8 m |
|---|---|---|---|---|---|
| 86975 | *Acer platanoides* | 132999 (council) | *Acer platanoides* | 5.3 m | 3 |
| 85776 | *Acer pseudoplatanus* | 131118 (council) | *Acer pseudoplatanus* | 2.6 m | 4 |
| 86831 | *Aigeiros* | 86838 (iNat) | *Aigeiros* | 4.9 m | 1 |
| 86838 | *Aigeiros* | 86831 (iNat) | *Aigeiros* | 4.9 m | 2 |
| 82137 | *Betula pendula* | 82144 (iNat) | *Betula pendula* | 0.6 m | 2 |
| 82144 | *Betula pendula* | 82137 (iNat) | *Betula pendula* | 0.6 m | 2 |
| 86006 | *Castanea sativa* | 132758 (council) | *Castanea sativa* | 7.3 m | 3 |
| 87001 | *Castanea sativa* | 132758 (council) | *Castanea sativa* | 2.4 m | 2 |
| 720.1 | *Fagus sylvatica* | 131053 (council) | *Fagus sylvatica 'Rohanii'* | 7.3 m | 2 |
| 85972 | *Fagus sylvatica* | 131053 (council) | *Fagus sylvatica 'Rohanii'* | 3.2 m | 2 |
| 80791 | *Fraxinus excelsior* | 80793 (iNat) | *Fraxinus excelsior* | 5.0 m | 4 |
| 80793 | *Fraxinus excelsior* | 80791 (iNat) | *Fraxinus excelsior* | 5.0 m | 2 |
| 82163 | *Fraxinus excelsior* | 82166 (iNat) | *Fraxinus excelsior* | 0.4 m | 3 |
| 82166 | *Fraxinus excelsior* | 82163 (iNat) | *Fraxinus excelsior* | 0.4 m | 3 |
| 80762 | *Ilex aquifolium* | 130416 (council) | *Ilex aquifolium* | 5.1 m | 2 |
| 709.1 | *Malus* | 130461 (council) | *Malus hupehensis* | 6.8 m | 3 |
| 81183 | *Nothofagus alpina* | 86057 (iNat) | *Nothofagus alpina* | 4.5 m | 2 |
| 86057 | *Nothofagus alpina* | 132871 (council) | *Nothofagus alpina* | 2.8 m | 2 |
| 701.1 | *Quercus robur* | 81171 (iNat) | *Quercus robur* | 5.4 m | 1 |
| 706.1 | *Quercus robur* | 719.1 (iNat) | *Quercus robur* | 0.3 m | 2 |
| 719.1 | *Quercus robur* | 706.1 (iNat) | *Quercus robur* | 0.3 m | 2 |
| 722.1 | *Quercus robur* | 81160 (iNat) | *Quercus robur* | 2.6 m | 5 |
| 81160 | *Quercus robur* | 722.1 (iNat) | *Quercus robur* | 2.6 m | 4 |
| 81171 | *Quercus robur* | 701.1 (iNat) | *Quercus robur* | 5.4 m | 1 |
| 81221 | *Quercus robur* | 81160 (iNat) | *Quercus robur* | 4.3 m | 3 |
| 85900 | *Quercus robur* | 722.1 (iNat) | *Quercus robur* | 3.5 m | 4 |
| 81506 | *Rhamnus cathartica* | 84338 (iNat) | *Rhamnus cathartica* | 4.8 m | 2 |
| 84338 | *Rhamnus cathartica* | 81506 (iNat) | *Rhamnus cathartica* | 4.8 m | 3 |
| 86972 | *Robinia pseudoacacia* | 130492 (council) | *Robinia pseudoacacia 'Bessoniana'* | 5.3 m | 1 |
| 82135 | *Tilia* | 130448 (council) | *Tilia cordata* | 7.6 m | 1 |
| 86786 | *Tilia* | 131094 (council) | *Tilia cordata* | 3.8 m | 2 |
| 85790 | *Tilia x europaea* | 131103 (council) | *Tilia x europaea* | 4.0 m | 1 |

#### Near other kinds of tree only (74)

| Ref | Species | Nearest other record | Its species | Distance | Records within 8 m |
|---|---|---|---|---|---|
| 704.1 | *Acer campestre* | 705.1 (iNat) | *Prunus avium* | 4.8 m | 2 |
| 714.1 | *Acer campestre* | 81317 (iNat) | *Fraxinus excelsior* | 2.0 m | 1 |
| 87854 | *Acer campestre* | 130515 (council) | *Robinia pseudoacacia 'Bessoniana'* | 3.6 m | 1 |
| 715.1 | *Acer platanoides* | 130400 (council) | *Prunus cerasifera 'Pissardii'* | 3.0 m | 1 |
| 80851 | *Acer pseudoplatanus* | 131064 (council) | *Fraxinus excelsior* | 5.9 m | 1 |
| 81066a | *Acer pseudoplatanus* | 131033 (council) | *Aesculus x carnea* | 5.7 m | 1 |
| 82359 | *Acer pseudoplatanus* | 131091 (council) | *Prunus 'Ukon'* | 4.1 m | 1 |
| 81066 | *Acer saccharinum* | 88000 (iNat) | *Malus* | 2.3 m | 1 |
| 89428 | *Aesculus x carnea* | 89643 (iNat) | *Pinus sylvestris* | 0.0 m | 2 |
| 85615 | *Ailanthus altissima* | 86387 (iNat) | *Rosa* | 6.4 m | 1 |
| 86807 | *Ailanthus altissima* | 131097 (council) | *Tilia platyphyllos* | 1.7 m | 3 |
| 88901 | *Betula pendula* | 130394 (council) | *Nothofagus alpina* | 3.3 m | 1 |
| 717.1 | *Carpinus betulus* | 85778 (iNat) | *Pyracantha* | 4.7 m | 4 |
| 81135 | *Carpinus betulus* | 130466 (council) | *Platanus x hispanica* | 3.0 m | 2 |
| 87639 | *Carpinus betulus* | 130394 (council) | *Nothofagus alpina* | 5.2 m | 1 |
| 88551 | *Ceanothus thyrsiflorus* | 130503 (council) | *Magnolia x soulangeana* | 3.4 m | 4 |
| 718.1 | *Corylus avellana* | 86807 (iNat) | *Ailanthus altissima* | 2.5 m | 3 |
| 87894 | *Corylus avellana* | 704.1 (iNat) | *Acer campestre* | 5.3 m | 1 |
| 89841 | *Cotinus coggygria* | 130517 (council) | *Prunus* | 1.3 m | 1 |
| 81388 | *Cotoneaster coriaceus* | 130384 (council) | *Prunus* | 0.7 m | 3 |
| 88583 | *Cotoneaster coriaceus* | 130488 (council) | *Tilia x euchlora* | 3.4 m | 1 |
| 708.1 | *Crataegus* | 130457 (council) | *Carpinus betulus* | 5.9 m | 2 |
| 85766 | *Crataegus* | 85763 (iNat) | *Symphoricarpos albus* | 2.7 m | 5 |
| 88665 | *Crataegus* | 130392 (council) | *Acer pseudoplatanus* | 4.1 m | 2 |
| 87733 | *Crataegus monogyna* | 131023 (council) | *Platanus x hispanica* | 0.4 m | 1 |
| 89746 | *Crataegus persimilis* | 131049 (council) | *Platanus x hispanica* | 2.6 m | 1 |
| 82530 | *Crataegus x lavalleei* | 131137 (council) | *Malus* | 4.7 m | 1 |
| 84330 | *Crataegus x lavalleei* | 84338 (iNat) | *Rhamnus cathartica* | 4.2 m | 1 |
| 86730 | *Fagus sylvatica* | 131015 (council) | *Tilia cordata* | 4.7 m | 2 |
| 88991 | *Fagus sylvatica* | 131118 (council) | *Acer pseudoplatanus* | 1.4 m | 5 |
| 84864 | *Fatsia japonica* | 83768 (iNat) | *Ulex europaeus* | 4.6 m | 2 |
| 80769 | *Fraxinus excelsior* | 130384 (council) | *Prunus* | 5.0 m | 2 |
| 80855 | *Fraxinus excelsior* | 131075 (council) | *Crataegus wattiana* | 7.1 m | 1 |
| 81317 | *Fraxinus excelsior* | 714.1 (iNat) | *Acer campestre* | 2.0 m | 1 |
| 86646 | *Ilex aquifolium* | 87664 (iNat) | *Salix* | 2.3 m | 2 |
| 87785 | *Larix* | 130526 (council) | *Crataegus mollis* | 4.1 m | 3 |
| 83751 | *Ligustrum lucidum* | 131101 (council) | *Scandosorbus intermedia* | 4.1 m | 2 |
| 88203 | *Magnolia grandiflora* | 130398 (council) | *Prunus* | 6.7 m | 1 |
| 87216 | *Magnolia x soulangeana* | 81238 (iNat) | *Quercus ilex* | 1.8 m | 1 |
| 86769 | *Malus* | 86807 (iNat) | *Ailanthus altissima* | 3.9 m | 3 |
| 88000 | *Malus* | 81066 (iNat) | *Acer saccharinum* | 2.3 m | 1 |
| 89643 | *Pinus sylvestris* | 89428 (iNat) | *Aesculus x carnea* | 0.0 m | 2 |
| 80799 | *Platanus x hispanica* | 131016 (council) | *Tilia cordata* | 5.5 m | 1 |
| 705.1 | *Prunus avium* | 704.1 (iNat) | *Acer campestre* | 4.8 m | 1 |
| 712.1 | *Prunus avium* | 82163 (iNat) | *Fraxinus excelsior* | 5.8 m | 2 |
| 87531 | *Prunus laurocerasus* | 131103 (council) | *Tilia x europaea* | 4.8 m | 2 |
| 707.1 | *Prunus spinosa* | 130392 (council) | *Acer pseudoplatanus* | 1.7 m | 2 |
| 80838 | *Prunus spinosa* | 130529 (council) | *Populus x canadensis* | 1.2 m | 2 |
| 87678 | *Prunus spinosa* | 130391 (council) | *Acer pseudoplatanus* | 6.2 m | 1 |
| 80735 | *Prunus spinosa?* | 130462 (council) | *Fraxinus excelsior* | 7.5 m | 1 |
| 85778 | *Pyracantha* | 717.1 (iNat) | *Carpinus betulus* | 4.7 m | 3 |
| 702.1 | *Quercus ilex* | 130384 (council) | *Prunus* | 6.3 m | 3 |
| 710.1 | *Quercus ilex* | 130468 (council) | *Acer pseudoplatanus* | 4.9 m | 1 |
| 81238 | *Quercus ilex* | 87216 (iNat) | *Magnolia x soulangeana* | 1.8 m | 1 |
| 86814 | *Quercus robur* | 130451 (council) | *Prunus* | 4.1 m | 1 |
| 86571 | *Quercus robur?* | 131098 (council) | *Sorbus thuringiaca 'Fastigiata'* | 1.4 m | 2 |
| 84449 | *Robinia pseudoacacia* | 131065 (council) | *Ailanthus altissima* | 7.4 m | 1 |
| 86976 | *Robinia pseudoacacia* | 130490 (council) | *Malus* | 2.9 m | 2 |
| 716.1 | *Rosa* | 131117 (council) | *Sorbus aucaparia cv* | 5.1 m | 3 |
| 86387 | *Rosa* | 85615 (iNat) | *Ailanthus altissima* | 6.4 m | 1 |
| 87664 | *Salix* | 86646 (iNat) | *Ilex aquifolium* | 2.3 m | 2 |
| 85763 | *Symphoricarpos albus* | 85766 (iNat) | *Crataegus* | 2.7 m | 5 |
| 83653 | *Ulex europaeus* | 130507 (council) | *Prunus avium* | 1.3 m | 1 |
| 83768 | *Ulex europaeus* | 84864 (iNat) | *Fatsia japonica* | 4.6 m | 1 |
| 721.1 | *Ulmus* | 81506 (iNat) | *Rhamnus cathartica* | 3.1 m | 2 |
| 81590 | *Ulmus* | 131139 (council) | *Acer pseudoplatanus* | 4.3 m | 1 |
| 86027 | *Umus* | 131139 (council) | *Acer pseudoplatanus* | 7.1 m | 1 |
| 80206 | *Viburnum carlesii* | 130422 (council) | *Platanus x hispanica* | 2.1 m | 1 |
| 83756 | *Viburnum carlesii* | 130423 (council) | *Prunus avium* | 7.7 m | 1 |
| 84997 | *Viburnum carlesii* | 130424 (council) | *Prunus cerasifera* | 3.5 m | 1 |
| 80134 | *Viburnum opulus* | 702.1 (iNat) | *Quercus ilex* | 6.4 m | 2 |
| 80579 | *Viburnum opulus* | 131156 (council) | *Acer pseudoplatanus* | 1.8 m | 1 |
| 81708 | *Viburnum rhytidophyllum* | 130467 (council) | *Carpinus betulus* | 5.9 m | 1 |
| 84866 | *Vitis vinifera* | 84864 (iNat) | *Fatsia japonica* | 4.7 m | 1 |

### Trees moved apart

| Moved tree | Moved by | Too close to |
|---|---|---|
| 715.2D *Acer platanoides* | 1.4 m | 715.1 *Acer platanoides* |
| 132868 *Betula pendula* | 1.4 m | 130436 *Aria edulis* (same coordinates) |
| 82137 *Betula pendula* | 1.4 m | 82144 *Betula pendula* |
| 717.2D *Carpinus betulus* | 1.4 m | 717.1 *Carpinus betulus* |
| 708.3D *Crataegus* | 1.4 m | 708.2D *Crataegus* |
| 708.4D *Crataegus* | 2.8 m | 708.1 *Crataegus* |
| 720.2D *Fagus sylvatica* | 1.4 m | 720.1 *Fagus sylvatica* |
| 130403 *Liquidambar styraciflua* | 1.4 m | 132866 *Betula utilis 'Jjacquemontii'* (same coordinates) |
| 89643 *Pinus sylvestris* | 1.4 m | 89428 *Aesculus x carnea* (same coordinates) |
| 3027D *Pinus sylvestris* | 1.4 m | 3027D *Pinus sylvestris* (the same observation, iNat404020770, twice) |
| 131023 *Platanus x hispanica* | 1.4 m | 87733 *Crataegus monogyna* |
| 3206D *Prunus x sieboldii?* | 1.4 m | 131013 *Prunus x schmittii* (same coordinates) |
| 130415 *Quercus ilex* | 1.4 m | 132867 *Ilex aquifolium* (same coordinates) |
| 706.2D *Quercus robur* | 1.4 m | 706.4D *Quercus robur?* |
| 719.1 *Quercus robur* | 1.4 m | 706.1 *Quercus robur* |
| 719.2D *Quercus robur* | 2.8 m | 706.1 *Quercus robur* |
| 701.2D *Quercus robur* | 1.4 m | 701.1 *Quercus robur* |
| 716.2D *Rosa* | 1.4 m | 716.1 *Rosa* |
| 716.3D *Rosa* | 2.8 m | 716.1 *Rosa* |

Most of these are iNaturalist records of insects or galls on the same tree,
already marked as supplementary (`D`). The ones worth checking in the list
are the **different species at exactly the same coordinates** (5 pairs),
which are probably separate trees whose locations have been rounded or
copied from one to the other.
