# 以更新日志为核心的课件演化提示词与Skill设计

## 一、分析目的

本文以`第02次课课件更新日志.md`为主要证据，分析第02次课课件从局部修改到整体重构的演化过程，并将其中可重复的方法提炼为：

1. 可直接使用的课件审查与修订提示词；
2. 可封装为Codex Skill的稳定工作流；
3. 课件修改中的质量门槛、版本管理和回滚规则。

更新日志不只是修改记录。它保存了每轮修改的“问题、判断、处理和验证”，因此可以充当下一轮课件演化的项目记忆和设计依据。

## 二、从更新日志看课件如何演化

### 2.1 演化阶段

| 阶段 | 日志中的主要问题 | 采取的修订 | 形成的通用方法 |
| --- | --- | --- | --- |
| 案例具体化 | 第3页只有抽象说明，学生难以理解 | 增加选课情境、现场数据和多种可能结果 | 抽象概念必须先落到可讨论的真实案例 |
| 标题语义化 | 多页重复使用“核心概念” | 根据页面功能改为步骤、规则、方法、任务等标题 | 标题应说明本页在教学过程中的作用 |
| 章节层级调整 | 第6页与目录重复，第7页突然进入利益相关者 | 将第6页改为工作流，第7页承接第一步 | 目录、过程页和案例页必须处于不同层级 |
| 冲突具体化 | 只有角色名单，没有共同面对的问题 | 使用“满员、学生申请、教师愿意增收”的冲突 | 利益相关者必须围绕同一事实表达不同诉求 |
| 决策治理 | 没有说明产品经理如何处理冲突、谁有决定权 | 增加方案比较、责任分配和DEC-001 | 产品经理组织决策，制度责任人确认规则 |
| 系统边界重构 | 边界、架构和数据库混在一起 | 重画用例边界，删除实现细节 | 需求模型先表达业务责任，不提前进入技术设计 |
| 建模过程重构 | 直接展示UML成品，缺少生成过程 | 增加事实分类、术语表、用户故事、用例规约和逐图推导 | 教学重点应包括“如何得到模型”，不只是“模型长什么样” |
| UML层次校正 | 时序图过早引入Controller、Service和DAO | 改为系统时序图 | 初学阶段先把系统作为整体，再逐步进入设计模型 |
| 验收与追溯 | 模型、规则、验收和代码彼此分离 | 增加决策表、边界值、Given—When—Then和追溯矩阵 | 每项制品必须能够横向追溯 |
| 提交设计 | GitHub提交只是文件清单 | 增加岗位、证据链、运行记录和课堂检查 | GitHub制品与个人陈述共同证明学习成果 |
| 投影适配 | 电脑屏幕可读，教室投影仍然偏小 | 对42页统一提高标题和正文字号 | 投影可读性必须按全尺寸渲染检查，不能只看编辑界面 |

### 2.2 演化主线

日志显示，课件不是简单地“增加内容”，而是逐步建立了四条相互关联的主线。

#### 教学认知主线

```text
学生熟悉的情境
→ 暴露需求歧义
→ 识别事实与诉求
→ 处理业务冲突
→ 形成可验证结论
```

#### 软件工程主线

```text
原始材料
→ 需求分析
→ 系统边界
→ UML需求模型
→ 业务规则
→ 验收条件
→ 代码和测试
```

#### 证据主线

```text
事实与DEC
→ 需求与UML
→ 规则与验收
→ 代码与测试
→ GitHub提交和个人陈述
```

#### 版本演化主线

```text
当前基线
→ 暴露新事实
→ 分析影响
→ 修改有关制品
→ 生成新基线
→ 保留备份和回滚入口
```

## 三、日志揭示的典型问题

### 3.1 只讲结论，不讲产生结论的过程

初版直接给出UML图，学生能够看到结果，却不知道怎样从访谈和业务材料得到模型。后续通过“事实、诉求、未决问题、术语表、用户故事、用例规约、活动图、时序图、领域类图”补齐了中间过程。

提示词必须要求模型说明以下内容：

- 输入材料是什么；
- 使用了什么分析方法；
- 为什么形成当前模型；
- 下一张图如何由上一项制品推导；
- 模型与业务规则、验收条件如何对应。

### 3.2 页面之间有内容关系，但缺少教学衔接

第6页与目录重复、第7页直接出现利益相关者，说明单页内容正确不等于整段课程连贯。提示词必须同时检查：

