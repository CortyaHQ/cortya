# Release criteria: from early alpha to beta to 1.0.0

Cortya is in **early alpha** today. This page says what has to be true to move up, so the label is a checklist, not a mood. Version numbers stay 0.x through beta; 1.0.0 is a promise about compatibility, not a feature count.

## Beta ("people other than the author can use it daily without being hurt")

- [ ] **Windows, macOS and Linux builds** exist and have been tested on real machines of each.
- [ ] **Signed releases.** The first signed version is cut once the beta features and all three platform builds exist (signing is set up in the few days before, not earlier): Windows installer and programs carry an Authenticode signature, so Windows shows a publisher instead of an "unknown publisher" warning; macOS and Linux builds are signed the way each platform expects.
- [ ] **Updates.** A newer version can be applied from inside Cortya (verified against the release signature), not only announced.
- [ ] **Tested by hand.** The manual checklists in the repository have been run by a person on Windows 10 and Windows 11, including a machine other than the developer's, and the results are recorded.
- [ ] **Accessibility floor.** The command palette and bars have been checked with Narrator and NVDA, and the result (including anything not yet read aloud) is stated.
- [ ] **Data safety.** Nothing in the shipped features can lose or leak user data: secrets live in the operating system's credential vault, saved files are validated on load, and what survives a window close is documented.
- [ ] **Steady use.** A week of daily use with no crash and no stuck session.

## 1.0.0 ("the interfaces will not break without a new major version")

- [ ] Beta has run for several weeks with outside testers, and the open issues are polish.
- [ ] The configuration schema, the scripting protocol and the saved-layout format are frozen and documented; changes after this are additive.
- [ ] The headline features work as described on the website: splits, session restore, scripting, themes and profiles, and the AI Connections feature at least in a first useful form (it may be labelled experimental).
- [ ] Windows, macOS and Linux all ship and are tested on real machines.
- [ ] Signed releases and updates have been through at least one real release cycle.

Not required for 1.0.0: GPU rendering, tmux attach, inline images, team configuration bundles. They can arrive in 1.x.
