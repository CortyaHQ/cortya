# Managed settings (administrators)

Cortya reads an optional machine-wide file that an administrator controls. Every setting it names is enforced: it wins over the user's own settings, the settings UI refuses to change it, and the Account panel (`cortya account` or the palette command "Account and managed settings") lists it.

## Where the file goes
| System | Path |
|---|---|
| Windows | `%ProgramData%\Cortya\managed.toml` (usually `C:\ProgramData\Cortya\managed.toml`) |
| macOS | `/Library/Application Support/Cortya/managed.toml` |
| Linux | `/etc/cortya/managed.toml` |

## Protect the file
Cortya trusts the file only when the person running it cannot change it. If a standard user could rewrite it, Cortya ignores it, prints a warning and the Account panel says why.
- Windows: create the folder and file as an administrator and give Users read-only access, for example `icacls C:\ProgramData\Cortya\managed.toml /inheritance:r /grant:r "SYSTEM:F" "Administrators:F" "Users:R"`.
- macOS and Linux: owned by root, not writable by group or others (`chown root managed.toml && chmod 644 managed.toml`).

## Format
The same TOML as the user's `config.toml`, plus an optional `managed_by` (a short name shown to users, up to 60 characters).
```toml
managed_by = "Example IT"

[updates]
mode = "auto"      # automatic installs for everyone
check = true

[font]
size = 14
```
Keys you leave out stay the user's. Unknown keys are ignored with a warning. Layer order: built-in defaults, then the team base file, then the user file, then this file.

## What users see
The settings they cannot change are listed in the Account panel; trying to change one in the palette explains that their organization's managed settings set it. Everything else works as usual.

## Rolling out to a small team
For a team that mostly asks questions and writes documents (not programmers), with the company's own cloud AI account, for example Amazon Bedrock.

1. **Install** Cortya on each computer (the installer from the download page; each file's checksum is listed there).
2. **Set the team's defaults** in the managed file (above). A starting point:
```toml
managed_by = "Example IT"

[ui]
experience = "guided"      # staff open on the "What should we work on?" home, not a terminal

[items]
mode = "on"                # documents, tables and scripts come back as items to review and save

[projects]
folder = "D:\\Team\\Projects"   # where project folders live (an absolute path)

[updates]
mode = "auto"
```
3. **Add the AI connection for each person.** Each person's key is kept in their own operating system credential store, never in the managed file. Whoever sets up the computer can run, with the key in an environment variable so it is not typed or logged:
```
cortya ai add team-bedrock --provider bedrock --region us-east-1 --model MODEL_ID --key-env BEDROCK_KEY
cortya ai test team-bedrock
```
`MODEL_ID` is the model or inference profile id from the Bedrock console for that region. Use a key per person or per group so one can be replaced alone (`cortya ai key NAME` or `cortya ai rotate NAME`).
4. **First run.** Staff see the short welcome tour, then the home. Cortya chooses which connections answer; nobody has to pick a model.
5. **Limits.** The spending limits (`ai.limit_run_cents`, `ai.limit_connection_cents`, `ai.limit_month_cents`) can be put in the managed file too, so every person has the same cap.
6. **Keys get old.** `cortya ai list` shows when each key was stored; set `ai.key_warn_days` (for example 60) to be told when one is older than that. This reminds you; it does not replace the expiry you set where the key was made.

What this guide does not claim: it says nothing about where your cloud provider processes data or about any compliance standard; that is between you and your provider. Cortya sends a question only to the connections you add, and each person sees who receives it and the most it can cost before it is sent.

## Not yet
Pushing this file from a console, signed bundles, and per-group policies are planned (public issues #39, #40, #47). Until then deploy the file with Group Policy, Intune, a login script or your configuration tool.
