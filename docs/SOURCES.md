# Sources and reading coverage

Updated 9 December 2026. This is a question-driven selection of 110 distinct papers. Method summaries and agenda connections are separately labeled in the website.

ArXiv dates use first-submission year and month from the source identifier; they do not imply journal acceptance or conference publication. Other dates follow the linked source metadata. Reading levels describe the pass used for the method note.

## Structured physical models

What must a predictive model retain?

### Robot control model learning

**[Model learning for robot control: a survey](https://doi.org/10.1007/s10339-011-0404-1)**

Nguyen-Tuong, Duy, Peters, Jan · 2011/11

**Method:** Surveys model architectures, real-time learning and control applications at kinematic and dynamic levels.

**Boundary:** A model suitable for one control purpose need not explain all physical variables.

**Agenda connection:** Select the modeling interface according to what the robot must infer and do.

**Reading:** metadata_and_abstract

### Compositional neural physics

**[A Compositional Object-Based Approach to Learning Physical Dynamics](https://arxiv.org/abs/1612.00341)**

Michael B. Chang, Tomer Ullman, Antonio Torralba, Joshua B. Tenenbaum · 2016-12

**Method:** Factorizes physical scenes into objects and pairwise interactions for prediction across scene configurations.

**Boundary:** Simple rigid-body settings do not establish arbitrary material transfer.

**Agenda connection:** Test what relational structure transfers when object properties or tasks change.

**Reading:** metadata_and_abstract

### Interaction Networks

**[Interaction Networks for Learning about Objects, Relations and Physics](https://arxiv.org/abs/1612.00222)**

Peter W. Battaglia, Razvan Pascanu, Matthew Lai, Danilo Rezende, Koray Kavukcuoglu · 2016-12

**Method:** Object and relation modules perform learned message passing for physical prediction.

**Boundary:** Experiments depend on supplied object and relation structure.

**Agenda connection:** Share interaction structure while testing whether partial sensing supports the required variables.

**Reading:** metadata_and_abstract

### Deep ensembles

**[Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles](https://arxiv.org/abs/1612.01474)**

Balaji Lakshminarayanan, Alexander Pritzel, Charles Blundell · 2016-12

**Method:** Independently trained predictors estimate predictive uncertainty with a scalable ensemble.

**Boundary:** Agreement can coexist with shared misspecification.

**Agenda connection:** A necessary baseline for model families, not evidence that the true explanation is included.

**Reading:** Abstract and metadata

### Hierarchical physical representation

**[Flexible Neural Representation for Physics Prediction](https://arxiv.org/abs/1806.08047)**

Damian Mrowca1,, Chengxu Zhuang2,, Elias Wang3,, Nick Haber2,4,5, Li Fei-Fei1, Joshua B. Tenenbaum7,8, Daniel L. K. Yamins1,2,6 · 2018-06

**Method:** Hierarchical particle graphs represent objects and propagate effects over multiple scales.

**Boundary:** Geometric detail and physical transition completeness are distinct requirements.

**Agenda connection:** Relevant to residual-project transitions from compact representations to explicit state.

**Reading:** metadata_and_abstract

### Particle dynamics for control

**[Learning Particle Dynamics for Manipulating Rigid Bodies, Deformable Objects, and Fluids](https://arxiv.org/abs/1810.01566)**

Yunzhu Li, Jiajun Wu, Russ Tedrake, Joshua B. Tenenbaum, & Antonio Torralba · 2018-10

**Method:** Dynamic particle interaction networks support rigid, deformable and fluid prediction and manipulation.

**Boundary:** Observed and simulator state, action semantics and adaptation access must be kept consistent.

**Agenda connection:** A route from explicit spatial interactions to action-conditioned model learning.

**Reading:** metadata_and_abstract

### Graph Network Simulators

**[Learning to Simulate Complex Physics with Graph Networks](https://arxiv.org/abs/2002.09405)**

Alvaro Sanchez-Gonzalez, Jonathan Godwin, Tobias Pfaff, Rex Ying, Jure Leskovec, Peter W. Battaglia · 2020-02

**Method:** Particle graphs and learned message passing model materials with long rollouts and scene-size generalization.

**Boundary:** Training assumes particle states and material features; rollout stability depends on representation and training noise.

**Agenda connection:** Separate benefits of spatial structure from the observability of internal physical state.

**Reading:** targeted_methods_results_windows

### Safe robot learning review

**[Safe Learning in Robotics: From Learning-Based Control to Safe Reinforcement Learning](https://arxiv.org/abs/2108.06266)**

Lukas Brunke∗, Melissa Greeff∗, Adam W. Hall∗, Zhaocong Yuan∗, Siqi Zhou∗, Jacopo Panerati, and Angela P. Schoellig · 2021-08

**Method:** Organizes learning-based control and safe reinforcement learning through their mechanisms and assumptions.

**Boundary:** A review is a map of methods, not an empirical guarantee for a new system.

**Agenda connection:** Separate model learning, policy learning and certification roles in the agenda.

**Reading:** Abstract and metadata

### Conformal risk control

**[Conformal Risk Control](https://arxiv.org/abs/2208.02814)**

Anastasios N. Angelopoulos, Stephen Bates, Adam Fisch, Lihua Lei, Tal Schuster · 2022-08

**Method:** Calibration controls an expected loss under stated sampling conditions.

**Boundary:** A risk-control statement is not automatically an adaptive closed-loop guarantee.

**Agenda connection:** Specify the event, sequence and selection conditions behind calibration.

**Reading:** Abstract and metadata

### Graph models of rigid contact

**[Graph network simulators can learn discontinuous, rigid contact dynamics](https://proceedings.mlr.press/v205/allen23a.html)**

Kelsey R Allen, Tatiana Lopez Guevara, Yulia Rubanova, Kim Stachenfeld, Alvaro Sanchez-Gonzalez, Peter Battaglia, Tobias Pfaff · 2023/03/06

**Method:** General graph-network simulators predict rigid-contact discontinuities without a dedicated contact solver.

**Boundary:** This does not imply all discontinuous contact systems are easy to learn from sparse visual data.

**Agenda connection:** Treat physical structure as a comparative modeling choice rather than a fixed requirement.

**Reading:** targeted_methods_results_windows

### Equivariant pushing dynamics

**[SE(2)-Equivariant Pushing Dynamics Models for Tabletop Object Manipulations](https://proceedings.mlr.press/v205/kim23b.html)**

Seungyeon Kim, Byeongdo Lim, Yonghyeon Lee, Frank C. Park · 2023/03/06

**Method:** SE(2)-equivariant model structure preserves a known transformation law in tabletop pushing predictions.

**Boundary:** The symmetry is justified for the stated planar action and geometry transformations.

**Agenda connection:** An example of reusable structure that may be retained during object-specific adaptation.

**Reading:** metadata_and_abstract

### Learned human-risk planning

**[Hierarchical Learned Risk-Aware Planning Framework for Human Driving Modeling](https://arxiv.org/abs/2405.06578)**

Nathan Ludlow Yiwei Lyu, John Dolan · 2024-05

**Method:** Hierarchical learned risk models support behavior prediction and planning in human driving.

**Boundary:** The learned risk semantics and human-model domain are explicit assumptions.

**Agenda connection:** Helps distinguish task appropriateness from collision geometry.

**Reading:** Abstract and metadata

### Robot model identification

**[Robot Model Identification and Learning: A Modern Perspective](https://doi.org/10.1146/annurev-control-061523-102310)**

Taeyoon Lee, Jaewoon Kwon, Patrick M. Wensing, Frank C. Park · 2024-7-10

**Method:** Unifies robot identification and learning through geometry, physical structure and data-driven models.

**Boundary:** The full publisher text was unavailable in this research pass; the public abstract and metadata support this summary.

**Agenda connection:** Use identification as a foundation among several model-learning methods, rather than as the whole research identity.

**Reading:** publisher_metadata_and_abstract

## World models and behavior

How does prediction support action?

### PILCO

**[PILCO: A Model-Based and Data-Efficient Approach to Policy Search](https://icml.cc/2011/papers/323_icmlpaper.pdf)**

Marc Peter Deisenroth, Carl Edward Rasmussen · 2011

**Method:** Gaussian-process dynamics and approximate uncertainty propagation support data-efficient policy search.

**Boundary:** Approximation and dynamics assumptions affect long-horizon policy evaluation.

**Agenda connection:** A principled baseline when a small amount of interaction can identify a useful model.

**Reading:** metadata_and_abstract

### Embed to Control

**[Embed to Control: A Locally Linear Latent Dynamics Model for Control from Raw Images](https://arxiv.org/abs/1506.07365)**

Manuel Watter Jost Tobias Springenberg11footnotemark: 1, Martin Riedmiller · 2015-06

**Method:** Learns locally linear latent dynamics from images for stochastic optimal control.

**Boundary:** Local linear structure and image representation shape the supported dynamics.

**Agenda connection:** A foundational example of designing latent prediction for a particular controller.

**Reading:** metadata_and_abstract

### PETS

**[Deep Reinforcement Learning in a Handful of Trials using Probabilistic Dynamics Models](https://arxiv.org/abs/1805.12114)**

Kurtland Chua, Roberto Calandra, Rowan McAllister, Sergey Levine · 2018-05

**Method:** Probabilistic ensembles and trajectory sampling propagate model uncertainty for data-efficient planning.

**Boundary:** Ensemble disagreement need not cover all model misspecification.

**Agenda connection:** A foundation for comparing retained hypotheses and uncertainty-aware planning.

**Reading:** Abstract and metadata

### PlaNet

**[Learning Latent Dynamics for Planning from Pixels](https://arxiv.org/abs/1811.04551)**

Danijar Hafner, Timothy Lillicrap, Ian Fischer, Ruben Villegas, David Ha, Honglak Lee, James Davidson · 2018-11

**Method:** A recurrent state-space model combines observation history and actions for planning from pixels.

**Boundary:** The latent state is useful relative to learned rewards and transition objectives.

**Agenda connection:** A foundation for testing what hidden distinctions remain available to new candidate actions.

**Reading:** Abstract and metadata

### Visual Foresight

**[Visual Foresight: Model-Based Deep Reinforcement Learning for Vision-Based Robotic Control](https://arxiv.org/abs/1812.00568)**

Frederik Ebert*, Chelsea Finn*, Sudeep Dasari, Annie Xie, Alex Lee, Sergey Levine · 2018-12

**Method:** Self-supervised video prediction drives visual MPC with pixel, goal-image or classifier objectives.

**Boundary:** Prediction usefulness depends on the goal specification and action distribution.

**Agenda connection:** Tests whether physical consequences relevant to a new goal survive the learned representation.

**Reading:** metadata_and_abstract

### Dreamer

**[Dream to Control: Learning Behaviors by Latent Imagination](https://arxiv.org/abs/1912.01603)**

Danijar Hafner, Timothy Lillicrap, Jimmy Ba, Mohammad Norouzi · 2019-12

**Method:** Learns behavior through analytic gradients of values along latent imagined trajectories.

**Boundary:** Its behavior objective need not retain every variable required by a different task.

**Agenda connection:** The magnetic world-model route provides practical preparation in imagination-based learning.

**Reading:** metadata_and_abstract

### TD-MPC

**[Temporal Difference Learning for Model Predictive Control](https://arxiv.org/abs/2203.04955)**

Nicklas Hansen, Xiaolong Wang, Hao Su · 2022-03

**Method:** Short-horizon planning in task-oriented latent dynamics is coupled to a learned terminal value.

**Boundary:** Task orientation can be useful while leaving other physical distinctions unrepresented.

**Agenda connection:** Compare task-driven predictive representations with outputs needed by new objectives.

**Reading:** targeted_methods_results_windows

### DayDreamer

**[DayDreamer: World Models for Physical Robot Learning](https://arxiv.org/abs/2206.14176)**

Philipp Wu*, Alejandro Escontrela*, Danijar Hafner*, Pieter Abbeel · 2022-06

**Method:** Applies world-model learning online to several physical robots and adapts through real interaction.

**Boundary:** Robot demonstrations do not establish guarantees under arbitrary contact or observation changes.

**Agenda connection:** A concrete precedent for continued learning rather than a model frozen after training.

**Reading:** metadata_and_abstract

### General world-model learning

**[Mastering Diverse Domains through World Models](https://arxiv.org/abs/2301.04104)**

Danijar Hafner,12 Jurgis Pasukonis,1 Jimmy Ba,2 Timothy Lillicrap1 · 2023-01

**Method:** A recurrent latent world model supports behavior learning in imagination across diverse domains.

**Boundary:** Broad benchmark success does not establish the causal use of a chosen context signal in a particular controller.

**Agenda connection:** The magnetic-navigation preparation concerns the predictive and policy interface, not a version-number claim.

**Reading:** Abstract and metadata

### TD-MPC2

**[TD-MPC2: Scalable, Robust World Models for Continuous Control](https://arxiv.org/abs/2310.16828)**

Nicklas Hansen⋆, Hao Su⋆†, Xiaolong Wang⋆†, †Equal advising · 2023-10

**Method:** Scales a decoder-free predictive control model across tasks, embodiments and action spaces.

**Boundary:** Broad multitask performance does not isolate what particular physical knowledge transfers.

**Agenda connection:** Use controlled changes and fixed-planner tests to diagnose transfer mechanisms.

**Reading:** metadata_and_abstract

### Partially observed safety

**[How Well Do Latent World Models Understand Partially Observable Safety Constraints?](https://arxiv.org/abs/2510.06492)**

Matthew Kim, Kensuke Nakamura, Andrea Bajcsy · 2025-10

**Method:** Diagnostics distinguish failure to estimate hidden safety variables from failure to predict their consequences.

**Boundary:** Results concern the chosen constraints and observation histories.

**Agenda connection:** Connects directly to the distinction between missing evidence, representation, and prediction error.

**Reading:** Abstract and metadata

### EgoHOI

**[Egocentric World Model for Photorealistic Hand-Object Interaction Synthesis](https://arxiv.org/abs/2603.13615)**

Dayou Li, Lulin Liu, Bangya Liu, Shijie Zhou, Jiu Feng, Ziqi Lu, Minghui Zheng, Chenyu You, Zhiwen Fan · 2026-03

**Method:** Action-conditioned egocentric interaction synthesis uses geometric and kinematic priors rather than known future object states.

**Boundary:** Photorealistic interaction synthesis does not alone demonstrate reliable robot control.

**Agenda connection:** Connect scene evidence and action alignment to evaluating world-model roles.

**Reading:** Public abstract and metadata; full text available

### Robot world-model survey

**[World Model for Robot Learning: A Comprehensive Survey](https://arxiv.org/abs/2605.00080)**

Bohan Hou, Gen Li, Jindou Jia, Tuo An, Xinying Guo, Sicong Leng, Haoran Geng, Yanjie Ze, Tatsuya Harada, Philip Torr, Oier Mees, Marc Pollefeys, Zhuang Liu, Jiajun Wu, Pieter Abbeel, Jitendra Malik, Yilun Du, Jianfei Yang · 2026-05

**Method:** Reviews predictive models across policy learning, planning, simulation and evaluation.

**Boundary:** A survey organizes roles without proving one architecture is universally suitable.

**Agenda connection:** Keep learning, planning and evaluation interfaces separate in the agenda.

**Reading:** metadata_and_abstract

### World–action model survey

**[World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074)**

Zuxing Lu, Hongjia Zhai, Guanzhi Wang, Huajian Zeng, Jiaqi Yang, Jingyu Liu, Lei Cheng, Yuantai Zhang, Yuheng Qiu, Zezhou Cheng, Ivan Laptev, Danfei Xu, Benjamin Riviere, Giuseppe Loianno, Eric Xing, Xingxing Zuo · 2026-09

**Method:** Organizes predictive world models coupled to executable action generation.

**Boundary:** Action alignment and closed-loop usefulness need explicit verification.

**Agenda connection:** Connect model predictions to policy choices without equating video quality with control quality.

**Reading:** metadata_and_abstract

### Task-relevant latent dynamics

**[Disentangling Task-Relevant Latent Dynamics for Reward Modeling](https://arxiv.org/abs/2610.14159)**

Dayou Li, Jionghao Wang, Peihao Wang, Jiuzhou Lei, Hao Wang, Jichen Chai, Hezhen Hu, Minghui Zheng, Zhangyang Wang, Xin Li, Wenping Wang, Zhiwen Fan · 2026-10

**Method:** Disentangles task-relevant latent evolution to improve reward modeling.

**Boundary:** Reward-model usefulness does not imply full physical-state recovery.

**Agenda connection:** A comparative route for knowledge shaped by a task objective, including later objective changes.

**Reading:** Public abstract and metadata; full text available

### DARE

**[Back to the Future: Predicting Long-Horizon Dynamics with Retrospective Correction for Disturbance-Aware Retrieval](https://arxiv.org/abs/2611.02073)**

Jiwoong Choi, Haoyu Li, Yiwei Lyu · 2026-11

**Method:** Object-level relational dynamics propagates contact disturbances; sparse observations amend an earlier predicted state and reroll the interaction history, with supervision beyond the observation time.

**Boundary:** The reported retrieval settings do not establish arbitrary deformable-contact transfer or unconditional model-error safety.

**Agenda connection:** Study whether prediction correction improves candidate-action choices, separating future-error reduction from decision utility.

**Reading:** Targeted methods / results

### DINO-WAM

**[DINO-WAM: What Matters for Compact World-Action Learning in Visual Feature Space](https://arxiv.org/abs/2611.41489)**

Davood Soleymanzadeh, Zuoxu Wang, Zhiyuan Zhang, Zhiwen Fan, Yu She, Xiao Liang, Minghui Zheng · 2026-11

**Method:** Flow matching jointly learns actions and future visual features with attention masking that keeps future supervision auxiliary.

**Boundary:** Success across reported tasks does not identify every physical variable represented by the model.

**Agenda connection:** Compare auxiliary prediction, future target design and action coupling through controlled decision tests.

**Reading:** Public abstract and metadata; full text available

### GateWAM

**[Look Back, Look Ahead, Act Now: Bridging World Prediction and Robot Action](https://arxiv.org/abs/2612.04141)**

Zuoxu Wang, Davood Soleymanzadeh, Minghui Zheng, Xiao Liang · 2026-12

**Method:** Multiple compact future hypotheses and a reliability-aware selector choose between future-guided and unguided actions.

**Boundary:** Reliability gating depends on policy-derived signals and the evaluated manipulation tasks.

**Agenda connection:** A concrete comparison for when predicted futures help or mislead action selection.

**Reading:** Public abstract and metadata; full text available

### Manipulation world-model taxonomy

**[World Models for Robotic Manipulation: A Survey](https://doi.org/10.1002/smb2.70053)**

Fangyuan Wang, Ziyuan Wang, Guorui Pei, Mengshi Zhang, Canxi Liang, Jun Hu, Zhongxuan Li, Jinsong Wu, Ning Han, Zeqing Zhang, Jiaming Qi, Hongmin Wu, Shiyao Zhang, Pai Zheng, Jia Pan, David Navarro‐Alarcon, Sichao Liu, Peng Zhou · 2026-8-31

**Method:** Classifies action-conditioned predictive systems by representation, connection to action, and role in robot learning.

**Boundary:** Taxonomy and survey evidence are not a proposed new learning method.

**Agenda connection:** Supports an architecture-independent research agenda and separate fidelity, behavior and validity evaluations.

**Reading:** publisher_metadata_and_abstract

## Contact and multimodal evidence

What does an interaction reveal?

### ChainQueen

**[ChainQueen: A Real-Time Differentiable Physical Simulator for Soft Robotics](https://arxiv.org/abs/1810.01054)**

Yuanming Hu, Jiancheng Liu*, Andrew Spielberg*, Joshua B. Tenenbaum, William T. Freeman, Jiajun Wu, Daniela Rus, Wojciech Matusik · 2018-10

**Method:** Differentiable MLS-MPM supports soft-robot inference, control and co-design.

**Boundary:** Simulation gradients do not make real material parameters identifiable from sparse robot measurements.

**Agenda connection:** Use differentiable physical models as one candidate learning interface.

**Reading:** metadata_and_abstract

### DiffTaichi

**[DiffTaichi: Differentiable Programming for Physical Simulation](https://arxiv.org/abs/1910.00935)**

Yuanming Hu†, Luke Anderson†, Tzu-Mao Li*, Qi Sun‡, Nathan Carr‡, {yuanming, lukea, fredo}@mit.edu, {qisu, ncarr}@adobe.com, {tzumao, jrk}@berkeley.edu · 2019-10

**Method:** Differentiable programming preserves physical simulator computation and supports gradient-based optimization.

**Boundary:** An efficient differentiable program does not alone establish a correct physical model.

**Agenda connection:** Separate numerical inference tools from evidence supporting physical assumptions.

**Reading:** metadata_and_abstract

### Force sensing with FEM

**[Blind Manipulation of Deformable Objects Based on Force Sensing and Finite Element Modeling](https://doi.org/10.3389/frobt.2020.00073)**

Jose Sanchez, Kamal Mohy El Dine, Juan Antonio Corrales, Belhassen-Chedli Bouzgarrou, Youcef Mezouar · 2020 Jun 9

**Method:** Estimates deformation from a force sensor and finite-element model, coupled to pose control.

**Boundary:** Known contact locations and model conditions limit direct generalization.

**Agenda connection:** A strong physical-prior comparison for sparse measurement and deformation learning.

**Reading:** targeted_methods_results_windows

### PlasticineLab

**[PlasticineLab: A Soft-Body Manipulation Benchmark with Differentiable Physics](https://arxiv.org/abs/2104.03311)**

Zhiao Huang, Yuanming Hu, Tao Du, Siyuan Zhou, Hao Su, Joshua B. Tenenbaum, Chuang Gan · 2021-04

**Method:** Differentiable soft-body manipulation tasks compare gradient planning with reinforcement learning.

**Boundary:** Open-loop optimization can solve local deformations but struggle with multistage tasks.

**Agenda connection:** A later testbed for planning and knowledge reuse across contact sequences.

**Reading:** metadata_and_abstract

### SoftGym

**[SoftGym: Benchmarking Deep Reinforcement Learning for Deformable Object Manipulation](https://proceedings.mlr.press/v155/lin21a.html)**

Xingyu Lin, Yufei Wang, Jake Olkin, David Held · 2021/10/04

**Method:** Provides partially observed deformable manipulation environments and comparative learning baselines.

**Boundary:** It is a benchmark and simulator, not independent validation of material identification.

**Agenda connection:** A controlled environment for observation and action-coverage experiments.

**Reading:** metadata_and_abstract

### Deformable-contact MPC

**[Real-Time Deformable-Contact-Aware Model Predictive Control for Force-Modulated Manipulation](https://arxiv.org/abs/2212.09234)**

Lasitha Wijayarathne, ID Ziyi Zhou, ID, Ye Zhao, ID, Frank L. Hammond III, ID · 2022-12

**Method:** Contact mechanics and manipulator dynamics jointly support force-modulated motion planning and MPC.

**Boundary:** Hardware tests use a soft substrate with known material properties in a stated friction regime.

**Agenda connection:** A serious physical baseline for testing when model learning and new evidence are needed.

**Reading:** Abstract and metadata

### Inverse perception contracts

**[Gaussian Mixture-Based Inverse Perception Contract for Uncertainty-Aware Robot Navigation](https://arxiv.org/abs/2603.04329)**

Bingyao Du, Joonkyung Kim, Yiwei Lyu · 2026-03

**Method:** Gaussian-mixture ellipsoidal unions model multimodal perception error and become sets usable by downstream MPC–CBF control.

**Boundary:** Geometric coverage does not automatically imply coverage of unknown contact response.

**Agenda connection:** Connect capture-supported geometric alternatives to planning while preserving unresolved interpretations.

**Reading:** Targeted methods / results

### Adaptive vision–torque fusion

**[Learning When to See and When to Feel: Adaptive Vision-Torque Fusion for Contact-Aware Manipulation](https://arxiv.org/abs/2604.01414)**

Jiuzhou Lei, Chang Liu, Yu She, Xiao Liang, Minghui Zheng · 2026-04

**Method:** Controlled comparisons motivate contact-aware fusion that changes the use of torque across task phases.

**Boundary:** The value of a modality depends on phase, task and measured contact evidence.

**Agenda connection:** Connect sparse sensing to adaptive evidence use, rather than always adding every modality.

**Reading:** Public abstract and metadata; full text available

### Neural-operator deformable filter

**[Online Safety Filter for Deformable Object Manipulation with Horizon Agnostic Neural Operators](https://arxiv.org/abs/2605.01069)**

Jiaxing Li, Hanjiang Hu, Zhuoyuan Wang, Yorie Nakahira, Changliu Liu · 2026-05

**Method:** A horizon-agnostic neural operator and safety filtering address boundary-controlled deformable-object dynamics.

**Boundary:** The PDE, boundary input/output model and approximation assumptions define its scope.

**Agenda connection:** A relevant baseline already combining learned deformation with control constraints.

**Reading:** Abstract and metadata

### ContactWorld

**[ContactWorld: What Representations Matter for Vision–Tactile Latent World Models in Contact-Rich Manipulation](https://arxiv.org/abs/2606.13877)**

Zhiyuan Zhang, Pokuang Zhou, Kaidi Zhang, Adeesh Desai, Temitope Amosa, Davood Soleymanzadeh, Jiuzhou Lei, Yuhao Zhou, Minghui Zheng, Yu She · 2026-06

**Method:** A fixed learning and planning pipeline compares vision–tactile representations across contact tasks, with hardware validation.

**Boundary:** Lower tactile prediction error does not uniformly improve success; no universal superiority of adding touch follows.

**Agenda connection:** A direct dialogue with VPS: representation quality must be evaluated through the decisions it changes.

**Reading:** Targeted methods / results

### Imagined tactile representations

**[Imagining the Sense of Touch: Touch-Informed Manipulation via Imagined Tactile Representations](https://arxiv.org/abs/2607.01684)**

Zhiyuan Zhang, Adeesh Desai, Jyun-Chi Hu, Yosuke Saka, Quan Khanh Luu, Jiuzhou Lei, Davood Soleymanzadeh, Bihao Zhang, Minghui Zheng, Yu She · 2026-07

**Method:** Predicts tactile representations to inform manipulation when direct touch information is limited.

**Boundary:** Imagined sensory feedback needs validation under contact and sensor shifts.

**Agenda connection:** Compare missing observations, predicted evidence and genuinely informative physical probes.

**Reading:** Public abstract and metadata; full text available

### Ego2Contact

**[Ego2Contact: Predicting Touch from Egocentric Human Video for Contact-Rich Robot Manipulation](https://arxiv.org/abs/2610.22932)**

Qianqian Yang, Dayou Li, Bangya Liu, Zihao Zhu, Nuo Chen, Siyuan Xu, Hezhen Hu, Chen Yu, Rebecca Friesen, Minghui Zheng, Cynthia Hipwell, Xiaoning Qian, Kenji Shimada, Zhiwen Fan · 2026-10

**Method:** Infers contact-related information from egocentric human observations for contact-rich manipulation.

**Boundary:** The public abstract supports the sensory-transfer claim; dataset and generalization conditions require detailed checking.

**Agenda connection:** Distinguish transferable contact evidence from the robot-specific dynamics needed to act.

**Reading:** Public abstract and metadata; full text available

### Deformable contact placement

**[Deformable Contact-Aware 3D Object Placement](https://arxiv.org/abs/2611.08005)**

Songhe Wang, David Miller, Charles A. Kamhoua · 2026-11

**Method:** Contact-aware placement exploits deformation and physical feedback to accommodate geometric mismatch.

**Boundary:** The object, contact and sensing assumptions are task-specific.

**Agenda connection:** A later manipulation task can test transfer beyond surface following.

**Reading:** Abstract and metadata

### SeeingTouch

**[SeeingTouch: Grounding Touch in Vision for Contact-Rich Manipulation](https://arxiv.org/abs/2612.06044)**

Zhiyuan Zhang, Md Rakibul Islam Prince, Katherine Pesetski, Davood Soleymanzadeh, Bihao Zhang, Jiuzhou Lei, Yicong Wang, Parth Yadav, Adyaa Khera, Cyrus Chan, Beiwen Li, Xiao Liang, Minghui Zheng, Yu She · 2026-12

**Method:** Renders a canonical contact representation into the robot’s visual environment and uses tactile-supervised predictive learning during training.

**Boundary:** Hardware task and unseen-sensor results do not establish arbitrary tactile equivalence.

**Agenda connection:** Ask which contact information must transfer across sensors and which predictive objective improves behavior.

**Reading:** Public abstract and metadata; full text available

### UMBRA

**[The Robot Itself as the Correction Interface: Uncertainty-Aware Motion Redirection from Brief Physical Contact](https://arxiv.org/abs/2612.08235)**

Jiurun Song, Minghui Zheng, Xiao Liang · 2026-12

**Method:** Joint-level proprioception maintains beliefs over contact sites and forces, then edits an unexecuted path from brief human contact.

**Boundary:** Reported correction results concern local motion redirection, not general physical-model discovery.

**Agenda connection:** Connect sparse contact inference to intervention and revision of a planned continuation.

**Reading:** Public abstract and metadata; full text available

## Purposeful information acquisition

Which interaction is worth performing?

### Bayesian experimental design

**[Bayesian Experimental Design: A Review](https://doi.org/10.1214/ss/1177009939)**

Kathryn Chaloner, Isabella Verdinelli · 1995-8-1

**Method:** A decision-theoretic formulation makes experiment utility and prior assumptions explicit.

**Boundary:** The selected utility determines what counts as informative; reducing parameter variance is one possible choice.

**Agenda connection:** The expected value of an interaction should include its effect on later tasks and physical cost.

**Reading:** publisher_metadata_and_abstract

### Approximate Bayesian dual control

**[Dual Control for Approximate Bayesian Reinforcement Learning](https://www.jmlr.org/papers/v17/15-162.html)**

Edgar D. Klenske, Philipp Hennig · 2016

**Method:** Approximates future belief and control costs to produce structured exploratory actions.

**Boundary:** Exact Bayesian planning is intractable; the approximation and horizon shape probing behavior.

**Agenda connection:** Evaluate tractable information-seeking actions through subsequent decision benefit.

**Reading:** targeted_methods_results_windows

### SafeMDP

**[Safe Exploration in Finite Markov Decision Processes with Gaussian Processes](https://arxiv.org/abs/1606.04753)**

Matteo Turchetta, Felix Berkenkamp, Andreas Krause · 2016-06

**Method:** Statistical confidence, reachability and returnability guide safe exploration of a finite MDP.

**Boundary:** Regularity, prior and finite-state assumptions are essential.

**Agenda connection:** Information gathering must preserve an admissible continuation, not merely avoid immediate failure.

**Reading:** metadata_and_abstract

### Safe model-based RL

**[Safe Model-based Reinforcement Learning with Stability Guarantees](https://arxiv.org/abs/1705.08551)**

Felix Berkenkamp, Matteo Turchetta, Angela P. Schoellig, Andreas Krause · 2017-05

**Method:** Gaussian-process dynamics and Lyapunov analysis expand a safe learning region while improving control.

**Boundary:** Stability certificates are conditional on the chosen model and regularity assumptions.

**Agenda connection:** A precedent for coupling learning and execution with explicit claim boundaries.

**Reading:** metadata_and_abstract

### Learning MPC for exploration

**[Learning-based Model Predictive Control for Safe Exploration](https://arxiv.org/abs/1803.08287)**

Torsten Koller, Felix Berkenkamp, Matteo Turchetta, Andreas Krause · 2018-03

**Method:** Gaussian-process trajectory confidence sets and a terminal set support recursively feasible exploration.

**Boundary:** Regularity and reliable trajectory confidence bounds are required.

**Agenda connection:** An established baseline for information acquisition with continuing executable controls.

**Reading:** metadata_and_abstract

### Active probing and influence

**[Active Probing and Influencing Human Behaviors Via Autonomous Agents](https://arxiv.org/abs/2304.11817)**

Shuangge Wang, Yiwei Lyu, John M. Dolan · 2023-04

**Method:** Autonomous actions are optimized to challenge beliefs about human behavior and influence later responses.

**Boundary:** Human behavior models and the selected information-radius criterion define the experiment.

**Agenda connection:** The robot changes both the state and its evidence; transfer that question, not the driving model.

**Reading:** Targeted methods / results

### ASID

**[ASID: Active Exploration for System Identification in Robotic Manipulation](https://arxiv.org/abs/2404.12308)**

Marius Memmel, Andrew Wagenmaker, Chuning Zhu, Patrick Yin · 2024-04

**Method:** Exploration policies collect a small real dataset to refine simulator parameters before learning a downstream controller.

**Boundary:** The studied setting assumes an appropriate parametric simulator family.

**Agenda connection:** Compare simulator refinement to retaining multiple plausible models when the family is inadequate.

**Reading:** targeted_methods_results_windows

### OffRIPP

**[OffRIPP: Offline RL-based Informative Path Planning](https://arxiv.org/abs/2409.16830)**

Srikar Babu Gadipudi, Srujan Deolasee, Siva Kailas, Wenhao Luo, Katia Sycara, Woojun Kim · 2024-09

**Method:** Offline reinforcement learning selects informative paths for data acquisition.

**Boundary:** Offline data coverage and the information objective constrain deployment.

**Agenda connection:** Compare data-efficient acquisition with the cost and action relevance of new evidence.

**Reading:** Abstract and metadata

### Multi-robot source seeking

**[Distributed Multi-robot Source Seeking in Unknown Environments with Unknown Number of Sources](https://arxiv.org/abs/2503.11048)**

Lingpeng Chen, Siva Kailas, Srujan Deolasee, Wenhao Luo, Katia Sycara, Woojun Kim · 2025-03

**Method:** Robots learn an unknown source environment while coordinating exploration and exploitation with an unknown source count.

**Boundary:** Source-search objectives and environmental models are task-specific.

**Agenda connection:** Useful adjacent evidence for coordinating data acquisition with progress, rather than a proposed change of application.

**Reading:** Abstract and metadata

### SPI-Active

**[Sampling-based System Identification with Active Exploration for Legged Sim2Real Learning](https://proceedings.mlr.press/v305/sobanbabu25a.html)**

Nikhil Sobanbabu, Guanqi He, Tairan He, Yuxiang Yang, Guanya Shi · 2025/10/07

**Method:** Sampling-based identification is refined with Fisher-information-maximizing command sequences for legged sim-to-real transfer.

**Boundary:** The parameter family, prior behavior policy and simulator determine what can be identified.

**Agenda connection:** A substantive baseline for information acquisition, distinct from expected task improvement.

**Reading:** targeted_methods_results_windows

### Multimodal belief planning

**[Multimodal Belief-Space Covariance Steering with Active Probing and Influence for Interactive Driving](https://arxiv.org/abs/2602.14540)**

Devodita Chakravarty, John Dolan, Yiwei Lyu · 2026-02

**Method:** Hierarchical multimodal beliefs represent intent and motion modes; Bayesian updates, probing and influence are incorporated into interactive driving.

**Boundary:** Other agents respond to the ego robot; this differs from a passive material and must not be transferred as an identical model.

**Agenda connection:** Use action–information coupling as a methodological bridge to contact learning, with a different physical observation model.

**Reading:** Targeted methods / results

### Clarity-adaptive control

**[When to Probe and When to Act: Clarity-Aware Risk-Adaptive Control for Interactive Driving](https://arxiv.org/abs/2611.02240)**

Youran Wang, Devodita Chakravarty, Yiwei Lyu, *Equal Contribution 🖂 Corresponding Author · 2026-11

**Method:** Belief-space MPC couples multistep information planning with a clarity-dependent CVaR barrier, explicitly accounting for diminishing information returns.

**Boundary:** Local belief approximations, latent-driver modeling and solver assumptions delimit the conclusions.

**Agenda connection:** Compare information value for physical action choices, rather than assuming uncertainty reduction always warrants another probe.

**Reading:** Targeted methods / results

## Planning with evolving knowledge

Which actions remain executable?

### Modular guardrails position

**[Position: Modular Safety Guardrails Are Necessary for Foundation-Model-Enabled Robots in the Real World](https://proceedings.mlr.press/v306/kim26cb.html)**

Joonkyung Kim, Wenxi Chen, Davood Soleymanzadeh, Yi Ding, Xiangbo Gao, Zhengzhong Tu, Ruqi Zhang, Fan Fei, Sushant Veer, Yiwei Lyu, Minghui Zheng, Yan Gu · 2026-09-29 · International Conference on Machine Learning

**Method:** Distinguishes action, decision and human-centered safety, and proposes monitoring and intervention across the autonomy stack.

**Boundary:** This is an architectural position, not validation of a world-model learning algorithm.

**Agenda connection:** A systems direction for feeding execution evidence back into skill selection and planning.

**Reading:** Targeted methods / results

### Time-aggregated connectivity

**[Time-Aggregated Connectivity Maintenance for Multi-Robot Networks](https://roboticsproceedings.org/rss22/p043.html)**

Hao Liu, Yupeng Yang, Yanze Zhang, Yiwei Lyu, Wenhao Luo · 2026-07-13 · Robotics: Science and Systems XXII

**Method:** Time-window network connectivity permits temporary disconnection while retaining future information exchange.

**Boundary:** Network guarantees do not directly become manipulation guarantees.

**Agenda connection:** A coauthored example of preserving progress by expressing the right temporal obligation.

**Reading:** Abstract and metadata

### Constrained MPC

**[Constrained model predictive control: Stability and optimality](https://doi.org/10.1016/s0005-1098(99)00214-9)**

D.Q. Mayne, J.B. Rawlings, C.V. Rao, P.O.M. Scokaert · 2000

**Method:** Formalizes constrained receding-horizon control, stability and optimality conditions.

**Boundary:** Only publisher metadata was reviewed here; specific theorem claims require the full source.

**Agenda connection:** Provides the established control foundation, not evidence of a new learning contribution.

**Reading:** publisher_metadata_only

### Belief-space local optimization

**[Motion planning under uncertainty using iterative local optimization in belief space](https://doi.org/10.1177/0278364912456319)**

Jur van den Berg, Sachin Patil, Ron Alterovitz · 2012-9

**Method:** Gaussian beliefs, nonlinear models and iterative local optimization couple estimation with motion planning.

**Boundary:** Local Gaussian and optimization approximations limit multimodal reasoning.

**Agenda connection:** A classical alternative to treating the current state estimate as certain.

**Reading:** publisher_metadata_and_abstract

### Predictive safety filter

**[A predictive safety filter for learning-based control of constrained nonlinear dynamical systems](https://arxiv.org/abs/1812.05506)**

Kim P. Wabersich, Melanie N. Zeilinger · 2018-12

**Method:** A backup optimization and terminal condition mediate learned or proposed actions in constrained nonlinear systems.

**Boundary:** Recursive feasibility depends on model and terminal conditions.

**Agenda connection:** An established control interface against which to evaluate revised predictive models.

**Reading:** Abstract and metadata

### Probabilistic barrier certificates

**[Multi-Robot Collision Avoidance under Uncertainty with Probabilistic Safety Barrier Certificates](https://arxiv.org/abs/1912.09957)**

Wenhao Luo, Wen Sun, Ashish Kapoor · 2019-12

**Method:** Multi-robot barrier certificates account for motion and measurement uncertainty.

**Boundary:** Safety is probability- and model-dependent.

**Agenda connection:** A foundation for asking what uncertainty needs to enter a control condition.

**Reading:** Abstract and metadata

### Probabilistic adaptive merging

**[Probabilistic Safety-Assured Adaptive Merging Control for Autonomous Vehicles](https://arxiv.org/abs/2104.14159)**

Yiwei Lyu, Wenhao Luo, John M. Dolan · 2021-04

**Method:** Probability-based safety analysis and adaptive merging control couple behavior prediction with feasible reaction.

**Boundary:** The certificates concern the stated distributions and interaction dynamics.

**Agenda connection:** Observe the earlier prediction–uncertainty–execution interface.

**Reading:** Abstract and metadata

### Parametric heterogeneous merging

**[Adaptive Safe Merging Control for Heterogeneous Autonomous Vehicles using Parametric Control Barrier Functions](https://arxiv.org/abs/2202.09936)**

Yiwei Lyu, Wenhao Luo, John M. Dolan · 2022-02

**Method:** Observed vehicle behavior informs parametric barrier models and adaptive control for heterogeneous merging.

**Boundary:** Behavior inference depends on the chosen controller family and interaction setting.

**Agenda connection:** An early example of using observed responses to change executable decisions.

**Reading:** Abstract and metadata

### Socially weighted responsibility

**[Responsibility-associated Multi-agent Collision Avoidance with Social Preferences](https://arxiv.org/abs/2206.09030)**

Yiwei Lyu, Wenhao Luo, John M. Dolan · 2022-06

**Method:** Collision-avoidance responsibilities incorporate heterogeneous social preferences.

**Boundary:** Social preference parameters do not reduce to geometry or physical risk.

**Agenda connection:** Human-centered constraints can carry distinct semantics from contact or actuator limits.

**Reading:** Abstract and metadata

### Probabilistic CBF and RL

**[Safe Reinforcement Learning with Probabilistic Control Barrier Functions for Ramp Merging](https://arxiv.org/abs/2212.00618)**

Soumith Udatha, Yiwei Lyu, John Dolan · 2022-12

**Method:** Probabilistic barrier constraints support reinforcement learning for ramp merging under uncertainty.

**Boundary:** Probability bounds and driving dynamics must be read with their modeling assumptions.

**Agenda connection:** Learning and enforcement already interact here; the agenda must go beyond attaching a filter to a policy.

**Reading:** Abstract and metadata

### Minimal connectivity constraints

**[Minimally Constrained Multi-Robot Coordination with Line-of-sight Connectivity Maintenance](https://arxiv.org/abs/2303.04271)**

Yupeng Yang, Yiwei Lyu, Wenhao Luo · 2023-03

**Method:** Coordination retains line-of-sight connectivity with fewer restrictions on robot motion.

**Boundary:** Connectivity is a particular network condition, not a claim about contact recoverability.

**Agenda connection:** Constraint selection can preserve useful task freedom rather than maximize conservatism.

**Reading:** Abstract and metadata

### Dynamic responsibility allocation

**[Risk-aware Safe Control for Decentralized Multi-agent Systems via Dynamic Responsibility Allocation](https://arxiv.org/abs/2305.13467)**

Yiwei Lyu, Wenhao Luo, John M. Dolan · 2023-05

**Method:** Risk-aware decentralized control redistributes local avoidance obligations using interaction risk.

**Boundary:** Its responsibility construction is specific to the modeled multi-agent setting.

**Agenda connection:** Trace how executable obligations develop into later capability and backup questions.

**Reading:** Targeted methods / results

### Conformal predictive filter

**[Conformal Predictive Safety Filter for RL Controllers in Dynamic Environments](https://arxiv.org/abs/2306.02551)**

Kegan J. Strawn, Nora Ayanian, Lars Lindemann · 2023-06

**Method:** Calibrated prediction intervals guide filtering of RL actions in dynamic environments.

**Boundary:** The calibration and dynamical assumptions define applicability.

**Agenda connection:** A direct baseline for the uncertainty-to-control interface.

**Reading:** Abstract and metadata

### Robust predictive filtering

**[A Robust, Efficient Predictive Safety Filter](https://arxiv.org/abs/2311.08496)**

Wenceslao Shaw Cortez, Jan Drgona, Draguna Vrabie, Mahantesh Halappanavar · 2023-11

**Method:** Robust optimization and efficient intervention maintain feasibility under bounded model disturbances.

**Boundary:** The disturbance bound and invariant or terminal construction must be justified.

**Agenda connection:** Compare computation, conservatism and recoverability under learned-model errors.

**Reading:** Abstract and metadata

### Uncertain line-of-sight control

**[Decentralized Multi-Robot Line-of-Sight Connectivity Maintenance under Uncertainty](https://arxiv.org/abs/2406.12802)**

Yupeng Yang, Yiwei Lyu, Yanze Zhang, Sha Yi, Wenhao Luo · 2024-06

**Method:** Decentralized probabilistic line-of-sight connectivity constraints account for uncertainty.

**Boundary:** The guarantee concerns a specified sensing and connectivity model.

**Agenda connection:** Different evidence and constraints can be composed only with their assumptions intact.

**Reading:** Abstract and metadata

### Courteous MPC

**[Courteous MPC for Autonomous Driving with CBF-inspired Risk Assessment](https://arxiv.org/abs/2408.12822)**

Yanze Zhang, Yiwei Lyu, Sude E. Demir, Xingyu Zhou, Yupeng Yang, Junmin Wang, IEEE Fellow, Wenhao Luo · 2024-08

**Method:** Risk assessment includes the impact of ego behavior on other traffic participants within MPC.

**Boundary:** Courtesy is a task and human-interaction objective, not a generic physical invariant.

**Agenda connection:** Useful when defining the cost of informative interaction imposed on others.

**Reading:** Abstract and metadata

### Latent-space reachability

**[Generalizing Safety Beyond Collision-Avoidance via Latent-Space Reachability Analysis](https://arxiv.org/abs/2502.00935)**

Kensuke Nakamura, Lasse Peters, Andrea Bajcsy · 2025-02

**Method:** Learned latent dynamics and reachability analysis extend safety reasoning beyond geometric collision checks.

**Boundary:** A learned representation must retain the safety distinctions needed by the analysis.

**Agenda connection:** Compare latent value-based safety to explicit candidate-outcome diagnostics.

**Reading:** Abstract and metadata

### Risk-based deadlock avoidance

**[Adaptive Deadlock Avoidance for Decentralized Multi-agent Systems via CBF-inspired Risk Measurement](https://arxiv.org/abs/2503.09621)**

Yanze Zhang, Yiwei Lyu, Siwon Jo, Yupeng Yang, Wenhao Luo · 2025-03

**Method:** A CBF-inspired risk measure triggers deadlock resolution in decentralized navigation.

**Boundary:** Collision avoidance and progress are different requirements; resolving one does not demonstrate general task completion.

**Agenda connection:** Report progress and unnecessary intervention alongside constraint satisfaction.

**Reading:** Abstract and metadata

### UNISafe

**[Uncertainty-aware Latent Safety Filters for Avoiding Out-of-Distribution Failures](https://arxiv.org/abs/2505.00779)**

Junwon Seo, Kensuke Nakamura, Andrea Bajcsy · 2025-05

**Method:** Latent uncertainty estimates and reachability-based filtering address out-of-distribution failures.

**Boundary:** Uncertainty estimates and the training distribution limit risk detection.

**Agenda connection:** Compare flexible learned filtering against physical models and retained alternatives.

**Reading:** Abstract and metadata

### STL feasibility repair

**[Feasibility Restoration under Conflicting STL Specifications with Pareto-Optimal Refinement](https://arxiv.org/abs/2603.06947)**

Tianhao Wu, Yiwei Lyu · 2026-03

**Method:** Conflicting temporal objectives are repaired through minimal relaxation and Pareto refinement while physical limits remain nonnegotiable.

**Boundary:** Relaxing a task requirement is not the same as relaxing a physical safety constraint.

**Agenda connection:** A future planner should explain which goal or assumption needs revision when execution becomes infeasible.

**Reading:** Targeted methods / results

### PC-Diffuser

**[PC-Diffuser: Path-Consistent Capsule CBF Safety Filtering for Diffusion-Based Trajectory Planner](https://arxiv.org/abs/2603.10330)**

Eugene Ku, Yiwei Lyu · 2026-03

**Method:** Capsule-distance CBF corrections enter diffusion planning with path consistency, linking generated trajectories to the tracked rollout.

**Boundary:** Denoising iterations and physical execution time are distinct; safety claims concern their specified connection.

**Agenda connection:** Constraint feedback can modify action generation instead of acting only as a final rejection layer.

**Reading:** Targeted methods / results

### Capability-aware CBF

**[Capability-Aware Heterogeneous Control Barrier Functions for Decentralized Multi-Robot Safe Navigation](https://arxiv.org/abs/2604.13245)**

Joonkyung Kim, Yanze Zhang, Wenhao Luo, Yiwei Lyu · 2026-04

**Method:** A shared operational-space formulation and directional support-function metric allocate avoidance responsibility according to available control authority.

**Boundary:** The metric and invariance claim rely on model and input assumptions, rather than arbitrary learned contact behavior.

**Agenda connection:** Execution feasibility should reflect actual available control, a useful principle for comparing predicted and realized actions.

**Reading:** Abstract and metadata

### Flow Motion Policy

**[Flow Motion Policy: Manipulator Motion Planning with Flow Matching Models](https://arxiv.org/abs/2604.07084)**

Davood Soleymanzadeh, Xiao Liang, Minghui Zheng · 2026-04

**Method:** Flow matching generates multiple motion proposals from observations for best-of-N selection without iterative collision checking during planning.

**Boundary:** Proposal diversity and physical validity are separate questions; evaluation depends on the planner’s observation model.

**Agenda connection:** Candidate coverage can determine whether better prediction changes the chosen action.

**Reading:** Public abstract and metadata; full text available

### Geometry-aware CBF

**[Geometry-Aware Control Barrier Functions for Collision Avoidance via Bernstein Polynomial Approximations](https://arxiv.org/abs/2605.30696)**

Siwon Jo, Yanze Zhang, Yupeng Yang, Wenhao Luo · 2026-05

**Method:** Bernstein-polynomial signed-distance approximations represent irregular geometry for collision constraints.

**Boundary:** Approximation fidelity and differentiability delimit what the barrier represents.

**Agenda connection:** Relates geometric evidence to constraints, distinct from asset identity verification.

**Reading:** Abstract and metadata

### Causal interaction models

**[Causality-Based Parametric Control Barrier Function for Safe Multi-Vehicle Interaction](https://arxiv.org/abs/2606.25134)**

Yiwei Lyu, Caleb Chang, John M. Dolan · 2026-06

**Method:** Causality-based parametric CBF modeling accounts for inter-vehicle influence when inferring surrounding controllers.

**Boundary:** Observed reaction and independently caused behavior cannot be identified by correlation alone.

**Agenda connection:** Interaction-generated evidence must be interpreted with the robot’s own intervention in view.

**Reading:** Abstract and metadata

### Prescribed-time reconnection

**[Spatio-Temporal Reconnection for Multi-Robot Networks using Adaptive Prescribed-Time CBFs](https://arxiv.org/abs/2606.01526)**

Hao Liu, Yupeng Yang, Yanze Zhang, Wenhao Luo · 2026-06

**Method:** Adaptive prescribed-time barriers allow temporary disconnection and schedule feasible network reconnection.

**Boundary:** Reconnection is a communication objective, not a contact recovery maneuver.

**Agenda connection:** A useful example of allowing temporary constraint changes while preserving a future obligation.

**Reading:** Abstract and metadata

### Scenario MPC and repair

**[Scenario MPC with STL Specifications and Pareto-Based Feasibility Repair](https://arxiv.org/abs/2609.23263)**

Tianhao Wu, Yiwei Lyu · 2026-09

**Method:** Scenario-based predictive control combines stochastic participants, STL goals and Pareto-based feasibility repair.

**Boundary:** Violation-rate statements depend on scenario and participant assumptions.

**Agenda connection:** Distinguish uncertainty in uncontrollable interactions from negotiable task objectives.

**Reading:** Abstract and metadata

### Capability-aware recovery

**[A Capability-Aware Backup-Recoverability Filter for Heterogeneous Multi-Robot Navigation](https://arxiv.org/abs/2610.41188)**

Joonkyung Kim, Yanze Zhang, Wenhao Luo, Yiwei Lyu · 2026-10

**Method:** Model-specific backup maneuvers and consistent candidate interpolation coordinate pairwise requirements under one executable control per robot.

**Boundary:** Recursive feasibility depends on the stated dynamics, actuation and backup assumptions.

**Agenda connection:** Investigate when learned-model revision preserves a feasible continuation and when it invalidates the original argument.

**Reading:** Targeted methods / results

### Capability-conditioned graph CBF

**[Capability-Conditioned Graph Control Barrier Functions for Zero-Shot Safe Navigation of Heterogeneous Mobile Robot Teams](https://arxiv.org/abs/2610.41214)**

Joonkyung Kim, Janghyun Cho, Jeehyun Lee, Changjoo Nam, Yiwei Lyu · 2026-10

**Method:** A radial capability field encodes finite-horizon reachable velocities for a shared graph barrier and policy across heterogeneous robot models.

**Boundary:** Zero-shot tests on held-out robot models do not certify unrestricted dynamics changes.

**Agenda connection:** A representation of capability may transfer better than robot identity; test what remains valid under adaptation.

**Reading:** Abstract and metadata

### Latent-filter conservatism

**[Measuring the Conservatism of Latent Safety Filters for World Models](https://arxiv.org/abs/2611.23685)**

Johannes Mootz, Mani Amani, Reza Akhavian · 2026-11

**Method:** Overlap between safe and unsafe physical situations in latent space can force conservative safety decisions.

**Boundary:** Performance depends on representation and the tested state distributions.

**Agenda connection:** Measure false rejections as well as false-safe actions when judging representation usefulness.

**Reading:** Targeted methods / results

### World-model predictive filtering

**[World Model Predictive Safety Filtering](https://arxiv.org/abs/2612.06735)**

Madison Bland, Albert Lin, Joseph Bruno§, Somil Bansal, Jaime Fernández Fisac · 2026-12

**Method:** History-conditioned world models simulate nominal action chunks and multiple fallback continuations, evaluated by safety margins at each cycle.

**Boundary:** Recursive safety requires exact-model and terminal assumptions; model errors can invalidate all available fallbacks.

**Agenda connection:** A strong existing baseline; rechecking fallback rollouts alone is not the proposed novelty.

**Reading:** Targeted methods / results

## Revision and knowledge reuse

What should change and what should remain?

### Continuous self-modeling

**[Resilient Machines Through Continuous Self-Modeling](https://doi.org/10.1126/science.1133687)**

Josh Bongard, Victor Zykov, Hod Lipson · 2006-11-17

**Method:** A robot infers a self-model from actuation–sensation and revises it after damage to generate alternative behavior.

**Boundary:** A specific embodiment and search process delimit the demonstration.

**Agenda connection:** An enduring example of model revision supporting a genuinely new action strategy.

**Reading:** publisher_metadata_and_abstract

### Elastic weight consolidation

**[Overcoming catastrophic forgetting in neural networks](https://arxiv.org/abs/1612.00796)**

James Kirkpatrick, Razvan Pascanu, Neil Rabinowitz, Joel Veness, Guillaume Desjardins, Andrei A. Rusu, Kieran Milan, John Quan, Tiago Ramalho, Agnieszka Grabska-Barwinska, Demis Hassabis, Claudia Clopath, Dharshan Kumaran, Raia Hadsell · 2016-12

**Method:** Regularizes parameters important to earlier tasks to reduce catastrophic forgetting.

**Boundary:** Parameter importance approximations are not a guarantee of retained physical consequences.

**Agenda connection:** A bounded-memory baseline for retention, tested through predictions and decisions.

**Reading:** metadata_and_abstract

### UP-OSI

**[Preparing for the Unknown: Learning a Universal Policy with Online System Identification](https://www.roboticsproceedings.org/rss13/p48.pdf)**

Wenhao Yu, Jie Tan, C. Karen Liu, Greg Turk · 2017

**Method:** A universal policy is conditioned on parameters inferred from recent state–action history.

**Boundary:** Successful adaptation does not demonstrate that an inferred context identifies a unique physical system.

**Agenda connection:** A direct methodological comparison for the magnetic context-to-policy interface.

**Reading:** metadata_and_abstract

### Meta-adaptive dynamics

**[Learning to Adapt in Dynamic, Real-World Environments through Meta-Reinforcement Learning](https://arxiv.org/abs/1803.11347)**

Anusha Nagabandi*, Ignasi Clavera*, Simin Liu · 2018-03

**Method:** Meta-learns a dynamics prior and gradient- or recurrence-based updates for fast online adaptation.

**Boundary:** Adaptation is evaluated over a specified task distribution and update window.

**Agenda connection:** Distinguish rapid adaptation from long-term retention and from detecting what changed.

**Reading:** targeted_methods_results_windows

### PEARL

**[Efficient Off-Policy Meta-Reinforcement Learning via Probabilistic Context Variables](https://arxiv.org/abs/1903.08254)**

Kate Rakelly, Aurick Zhou, Deirdre Quillen, Chelsea Finn, Sergey Levine · 2019-03

**Method:** Probabilistic context inference and off-policy control separate task inference from behavior learning.

**Boundary:** Task uncertainty and context use do not establish complete dynamics identification.

**Agenda connection:** Compare inferred context, policy conditioning and task-matched interventions independently.

**Reading:** metadata_and_abstract

### VariBAD

**[VariBAD: A Very Good Method for Bayes-Adaptive Deep RL via Meta-Learning](https://arxiv.org/abs/1910.08348)**

Luisa Zintgraf, Kyriacos Shiarlis, Maximilian Igl, Sebastian Schulze, Yarin Gal, Katja Hofmann, Shimon Whiteson · 2019-10

**Method:** Approximate Bayesian task inference is integrated into action selection through meta-learning.

**Boundary:** Posterior approximation and training task coverage limit Bayes-adaptive behavior.

**Agenda connection:** A baseline for history-dependent information and control decisions.

**Reading:** metadata_and_abstract

### HyperCRL

**[Continual Model-Based Reinforcement Learning with Hypernetworks](https://arxiv.org/abs/2009.11997)**

Yizhou Huang, Kevin Xie, Homanga Bharadhwaj, Florian Shkurti · 2020-09

**Method:** Task-conditioned hypernetworks continually generate dynamics models with finite memory and MPC.

**Boundary:** The studied task sequence changes dynamics in a shared state/action space and announces task switches.

**Agenda connection:** A strong baseline for selective model revision, unannounced changes and returning-task retention.

**Reading:** targeted_methods_results_windows

### Adaptive conformal inference

**[Adaptive Conformal Inference Under Distribution Shift](https://arxiv.org/abs/2106.00170)**

Isaac Gibbs, Emmanuel J. Candès · 2021-06

**Method:** Updates calibration under distribution shift to control errors over time.

**Boundary:** Long-run error frequency differs from conditional validity at a policy-selected instant.

**Agenda connection:** Important for evaluating claims made by adaptive uncertainty modules.

**Reading:** Abstract and metadata

### Rapid Motor Adaptation

**[RMA: Rapid Motor Adaptation for Legged Robots](https://arxiv.org/abs/2107.04034)**

Ashish Kumar, Zipeng Fu, Deepak Pathak, Jitendra Malik · 2021-07

**Method:** A base policy and history-based adaptation module respond rapidly to changes in locomotion conditions.

**Boundary:** Policy adaptation and predictive dynamics learning are distinct levels.

**Agenda connection:** Do not infer physical knowledge retention solely from preserved behavior.

**Reading:** metadata_and_abstract

### Sample-efficient nonlinear control

**[Sample-efficient Safe Learning for Online Nonlinear Control with Control Barrier Functions](https://arxiv.org/abs/2207.14419)**

Wenhao Luo, Wen Sun, Ashish Kapoor · 2022-07

**Method:** Learning updates unknown nonlinear behavior while CBF-based control constrains execution.

**Boundary:** The certification relies on the stated approximation and regularity conditions.

**Agenda connection:** Compare safe learning efficiency to empirical adaptation cost in the proposed experiments.

**Reading:** Abstract and metadata

### Learned dynamic shielding

**[Model-based Dynamic Shielding for Safe and Efficient Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2304.06281)**

Wenli Xiao, Yiwei Lyu, John Dolan · 2023-04

**Method:** An approximate learned transition model supports dynamic shielding for safe and efficient multi-agent RL.

**Boundary:** Shield usefulness is conditional on prediction and safety approximations.

**Agenda connection:** Yiwei’s connection to learned models predates DARE; the research history is not a sudden switch from control.

**Reading:** Abstract and metadata

### Conformal control uncertainty

**[Safety-Critical Control with Uncertainty Quantification using Adaptive Conformal Prediction](https://arxiv.org/abs/2407.03569)**

Hao Zhou, Yanze Zhang, Wenhao Luo · 2024-07

**Method:** Adaptive conformal estimates quantify uncertainty for safety-critical control.

**Boundary:** Online calibration and closed-loop guarantees are separate claims.

**Agenda connection:** Provides historical context for Luo’s recent learned-model constraint interfaces.

**Reading:** Abstract and metadata

### Online connectivity learning

**[Integrating Online Learning and Connectivity Maintenance for Communication-Aware Multi-Robot Coordination](https://arxiv.org/abs/2410.05798)**

Yupeng Yang, Yiwei Lyu, Yanze Zhang, Ian Gao, Wenhao Luo · 2024-10

**Method:** Online environmental or communication modeling is integrated with connectivity maintenance.

**Boundary:** Communication evidence and constraints differ from contact sensing.

**Agenda connection:** A related pattern: learned evidence becomes an operational constraint.

**Reading:** Abstract and metadata

### Sample-efficient conformal RL

**[Computationally and Sample Efficient Safe Reinforcement Learning Using Adaptive Conformal Prediction](https://arxiv.org/abs/2503.17678)**

Hao Zhou, Yanze Zhang, Wenhao Luo · 2025-03

**Method:** Adaptive conformal prediction is used to reduce computation and samples in safe learning.

**Boundary:** Coverage over a sequence does not by itself prove decision-conditional safety.

**Agenda connection:** Separate the learning-efficiency benefit from the type of control guarantee.

**Reading:** Abstract and metadata

### DRAGO

**[Knowledge Retention for Continual Model-Based Reinforcement Learning](https://arxiv.org/abs/2503.04256)**

Yixiang Sun, Haotian Fu, Michael Littman, George Konidaris · 2025-03

**Method:** Synthetic experience rehearsal and exploration preserve a world model across sequential tasks.

**Boundary:** The studied tasks change reward while sharing dynamics; this differs from adapting to new materials.

**Agenda connection:** Separate goal changes from dynamics changes when testing reuse.

**Reading:** targeted_methods_results_windows

### OCCAM

**[OCCAM: Online Continuous Controller Adaptation with Meta-Learned Models](https://proceedings.mlr.press/v270/sanghvi25a.html)**

Hersh Sanghvi, Spencer Folk, Camillo Jose Taylor · 2025/01/12

**Method:** Meta-learned predictive performance models and Bayesian estimation tune controllers online.

**Boundary:** Controller performance prediction differs from learning the full environment transition.

**Agenda connection:** Clarify which layer needs adaptation for a given change.

**Reading:** metadata_and_abstract

### Control-affine model learning

**[Certifiable Safe Model-Based Reinforcement Learning with Control-Affine Dynamics Approximation](https://arxiv.org/abs/2607.16501)**

Hao Zhou, Yanze Zhang, Cameron Reid, Wenhao Luo · 2026-07

**Method:** Approximate learned dynamics retain a control-affine form, with adaptive uncertainty estimates used in executable control constraints.

**Boundary:** Model class and uncertainty assumptions determine the scope of certification.

**Agenda connection:** An auxiliary bridge from learned prediction to control, without making model identification the entire agenda.

**Reading:** Targeted methods / results

### Adaptive quantile calibration

**[Safety-Critical Control under Uncertainty via Adaptive Conformal Quantile Prediction Intervals](https://arxiv.org/abs/2609.23280)**

Hao Zhou, Yanze Zhang, Yiwei Lyu, Wenhao Luo · 2026-09

**Method:** State-dependent asymmetric quantile intervals are adapted and incorporated into safety-critical constraints.

**Boundary:** Long-run or marginal coverage is different from conditional coverage at adaptively chosen control decisions.

**Agenda connection:** Evaluate calibration and closed-loop decisions separately when a model is updated online.

**Reading:** Targeted methods / results

### PACER

**[PACER: Process-Aware VLA Policy Learning from Human Corrections for Robotic Disassembly](https://arxiv.org/abs/2610.19248)**

Chang Liu, Sibo Tian, Litian Gong, Zhiwen Fan, Jiachen Li, Xiao Liang, Minghui Zheng · 2026-10

**Method:** Uses human corrections and process-aware learning for robotic disassembly policies.

**Boundary:** Correction-driven policy learning and dynamics-model revision are different claims.

**Agenda connection:** A later comparison for how failure feedback changes skills and task progression.

**Reading:** Public abstract and metadata; full text available

### EoL3D

**[A Dataset and Benchmark for End-of-Life Desktop Disassembly](https://arxiv.org/abs/2611.41449)**

Chang Liu, Haiyang Zhao, Jiurun Song, Badrinath Balasubramaniam, Jiachen Li, Zhiwen Fan, Sara Behdad, Yu She, Beiwen Li, Xiao Liang, Minghui Zheng · 2026-11

**Method:** Stepwise disassembly data link component identity, observations, prerequisites, reconstructions and robot demonstrations.

**Boundary:** A dataset and benchmark establishes evaluation opportunities, not a learned physical model by itself.

**Agenda connection:** A later task setting where newly exposed evidence changes what operation is possible next.

**Reading:** Public abstract and metadata; full text available
