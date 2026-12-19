I'm Mallik Cheripally, a Staff Software Engineer at [Deepen AI](https://www.deepen.ai) in Hyderabad. I've been building software for over ten years, and I've taken a lot of new products from an empty repo to production, including the AI and data pipelines behind them.

I joined Deepen in 2018 and was promoted to Staff in 2022. I set technical direction for the products I own, built the design system our products share, and coach the engineers I work with.

## Case Studies

- [Deepen Annotate](https://www.deepen.ai/annotate), the platform AI teams use to label their training data. I've been on it since 2018, came up with most of its features, and set the architecture for its image, 3D, video, text and audio editors and built most of them.
- [Labeling images 100,000 pixels wide in the browser](https://mallikcheripally.com/work/gigapixel-images). The editor topped out around 15,000 pixels wide, and an image this size needs about 40 GB just to decode. I built a tile backend so they open and pan like a map, with every labeling tool still working.
- [Moving our build from Webpack to Rspack](https://mallikcheripally.com/work/build-migration) was my call. Dev startup went from about a minute to under a second, and cloud builds from six minutes to under one, at about 85% less cost.
- [Blurring faces and license plates in camera footage](https://mallikcheripally.com/work/pii-anonymization). I built a pipeline that holds up in motion blur, aerial shots and low light, where open-source detectors like RetinaFace miss, and the tool to run it.
- [Up to 55× faster rendering in the 3D labeling editor](https://mallikcheripally.com/work/dense-3d-performance). Lidar scenes with millions of points a frame lagged and leaked memory over long sessions. I profiled and fixed it. Label text now renders about 55× faster, and dense scenes respond about 2.5× faster.
- [Learning Hub](https://mallikcheripally.com/work/learning-hub) teaches people to label data, then grades their work and draws every mistake right on the image or 3D scan. I planned, designed and built it, frontend and backend.
- [An AI agent that labels images and checks its own work](https://mallikcheripally.com/work/labeling-agent). I came up with it and built it. On real self-driving footage its masks score around 0.95 IoU (how closely they match the true outline), where the raw vision models scored 0.2–0.4.

More case studies at [mallikcheripally.com/work](https://mallikcheripally.com/work).

## Open Source

<!-- shipping:start -->
- [session-steward](https://github.com/mallikcheripally/session-steward) (1.8k downloads a month · ★ 10)<br>
  See all your Claude Code and Codex sessions in one place, clean up old ones safely, or continue a session in the other tool. Runs in the browser, the terminal or over MCP. [More](https://mallikcheripally.com/open-source/session-steward)
- [colore-js](https://github.com/mallikcheripally/colore-js) (1.2k downloads a month)<br>
  A TypeScript color library with no dependencies. Mix colors in OKLCH, build palettes and themes, and check and fix text contrast (WCAG 2 and APCA). [More](https://mallikcheripally.com/open-source/colore-js)
<!-- shipping:end -->

## Writing

I write about how AI agents like Claude Code and Codex work, and where they break.

- [How AI Agents Actually Work: The Agent Loop Explained](https://mallikcheripally.com/writing/how-ai-agents-work)
- [Prompt Injection in AI Agents: A Complete Guide With Examples](https://mallikcheripally.com/writing/prompt-injection)

More at [mallikcheripally.com/writing](https://mallikcheripally.com/writing).
