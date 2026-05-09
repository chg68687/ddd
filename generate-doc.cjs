const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType } = require('docx')
const fs = require('fs')

const doc = new Document({
    sections: [{
        properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
        children: [
            // 标题
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
                children: [
                    new TextRun({ text: '前端接口数据获取与网站复刻技术指南', bold: true, size: 36, font: '微软雅黑' }),
                ],
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 600 },
                children: [
                    new TextRun({ text: '119安扬 | 学号：23001010119', size: 22, font: '微软雅黑', color: '666666' }),
                ],
            }),

            // 一、什么是接口JSON数据
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '一、什么是接口JSON数据', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({
                        text: '    现代网站普遍采用前后端分离架构。前端页面（HTML/CSS/JS）负责展示界面，后端服务器负责处理数据。两者之间通过HTTP接口进行通信，数据通常以JSON（JavaScript Object Notation）格式传输。',
                        size: 22, font: '宋体',
                    }),
                ],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({
                        text: '    JSON是一种轻量级的数据交换格式，易于人阅读和编写，也易于机器解析。例如，当你打开猫眼电影网站时，页面上显示的电影列表数据，实际上是浏览器向后端接口发送请求后，后端返回的JSON数据。前端收到JSON后，通过JavaScript解析并渲染到页面上。',
                        size: 22, font: '宋体',
                    }),
                ],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({
                        text: '    例如猫眼热映电影接口返回的JSON数据结构如下：',
                        size: 22, font: '宋体',
                    }),
                ],
            }),
            new Paragraph({
                spacing: { after: 300 },
                children: [
                    new TextRun({
                        text: '{\n  "movieList": [\n    {\n      "id": 1522280,\n      "nm": "超级马力欧银河大电影",\n      "sc": 9.4,\n      "star": "克里斯·帕拉特,安雅·泰勒-乔伊",\n      "rt": "2026-04-03",\n      "img": "https://p0.pipi.cn/...",\n      "wish": 141113\n    }\n  ]\n}',
                        size: 20, font: 'Consolas',
                    }),
                ],
            }),

            // 二、如何获取接口JSON数据
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '二、如何获取接口JSON数据', bold: true, size: 28, font: '微软雅黑' })],
            }),

            // 2.1 浏览器开发者工具
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [new TextRun({ text: '2.1 浏览器开发者工具抓包（最常用）', bold: true, size: 24, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({
                        text: '    这是最常用、最直接的方式。具体操作步骤如下：',
                        size: 22, font: '宋体',
                    }),
                ],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤一：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '打开目标网站。例如在Chrome浏览器中打开猫眼电影手机版 m.maoyan.com。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤二：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '按键盘 F12 键（或右键点击页面选择"检查"），打开浏览器开发者工具（DevTools）。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤三：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '切换到"Network"（网络）选项卡。这个面板会记录页面加载过程中所有的网络请求。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤四：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '点击"Fetch/XHR"筛选按钮，只显示AJAX数据请求，过滤掉图片、CSS等静态资源。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤五：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '刷新页面（Ctrl+R），观察请求列表中出现的接口请求。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    步骤六：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '点击某个请求，在右侧面板中查看：Headers（请求头信息，包含URL和参数）、Preview（JSON数据预览）、Response（原始响应数据）。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    步骤七：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '复制接口URL和返回的JSON数据，即可用于自己的项目开发。', size: 22, font: '宋体' })],
            }),

            // 2.2 其他获取方式
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [new TextRun({ text: '2.2 其他获取方式', bold: true, size: 24, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （1）公开API文档：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '许多网站提供公开的API文档，如JSONPlaceholder（测试用）、GitHub API、豆瓣API等。直接按文档调用即可。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （2）抓包工具：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: 'Charles（macOS）或Fiddler（Windows）可以拦截手机APP的网络请求，获取APP使用的接口数据。需要在手机上配置代理。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （3）Copy as cURL：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在浏览器Network面板中，右键点击某个请求，选择"Copy → Copy as cURL"，可复制完整的命令行请求，方便在终端测试或导入Postman工具。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    （4）Postman/Apifox工具：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '专业的API测试工具，可以发送各种HTTP请求，查看返回数据，还支持保存请求集合、生成文档等功能。', size: 22, font: '宋体' })],
            }),

            // 三、什么是跨域以及如何解决
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '三、什么是跨域以及如何解决', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    跨域（CORS）是浏览器的安全策略。当你的前端页面运行在 localhost:5173，但要请求 m.maoyan.com 的数据时，浏览器会因为"协议、域名、端口"不同而阻止请求。这就是跨域问题。',
                    size: 22, font: '宋体',
                })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    解决方案——Vite开发服务器代理：', bold: true, size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    在 vite.config.ts 文件中配置 server.proxy，将特定前缀的请求转发到目标服务器。例如我们项目中的配置：',
                    size: 22, font: '宋体',
                })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: "server: {\n  proxy: {\n    '/maoyan': {\n      target: 'https://m.maoyan.com',\n      changeOrigin: true,\n      rewrite: (path) => path.replace(/^\\/maoyan/, '')\n    }\n  }\n}",
                    size: 20, font: 'Consolas',
                })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    配置说明：当前端代码请求 /maoyan/ajax/movieOnInfoList 时，Vite开发服务器会将请求转发到 https://m.maoyan.com/ajax/movieOnInfoList，并添加 changeOrigin 头部，从而绕过浏览器的跨域限制。rewrite 规则将路径中的 /maoyan 前缀去掉。',
                    size: 22, font: '宋体',
                })],
            }),

            // 四、如何复刻一个网站的前端
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '四、如何复刻一个网站的前端', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    利用抓取到的接口数据，完全可以用自己的前端框架（如Vue3）重新构建一个网站的页面展示。这也是前端学习中非常好的练习方式。',
                    size: 22, font: '宋体',
                })],
            }),

            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [new TextRun({ text: '4.1 完整操作流程', bold: true, size: 24, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    第一步：抓取接口。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '用F12开发者工具找到目标网站所有的数据接口，记录每个接口的URL、请求方法（GET/POST）、请求参数、返回的JSON数据格式。建议将JSON数据复制保存下来，方便后续参考字段名。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    第二步：配置跨域代理。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在 vite.config.ts 中为目标域名配置代理规则，确保前端可以正常请求后端接口。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    第三步：创建Vue组件。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '使用Vue3组合式API（setup语法糖），通过axios发送请求获取数据，使用ref存储响应式数据，在template中用v-for渲染列表。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    第四步：美化页面。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '使用Element Plus组件库提供的标签、按钮、卡片等组件，配合自定义CSS样式（渐变、阴影、动画），打造美观的界面。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    第五步：注册路由。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在 router/index.ts 中注册新组件的路由，包括静态路由（如 /movielist）和动态路由（如 /moviedetail/:id），实现列表到详情的跳转。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    第六步：集成到系统。', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '将新页面的入口添加到首页（router-link）和侧边栏菜单（el-menu-item），使用户可以方便地导航到新页面。', size: 22, font: '宋体' })],
            }),

            // 4.2 局限性与注意事项
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [new TextRun({ text: '4.2 局限性与注意事项', bold: true, size: 24, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （1）接口鉴权：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '部分接口需要登录token或签名验证，未授权的请求会被拒绝。这类接口无法直接复刻。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （2）图片防盗链：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '某些网站的图片设置了Referer检查，直接引用会显示403。可通过设置 referrerPolicy="no-referrer" 或使用图片代理解决。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    （3）请求频率限制：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '频繁请求可能触发目标网站的反爬机制，导致IP被封禁。开发调试时应控制请求频率。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    （4）仅限学习用途：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '通过抓取接口复刻网站仅限于个人学习和练习，不应用于商业用途，需尊重原网站的版权和数据权利。', size: 22, font: '宋体' })],
            }),

            // 五、给AI的提示词模板
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '五、给AI的提示词模板', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    当你抓到接口数据后，可以使用以下提示词模板让AI帮你快速生成Vue组件代码：',
                    size: 22, font: '宋体',
                })],
            }),
            new Paragraph({
                spacing: { after: 300 },
                border: { top: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' }, bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' }, left: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' }, right: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' } },
                shading: { fill: 'F5F5F5' },
                children: [new TextRun({
                    text: `我通过浏览器F12抓到了以下接口：

1. 列表接口：https://xxx.com/api/list
   返回数据格式：[粘贴你抓到的JSON数据]

2. 详情接口：https://xxx.com/api/detail?id=1
   返回数据格式：[粘贴你抓到的JSON数据]

请帮我用 Vue3 + Element Plus 创建两个组件：
- 列表页：展示所有数据，卡片式布局，点击跳转详情
- 详情页：通过路由参数传递id，展示完整信息
- 使用axios访问（已全局注入）
- 接口需要跨域代理，代理前缀为 /xxx
- 注册路由、添加到首页入口和侧边栏菜单
- 美化页面`,
                    size: 20, font: 'Consolas',
                })],
            }),

            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    提示词使用要点：', bold: true, size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    1. 务必粘贴完整的JSON数据格式，', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '这样AI才能知道有哪些字段可以展示（如 nm 是电影名、sc 是评分）。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    2. 说明技术栈和已有配置，', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '如"axios已全局注入"、"使用Element Plus组件库"，避免AI生成不兼容的代码。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    3. 明确说明需要跨域代理，', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '并告知代理前缀（如 /maoyan），这样AI会自动使用代理路径而非直接请求目标网站。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    4. 提出具体的功能需求，', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '如"点击跳转详情"、"注册路由"、"添加到侧边栏"，让AI一次性完成所有集成工作。', size: 22, font: '宋体' })],
            }),

            // 六、实战案例
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '六、实战案例——猫眼热映电影', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    以本项目中的猫眼热映电影功能为例，完整展示了从接口抓取到页面复刻的全过程：',
                    size: 22, font: '宋体',
                })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    1. 接口抓取：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '通过F12在猫眼手机版网站抓到热映电影列表接口 /ajax/movieOnInfoList 和电影详情接口 /ajax/detailmovie?movieId=xxx。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    2. 跨域配置：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在 vite.config.ts 中配置 /maoyan 代理到 https://m.maoyan.com。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    3. 列表组件 anMovieOn.vue：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '使用axios请求 /maoyan/ajax/movieOnInfoList，用v-for渲染电影卡片，显示海报、评分、演员、场次信息。点击卡片通过 router.push 跳转到详情页。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    4. 详情组件 anMovieDetail.vue：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '通过动态路由 /anmoviedetail/:id 获取电影ID，请求 /maoyan/ajax/detailmovie?movieId=xxx，展示电影的完整信息（基本信息、评分分布、剧情简介、剧照等）。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 100 },
                children: [new TextRun({ text: '    5. 路由注册：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在 router/index.ts 中添加 { path: "/anmovieon", component: AnMovieOn } 和 { path: "/anmoviedetail/:id", component: AnMovieDetail }。', size: 22, font: '宋体' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({ text: '    6. 系统集成：', bold: true, size: 22, font: '宋体' }), new TextRun({ text: '在首页 anIndex.vue 添加功能卡片入口，在侧边栏 anAdmin.vue 添加菜单项，实现完整的导航体验。', size: 22, font: '宋体' })],
            }),

            // 总结
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 },
                children: [new TextRun({ text: '七、总结', bold: true, size: 28, font: '微软雅黑' })],
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [new TextRun({
                    text: '    通过浏览器开发者工具抓取接口JSON数据，配合Vite跨域代理，我们可以轻松地使用Vue3+Element Plus复刻任何网站的数据展示页面。这种方式非常适合前端学习和练习，能够快速积累组件开发、路由管理、接口调用等实战经验。结合AI辅助编程工具，只需提供接口URL和JSON数据格式，就能高效地生成完整的列表页和详情页组件，大幅提高开发效率。',
                    size: 22, font: '宋体',
                })],
            }),
        ],
    }],
})

Packer.toBuffer(doc).then(buffer => {
    const outputPath = 'c:\\Users\\安安\\Desktop\\前端接口数据获取与网站复刻技术指南_119安扬.docx'
    fs.writeFileSync(outputPath, buffer)
    console.log('Word文档已生成：' + outputPath)
})
