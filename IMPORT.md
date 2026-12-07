# Importing the Margravine tree list

The trees on this map come from the **Margravine tree list**, a
spreadsheet that brings together the council's tree data, FOMC's own
records and iNaturalist observations. The map reads its own copy of the
data from a separate Google Sheet, in a slightly different format. A small
conversion script turns an export of the tree list into rows for the map's
Sheet.

This page explains what happens to each column on the way. It describes
the current import (the *6 December 2026* export). The mapping is still
being worked out while the data is checked, and some choices are
temporary.

## Duplicate rows

A row that is an exact copy of another (the same in every column) is
dropped. Rows that share a `ref` but differ are all kept, and the report
lists them so they can be checked.

## How an import works

1. Export the tree list's **Trees** tab as CSV.
2. Run the conversion script on that CSV. It writes the map's rows to a new
   CSV and prints a short report (trees skipped, trees moved, and any tags
   it doesn't recognise).
3. Replace all the tree rows in the map's Sheet with the new CSV.

Every import **replaces everything**. Nobody edits trees in the map
itself, so the tree list stays the single source of truth. Any correction
should be made in the tree list, and it reaches the map at the next import.

## Column by column

### Columns that go straight across

| Tree list column             | Map column                 | Notes |
|------------------------------|----------------------------|-------|
| `Number`                     | Number                     | Shown in the tree's popup. |
| `Scientific name`            | Scientific name            | The first word (the genus) decides the marker colour. |
| `Common name`                | Common name                | The script also accepts the earlier spelling, `Commmon name`. |
| `Short name`                 | Short name                 | Decides the label next to each marker, and the Short name filter. |
| `group`                      | Group                      | A column of the map's own, after Short name. It will become a dropdown filter on the map. |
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
| `ref`                        | Added to the end of **Notes** as *"Ref: 132998."* (council tree ID, iNaturalist observation, etc.). The map has its own Ref, which it calculates from each tree's location. An iNaturalist ref (e.g. `iNat189587854`) also becomes the tree's **iNat link**, to the observation's page on iNaturalist, which shows as "iNat" in the popup. |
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
| `gridref_gr`                 | Used only when a tree has no latitude/longitude (see *Locations*). |

### Columns not imported (yet)

`family`,
`feature_location_gr`, `where`, `CF_location`, `CF_species`,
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
| `iNaturalist`      | *iNaturalist* |
| `species_assumed`  | *Species assumed* |
| `species_unsure`   | *Species unsure* |
| `species_checked`  | *Species checked* |
| `recent?`          | *Possibly recent planting* |
| `include`          | *Include* |
| `supplementary`    | *Supplementary* |
| `check_location`   | *Check location* |
| `check_now`        | *Check now* |
| `dead`             | Not a tag. The tree's **Condition** becomes *Dead*, which gives it a grey marker. |
| `small`, `medium`, `tall`, `bigger` | Left out. The council height band is shown under Height instead. |
| `added_species`, `added`, `changed`, `spelling`, `renamed` | Left out of Tags, because they repeat the `changed` column, which becomes the tags below. |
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

The tree list used to have a `new` tag, now renamed `added_species`. It must
never reach the map as "new": any tag containing "New" marks a *newly
planted* tree with a diamond-shaped marker.

A tag the script doesn't recognise is kept as it is, and the report lists
it so the mapping can be updated.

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

## The 7 December 2026 import

- 579 rows in the tree list, of which 91 were exact duplicates; **486
  trees** on the map.
- **Same ref, different values:** iNat407091590 *Ulmus* appears twice,
  with latitude 51.48836 / 51.48832 and accuracy 8 / 5. Both are on the
  map, about 4 m apart.
- **Skipped (no location):** OJ *Ailanthus altissima*, OJ *Prunus 'Pink
  Perfection'*.
- **Latitude and longitude swapped back:** iNat416706873 *Populus x
  ontariensis*.
- **Coordinates tidied:** iNat407091590 *Ulmus* (latitude `51.48832,`).
- **Placed from grid reference:** LBHF2015_01 *Crataegus monogyna*,
  LBHF2015_02 *Prunus amygdalus*, LBHF2015_03 *Prunus 'Kanzan'*. Their
  longitudes in the tree list were all about 178 m too far west (by exactly
  the same amount), so their grid references are used instead.
- **Moved west** to separate them from a neighbour: 11 trees (below).
- 191 trees with photos; 168 with an iNat link; 169 with an accuracy
  value; 23 notable; 3 marked Dead.
- 29 of the trees with photos have no photographer or licence in the
  list, so their Notes carry no photo credit.

### Trees moved apart

| Moved tree | Moved by | Too close to |
|---|---|---|
| iNat404024895 *Acer platanoides* | 1.4 m | iNat404024891 *Acer platanoides* |
| 132868 (3079.01) *Betula pendula* | 1.4 m | 130436 *Aria edulis* (same coordinates) |
| iNat403985771 *Carpinus betulus* | 1.4 m | iNat403985769 *Carpinus betulus* |
| iNat404281108 *Crataegus* | 1.4 m | iNat404281097 *Crataegus* |
| iNat404281120 *Crataegus* | 2.8 m | iNat404281088 *Crataegus* |
| 130403 (3017) *Liquidambar styraciflua* | 1.4 m | 132866 *Betula utilis 'Jjacquemontii'* (same coordinates) |
| iNat44359643 *Pinus sylvestris* | 1.4 m | iNat44359428 *Aesculus x carnea* (same coordinates) |
| 131013 *Prunus x schmittii* | 1.4 m | iNat395534689 *Prunus x sieboldii?* (same coordinates) |
| 130415 (3063) *Quercus ilex* | 1.4 m | 132867 *Ilex aquifolium* (same coordinates) |
| iNat404306987 *Quercus robur* | 1.4 m | iNat403830847 *Quercus robur* |
| iNat404020750 *Quercus robur* | 1.4 m | iNat404020749 *Quercus robur* |

Two kinds of clash are worth checking in the tree list:

- **Two different species at exactly the same coordinates** (5 pairs).
  These are probably separate trees whose recorded locations have been
  rounded, or copied from one tree to the other.
- **Two iNaturalist observations of the same species, less than 1 m apart**
  (6 trees, several with almost consecutive observation numbers). These
  may well be the **same tree observed twice**. Both are kept for now,
  because they have different photos. One of each pair can be marked
  `supplementary`.