- 本页承接了前一页的哪个问题；
- 本页产生了什么新结论；
- 该结论为什么需要下一页；
- 相邻页面是否重复、跳跃或处于不同抽象层级。

### 3.3 UML图存在，但没有准确表达边界

日志中的边界重构说明，“有一张图”不能替代“图表达正确”。用例图需要明确：

- 系统边界框；
- 框外参与者；
- 框内业务能力；
- 参与者与用例的交互；
- 本轮明确不进入边界的事项。

数据库、DAO和界面组件不应出现在需求层用例图中。

### 3.4 过早进入实现细节

旧时序图直接出现Controller、Service和DAO，超出了第02次课的需求建模目标。提示词需要先判断课程所处层次：

| 教学层次 | 合适的模型 |
| --- | --- |
| 需求分析 | 用例图、活动图、系统时序图、领域类图 |
| 软件设计 | 设计类图、对象交互图、组件图 |
| 编码实现 | Controller、Service、Repository、数据库与接口 |

只有当教学目标进入设计或编码时，才展开系统内部技术对象。

### 3.5 文件齐全，但证据链不一致

规则、UML、验收和代码可能分别看起来正确，却采用不同判断顺序或不同错误结果。课件后期增加决策表和追溯矩阵，说明提示词必须检查同一事实是否在各类制品中保持一致。

例如BR-003“已选人数小于容量”至少应出现在：

- DEC-001的影响；
- UC-001的步骤与失败场景；
- 活动图判断节点；
- 失败系统时序图；
- 验收条件AC-002；
- Java容量判断；
- 自动测试；
- 需求追溯矩阵。

### 3.6 电脑可读不等于投影可读

日志经历了两轮字号处理：第一次只调整局部，第二次才统一处理42页。这说明提示词不应只要求“字体适当”，而要指定可验证的投影标准：

- 全部页面重新渲染；
- 按原始尺寸检查重点页；
- 正文、表格、代码和UML标签分别检查；
- 内容过密时优先删减或拆页，不能持续缩小字号；
- 页脚可以小，但不能把必要解释放入页脚。

## 四、提示词设计原则

### 4.1 把更新日志作为强制输入

每次修改前先读取更新日志，回答：

1. 当前工作文件是哪一个；
2. 已解决过哪些问题；
3. 哪些约束不能回退；
4. 当前页码和章节结构是什么；
5. 最近一次修改引入了哪些新的衔接关系；
6. 修改前应创建什么备份；
7. 修改后应怎样记录和回滚。

### 4.2 先诊断，再提出方案，再执行

对于“这一页是否合适”“如何调整”之类请求，先输出诊断和修订方案，不直接改文件。用户确认方案后，再执行修改。

如果用户明确说“执行”“直接修改”，则可以进入执行阶段，但仍需完成备份、验证和日志更新。

### 4.3 用教学问题组织页面，而不是用知识名词堆页面

每页至少应回答一个清楚的问题，例如：

- 为什么同一句需求会产生不同实现？
- 谁可以决定满员处理方式？
- 哪些事项属于v0.1系统边界？
- 怎样把用例步骤转成活动图？
- 怎样证明失败请求没有产生副作用？

“核心概念”“重点内容”“方法介绍”等泛化标题不能说明页面任务，应改成具体主题或判断问题。

### 4.4 保持“案例—方法—制品”三层关系

每个抽象方法最好同时具有：

- 一个具体案例事实；
- 一个可以迁移的方法；
- 一个学生可提交的制品。

例如：

| 案例 | 方法 | 制品 |
| --- | --- | --- |
| 满员时教师愿意增收2人 | 比较诉求、确认决策权 | DEC-001 |
| 一句“学生可以选课” | 识别歧义和系统边界 | requirements-v0.1.md |
| 已选人数等于容量 | 边界值分析 | AC-002和自动测试 |

### 4.5 修改范围必须可控

提示词需要明确：

- 只修改指定工作文件；
- 保留模板、颜色、比例和既有风格；
- 不覆盖用户的其他历史课件；
- 新增页面时同步更新章节页序和页码；
- 不把本轮未要求的Issue、分支和PR改成强制要求；
- 修改前备份，修改后记录SHA-256和回滚命令。

## 五、可直接使用的提示词

### 5.1 单页诊断提示词

