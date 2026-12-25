# MIDAD Final Submission Checklist

Use this checklist immediately before uploading to Moodle. Do not mark an item complete until the action has actually been performed.

## Repository and source package

- [x] Latest team changes were fetched and pulled locally.
- [x] The latest reviewed source is on the shared `main` branch.
- [ ] Run `git status -sb` and confirm the local branch is clean and synchronized before packaging.
- [ ] Run a final frontend production build: `cd client; npm.cmd install; npm.cmd run build`.
- [ ] Create the source ZIP from the declared Git commit.
- [ ] Exclude `.git`, every `node_modules` folder, all real `.env` files, logs, and unnecessary build output.
- [ ] Open the ZIP and verify that client/server source, package files, README, AI-USE, checklists, and submission links are present.
- [ ] Confirm that no passwords, database connection strings, session secrets, or private tokens are included.

## Documentation and evidence

- [x] README describes the MERN stack, local setup, environment variable names, deployment URLs, and contribution summary.
- [x] AI-USE.md declares significant AI assistance and affected files/features.
- [x] Separate Milestone 1 and Milestone 2 self-checklists are included.
- [ ] Update `submission-links.txt` with the final declared source commit hash.
- [ ] Verify both deployed URLs in a private/incognito browser.
- [ ] Complete the remaining manual tests listed in the milestone checklists.

## Moodle submission

- [ ] Upload the ZIP source archive.
- [ ] Upload `submission-links.txt` (or its PDF equivalent).
- [ ] Upload the updated README and AI-USE declaration if requested as separate files; they are also included in the ZIP.
- [ ] Upload any additional checklist/evidence files requested by the instructor.
- [ ] Confirm Moodle displays a successful submission/receipt.

## Final reminder

The archive must match the source commit identified in the submission links. Do not claim Moodle submission is complete until the platform confirms it.
