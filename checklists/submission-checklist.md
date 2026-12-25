# MIDAD Final Submission Checklist

Use this checklist immediately before uploading to Moodle. Do not mark an item complete until the action has actually been performed.

## Repository and source package

- [x] Latest reviewed source is on the shared `main` branch.
- [x] The separate `submission-links.txt` file identifies the exact source snapshot commit to archive.
- [ ] Run `git status -sb` locally and confirm the local branch is clean and synchronized.
- [ ] Run a final frontend production build: `cd client; npm.cmd install; npm.cmd run build`.
- [ ] Create the source ZIP from the exact commit declared in `submission-links.txt`.
- [ ] Exclude `.git`, every `node_modules` folder, all real `.env` files, logs, and unnecessary build output.
- [ ] Replace the ZIP's internal `submission-links.txt` with the finalized file from the current `main` branch. The source archive commit intentionally predates this separate links-file update.
- [ ] Open the ZIP and verify that client/server source, package files, README, AI-USE, checklists, and submission links are present.
- [ ] Confirm that no passwords, database connection strings, session secrets, or private tokens are included.

## Documentation and evidence

- [x] README describes the MERN stack, local setup, environment variable names, deployment URLs, and contribution summary.
- [x] AI-USE.md declares significant AI assistance and affected files/features.
- [x] Separate Milestone 1 and Milestone 2 self-checklists are included.
- [ ] Verify both deployed URLs in a private/incognito browser.
- [ ] Complete the remaining manual tests listed in the milestone checklists.

## Moodle submission

- [ ] Upload the ZIP source archive.
- [ ] Upload `submission-links.txt` (or its PDF equivalent).
- [ ] Upload the updated README and AI-USE declaration if requested as separate files; they are also included in the ZIP.
- [ ] Upload any additional checklist/evidence files requested by the instructor.
- [ ] Confirm Moodle displays a successful submission/receipt.

## Final reminder

The Milestone 2 deadline in the project specification is Wednesday, 23 December 2026, at 11:59 PM. This date has passed as of the 25 December 2026 review. Check with the instructor or course platform whether late submission or a reopened Moodle link is permitted. Do not claim Moodle submission is complete until the platform confirms it.
