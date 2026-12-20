# Dictionaries

Each language has `words.txt.gz`, every valid word one per line in capitals without accents, and `levels.txt.gz`, the words the bots know at each level.

## English (`en/`)

`en/words.txt.gz` is the [ENABLE](https://github.com/dolph/dictionary) list (Enhanced North American Benchmark Lexicon), made for word games: about 170,000 words of 2 letters or more, with no proper nouns, acronyms or abbreviations. It is in the public domain.

`en/levels.txt.gz` has three bot levels: 3,000, 8,000 or 20,000 entries, with all their forms. They are ranked by how often their forms show up in English film and TV subtitles, using the counts in [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords) (`content/2018/en/en_full.txt`, from OpenSubtitles). To group the forms of each entry (walk, walks, walked) it uses the `en_US` Hunspell dictionary from [SCOWL](http://wordlist.aspell.net/), taken from [wooorm/dictionaries](https://github.com/wooorm/dictionaries). Neither of those is stored here.

Both are built by `tools/build-en.js`, which says which files to pass it.

## Spanish

`words.txt.gz` keeps the Ñ. `tools/build-dict.js` builds it from:

| File | What it has |
| --- | --- |
| `source/` | The Hunspell dictionaries for Spanish from Spain (`es`) and Argentina (`es-AR`), unchanged |
| `add.txt` | Words those dictionaries are missing |
| `remove.txt` | Abbreviations, acronyms and prefixes that are left out |

The script expands the Hunspell affix rules and adds the voseo forms, attached pronouns and regular diminutives.

`levels.txt.gz` has the same three bot levels. An adult uses about 6,000 to 10,000 words and understands about 15,000 to 30,000. `tools/build-levels.js` ranks the entries by how often their forms appear in Spanish subtitles, with the FrequencyWords counts (`content/2018/es/es_full.txt`). That list is not stored here: download it and pass its path to the script.

## Credits and license

The files in `source/` are version 2.8 of the Spanish dictionary for the LibreOffice and Apache OpenOffice spell checker, created by Santiago Bosio and [many contributors](source/es.license), taken from [wooorm/dictionaries](https://github.com/wooorm/dictionaries). They are offered under three licenses, your choice: [GPL 3.0](https://www.gnu.org/licenses/gpl-3.0.html) or later, [LGPL 3.0](https://www.gnu.org/licenses/lgpl-3.0.html) or later, or [MPL 1.1](https://www.mozilla.org/en-US/MPL/1.1/) or later. The original notices are in `source/es.license` and `source/es-AR.license`. `words.txt.gz` derives from them and is available under the same three licenses.

`en/words.txt.gz` (ENABLE) is in the public domain.

Both `levels.txt.gz` files also derive from Hermit Dave's FrequencyWords counts, which are under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), so they are offered under CC BY-SA 4.0 too.
