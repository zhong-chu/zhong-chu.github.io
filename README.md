# Zhong Chu 个人主页

本地双击打开 index.html。将文件夹里的内容放在 zhong-chu.github.io 仓库根目录即可作为静态站点使用，无需安装依赖。

在 index.html 第二行设置外观。data-layout="1" 为右侧照片、衬线姓名，data-layout="2" 为左侧照片、方括号导航。

将 data-palette="C" 中的 C 换成其他字母即可换色。

- A 雾苔绿 `#DFE5DF`
- B 烟雨蓝 `#DEE4E8`
- C 暖陶灰 `#F5F1EB`
- D 藕荷紫 `#E5E0E6`
- E 灰玫瑰 `#EADDD9`
- F 月岩灰 `#E3E3DF`

中英文内容在 index.html 里成对出现。两版的顶部资料各自独立，其余正文共用。现有头像为白底图，换成正式照片后，可在 style.css 中去掉 .portrait img 和 .card img 上的 mix-blend-mode 和 filter，并按照片调整 object-fit。

两套排版的英文正文均优先使用系统字体 Candara，栏目标题优先使用 Arial。设备缺少相应字体时，浏览器会依次尝试 style.css 里的备用字体。第一版姓名和导航使用 Source Serif 4 和 Inter，依照 SIL Open Font License 提供，授权文本见 assets 目录。
