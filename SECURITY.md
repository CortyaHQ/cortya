# Security policy

## Reporting a vulnerability

Please report security problems **privately**, not in a public issue.

Use GitHub's private vulnerability reporting: [report a vulnerability](https://github.com/CortyaHQ/cortya/security/advisories/new).
Include the Cortya version (shown on the download page), what you did, and what you expected to happen.

We will confirm the report, work on a fix, and credit you in the release notes if you want to be named.

## Supported versions

Cortya is in Alpha. Only the latest release is supported; fixes ship as a new release.

## Checking what you downloaded

- Every file on the [download page](https://cortya.com/download/) lists its SHA-256.
- Each release includes a signed checksum list (`SHA256SUMS`, OpenSSH signature) and a software bill of materials (SBOM).
- The release signing key and the exact verification command are on the [security page](https://cortya.com/security/).
- Windows builds are not code-signed yet, so SmartScreen warns. Progress is tracked in [issue #11](https://github.com/CortyaHQ/cortya/issues/11).