```text
请以“课程方案/第02次课/第02次课课件更新日志.md”为演化依据，检查“第02次课课件.pptx”的第{页码}页。

请先不要修改文件，只给出诊断和修订方案。重点检查：
1. 本页在章节中的教学任务是什么；
2. 标题是否准确描述页面内容；
3. 本页与前后页面是否重复、跳跃或抽象层级不一致；
4. 是否使用了学生能够理解的选课案例；
5. 是否解释了方法形成过程，而不只是展示结论；
6. 图、表、代码和文字是否相互一致；
7. 教室投影后是否可读；
8. 是否需要删减、重排或拆页。

输出：问题、原因、修订目标、具体页面方案、与前后页的衔接方式。
```

### 5.2 连续页面衔接提示词

```text
阅读当前课件和更新日志，分析第{起始页}至{结束页}页的教学链条。

请逐页写出：
- 本页输入；
- 本页核心问题；
- 教师讲授或演示内容；
- 本页输出；
- 下一页为什么必须出现。

找出重复、断层、倒序、概念提前、案例缺失和术语不一致。允许换图或增加页面，但不要为了增加页数重复同一结论。先给出修订方案，不修改文件。
```

### 5.3 章节整体重构提示词

```text
以更新日志中已经形成的“案例—边界—建模—规则—验收—提交”主线为约束，重构课件的“{章节名称}”部分。

要求：
1. 面向没有学习数据库原理和软件工程的本科生；
2. 每个抽象概念必须使用当前选课案例解释；
3. 先展示材料和推导过程，再展示模型结果；
4. UML图必须表达本轮业务边界，并与用例规约、规则和验收一致；
5. 需求阶段不提前引入Controller、Service、DAO和数据库表；
6. 每页只承担一个清晰教学任务；
7. 相邻页面形成输入与输出关系；
8. 内容过多时拆页，不使用过小字体；
9. 明确教师讲什么、演示什么以及学生形成什么制品；
10. 先给出逐页修订方案，获得确认后再修改PPT。
```

### 5.4 UML建模重构提示词

```text
检查并重构课件中的UML建模部分。不要只重画最终图，要讲清模型怎样产生。

按以下顺序组织：
访谈或业务材料
→ 已确认事实、诉求和未决问题
→ 业务术语表
→ 用户故事
→ 用例规约
→ 用例图
→ 活动图
→ 系统时序图
→ 领域对象识别
→ 领域类图
→ 模型一致性检查

对每张图说明：输入材料、建模元素、转换规则、常见错误、与前后制品的对应关系。保持需求模型层次，不提前进入技术实现层。
```

### 5.5 验收与证据链提示词

```text
根据现有需求、DEC和UML模型，重构“业务规则、验收与提交”部分。

必须形成：
活动图判断节点
→ 编号业务规则
→ 决策表
→ Given—When—Then验收条件
→ 边界值和反例
→ 可执行测试
→ 需求追溯矩阵
→ GitHub制品与课堂陈述

检查同一业务事实的编号、判断顺序、成功结果、失败代码和副作用是否一致。代码运行成功不能代替需求和模型证据。
```

### 5.6 投影可读性提示词

```text
对整份课件执行面向教室投影的可读性审查和修订。

要求：
1. 渲染全部页面后检查，不以PowerPoint编辑界面的显示效果为准；
2. 普通标题、正文、表格、代码、UML标签和页脚分别处理；
3. 重要正文尽量达到后排可读尺寸；
4. 内容过密时优先删减、改写、扩大图形或拆页；
5. 不通过自适应收缩把正文重新缩回小字号；
6. 保留现有模板、颜色和16:9比例；
7. 重点按原始尺寸检查目录、案例、UML、时序图、决策表、代码和提交清单页；
8. 修订后重新进行结构、几何、字体和逐页视觉检查。
```

### 5.7 执行修改提示词

```text
依据已经确认的修订方案，直接修改“课程方案/第02次课/第02次课课件.pptx”。

执行约束：
1. 只维护这一份正式工作文件，不生成“最终版”“修订版”等并行交付文件；
2. 修改前将当前PPT复制到“版本备份/”，备份名称包含日期和修改主题；
3. 保留当前模板、颜色、页面比例和章节编号体系；
4. 新增或删除页面后更新全部页码及章节衔接；
5. 修改后渲染并检查所有受影响页面，同时扫描整份课件；
6. 验证PPT结构、字体几何、字体和重新导入；
7. 在更新日志顶部追加记录，包括修改原因、修改内容、备份文件、修改前后SHA-256、验证结果和回滚命令；
8. 最终只交付正式工作文件、更新日志和备份位置。
```

