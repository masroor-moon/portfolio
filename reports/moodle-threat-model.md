# Threat Modeling of Moodle LMS

**Author:** Muhammad Masroor Ud Din  
**Career Pathway:** Cybersecurity Analyst  
**Project Date:** 13 December 2026

## 1. Project Overview

This project focuses on the threat modeling of Moodle, an open-source Learning Management System. I used OWASP Threat Dragon to create a simplified system architecture, identify potential security risks and propose suitable security measures.

## 2. Problem Statement

Learning management systems handle sensitive information, including student records, grades and course materials. Threat modeling helps identify potential security risks before they become serious problems.

## 3. Objectives

- Understand the basic architecture of Moodle.
- Create a Data Flow Diagram.
- Identify trust boundaries.
- Understand and apply the STRIDE methodology.
- Identify potential security risks.
- Propose suitable security controls.

## 4. Intended Users and Scope

This project is relevant to cybersecurity students, security analysts and educational institutions.

The analysis covers a simplified Moodle architecture. No live Moodle system was tested.

## 5. Tools and Methodology

- OWASP Threat Dragon v2.6.2
- STRIDE methodology
- Data Flow Diagram (DFD)
- Visual Studio Code
- Git and GitHub

## 6. System Architecture

The threat model contains the following components:

| Component              | Type       |
| ---------------------- | ---------- |
| Student                | Actor      |
| Teacher                | Actor      |
| Administrator          | Actor      |
| Moodle Web Application | Process    |
| Database               | Data Store |
| File Storage           | Data Store |

Five bidirectional data flows were created. A server-side trust boundary was added to separate external actors from internal system components.

## 7. Data Flow Diagram

![Moodle LMS Threat Model](../images/moodle-threat-model/moodle-threat-model.png)

## 8. STRIDE Threat Analysis

| Threat                 | Severity | Proposed Mitigation                           |
| ---------------------- | -------- | --------------------------------------------- |
| Spoofing               | High     | Multi-factor authentication                   |
| Tampering              | High     | Access control and database backups           |
| Repudiation            | Medium   | Protected audit logs                          |
| Information Disclosure | High     | Encryption and access control                 |
| Denial of Service      | High     | Rate limiting and resource monitoring         |
| Elevation of Privilege | High     | Role-based access control and least privilege |

## 9. Testing and Results

I reviewed the diagram and generated a report using OWASP Threat Dragon to verify the threat entries.

| Metric            | Result |
| ----------------- | -----: |
| Actors            |      3 |
| Processes         |      1 |
| Data Stores       |      2 |
| Data Flows        |      5 |
| Trust Boundaries  |      1 |
| Total Threats     |      6 |
| High Severity     |      5 |
| Medium Severity   |      1 |
| Open Threats      |      6 |
| Mitigated Threats |      0 |

All threats remain open because the security measures are proposed rather than implemented or verified.

## 10. Challenges and Solutions

- Initially, some data flow connections were not properly attached. I corrected their endpoints and made the connections bidirectional.
- Some threat categories were unavailable because I had selected the wrong component. I learned that different components support different STRIDE categories.
- During the final report review, I identified and corrected an incorrect threat title.

## 11. Limitations

- The model represents a simplified Moodle architecture.
- No live application was tested.
- The identified threats are potential risks, not confirmed vulnerabilities.
- Severity ratings are preliminary assessments.
-- Proposed security controls were not implemented.
- The analysis does not cover every possible security risk.

## 12. Lessons Learned

I learned threat modeling, data flow analysis, trust
boundaries and STRIDE risk classification.

## 13. Future Improvements

- Create a more detailed system architecture.
- Learn formal risk assessment techniques.
- Expand threat analysis to other components.

## 14. Project Evidence

- [Data Flow Diagram](../images/moodle-threat-model/moodle-threat-model.png)
- [JSON Model](../models/moodle-threat-model.json)
- [PDF Report](moodle-threat-dragon-report.pdf)

## 15. References

- [Moodle Documentation](https://docs.moodle.org/)
- [OWASP Threat Dragon](https://owasp.org/www-project-threat-dragon/)

## 16. Conclusion

This project demonstrated the importance of threat
modeling in defensive cybersecurity.
