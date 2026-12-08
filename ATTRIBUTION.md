# Sources and design credits

The research synthesis and original atlas implementation are by **Zhenghe Guo**. Each paper record contains its original title, authors, public source and reading coverage; [SOURCES.md](docs/SOURCES.md) lists the complete collection. Abstracts are quotations attributed to those papers. Links and analytical connections do not transfer authorship.

## Design references

- **[unslop](https://github.com/heydamir/unslop)** by **Damir Sokolovsky / heydamir**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Its design-review guidance informed the visual audit: typography, whitespace, restrained color and purposeful motion. Adaptation here: an original scientific map and editorial interface; no claim of endorsement.
- **[scroll-remote](https://github.com/shizaishiwo323/scroll-remote)**, MIT: a reference for a persistent visual stage and a guided narrative. Its remote-control code is not included.
- **[Kumu](https://kumu.io/markets/network-mapping)** and **[Obsidian Graph View](https://help.obsidian.md/plugins/graph)**: references for local neighborhood focus, relationship inspection and global/local exploration.
- **[Sigma.js](https://www.sigmajs.org/)** and **[React Flow](https://reactflow.dev/examples)**: interaction references for draggable networks and contextual navigation. React Flow is used for the optional Outline view.
- **[Distill](https://distill.pub/)**, **[The Pudding](https://pudding.cool/)** and **[Explorable Explanations](https://explorabl.es/)**: references for explaining one scientific relationship at a time and disclosing detail through interaction.

Reference websites were supplied as design inspiration. Their visual assets, screenshots and source code are not redistributed in the website.

## Implementation dependencies

The final default view uses `react-force-graph-2d` and D3-force inside React and Vite. React Flow provides the optional outline. npm's lockfile records exact resolved versions and dependency distributions retain their licenses. DM Sans and Libre Baskerville are bundled via Fontsource under their font licenses.

The yFiles mind-map demo was inspected as a branch-interaction reference; no proprietary yFiles or JointJS code is included. The supplied Lumina demo URL returned 404 during review. The public app contains original implementation rather than redistributed reference screenshots or assets.
