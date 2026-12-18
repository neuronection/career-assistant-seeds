<!-- NEURONECTION:HEADER:START -->
<div align="center">

# Career Assistant Seeds

Versioned job sources, career catalogs and reference data for Career Assistant.

[Code and data licenses](#license)

**[Add packs](#add-this-repository) · [Packs](#packs) · [Documentation](#documentation)**

Part of the <a href="https://neuronection.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://neuronection.com/logos/neuronection-dark.png?v=4"><img src="https://neuronection.com/logos/neuronection.png?v=4" height="22" align="middle" alt=""></picture>&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="https://neuronection.com/logos/neuronection-wordmark-dark.png?v=4"><img src="https://neuronection.com/logos/neuronection-wordmark.png?v=4" height="14" align="middle" alt="Neuronection"></picture></a> family

</div>
<!-- NEURONECTION:HEADER:END -->

## What is Career Assistant Seeds?

This is the official data repository for [Career Assistant](https://github.com/neuronection/career-assistant). It supplies job catalogs, CV templates, assessments and recruiting sources. Administrators can update these packs independently of the app and review the exact changes before applying them.

## Add this repository

To get started, open the empty catalog and choose **Load the official catalog** to install the reference banks and job catalog together. To choose individual packs, sign in as an administrator.

1. Open **Settings → Tools → Sources → Data providers**. If the official pack already has a tile, open it and skip to step 3.
2. Choose **Add provider → Git repository**. Enter `https://github.com/neuronection/career-assistant-seeds`, select a [release tag](https://github.com/neuronection/career-assistant-seeds/releases) and copy a subpath from the table below.
3. Select **Sync now**, then **Versions → Preview plan**. Review the changes, **Approve** the exact digest and select **Apply**.
4. Check the applied version in **Overview**. Review the imported entries under **Items**, **Endpoints** or **Catalog**.

For bulk setup or offline ZIP import, see the [data provider guide](https://github.com/neuronection/career-assistant/blob/main/docs/user/data-providers.md).

## Packs

<!-- NEURONECTION:PACKS:START -->
| Pack | Version | Items | Coverage | Minimum app |
| --- | --- | --- | --- | --- |
| [`packs/neuronection/reference-banks`](packs/neuronection/reference-banks/manifest.json) | 1.0.0 | 56 | Global · Assessments, CV templates, metrics and AI skills | Unspecified |
| [`packs/neuronection/job-catalog`](packs/neuronection/job-catalog/manifest.json) | 1.0.0 | 190 | Global · Career paths, roles, skills and interests | Unspecified |
| [`packs/neuronection/greece-ats`](packs/neuronection/greece-ats/manifest.json) | 1.2.0 | 25 | Greece · Employer recruiting sites and endpoints | 0.21.0 |
| [`packs/neuronection/remote-boards`](packs/neuronection/remote-boards/manifest.json) | 1.0.1 | 6 | Worldwide · Remote job boards and endpoints | 0.21.0 |
<!-- NEURONECTION:PACKS:END -->

For manual installation, apply the reference banks before the job catalog. Each manifest lists its formats and license. The [index](seed-repo.json) records the version and digest for each pack.

## Validate

Run the offline validator from the repository root with Node.js 26.

```bash
node scripts/validate.mjs
```

## Contributing

Read the [contribution guide](CONTRIBUTING.md), [governance rules](GOVERNANCE.md) and [code of conduct](CODE_OF_CONDUCT.md).

Only include data you can redistribute. Personal-use-only material such as `developer-roadmap` content cannot be republished in a public pack.

<!-- NEURONECTION:DOCUMENTATION:START -->
## Documentation

| Task | Guides |
| --- | --- |
| Choose a pack | [Pack index](seed-repo.json) · [Versioning](docs/versioning.md) |
| Publish data | [Repository contract](docs/repo-contract.md) · [Formats](docs/formats/) · [Licensing](docs/licensing.md) |
| Review changes | [Identity and deduplication](docs/identity-and-dedupe.md) · [Security](docs/security.md) |
<!-- NEURONECTION:DOCUMENTATION:END -->

<!-- NEURONECTION:SECURITY:START -->
## Security

Report vulnerabilities privately using the [security policy](SECURITY.md).
<!-- NEURONECTION:SECURITY:END -->

Packs contain data only. Career Assistant never executes repository code. Syncing a provider does not apply its changes. Keep secrets, scripts, binaries, images and external image URLs out of packs.

<!-- NEURONECTION:LICENSE:START -->
## License

[Apache 2.0 for code and documentation](LICENSE-CODE) · [CC BY 4.0 for data](LICENSE-DATA). Check each pack manifest for its license and third-party attribution.
<!-- NEURONECTION:LICENSE:END -->
