# 个人学术主页与 AML 课程项目

这是原生 HTML、CSS、JavaScript 静态站点。无需安装依赖，也无需运行模型。双击根目录的 `index.html` 可预览英文主页；双击 `projects/aml/index.html` 可单独预览中文 AML 项目页。两页互有链接。

## 日常维护

- **个人资料、教育和论文**：编辑根目录 `profile.js`。论文数组的顺序就是页面顺序；`group: "first"` 显示在第一作者组，`group: "other"` 显示在其他作者组。共同一作的星号保留在 `authors` 字符串中。
- **主页研究简介**：编辑 `index.html` 的 Research 三段；首页 About 的身份、简介和公开链接仍由 `profile.js` 提供。
- **照片**：在 `profile.js` 的 `photo` 填写网站内相对路径；留空则首页自动取消照片栏。照片文件应保留在网站目录内。
- **配色与字号**：修改根目录 `style.css` 中的 `--ink`、`--link`、`--line` 及基础文字样式。项目页特有样式在 `projects/aml/aml.css`。
- **AML 比较数据**：`projects/aml/results.js` 的 `comparisonData` 同时生成切换图、表 5 和 Bootstrap 差值表。修改时要同时核对定稿报告的表 5 与图 6，不能用点估计直接相减替代重抽样均值。
- **AML 正文与图注**：编辑 `projects/aml/index.html`。七张图在 `images/AML_*.png`，由 Overleaf 工程中对应的原图 PDF 导出。

项目页没有公开报告下载链接。原始课程 PDF 含个人提交信息；只有在制作并检查去标识的公开版后，才应添加下载链接。不要将源 ZIP、原始患者资料或备份放入网站目录。

若日后通过 GitHub Pages 发布，首页网址通常为 `https://<用户名>.github.io/<仓库名>/`，项目页为 `https://<用户名>.github.io/<仓库名>/projects/aml/`。这只是网址格式说明；当前文件未部署。
