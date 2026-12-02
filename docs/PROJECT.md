# Rt:Settings Extended — Project Definition

## Problem

The native PS Vita Settings application has a fixed set of system pages. Users who maintain a homebrew setup often need to inspect plugin state, understand dependencies and conflicts, preserve configuration, and reach related controls without relying on unrelated standalone tools or manual edits to taiHEN files.

## Product

Rt:Settings Extended is a layered Settings extension for homebrew-enabled PlayStation Vita systems:

- **Native Settings SUPRX:** adds an Rt category to the existing Settings application through the supported in-memory PAF XML import path.
- **Rt:Vita Cockpit:** a separate LiveArea utility for installation, updates, read-only diagnostics, backups and guarded maintenance.
- **Rt Components:** individually described modules with version, firmware/hardware applicability, dependencies, conflicts, ownership and evidence metadata.
- **GitHub Pages simulator:** a disconnected browser preview of the intended Sony Settings and Rt navigation hierarchy.

The native extension and Cockpit are operational components. The Pages simulator is a design/interaction preview only.

## Scope and non-goals

**In scope**
- Extend Settings navigation without replacing Sony's on-disk XML files.
- Expose only native pages and operations that have an implemented adapter and verified metadata.
- Inventory taiHEN plugins and configuration without silently changing unrelated entries.
- Create verified pre-change snapshots and provide guarded recovery workflows.
- Explain firmware, hardware, dependency and conflict requirements before an operation.

**Out of scope**
- Replacing the Sony Settings application or modifying the firmware.
- Treating a browser simulator as a remote console interface.
- Automatically activating, removing or updating arbitrary plugins.
- Switching mutually exclusive storage or overclock providers without a reviewed transaction.
- Claiming a plugin is compatible solely because it appears in a catalogue.

## Users and use cases

- PS Vita / PlayStation TV owners who want a clearer, safer way to inspect and maintain a homebrew configuration.
- Maintainers who need repeatable component metadata, compatibility rules and regression checks.
- Users who need to understand a proposed change, its dependencies, reboot requirements and recovery path before applying it.

## Target platforms

- **Primary qualification target:** PS Vita 1000 OLED, firmware 3.65, Ensō and taiHEN.
- **Secondary targets:** PS Vita 2000 LCD and PSTV, only where detected hardware and component metadata explicitly permit the feature.
- **Browser simulator:** modern desktop and mobile browsers; 960 × 544 Vita reference viewport. It has no console connectivity.

## Architecture

1. **SUPRX integration:** user-mode extension loaded by the Settings title; adds the Rt category through the PAF XML import hook.
2. **Cockpit:** independent LiveArea application for component inventory, guarded installation and maintenance workflows.
3. **Component registry:** versioned descriptions of source, ownership, firmware/hardware support, dependencies, conflicts and operation capabilities.
4. **Compatibility and transaction layer:** validates selections, previews exact changes, snapshots affected configuration, applies only supported operations and verifies the result.
5. **Simulator:** static data-driven presentation and navigation; no device adapters, privileged APIs or private-state access.

## Safety, accessibility and language

- Preserve existing taiHEN entries, external plugin ownership and unrelated settings.
- Treat YAMT / StorageMgr and competing overclock providers as exclusive where evidence establishes that conflict.
- Unknown combinations remain review-required; they are not silently labelled compatible or incompatible.
- Configuration mutations require a backup, preview, validation, explicit confirmation and a recoverable failure path.
- Keep read-only inventory separate from mutation APIs. Never log credentials or private device identifiers.
- Use clear focus, keyboard/pointer/touch navigation and legible text in the browser simulator; native navigation must remain controller-accessible.
- User-facing interface and technical documentation are written in English.

## Current verified baseline

- Native SUPRX root category and a read-only manager-status path are implemented.
- Cockpit includes a read-only taiHEN inventory/audit and a guarded Native Settings installer.
- Tai Saver creates a verified pre-restore snapshot; browsing, comparison and full restore remain incomplete.
- The browser simulator covers a broader hierarchy than the native Settings extension and must remain visibly simulation-only.
- Host simulator contract tests and Vita-targeted CI are present. CI is not physical Vita qualification.

## Release and acceptance gates

A native feature is implemented only when its page, adapter, metadata, compatibility checks and tests exist. A device-facing operation additionally requires a recorded physical Vita test.

A stable release requires:
- successful VitaSDK builds for the native components;
- inspected SUPRX/VPK package contents and checksums;
- preservation tests for unrelated taiHEN entries and configuration;
- conflict and rollback regression tests;
- physical validation on each advertised Vita/PSTV and firmware combination;
- a parity matrix that distinguishes native behavior from simulator-only previews.
