# Importing the Margravine tree list

The trees on this map come from the **Margravine tree list**, a
spreadsheet that brings together the council's tree data, FOMC's own
records and iNaturalist observations. The map reads its own copy of the
data from a separate Google Sheet, in a slightly different format. A small
conversion script turns an export of the tree list into rows for the map's
Sheet.

This page explains what happens to each column on the way. It describes
the first import (from the *November 2026* export). The mapping is a first
pass, intended to show what the data looks like on the map, and it will be
adjusted.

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
| `Commmon name`               | Common name                | The script accepts the column name with either spelling. |
| `Short name`                 | Short name                 | Used for the name filter. |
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
| `spread`                     | Added to **Notes**, e.g. *"Spread: 5–10 m (council survey band)."* The map's Spread field is left empty, because the map draws a circle from a single number, and a band can't honestly give one. |
| `Months (Seasonal interest)` | Month numbers become names: `5` → *May*. |
| `Tags`                       | See *Tags* below. |
| `Notes`                      | Kept, with the additions above after it. |
| `gridref_gr`                 | Used only when a tree has no latitude/longitude (see *Locations*). |

### Columns not imported (yet)

`feature_location_gr`, `where`, `CF_location`, `CF_species`,
`LBHF_species`, `RSdoc_species_gr`, `RS_comment`, `inat_species`,
`identifier`, `notable`, `changed`, `Google link`, `Map link`,
`Google Maps link`, `TR`, `CF_comment`, `Photos`, `sortorder`.

Some of these may appear on the map later, either as tags, in Notes, or
as fields of their own in the tree popup.

## Tags

On the map, tags become filters. Most tags in the tree list are working
notes for checking the data, so they're left out:

| Tree list tag      | On the map |
|--------------------|------------|
| `Memorial`         | *Memorial* |
| `iNaturalist`      | *iNaturalist* |
| `species_assumed`  | *Species assumed* |
| `species_unsure`   | *Species unsure* |
| `species_checked`  | *Species checked* |
| `recent?`          | *Possibly recent planting* |
| `dead`             | Not a tag. The tree's **Condition** becomes *Dead*, which gives it a grey marker. |
| `small`, `medium`, `tall`, `bigger` | Left out. The council height band is shown under Height instead. |
| `new`              | **Left out, deliberately.** On the map, any tag containing "New" marks a *newly planted* tree with a diamond-shaped marker. In the tree list, `new` means new to the list, so it would mislabel those trees. |
| `check_location`, `include`, `supplementary`, `check_now`, `changed`, `renamed`, `added`, `spelling`, `not_listed_by_RS`, `not_listed_in_2021`, `LBHF` | Left out (working notes). |

A tag the script doesn't recognise is kept as it is, and the report lists
it so the mapping can be updated.

## Condition

A tree is marked **Dead** if it has the `dead` tag or a `Year died`.

## Locations

- Trees with a latitude and longitude use them as they are.
- A tree with only an OS grid reference (`gridref_gr`) is converted to
  latitude/longitude. Checked against trees that have both, the conversion
  agrees to within about 2 m.
- A tree with neither is **skipped**, because it can't be placed on the map.
- The map identifies each tree by its location, to about 1 m. Trees closer
  together than that would share an identity and sit exactly on top of
  each other, so only one could be clicked. The script moves each extra
  tree **about 1.4 m west** (further if needed) so each one can be clicked.

## The November 2026 import

- 487 rows in the tree list; **484 trees** on the map.
- **Skipped (no location):** OJ *Ailanthus altissima*, iNat416706873
  *Populus x ontariensis*, OJ *Prunus 'Pink Perfection'*.
- **Placed from grid reference:** LBHF2015_01 *Crataegus monogyna*,
  LBHF2015_02 *Prunus amygdalus*, LBHF2015_03 *Prunus 'Kanzan'*.
- **Moved west** to separate them from a neighbour: 11 trees (below).
- 91 trees with photos; 166 with an iNat link; 2 marked Dead.

### Trees moved in the November 2026 import

| Moved tree | Moved by | Too close to |
|---|---|---|
| iNat404024895 *Acer platanoides* | 1.4 m | iNat404024891 *Acer platanoides* |
| 132868 (3079.01) *Betula pendula* | 1.4 m | 130436 *Aria edulis* (same coordinates) |
| iNat403985771 *Carpinus betulus* | 1.4 m | iNat403985769 *Carpinus betulus* |
| iNat404281108 *Crataegus* | 1.4 m | iNat404281097 *Crataegus* |
| iNat404281120 *Crataegus* | 2.8 m | iNat404281088 *Crataegus* |
| 130403 (3017) *Liquidambar styraciflua* | 1.4 m | 132866 *Betula utilis 'Jjacquemontii'* (same coordinates) |
| iNat44359643 *Pinus sylvestris* | 1.4 m | iNat44359428 *Aesculus x carnea* (same coordinates) |
| iNat395534689 *Prunus x sieboldii?* | 1.4 m | 131013 *Prunus x schmittii* (same coordinates) |
| 130415 (3063) *Quercus ilex* | 1.4 m | 132867 *Ilex aquifolium* (same coordinates) |
| iNat404306987 *Quercus robur* | 1.4 m | iNat403830847 *Quercus robur* |
| iNat404020750 *Quercus robur* | 1.4 m | iNat404020749 *Quercus robur* |

Two kinds of clash are worth checking in the tree list:

- **Two different species at exactly the same coordinates** (5 pairs).
  These are probably separate trees whose recorded locations have been
  rounded, or copied from one tree to the other.
- **Two iNaturalist observations of the same species, less than 1 m apart**
  (6 trees, several with almost consecutive observation numbers). These
  may well be the **same tree observed twice**. If so, one of each pair
  could be dropped from the list.

