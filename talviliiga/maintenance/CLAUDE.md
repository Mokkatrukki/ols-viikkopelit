<!-- written by tutkija: remove this line to keep your own version -->
# talviliiga: the maintenance folder

tutkija, a maintainer on a small local model, writes this folder. Its claims are checked by a second session of the same
model, not by a person: look at the source before you act on one.

- `tarkeimmat.md`: when it is there, start here. The few faults worth fixing now, chosen and checked by a stronger agent or the owner. tutkija never writes it; whoever judges the findings keeps it short and up to date.
- `oikaisut.md`: corrections to the map, written by the developer in plain English: "The import never runs in the browser; it is a command." Every session of tutkija reads them as true. Write one when map.md is wrong, and keep each short.
- `map.md`: what the application is and the rules that must hold. Read the part you are going to change.
- `findings.md`: open findings. A confirmed finding can have a wrong proposal, so read its proof. After a fix say so in the commit message with its id, and tell the person the command that marks it: `node ~/paja/tutkija/src/run.ts <project> --set M4 fixed "<commit>"`.
- `arvioitavat.md`: what only the small model has looked at. It gathers well and judges badly. When the person asks you to go through the findings, judge these first, as that file says, and then tell the person the few that are worth doing now. Do not fix anything before they have chosen.
- `stories.md`: who uses the application, what for, and how it went when the model tried. `stories.json`: the same stories, to edit.
- `kysymykset.md`: questions for real users. Only people answer there. The words of a question may be improved, and a useless one taken out: keep the ids.
- `knowledge.json`, `map.md`, `findings.md`, `arvioitavat.md` and `stories.md` are written again on every run: do not edit them.

## Reviewing the stories (when the person asks for it)

The small model sees what the application offers. It misses what is absent, and what matters to the people. Go through
`stories.json`:

1. Compare with the project's own documents and with what the person has told you. Add errands that are missing, also ones the application does not support yet if a document promises them. Leave the id out of a new story; give it role, goal, start and result.
2. Join stories that are the same errand, and take away those that nobody would come for.
3. Make each goal one whole errand in the person's everyday words, in the language of the users, without names of buttons or pages. Keep how to do it out: that is what is tested.
4. Make each result so exact that one can see whether it happened.
5. Set `weight`: main, normal or rare.
6. Put `"by": "claude"` on every story you wrote, changed or found right. Never write `"by": "user"` or `"by": "owner"` yourself, and do not change or remove a story that has one of them: tell the person what you would change.
7. Do not answer `kysymykset.md`. If you think you know an answer, tell the person.

The next run keeps your changes and walks the changed stories first.
