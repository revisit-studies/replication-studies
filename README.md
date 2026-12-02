# reVISit Replication Studies

This repository holds replications of published visualization user studies, built with [reVISit](https://revisit.dev). Each study is a reVISit configuration in the [`public`](public) folder. The study landing page groups them into three tabs: JND, search, and pattern replications.

For general reVISit tutorials and documentation, see the [reVISit website](https://revisit.dev).

## Studies

### JND replications

These studies replicate the just-noticeable-difference (JND) experiments from Harrison et al., *Ranking Visualizations of Correlation Using Weber's Law* (IEEE InfoVis 2014). On each trial, participants see two charts and pick the one with the higher correlation. A staircase procedure adjusts the difference in correlation until the participant can just barely tell the two apart. Each chart type has a positive-correlation study and a negative-correlation variant.

| Chart type | Positive correlation | Negative correlation |
| --- | --- | --- |
| Scatter plot | [`ScatterJND-study`](public/ScatterJND-study) | [`ScatterJNDNegative-study`](public/ScatterJNDNegative-study) |
| Parallel coordinates | [`ParallelJND-study`](public/ParallelJND-study) | [`ParallelJNDNegative-study`](public/ParallelJNDNegative-study) |
| Hexbin plot | [`HexbinJND-study`](public/HexbinJND-study) | [`HexbinJNDNegative-study`](public/HexbinJNDNegative-study) |
| Heatmap | [`HeatmapJND-study`](public/HeatmapJND-study) | [`HeatmapJNDNegative-study`](public/HeatmapJNDNegative-study) |

The chart components and staircase logic are in [`src/public/jnd-replication`](src/public/jnd-replication), and the stimulus data is in [`public/jnd-data`](public/jnd-data).

### Search replications

These studies replicate Feng et al., *The Effects of Adding Search Functionality to Interactive Visualizations on the Web* (ACM CHI 2018). Participants explore an interactive visualization, either with or without a search box, and think aloud while they do it. Audio is recorded while the visualization is on screen. Afterwards, participants describe what they found.

* [`bubblechart-study`](public/bubblechart-study): a bubble chart of college data. Its components are in [`src/public/bubblechart-study`](src/public/bubblechart-study).
* [`255chart-study`](public/255chart-study): the "255 Charts" visualization of economic indicators.

### Pattern replications

* [`pattern-design-study`](public/pattern-design-study) replicates He et al., *Design Characterization for Black-and-White Textures in Visualization* (IEEE VIS 2023). Participants design and compare geometric and iconic black-and-white textures for bar charts, pie charts, and maps.

### Other folders in `public`

These folders in `public` aren't replication studies:

* `libraries`, `library-demographics`, `library-mic-check`: reusable reVISit study components (questionnaires, a microphone check, and similar), inherited from upstream reVISit.
* `revisitAssets`, `revisitUtilities`: logos and helper scripts.
* `global.json`: the list of studies shown on the landing page.

## Running locally

You'll need Node.js and yarn installed (to install yarn, run `npm i -g yarn`).

1. Clone `https://github.com/revisit-studies/replication-studies`.
2. Run `yarn install`.
3. Run `yarn serve`.
4. Open [http://localhost:8080](http://localhost:8080). The page reloads when you make changes.

## Keeping up to date with reVISit

This repository is a fork of [revisit-studies/study](https://github.com/revisit-studies/study). Changes from upstream come in through the `sync_from_upstream` GitHub workflow.
