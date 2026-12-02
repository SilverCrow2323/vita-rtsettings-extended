# Rt:Settings Extended — Roadmap

This roadmap sequences the native Settings extension, Cockpit and browser simulator independently. A simulator page does not count as a native feature.

## Phase 0 — Foundation and safe preview

- [x] Define the native SUPRX / Cockpit / component-registry boundaries.
- [x] Add the Rt category to Settings through the in-memory PAF XML import path.
- [x] Provide a read-only native manager-status page.
- [x] Build a disconnected browser simulator with explicit simulation-only safety flags.
- [x] Add a native/web parity matrix and host simulator contract test.
- [ ] Verify native lifecycle and Settings stability on physical Vita 1000 hardware.

**Acceptance:** the Settings title loads with the Rt root, exits normally, and no Sony XML file is modified; the browser build has no device adapter or hardware-write path.

## Phase 1 — Inventory and recoverability

- [x] Add Cockpit read-only taiHEN plugin inventory and audit.
- [x] Add a guarded installer for the native Settings extension.
- [x] Create a verified pre-restore snapshot for Tai Saver.
- [ ] Add snapshot browsing, comparison and integrity status.
- [ ] Add a tested restore transaction with preflight, preview, atomic staging where supported and rollback.
- [ ] Expand configuration snapshots to cover every file an enabled operation may modify.

**Acceptance:** a failed backup/restore leaves the prior configuration untouched; unrelated plugin entries are preserved; logs redact private identifiers.

## Phase 2 — Component and compatibility model

- [ ] Finalize versioned component manifests with upstream source, exact release, digest evidence, firmware, hardware, dependencies and ownership.
- [ ] Separate installed VPK applications, taiHEN plugins, PSP/Adrenaline plugins and external PC services.
- [ ] Implement conflict severity and dependency resolution from explicit evidence.
- [ ] Block known exclusive combinations, including storage-driver and competing overclock-manager pairs.
- [ ] Keep unknown or stale compatibility data review-required.

**Acceptance:** malformed or incomplete manifests fail closed; every displayed compatibility claim links to evidence; no component is activated by catalogue discovery alone.

## Phase 3 — Native Settings page expansion

- [ ] Promote one Settings area at a time only after its native adapter exists.
- [ ] Add network, storage, controller, display, energy, Quick Menu/UI, performance and diagnostics pages in dependency order.
- [ ] Keep inventory-only and planned entries visibly distinct from operational controls.
- [ ] Synchronize native/web parity records with tests.

**Acceptance:** every native control maps to a tested adapter and supported capability; unsupported hardware hides or disables the control with an explanation.

## Phase 4 — Guarded management workflows

- [ ] Add reviewed plugin install/update/remove plans with exact file and config diffs.
- [ ] Add per-operation backups, verification and rollback.
- [ ] Add settings editors only for schemas with explicit validation and migration rules.
- [ ] Add recovery instructions for interrupted operations and required reboot states.

**Acceptance:** destructive operations require preview and confirmation; failed operations restore the last valid state or stop with an actionable recovery report.

## Phase 5 — Qualification and stable release

- [ ] Build and inspect all native VPK/SUPRX artifacts with reproducible version metadata and checksums.
- [ ] Run host contract, manifest, conflict, backup, rollback and package-content tests.
- [ ] Qualify Vita 1000 / 3.65 Ensō first, then separately qualify Vita 2000 and PSTV profiles.
- [ ] Record physical tests for cold launch, Settings navigation, suspend/resume, low storage, plugin conflicts and recovery.
- [ ] Publish installation, upgrade, removal and recovery documentation.

**Stable-release gate:** no hardware support is advertised from CI alone; every supported model/firmware combination has its own recorded device evidence.
