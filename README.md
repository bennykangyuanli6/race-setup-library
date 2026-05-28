# Race Setup Library

桌面网页版赛车 setup 查询站，第一版面向 ACC 和 iRacing。目标是展示可照抄的赛车调校参数，同时标注来源、游戏版本和新手解释。

## 运行

当前环境没有全局 npm，因此项目提供了不依赖第三方包的静态服务器。

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' scripts\serve.mjs
```

然后打开：

```text
http://127.0.0.1:4173
```

## 构建

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' scripts\build.mjs
```

构建输出在 `dist/`。

## 数据规则

- 同一款赛车在不同游戏中必须使用不同 setup 数据。
- `acc:ferrari-296-gt3` 和 `iracing:ferrari-296-gt3` 是不同车辆 ID，不能共用参数。
- 每条 setup 必须有来源链接、来源类型、采集日期、游戏版本或赛季。
- 未逐条核对的数值不能标记为 verified。
- 不收录付费 setup，除非作者明确允许公开。

## 当前状态

当前内置数据是来源导向样例，用于搭建网站结构、筛选、详情页和新手解释工作流。正式发布前，需要逐条核对来源页面、论坛帖子或 YouTube 视频时间点。