### 5.8 课件与配套制品一致性提示词

```text
以当前课件为教学基线，检查课件、课程方案、学生提交要求和软件制品的一致性。

建立检查表：
- 课件提到的DEC是否有对应模板或示例；
- 课件中的US、UC、BR和AC编号是否与MD和代码一致；
- UML图是否同时有可编辑源文件和可查看图片；
- 代码判断顺序是否与决策表一致；
- 测试是否覆盖成功、失败和边界值；
- GitHub必交项是否与课件中的提交清单一致；
- 课堂演示内容是否与课后独立任务区分；
- 个人陈述是否能够与Commit和制品相互印证。

先报告差异，再提出最小修改方案。不要用复制教师示例作为学生作业。
```

## 六、推荐的Skill设计

### 6.1 Skill定位

建议Skill名称：

```text
courseware-evolution
```

建议触发描述：

> 分析、规划或执行基于既有PPT和更新日志的课程课件迭代，保持教学链条、配套制品、投影可读性、版本备份和回滚记录一致。适用于逐页诊断、章节重构、UML教学展开、课件与课程制品一致性检查；不用于从零制作无既有基线的普通演示文稿。

### 6.2 Skill输入

最低输入：

- 当前唯一工作PPT；
- 课件更新日志；
- 用户本轮提出的问题或确认的修订方案。

按任务需要读取：

- 教学大纲；
- 教学周历；
- 课次课程方案；
- 配套代码和MD制品；
- 学生提交要求；
- 历史备份。

### 6.3 Skill输出模式

| 模式 | 用户典型表达 | 输出 |
| --- | --- | --- |
| 诊断 | “是否合适”“如何调整”“给出方案” | 问题分析和逐页修订方案，不改文件 |
| 执行 | “执行”“依方案修订”“直接调整PPT” | 修改后的正式PPT、备份、日志和验证结果 |
| 一致性审查 | “与周历匹配吗”“课件与制品一致吗” | 差异清单、风险和最小修订建议 |
| 制品扩展 | “生成课件涉及的规则、决策和代码” | 与课件编号和内容一致的配套制品 |

### 6.4 Skill核心工作流

```text
1. 读取更新日志，恢复当前基线和不可回退约束
2. 检查正式PPT、页数、章节和相邻页面
3. 判断任务属于诊断、执行、一致性审查或制品扩展
4. 建立“教学目标—案例—页面—制品—考核”映射
5. 找出重复、断层、越级、图文不一致和投影可读性问题
6. 诊断模式输出方案；执行模式先建立备份
7. 按确认方案修改，保持模板和唯一工作文件
8. 更新页码、章节衔接和配套制品引用
9. 重新导入、渲染、检查结构、几何、字体和视觉效果
10. 在日志顶部记录本轮变化和回滚方式
```

### 6.5 Skill的稳定约束

这些约束来自多轮日志，适合写入Skill主体：

1. 更新日志是每轮任务的第一读取入口。
2. 正式课件只有一个工作文件。
3. 执行修改前必须备份当前工作文件。
4. 用户只要求方案时不得直接修改PPT。
5. 修改局部页面时必须检查前后页衔接。
6. 新增页面必须同步更新页码和章节结构。
7. 初学者需求建模阶段不得无说明地提前引入实现层对象。
8. UML模型必须表达业务边界，并与需求、规则和验收一致。
9. 内容过密时优先拆页，不能依赖小字号解决。
10. 修改后必须更新日志，并提供可执行的回滚方法。

### 6.6 不应写死在Skill中的内容

以下内容属于本课程或本课次配置，不应被当作所有课件的普遍规则：

- 固定使用选课系统作为案例；
- 固定使用42页；
- 固定使用BR-001至BR-004；
- 固定采用紫色模板；
- 固定由教务处承担所有决策；
- 固定采用三人小组；
- 固定不要求Issue、分支和PR。

这些内容应从当前PPT、教学周历和课程方案读取，而不是写入通用Skill。

### 6.7 建议的Skill目录

```text
courseware-evolution/
├── SKILL.md
├── references/
│   ├── diagnostic-checklist.md
│   ├── teaching-flow.md
│   ├── uml-levels.md
│   ├── artifact-traceability.md
│   └── changelog-schema.md
└── scripts/
    ├── inspect-slide-sequence.mjs
    ├── update-page-markers.mjs
    └── verify-deck-and-log.mjs
```

