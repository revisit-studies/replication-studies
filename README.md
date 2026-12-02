# reVISit Replication Studies

Replications of published visualization user studies, built with [reVISit](https://revisit.dev). Each study is a config in [`public`](public).

These replications accompany the paper [*ReVISit 2: A Full Experiment Life Cycle User Study Framework*](https://arxiv.org/abs/2508.03876) (IEEE VIS 2025).

## Studies

**JND replications:** Harrison et al., *Ranking Visualizations of Correlation Using Weber's Law* (InfoVis 2014). Participants pick the chart with the higher correlation, and a staircase finds their just-noticeable difference.

| Chart type | Positive correlation | Negative correlation |
| --- | --- | --- |
| Scatter plot | [`ScatterJND-study`](public/ScatterJND-study) | [`ScatterJNDNegative-study`](public/ScatterJNDNegative-study) |
| Parallel coordinates | [`ParallelJND-study`](public/ParallelJND-study) | [`ParallelJNDNegative-study`](public/ParallelJNDNegative-study) |
| Hexbin plot | [`HexbinJND-study`](public/HexbinJND-study) | [`HexbinJNDNegative-study`](public/HexbinJNDNegative-study) |
| Heatmap | [`HeatmapJND-study`](public/HeatmapJND-study) | [`HeatmapJNDNegative-study`](public/HeatmapJNDNegative-study) |

**Search replications:** Feng et al., *The Effects of Adding Search Functionality to Interactive Visualizations on the Web* (CHI 2018). Participants explore a visualization with or without search while thinking aloud.
[`bubblechart-study`](public/bubblechart-study), [`255chart-study`](public/255chart-study)

**Pattern replications:** He et al., *Design Characterization for Black-and-White Textures in Visualization* (VIS 2023).
[`pattern-design-study`](public/pattern-design-study)

## Running locally

To run the studies locally, you will need to install node on your computer.

* Run `yarn install`. If you don't have yarn installed, run `npm i -g yarn`.
* To run locally, run `yarn serve`.
* Go to [http://localhost:8080](http://localhost:8080) to view it in your browser. The page will reload when you make changes.
