# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Toggle action that starts or stops a recording, and an action to change the Video Hub channel.
- Feedbacks for recording, enabled, remote-controlled and forbidden channels.
- Variables with the name, status, time, marks and video mode of each channel.
- Presets for the toggle and the recording time.
- Settings for the number of channels and for status polling.
- Recording names can contain variables.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.

### Fixed

- Buttons made from the Recording Preset presets now send the right video mode. Existing buttons are updated by themselves.

### Removed

- The Recording Preset presets. The action is still there, and existing buttons are kept.

## [1.0.1]

- Last release for Companion 2.
