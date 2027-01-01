# usage-bar

**English** · [Tiếng Việt](README.vi.md)

An animated band above the Claude Code prompt that shows how much context and quota you have left, with a mascot from one of eight themes that reacts to what the session is doing.

![usage-bar](docs/hero.svg)

*The pictures on this page are drawn by the mod's own code, with sample figures.*

## Install

In Claude Code (2.1.275 or later):

```
/plugin install usage-bar --marketplace xenoxone/usage-bar
```

The band is drawn in the Claude desktop app. In a terminal it falls back to one line of text. The 5-hour and weekly figures need a subscription account.

## What it shows

| Panel | Contents |
| --- | --- |
| **Context** | percent used, and tokens used out of the context window |
| **5-hour limit** | percent used, the reset time and the time remaining |
| **Weekly limit** | percent used, the next weekly reset and the time remaining |
| **Compact button** | appears in the Context card once context reaches 70%, and compacts the conversation when pressed |

Each meter changes color as it fills: green below 50%, yellow from 50%, orange from 75%, red from 90%. Claude Code reports the two limits as percentages only, not token counts. Figures refresh after each turn and when a limit moves.

A small row under the three cards shows the model, whether the prompt cache is still warm (a flame with the time left, or ice once it has cooled), the estimated cost of the session, its running time and the number of turns. `/usage-bar info off` hides the row, and `/usage-bar info <item>` switches one item.

## Expressions

![expressions](docs/moods.svg)

| When | The mascot |
| --- | --- |
| nothing is happening | blinks and sways |
| you are typing | looks around and waits (depends on the app reporting keystrokes) |
| Claude is working | shakes, eyes flashing, a gear spinning |
| the answer is done | smiles and hops |
| Claude asks you something | tilts its head with a question mark |
| a turn fails | shows crossed eyes and a warning |
| you praise it | gets heart eyes |
| you complain | droops and tears up |
| you leave it for 45 seconds | yawns and dozes |

Praise and complaints are recognised from a short list of English and Vietnamese words, so it can miss some or misread a request.

## Themes

![themes](docs/themes.svg)

`/usage-bar theme <name>` switches theme, and `/usage-bar <character>` picks one directly.

| Theme | Characters | Gender | Age |
| --- | --- | --- | --- |
| `mecha` (default) | robots, pets and the 12 zodiac animals | yes | |
| `anime` | `student`, `maid`, `samurai`, `shiro`, `kaze`, `rin` | yes | yes |
| `donghua` | `immortal`, `wuxia`, `sovereign` | yes | yes |
| `chibi` | `bunny`, `panda`, `chef` | yes | yes |
| `superhero` | `comet`, `volt`, `shade` | yes | yes |
| `retrogame` | `knight`, `wizard`, `rogue` | yes | yes |
| `alien` | `grey`, `octo`, `blob`, `crystal` | | |
| `moba` | `duelist`, `rime`, `falconer`, `sage`, `golem`, `voltling` | | |

- **Age:** `/usage-bar age child|teen|adult|middle|elder`
- **Black and white** (anime and donghua): `/usage-bar art ink`, back with `art color`

![anime and donghua in color and ink](docs/ink.svg)

## Mascots

![mascots](docs/mascots.svg)

- **Mecha:** `scout`, `titan`, `sentinel`, `mecha-girl`, `mecha-boy`, `mochi`
- **Pets:** `dog`, `cat`, `hamster`, `rabbit`, `bear`, `wolf`, `fox`
- **The 12 zodiac animals:** `rat`, `buffalo`, `tiger`, `cat`, `dragon`, `snake`, `horse`, `goat`, `monkey`, `rooster`, `dog`, `pig` (Vietnamese names work too: `ty`, `suu`, `dan`, `mao`, `thin`, `ti`, `ngo`, `mui`, `than`, `dau`, `tuat`, `hoi`)

By default (`auto`) the mascot is the animal of the current lunar year and changes on Tet.

## Background effects and weather

![effects](docs/effects.svg)

`/usage-bar fx <name>`: `auto`, `stars`, `snow`, `rain`, `bubbles`, `petals`, `fireflies`, `matrix`, `aurora`, `storm`, `lightning`, `sunny`, `tet`, `noel`, `newyear`, `none`

Weather and holiday effects (except snow) bring their own sky color.

## Holidays

![holidays](docs/holidays.svg)

With `fx auto` (default) the band and the mascot dress up by date:

| Occasion | When | Outfit (male / female) |
| --- | --- | --- |
| Lunar New Year | a week before to 5 days after | ao dai with khan dong / ao dai with the round headdress |
| New Year | Dec 30 to Jan 3 | suit and party hat / gown and tiara |
| Christmas | Dec 15 to 29 | Santa coat / Santa dress |

Lunar New Year dates are built in up to 2035.

## Framing

![views](docs/views.svg)

## Colors and fonts

![looks](docs/looks.svg)

- **Colors:** `midnight`, `ocean`, `sakura`, `forest`, `sunset`, `purple`, `graphite`
- **Fonts:** `default`, `segoe`, `tech`, `arial`, `verdana`, `tahoma`, `trebuchet`, `century`, `mono`, `cascadia`, `courier`, `round`, `hand`, `serif` (fonts already on your machine; a missing one falls back)

## Commands

| Command | What it does |
| --- | --- |
| `/usage-bar` | hide or show the band |
| `/usage-bar list` | list every choice |
| `/usage-bar info [on\|off\|all]` | show or hide the small row (also `thongtin`) |
| `/usage-bar info <item>` | switch `model`, `cache`, `cost`, `time` or `turns` |
| `/usage-bar auto` | the zodiac animal of the current lunar year (default) |
| `/usage-bar <mascot>` | pick a mascot |
| `/usage-bar theme <name>` | mecha, anime, donghua, chibi, superhero, retrogame, alien, moba |
| `/usage-bar age <name>` | child, teen, adult, middle, elder |
| `/usage-bar art color\|ink` | color or black and white (anime, donghua) |
| `/usage-bar view close\|bust\|half` | face close-up, head and shoulders, or about half the body (also `gan`, `vai`, `nua`) |
| `/usage-bar gender male\|female\|neutral` | build and clothes (also `nam`, `nu`) |
| `/usage-bar font <name>` | change the font |
| `/usage-bar color <name>` | change the color theme |
| `/usage-bar fx <name>` | change the background effect |
| `/usage-bar reset` | restore the defaults |

Choices are remembered across sessions.

## License

[MIT](LICENSE)
