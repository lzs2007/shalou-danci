# 版本记录

## [1.3.2](https://github.com/lzs2007/shalou-danci/releases/tag/v1.3.2) · 备份与保存保护

- Android 和网页在合并前检查进度文件，兼容缺少每日统计或反馈字段的旧备份。发现异常时停止导入。
- 保存失败时明确提醒。网页写入失败时保留导入前的记录，避免随后学习时意外写入失败的导入内容。
- 网页在词库就绪后启用学习设置，减少加载时误点。连续按 R 或点击同一发音按钮会合并短时间内的重复操作。
- Android 内部版本号 6，沿用原签名。网页缓存更新至 v6。新词统计、组内回炉、FSRS 复测、词条 ID 和备份合并规则保持不变。

## [1.3.0](https://github.com/lzs2007/shalou-danci/releases/tag/v1.3.0) · 遗忘曲线复测

加入自动判分、20 和 60 分钟复测、答错后补测、长期复测及可选的自动穿插。支持两端手动迁移复测记录。

## [1.2.1](https://github.com/lzs2007/shalou-danci/releases/tag/v1.2.1) · 分组学习

支持按词书保存学习顺序、三种自测、错词回炉、间隔复习和组末复盘。

[全部正式发布](https://github.com/lzs2007/shalou-danci/releases)
