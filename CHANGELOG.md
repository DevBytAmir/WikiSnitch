# Changelog

All notable changes to WikiSnitch are recorded in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the
project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- MIT licence, ignore rules for secrets, data files, caches and build output, and the
  Python 3.12 version pin.
- Scripts that measure the datasets (versions per article, distinct paragraphs, overlap
  between languages, paragraph sizes) and so size the embedding job, with how to run them.
- Web app project (React, TypeScript, Vite) with a typed client for every endpoint of the API, and
  a fixture mode that serves real exported responses from `web/fixtures`, so the interface can be
  built and tested without the API running.
