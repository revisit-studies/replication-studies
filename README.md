# reVISit Replication Studies

Replications of published visualization user studies, built with [reVISit](https://revisit.dev). Each study is a config in [`public`](public).

## Studies

**JND replications:** Harrison et al., [*Ranking Visualizations of Correlation Using Weber's Law*](https://doi.org/10.1109/TVCG.2014.2346979) (InfoVis 2014). Participants pick the chart with the higher correlation, and a staircase finds their just-noticeable difference.

| Chart type | Positive correlation | Negative correlation |
| --- | --- | --- |
| Scatter plot | [`ScatterJND-study`](public/ScatterJND-study) | [`ScatterJNDNegative-study`](public/ScatterJNDNegative-study) |
| Parallel coordinates | [`ParallelJND-study`](public/ParallelJND-study) | [`ParallelJNDNegative-study`](public/ParallelJNDNegative-study) |
| Hexbin plot | [`HexbinJND-study`](public/HexbinJND-study) | [`HexbinJNDNegative-study`](public/HexbinJNDNegative-study) |
| Heatmap | [`HeatmapJND-study`](public/HeatmapJND-study) | [`HeatmapJNDNegative-study`](public/HeatmapJNDNegative-study) |

**Search replications:** Feng et al., [*The Effects of Adding Search Functionality to Interactive Visualizations on the Web*](https://doi.org/10.1145/3173574.3173711) (CHI 2018). Participants explore a visualization with or without search while thinking aloud.
[`bubblechart-study`](public/bubblechart-study), [`255chart-study`](public/255chart-study)

**Pattern replications:** He et al., [*Design Characterization for Black-and-White Textures in Visualization*](https://doi.org/10.1109/TVCG.2023.3326941) (VIS 2023).
[`pattern-design-study`](public/pattern-design-study)

## Running locally

```
yarn install
yarn serve
```

Then open [http://localhost:8080](http://localhost:8080).
