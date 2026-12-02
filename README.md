# Information-Security-Project
Information Security Project
# Healthcare Cybersecurity Audit Checklist

BINF 711, Winter 2026. Team: Mai, Raghad, Omar, Eyad.

**Live checklist:** https://github.com/mmostafafa500/Information-Security-Project.git

## Client scenario
A mid-sized hospital with an electronic health record (EHR) system, networked medical devices, a patient portal, and several third-party vendors that handle patient data. We act as independent cybersecurity consultants auditing its security posture.

## Standards used
- HIPAA Security Rule, 45 CFR Part 164, Subpart C: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C
- HIPAA Breach Notification Rule, 45 CFR Part 164, Subpart D
- NIST SP 800-66 Rev. 2 (implementing the HIPAA Security Rule)
- NIST Cybersecurity Framework 2.0
- ISO/IEC 27001:2022 Annex A (control references only; the full text is paywalled)

## Structure
32 items across 6 domains. Each item has an audit question, standard and control, action items, risk, urgency, and justification.

| Domain | Items | Owner |
|---|---|---|
| Access Control & Identity Management | 1-8 | Mai |
| Network & Infrastructure Security | 9-12 | Raghad |
| Asset & Vulnerability Management | 13-16 | Raghad |
| Incident Response & Business Continuity | 17-24 | Omar |
| Data Protection & Encryption | 25-28 | Eyad |
| Vendor & Supply Chain Risk | 29-32 | Eyad |

## How to use
1. Go through the items with the client and tick those confirmed as done.
2. Use "Hide completed" and the domain filter to focus.
3. Click "Show prioritized gaps" for the list of unresolved items, sorted by urgency, then risk.
4. Hover over a standard link to see the exact requirement text.

## Files
`index.html` (structure), `style.css` (appearance), `app.js` (logic), `data/*.json` (checklist items, one file per author).