不建议把某次课的PPT作为Skill资产。Skill应读取工作区中的当前正式PPT，避免内置模板与最新基线发生分叉。

## 七、SKILL.md草案

下面的草案可以作为后续正式创建Skill的起点。

```markdown
---
name: courseware-evolution
description: Analyze, plan, or execute iterative revisions of an existing course PPT using its update log as project memory. Use for slide-level diagnosis, section restructuring, instructional UML progression, artifact traceability, projection readability, backup, validation, and rollback. Do not use for ordinary presentations without an existing courseware baseline.
---

# Courseware Evolution

Use the courseware update log as the first source of truth. Identify the unique working PPT, the current slide structure, previously resolved problems, constraints that must not regress, the latest backup, and the rollback convention.

## Route the request

- If the user asks whether content is suitable or asks for a plan, inspect and propose changes without editing files.
- If the user explicitly asks to execute an approved plan, edit the unique working PPT.
- If the user asks about alignment, compare the PPT with the syllabus, calendar, course plan, submission requirements, and supporting artifacts that are in scope.
- If the user asks for supporting artifacts, preserve identifiers and semantics used in the current PPT.

## Analyze the teaching chain

For every affected slide, determine its input, teaching question, teacher explanation or demonstration, learner output, and connection to the next slide. Detect duplicated agendas, abstraction jumps, unsupported finished diagrams, premature implementation detail, inconsistent terminology, and unreadable projected text.

Keep the instructional progression explicit when relevant:

business material → facts and conflicts → decision → boundary → requirements → UML → rules → acceptance → code and tests → submission evidence

Do not impose this sequence when the course objective or current baseline requires another progression.

## Edit safely

Before editing, copy the current working PPT to the configured backup directory. Preserve the existing template, dimensions, visual system, and unrelated user changes. Maintain one formal working file unless the user requests otherwise. Update page markers and section transitions whenever slide order changes.

Prefer splitting or rewriting dense content over shrinking important text. Keep requirement-level UML distinct from design and implementation models unless the lesson explicitly transitions between them.

## Validate and record

After editing, re-import the final PPT, render all affected slides, scan the entire deck, and check structure, geometry, fonts, text fit, diagram labels, and page markers. Compare supporting artifacts for identifier, rule-order, result-code, and traceability consistency.

Append a new entry at the top of the update log containing the reason, changes, affected pages, backup path, before and after hashes, validation result, and an executable rollback command.
```

## 八、更新日志模板

为使Skill能够稳定读取，后续日志建议统一为：

```markdown
## YYYY-MM-DD　修改主题

### 修改原因

说明发现的问题、用户反馈及其对教学的影响。

### 修改范围

- 涉及章节：
- 修改前页码：
- 修改后页码：
- 是否影响配套制品：

### 修改内容

1. ……
2. ……

### 文件记录

- 正式工作文件：
- 修改前备份：
- 修改前SHA-256：
- 修改后SHA-256：

### 验证结果

- 结构和页数：
- 页面几何：
- 字体和投影效果：
- UML和图表：
- 配套制品一致性：

### 尚未处理

- ……

### 回滚方法

```bash
cp "备份文件" "正式工作文件"
```
```

增加“修改范围”和“尚未处理”两项，可以避免下一轮误以为所有问题已经解决，也便于Skill判断哪些修改属于本轮范围。

## 九、推荐使用方式

### 先使用提示词的情况

- 课件仍在探索阶段；
- 教师希望先审查方案；
- 只处理一页或几页；
- 修改标准还在变化；
- 需要比较多种教学组织方式。

### 适合封装Skill的情况

- 多次课都采用同一种备份、修改、验证和日志流程；
- 经常需要检查页面衔接、UML层次和证据链；
- 第03至第06次课也要沿用相同的维护方法；
- 需要降低重复读取日志、生成备份和更新页码的操作成本；
- 希望把“不要回退已经解决的问题”变成稳定约束。

## 十、结论

第02次课课件的演化证明，最有价值的提示词不是“把PPT做得更好看”，而是要求模型同时维护五种一致性：

1. 教学目标与页面任务一致；
2. 相邻页面的输入与输出一致；
3. 案例、需求、UML、规则、验收和代码一致；
4. 课堂演示、学生提交和考核证据一致；
5. 正式文件、备份、更新日志和回滚机制一致。

更新日志应继续作为课件演化的核心记忆。提示词负责表达本轮任务，Skill负责固化重复出现的安全约束、分析框架和验证流程。

