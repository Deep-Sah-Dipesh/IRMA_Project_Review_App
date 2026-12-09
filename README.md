# IRMA Project Manager (`com.deepsah.irmaprojectmanager`)

**Internal Field Operations & Infrastructure Audit Application**  
*Restricted Distribution — Authorized BLG & IRMA Technical Experts Only*

---

## Overview

**IRMA Project Manager** is a proprietary, offline-first Android application built exclusively for **BLG** Independent Review and Monitoring Agency (**IRMA**) field personnel. It standardizes on-site physical verification, geotagged evidence collection, historical trimester review, and compliance reporting for **AMRUT 2.0** (Atal Mission for Rejuvenation and Urban Transformation 2.0) projects across Urban Local Bodies (ULBs).

> **Notice:** This repository and its compiled builds (`IRMA Project Manager`) are private operational tools. Unauthorized distribution, cloning, reverse engineering, or external deployment is prohibited.

---

## AMRUT 2.0 & BLG Program Linkage

The application serves as the field execution and reporting backbone for **BLG's** third-party IRMA monitoring mandate under **AMRUT 2.0**:

- **AMRUT 2.0 Sector & Lifecycle Alignment:** Directly maps to AMRUT 2.0 mission components—**Water Supply**, **Sewerage & Septage Management**, **Parks & Green Space Development**, and **Water Body Rejuvenation**—tracking each project across **Pre-Construction**, **Construction**, and **Post-Construction** stages.
- **BLG Field-to-State Reporting Pipeline:** Captures standardized site data, IRMA observations, Action Taken Report (**ATR**) statuses, and compliance remarks from BLG Technical Experts and Team Leaders (`gujarat.blg@gmail.com` and regional teams) to streamline submission to State Nodal Agencies and ULBs.
- **Project & Trimester Traceability:** Links every field visit directly to official AMRUT 2.0 project codes (e.g., `GJ-BHUJ-10980`, `GJ-ANJAR-10427`), tender IDs, and quarterly/trimester review cycles (`Q1–Q4`) for longitudinal audit continuity.

---

## Field Capabilities

- **Offline-First Inspection Engine:** Stores AMRUT 2.0 project master records, visit checklists, and field observations locally via **SQLite** so audits continue seamlessly in zero-connectivity zones.
- **Stage-Wise Technical Checklists:** Structured evaluation forms covering physical progress, component specifications, water/wastewater test parameters (IS 10500-2012 / NGT norms), and O&M provisions.
- **Geotagged Field Camera:** Built-in normal and geotagged camera modes that automatically stamp live GPS coordinates, reverse-geocoded site addresses, and timestamps onto inspection photos in the background without shutter lag.
- **Site Boundary & KML Verification:** Locks site coordinates and renders **KML** overlays to verify physical work boundaries and alignment during field visits.
- **Trimester History & Media Review:** Displays trimester-grouped image previews from prior visits with a full-screen pinch-to-zoom and swipe gallery for on-site progress comparison.
- **Direct Stakeholder Coordination:** One-tap **Call**, **Email**, and **WhatsApp** actions to coordinate directly with BLG Team Leaders and State/ULB nodal officers from the project screen.
- **Structured Visit Exports & Cloud Sync:** Generates standardized visit summary workbooks (`IRMA_Visit_Summary_*.xlsx`) and organized `.zip` evidence packages (`<PROJECT_CODE> (YYYY-MM-DD)`) with progress tracking and device-bound cloud uploads.

---

## Agent Onboarding & Installation

Field agents should **only** install official signed APK releases distributed internally (e.g., `IRMA Project Manager 2.3.1.apk`):

1. **Install the APK:** Download the official release package onto your assigned Android device and allow installation from your authorized internal source when prompted.
2. **Sign In & Device Verification:** Authenticate using your registered phone number. Access is bound to your verified **Device ID** and approved permissions in the internal user registry (`asia-south1`).
3. **Sync AMRUT 2.0 Project Data:** Connect to the internet once before heading into the field to load your assigned ULB project schedules and historical visit records into local offline storage.

---

## Field Workflow & Export Structure

1. **Select Project:** Filter assigned AMRUT 2.0 projects by State, ULB, or sector on the Dashboard and verify offline sync status.
2. **Conduct Site Audit:** Complete stage-wise checklists, log IRMA observations and ATR updates, capture geotagged site photographs, and record KML tracks.
3. **Generate & Share Report:** Export the visit bundle when back online for BLG central compilation and State reporting. Each export structures files by visit date and project code:

```text
<PROJECT_CODE> (YYYY-MM-DD)/
├── Geotagged_Images/      # Stamped on-site photographic evidence
├── Geolocations_KML/      # Recorded site boundary & route KML files
├── Documents/             # Supporting PDF/XLS field records
└── IRMA_Visit_Summary.xlsx
