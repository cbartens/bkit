# Progress Line at Phone Width

> [!CAUTION]
> **Purpose:** Check by hand that the progress prefix of a workflow status line stays on one line in the Claude app at 375px width.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files when you edit this file.
> - The owner runs this check in the Claude app. An automated character count does not replace it.
> - Keep this file blank. Fill in a copy of the evidence table in the build summary or handover.
> - Record the measured width and the screenshots before you set the outcome to `passed` or `failed`. Until then the outcome is `not run`.

## Procedure

1. Open the Claude app on a device or viewport whose content width is 375 CSS pixels. Record the app version, the platform and the measured width.
2. Display each of these lines as ordinary message text, outside a code block:

   ```text
   Progress: ███████░░░ 71% · Step 10/14 Merge Gate + Merge PR · Attempt 2 of 3
   Progress: ██████████ 100% · Step 14/14 Close Workflow
   ```

3. Take a screenshot of each message at the normal font size and text zoom.
4. Check that `Progress: ███████░░░ 71%` and `Progress: ██████████ 100%` each stay on one line. The text after the percentage may wrap.
5. Record the outcome:
   - **If** both prefixes stay on one line → `passed`.
   - **Else** → `failed`, with a description of the wrap.

## Evidence

<!-- prettier-ignore -->
| Field | Observation |
| --- | --- |
| App version and platform | |
| Content viewport width (target: 375 CSS pixels) | |
| Font size and text zoom | |
| 71% screenshot | |
| 100% screenshot | |
| Prefix wrapping | |
| Verified by and date | |
| Outcome (`passed`, `failed` or `not run`) | |
