# usage-bar

An animated band above the prompt for Claude Code: context left, the 5-hour and weekly limits, when they reset, a Compact button when context reaches 70%, and a mecha mascot that reacts to what the session is doing.

It is drawn in the Claude desktop app. Limit figures need a subscription account.

## Install

In Claude Code:

```
/plugin install usage-bar --marketplace xenoxone/usage-bar
```

## Commands

| Command | What it does |
| --- | --- |
| `/usage-bar` | hide or show the band |
| `/usage-bar list` | list every choice |
| `/usage-bar auto` | the zodiac animal of the current lunar year, changing on Tet (default) |
| `/usage-bar <mascot>` | pick a mascot |
| `/usage-bar view close\|bust\|half` | face close-up, head and shoulders, or about half the body (also gan, vai, nua) |
| `/usage-bar gender male\|female\|neutral` | the mascot's build and clothes (also nam, nu) |
| `/usage-bar font <name>` | default, tech, arial, verdana, tahoma, trebuchet, century, mono, cascadia, courier, round, hand, serif |
| `/usage-bar color <name>` | midnight, ocean, sakura, forest, sunset, purple, graphite |
| `/usage-bar fx <name>` | auto, stars, snow, rain, bubbles, petals, fireflies, matrix, aurora, storm, lightning, sunny, tet, noel, newyear, none |
| `/usage-bar reset` | restore the defaults |

Choices are remembered.

## Mascots

- Mecha: `scout`, `titan`, `sentinel`, `mecha-girl`, `mecha-boy`, `mochi`
- Pets: `dog`, `cat`, `hamster`, `rabbit`, `bear`, `wolf`, `fox`
- Zodiac: `rat`, `buffalo`, `tiger`, `cat`, `dragon`, `snake`, `horse`, `goat`, `monkey`, `rooster`, `dog`, `pig`

The mascot cheers when praised, droops when scolded and yawns when left waiting (praise and complaints are recognised in English and Vietnamese).

## Holidays

With `fx auto` (default) the band and the mascot dress for Lunar New Year (ao dai, a week before to 5 days after), New Year (Dec 30 to Jan 3) and Christmas (Dec 15 to 29).

MIT licensed.
