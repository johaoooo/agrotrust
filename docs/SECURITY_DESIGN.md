# 🛡️ Security by Design & Threat Model Architecture

This document details the security principles, controls, and threat modeling applied to this project.

---

## 1. Core Security Principles (Saltzer & Schroeder)

- **Economy of Mechanism**: Keep security designs simple, clean, and testable.
- **Fail-Safe Defaults**: Access decisions default to **Deny All** unless explicitly permitted.
- **Complete Mediation**: Every request is authenticated, authorized, and validated at the boundary.
- **Open Design**: Security relies on cryptographic strength and key secrecy, never on obfuscation.
- **Least Privilege**: Users and service accounts operate with the absolute minimum required permissions.
- **Defense in Depth**: Multiple layered defenses (Network -> API Gateway -> App Logic -> DB).

---

## 2. Threat Modeling Matrix (STRIDE)

| Threat Category | Risk Description | Applied Mitigation Control | Status |
| :--- | :--- | :--- | :---: |
| **S**poofing | Unauthorized identity impersonation | Strong JWT authentication with asymmetric RS256 signing & short TTL | ✅ Implemented |
| **T**ampering | Data modification in transit or storage | TLS 1.3 enforcement, payload HMAC verification, DB encryption at rest | ✅ Implemented |
| **R**epudiation | Denial of performed actions | Immutable structured audit logs with timestamp & correlation IDs | ✅ Implemented |
| **I**nformation Disclosure | Sensitive data leakage | Input/Output sanitization, CORS restrictions, strict secret storage | ✅ Implemented |
| **D**enial of Service | Application/Resource exhaustion | Rate limiting (Token Bucket), request body payload size limits | ✅ Implemented |
| **E**levation of Privilege | Bypassing authorization logic | Attribute-Based / Role-Based Access Control (RBAC/ABAC) at service layer | ✅ Implemented |

---

## 3. DevSecOps & Security Checklist

- [x] **Secret Management**: Zero hardcoded secrets, API keys, or private certificates in source code.
- [x] **Input Validation**: Strict schema validation on all API endpoints (DTO sanitization).
- [x] **SQL & Command Injection**: 100% parameterized queries / ORM protection.
- [x] **Cross-Site Scripting (XSS)**: Escaped outputs & strict `Content-Security-Policy` (CSP) headers.
- [x] **CSRF Protection**: SameSite cookie attributes & CSRF anti-forgery tokens for state-changing endpoints.
- [x] **Dependency Hardening**: Automated SAST scans & vulnerability alerts enabled.
