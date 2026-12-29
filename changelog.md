# Changelog / 更新历史

本文件只记录 `ppl-android` 基于 [619dev/PaperPhoneLite](https://github.com/619dev/PaperPhoneLite) 的 Android 发行历史。旧文档中从 PaperPhonePlus Android 复制而来的 2.x 历史已移除，因为其中的 LiveKit 通话、朋友圈、时间线和 Android Keystore 缓存等内容不属于当前 PaperPhoneLite 3.x 客户端。

This file records Android releases of `ppl-android` based on [619dev/PaperPhoneLite](https://github.com/619dev/PaperPhoneLite). The copied PaperPhonePlus Android 2.x history was removed because its LiveKit calling, Moments, Timeline, and Android-Keystore-cache descriptions do not apply to the current PaperPhoneLite 3.x client.

## 3.2.0 — 2026-12-30

升级客户端和服务端至 3.2.0 后，群聊图片、视频、语音和文档在上传前加密，每件上限 64 MiB。群发送密钥按需发布。私聊附件及旧群文件沿用原有传输方式。

管理员可在配套服务端重置账号身份密钥。重置会撤销所有设备会话，重新登录后需与好友核对安全号码，旧消息可能无法解密。文本外观锁定后可在「个人信息 → 消息隐私」手动解锁。

媒体缓存支持 IndexedDB 回退、取消下载及重连复用。个人信息页底部从软件包读取版本号。

Upgrade clients and server to 3.2.0 together. Group images, videos, voice notes and documents are encrypted before upload, up to 64 MiB each. Senders publish group keys on demand. Private attachments and older group files retain their previous handling.

A server administrator can reset an account’s identity keys. This revokes all sessions. Sign in again and recheck safety numbers with contacts. Earlier messages may become unreadable. Unlock text appearance in Profile → Message privacy.

Media caching supports IndexedDB fallback, download cancellation and reuse after reconnect. Profile displays the package version.

## 3.1.8 — 2026-11-26

- 同步上游 Lite 前端 `db9fb80`，统一聊天、身份验证、群消息状态、二维码及语言选择的图标。
- 更新个人信息页及 Android 版本为 `3.1.8`（`30108`），保留聊天表情、最近使用的表情、贴纸及原生 Tor。

- Synchronized upstream Lite frontend `db9fb80`, updating icons for chat, identity verification, group message status, QR scanning, and language selection.
- Updated the Profile footer and Android package to `3.1.8` (`30108`), retaining emoji, recent emoji, stickers, and native Tor.

## 3.1.7 — 2026-11-20

- 同步上游 Lite 前端 `cb0fe15`，增加媒体缓存、离线复用及重连再验证。
- 配套 3.1.7 服务端支持闲置账号自动删除、密码确认后立即删除，以及使用验证器动态码重设密码。
- 更新个人信息页及 Android 版本为 `3.1.7`（`30107`），保留原生 Tor 和 Lite 导航。

- Synchronized upstream Lite client `cb0fe15` with persistent media caching, offline reuse, and reconnect revalidation.
- The matching 3.1.7 server supports inactivity deletion, immediate password-confirmed deletion, and password recovery using an authenticator code.
- Updated Profile and the Android package to `3.1.7` (`30107`), retaining native Tor and the Lite navigation.

## 3.1.5 — 2026-11-13

- 改善窄屏、短屏和横屏布局、登录滚动及系统辅助显示设置。
- 支持在好友资料页添加或移除好友并刷新联系人；历史单向关系由配套服务端在启动时修复。
- 新群消息统一使用签名 Sender Key，群密钥分发使用服务端发布的成员公钥。文本外观加密只用于新私聊，兼容旧群消息解密。
- 个人信息页和 Android 版本更新为 `3.1.5`（`30105`）；Release 启用 R8，仅含 `arm64-v8a`。

- Improved narrow, short and landscape layouts, login scrolling and accessibility preferences.
- Added friendship controls to user profiles and refreshed contacts after changes. The matching server repairs historical one-sided friendships at startup.
- New group messages use signed Sender Keys with server-published member keys. Text appearance encryption applies to new private messages; legacy group history remains supported.
- Updated the profile footer and Android version to 3.1.5 (30105). Release enables R8 and ships only arm64-v8a.

## 3.1.1 — 2026-10-17

- 移除个人信息页已无用的代理选项、设置子页面及相关代码；旧 `/profile/proxy` 路由返回个人信息页。
- 保留清理缓存功能和内置 Tor 网络管理，版本更新为 `3.1.1`（`30101`）。
- GitHub 发布与 F-Droid 更新元数据使用新固定标签 `v3.1.1`，构建配置只保留最新版。

- Removed obsolete Profile proxy settings and the associated screen; old proxy URLs redirect to Profile.
- Preserved cache clearing and embedded Tor. Updated release and F-Droid metadata to 3.1.1 (30101).

## 3.1.0 — 2026-10-17

- 合入上游 `9bf6aaf` 的客户端更新：认证消息签名、群成员及发送密钥签名验证、身份验证标识与八种语言安全提示。
- 修复离线同步分页、缓存落盘后推进游标、切换账号隔离及群历史消息分页。
- 保留 Android 内置 Tor、原生附件存储、三星导航与安全区域适配。
- 同步上游安全与翻译回归测试，Android 版本更新为 `3.1.0`（`30100`）。

- Integrated upstream `9bf6aaf`: authenticated messaging, signed group membership and sender keys, identity badges and security text in eight languages.
- Fixed paginated catch-up, durable cache before cursor advancement, account isolation and group history pagination.
- Preserved Android embedded Tor, native attachment storage, Samsung navigation and safe-area adaptations.

- 发布源码：[v3.1.0](https://github.com/619dev/ppl-android/tree/v3.1.0)（`c79f5a8`）；[签名 APK 与校验文件](https://github.com/619dev/ppl-android/releases/tag/v3.1.0)。
- F-Droid 初次收录 MR !46295 已合并；[3.1.0 更新 MR !52845](https://gitlab.com/fdroid/fdroiddata/-/merge_requests/52845) 只保留最新构建条目。
- 本地构建、回归、lint、签名与签名复制一致性检查通过；真机运行验证待完成，独立可复现构建以 F-Droid CI 为准。
- Signed APK published from immutable source tag `v3.1.0` (`c79f5a8`); F-Droid version update submitted as !52845. Local checks passed; native-device acceptance is pending.

## 3.0.24 — 2026-10-04

- 移除不需要的 Guardian Maven 仓库及对应 F-Droid scanignore。
- 禁止 Android 备份与设备迁移复制应用数据，保护本地身份密钥和消息缓存。
- 移除未使用的存储与音频设置权限，仅允许 FileProvider 分享附件缓存。
- 中英文商店说明披露直连 Tor 网桥服务及内置 WebTunnel 备用网桥。

- Removed the unused Guardian Maven repository and its F-Droid scanner exception.
- Disabled Android backup and excluded app data from cloud backup and device transfer.
- Removed unused storage and audio-settings permissions and restricted FileProvider to attachment caches.
- Disclosed direct Tor bridge discovery and the built-in WebTunnel fallback in both store descriptions.

## 3.0.23 — 2026-09-24

- 修复三星 Galaxy A34 等 One UI 设备从语言选择或其他设置二级页侧滑返回时，错误切换到“发现”或“联系人”页面的问题。
- 所有个人设置二级页改用真实路由历史，并在二级页隐藏底部导航栏，避免系统边缘返回手势结束时误触底部标签。
- 完善近三年 Galaxy S/A 系列、Z Flip 与 Z Fold 的 Android edge-to-edge、安全区域、横屏、短屏、折叠大屏及减少动画适配。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.23`（`versionCode 30023`），并同步更新中英文及 Fastlane 发布说明。

- Fixed One UI edge-back gestures on devices such as the Samsung Galaxy A34 incorrectly switching from Language or another settings detail screen to Discover or Contacts.
- Moved every Profile settings detail screen into browser/navigation history and hid the bottom tab bar on detail screens, preventing a completed edge-back gesture from activating an underlying tab.
- Expanded Android edge-to-edge, safe-area, landscape, short-display, unfolded Galaxy Z Fold, Galaxy Z Flip, recent Galaxy S/A, and reduced-motion layout support.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.23` (`versionCode 30023`), together with the English, Chinese, and Fastlane release documentation.

## 3.0.21 — 2026-09-12

- 同步上游 Web 前端的头像存储更新：用户头像与群头像上传改用永久存储，避免临时文件清理后头像失效。
- 统一规范化 API 响应中的好友头像、群头像和群聊成员头像地址，兼容旧服务端保存的相对路径及 Android WebView 的独立来源。
- 群聊消息发送者头像增加显示前路径兜底，修复部分部署环境中头像指向错误前端主机的问题。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.21`（`versionCode 30021`），并同步更新中英文及 F-Droid 发布说明。

- Synchronized the upstream web frontend's avatar-storage update: user and group avatars now use permanent storage so temporary-file cleanup cannot invalidate them.
- Normalized friend, group, and group-message avatar URLs throughout API responses, supporting relative paths stored by older servers and Android WebView's separate origin.
- Added a rendering fallback for group-message sender avatars, fixing deployments where avatar URLs incorrectly targeted the frontend host.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.21` (`versionCode 30021`), together with the English, Chinese, and F-Droid release documentation.

## 3.0.20 — 2026-09-03

- 修复 3.0.19 Release APK 启动后闪退的问题：暂停 R8 代码压缩与 Android 资源裁剪，避免反射和 JNI 依赖在运行时被错误裁剪。
- 继续仅打包 `arm64-v8a` 原生库，以保留 ABI 精简带来的体积收益。
- 签名版 APK 已完成实际安装和运行测试，并同步更新 F-Droid RFP 与 fdroiddata MR 提交材料。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.20`（`versionCode 30020`）。

- Fixed the startup crash in the 3.0.19 release APK by disabling R8 code minification and Android resource shrinking, preventing reflection/JNI dependencies from being removed at runtime.
- Continued packaging only `arm64-v8a` native libraries to retain the ABI-related size reduction.
- Confirmed the signed APK through installation and runtime testing, and updated the F-Droid RFP and fdroiddata MR submission materials.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.20` (`versionCode 30020`).

## 3.0.19 — 2026-09-03

- Release APK 改为仅包含 `arm64-v8a` 原生库，不再打包 `armeabi-v7a`、`x86` 和 `x86_64`。
- 启用 R8 代码压缩与 Android 资源裁剪；未签名 Release APK 从 133.66 MiB 降至 36.80 MiB，减少 72.5%。
- 更新中英文构建、发布和 F-Droid 说明，明确 ABI 支持范围、签名产物名称及验证步骤。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.19`（`versionCode 30019`）。

- Limited release APKs to `arm64-v8a`, removing packaged `armeabi-v7a`, `x86`, and `x86_64` native libraries.
- Enabled R8 code minification and Android resource shrinking; the unsigned release APK decreased from 133.66 MiB to 36.80 MiB, a 72.5% reduction.
- Updated the English and Chinese build, release, and F-Droid documentation with the supported ABI, signed/unsigned output names, and verification steps.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.19` (`versionCode 30019`).

## 3.0.18 — 2026-08-22

- 修复“扫一扫”启动即崩溃，增强 WebView 扫码路径容错与生命周期清理，避免 Android 首次打开扫描页时报错退出。
- 清理已废弃的原生扫码兼容样式，统一使用前端扫描与 F-Droid 兼容实现。
- 修复 Tor 尚未完成引导时被误报为可用并导致登录 `Failed to fetch`：现在等待引导达到 100% 后才启用 WebView 代理。
- WebTunnel bridge 强制补充 `utls=none`，并在 WebTunnel 重启前清理可安全重建的过期 Tor 目录共识缓存；真机验证已恢复 onion 登录与会话加载。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.18`（`versionCode 30018`）。

- Fixed a crash that occurred when opening the QR scan flow, with improved WebView scanner error handling and lifecycle cleanup to prevent immediate termination.
- Removed obsolete native-scanner compatibility styles and aligned on the pure frontend scanner path for F-Droid compliance.
- Fixed Tor being reported as ready before bootstrap completed, which caused login to fail with `Failed to fetch`; the WebView proxy is now enabled only after bootstrap reaches 100%.
- Enforced `utls=none` on WebTunnel bridges and clear only rebuildable stale Tor directory-consensus caches before WebTunnel restart; onion login and conversation loading were verified on a physical device.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.18` (`versionCode 30018`).

## 3.0.15 — 2026-08-21

- 修复私聊或群聊 Sender Key 解密后，收到的附件仍停留在文本外观密文状态的问题，恢复跨设备文件名显示和下载访问。
- 已登录账号启用文本外观加密时，Android App 启动后提示输入额外密码；取消或密码错误时继续只显示文本外观密文。
- 为全部 8 种界面语言补充启动解锁和密码错误提示。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.15`（`versionCode 30015`）。

- Fixed received attachments remaining as styled ciphertext after private-chat or group Sender Key decryption, restoring cross-device filenames and download access.
- Added a startup password prompt for signed-in accounts with text-appearance encryption enabled; cancelling or entering an incorrect password leaves only styled ciphertext visible.
- Added startup-unlock and incorrect-password text in all eight UI languages.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.15` (`versionCode 30015`).

---

## 3.0.13 — 2026-08-21

- 修复 Android 聊天中的文件消息点击下载按钮没有反应：鉴权下载完成后，附件会分块写入原生临时文件并打开系统分享/保存面板，不再依赖 WebView 对 `blob:` 下载的支持。
- 防止附件保存、文件上传和消息发送被快速重复触发，并在附件保存期间显示处理中状态。
- npm、Android 原生版本、F-Droid 元数据及个人信息页底部版本统一更新为 `3.0.13`（`versionCode 30013`）。

- Fixed file-message download buttons appearing unresponsive in Android chats. Authenticated attachments are now streamed into a native temporary file before opening the system share/save sheet, without relying on WebView `blob:` downloads.
- Prevented rapid duplicate attachment saves, file uploads, and message sends, and added an in-progress state while an attachment is being saved.
- Updated npm, Android native, F-Droid metadata, and Profile-footer versions to `3.0.13` (`versionCode 30013`).

---

## 3.0.12 — 2026-08-21

- 附件改为通过当前配置的 PaperPhone 服务在应用内鉴权下载，避免 Android 将 onion 文件链接交给系统浏览器。
- 下载后优先打开 Android 原生分享/保存面板，并保留浏览器下载回退。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.12`（`versionCode 30012`）。

- Attachments are now downloaded through the configured PaperPhone server with in-app authentication, preventing Android from handing onion file links to the system browser.
- Downloads prefer the Android share/save sheet and retain a browser-download fallback.
- Updated npm, Android native, and Profile-footer versions to `3.0.12` (`versionCode 30012`).

---

## 3.0.11 — 2026-08-20

- 为 F-Droid 上架补充中英文 Fastlane 手机截图和预填的 RFP 材料。
- 将 F-Droid 官网字段统一为 `https://paperphone.app`。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.11`（`versionCode 30011`）。

- Added English and Chinese Fastlane phone screenshots and a pre-filled RFP draft for the F-Droid submission.
- Standardized the F-Droid website field on `https://paperphone.app`.
- Updated npm, Android native, and Profile-footer versions to `3.0.11` (`versionCode 30011`).

---

## 3.0.10 — 2026-08-20

- 移除依赖 Google ML Kit/Play Services 的原生扫码插件，改用 WebView 摄像头与内置开源 `jsQR` 解码，满足 F-Droid 纯自由软件要求。
- 修正 F-Droid Node 22 构建环境、初始化目录和自动更新元数据，并为 Guardian Project 开源 Maven 仓库添加最小范围扫描例外。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.10`（`versionCode 30010`）。

- Removed the native scanner plugin that depends on Google ML Kit/Play Services and replaced it with WebView camera capture plus the bundled FOSS `jsQR` decoder for F-Droid compliance.
- Corrected the F-Droid Node 22 environment, initialization directory, and auto-update metadata, with a narrowly scoped scanner exception for Guardian Project's FOSS Maven repository.
- Updated npm, Android native, and Profile-footer versions to `3.0.10` (`versionCode 30010`).

---

## 3.0.9 — 2026-08-20

- 为 F-Droid 源码构建移除发布签名密码回退值和本机 JDK 绝对路径；无密钥环境现在会生成未签名 APK，交由 F-Droid 签名。
- 增加 F-Droid 构建元数据、中英文商店说明和发布检查清单。
- 移除 Google Fonts 运行时请求，改用现有系统字体回退。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.9`（`versionCode 30009`）。

- Prepared source builds for F-Droid by removing signing-password fallbacks and the machine-specific JDK path; environments without a key now produce an unsigned APK for F-Droid to sign.
- Added F-Droid build metadata, English and Chinese store listings, and a release checklist.
- Removed the runtime Google Fonts request in favor of the existing system-font fallback.
- Updated npm, Android native, and Profile-footer versions to `3.0.9` (`versionCode 30009`).

---

## 3.0.8 — 2026-08-18

- 修复已授予 PaperPhoneLite 摄像头权限后，扫码仍要求为 Google Play 服务单独授予摄像头权限的问题。
- 移除 Google Play 服务原生扫码界面及 `barcode_ui` 模块声明，统一使用应用自身权限控制的 CameraX 扫描。
- 补充 HTML 根层透明状态，避免 Capacitor WebView 背景遮挡位于其后的原生摄像头预览。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.8`（`versionCode 30008`）。

- Fixed scanning still requesting separate Google Play services camera access after PaperPhoneLite itself had already been granted camera permission.
- Removed the Google Play services scanner UI and `barcode_ui` module declaration; scanning now consistently uses app-permission-controlled CameraX.
- Made the HTML root transparent during scanning so the Capacitor WebView cannot cover the native camera preview behind it.
- Updated npm, Android native, and Profile-footer versions to `3.0.8` (`versionCode 30008`).

---

## 3.0.7 — 2026-08-18

- 修复“扫一扫”启动后只显示应用界面和扫描框、没有可见摄像头画面的问题。
- Android 优先使用 ML Kit 完整原生扫码界面直接调用摄像头；缺少 Google 扫码模块时回退到 CameraX 内嵌扫描。
- 回退模式会隐藏其余 WebView 界面并保持扫描页透明，同时完善取消、识别结果及扫描资源清理流程。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.7`（`versionCode 30007`）。

- Fixed QR scanning opening over the app UI without a visible camera preview.
- Android now prefers ML Kit's full native scanner UI to invoke the camera directly, with embedded CameraX scanning as a fallback when the Google scanner module is unavailable.
- The fallback hides the remaining WebView UI and keeps the scanner page transparent, with improved cancellation, result handling, and scanner cleanup.
- Updated npm, Android native, and Profile-footer versions to `3.0.7` (`versionCode 30007`).

---

## 3.0.6 — 2026-08-18

- 修复 Android 打开“扫一扫”时可能因 WebView 相机接口崩溃的问题，改用与 Capacitor 8 兼容的原生 ML Kit 二维码扫描。
- 增加相机权限、设备支持检查、扫码关闭及监听器清理；浏览器环境保留 Web 扫码回退，Android 最低 API 仍为 24。
- 更新隐私政策和使用条款，明确 iOS 不使用 APNs、当前不提供系统后台远程通知；Android 可选择通过 ntfy 接收后台通知。
- 明确 Android 与 iOS 均不集成 APNs、FCM、Firebase、OneSignal 或 Web Push，并修正通知数据处理与保留范围的表述。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.6`（`versionCode 30006`）。

- Fixed a crash that could occur when opening QR scanning on Android by replacing WebView camera capture with native ML Kit QR scanning compatible with Capacitor 8.
- Added camera-permission and device-support checks plus safe scanner/listener cleanup; browsers retain the web fallback, and Android minimum API remains 24.
- Updated the Privacy Policy and Terms of Use to state that iOS does not use APNs and currently has no system background remote notifications; Android can optionally use ntfy for background notifications.
- Clarified that neither Android nor iOS integrates APNs, FCM, Firebase, OneSignal, or Web Push, and corrected notification-data processing and retention wording.
- Updated npm, Android native, and Profile-footer versions to `3.0.6` (`versionCode 30006`).

---

## 3.0.5 — 2026-08-18

- 修复内嵌 Tor 已就绪后，登录和注册访问 `http://` v3 onion 服务仍显示 `Failed to fetch` 的问题。
- 允许运行于安全 Capacitor 源的 Android WebView 承载 HTTP onion 请求，并允许该请求进入内嵌 Tor SOCKS 代理；onion 服务的认证与链路加密仍由 Tor 提供。
- 生产环境继续只接受规范的 v3 `.onion` 服务地址，拒绝明网地址和清除或替换内嵌 Tor 代理。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.5`（`versionCode 30005`）。

- Fixed `Failed to fetch` during login and registration against `http://` v3 onion services after bundled Tor had become ready.
- Allowed the Android WebView running from the secure Capacitor origin to carry HTTP onion requests into the bundled Tor SOCKS proxy; Tor continues to provide onion-service authentication and link encryption.
- Production builds remain restricted to valid v3 `.onion` server addresses and still reject clearnet servers or attempts to clear or replace the bundled Tor proxy.
- Updated npm, Android native, and Profile-footer versions to `3.0.5` (`versionCode 30005`).

---

## 3.0.4 — 2026-08-18

- Tor 直连 20 秒内无法建立线路时，自动从 Tor Project 官方 circumvention settings 接口获取当前推荐的 WebTunnel bridge，并通过内嵌 IPtProxy/Lyrebird 重试启动。
- 缓存上次成功获取的 WebTunnel bridge，补充 45 秒启动超时、失败重试和登录页实时状态提示；登录与注册仍只在 Tor 和 WebView 代理就绪后开放。
- 使用上游 PaperPhoneLite 官方青绿色电话图标，重新生成 Android 启动器、自适应图标和启动画面资源，并将整体界面强调色调整为与图标一致的青绿色。
- 移除登录页“密钥只保存在本地、端到端加密、前向加密、抗量子加密”四个提示卡片。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.4`（`versionCode 30004`）。

- When direct Tor cannot establish a circuit within 20 seconds, the app now fetches a currently recommended WebTunnel bridge from Tor Project's official circumvention-settings endpoint and retries through bundled IPtProxy/Lyrebird.
- The last successfully fetched WebTunnel bridge is cached, with a 45-second startup timeout, retry handling, and live login-page status messages; login and registration remain gated until Tor and the WebView proxy are ready.
- Adopted the official teal PaperPhoneLite telephone icon from upstream, regenerated Android launcher, adaptive-icon, and splash resources, and aligned the interface accent palette with the icon.
- Removed the four login-page cards for local-only keys, end-to-end encryption, forward secrecy, and post-quantum encryption.
- Updated npm, Android native, and Profile-footer versions to `3.0.4` (`versionCode 30004`).

---

## 3.0.3 — 2026-08-18

- Android 登录页新增内嵌 Tor 启动按钮和实时状态显示。
- 登录和注册现在必须等待 Tor 建立线路且 WebView 代理成功切换到内嵌 Tor 后才能提交。
- Android 登录页移除容易误导的 `127.0.0.1:7890/10808` 手动代理选择；系统 VPN 可直接承载 Tor 的外连流量。
- Tor 不再随原生插件加载自动启动，并修复 Activity/WebView 重建后恢复 Tor 状态的流程。
- 为全部 8 种界面语言补充 Tor 启动、就绪和失败提示。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.3`（`versionCode 30003`）。

- Added an explicit bundled-Tor start button and live status display to the Android login page.
- Login and registration now remain disabled until Tor establishes a circuit and the WebView proxy is successfully routed through bundled Tor.
- Removed the misleading `127.0.0.1:7890/10808` manual proxy selector from Android login; a system VPN may carry Tor's outbound traffic transparently.
- Tor no longer starts automatically when the native plugin loads, and Tor state is restored after Activity/WebView recreation.
- Added Tor starting, ready, and failure messages in all eight UI languages.
- Updated npm, Android native, and Profile-footer versions to `3.0.3` (`versionCode 30003`).

---

## 3.0.2 — 2026-08-18

- Application ID、Gradle namespace、Capacitor appId、Java 包名、资源包名和自定义 scheme 统一更正为 `com.fm619.paperphonelite`。
- Android 应用显示名称统一为 `PaperPhoneLite`。
- 保留 ntfy 作为 Android 必需通知方案，继续支持主题获取、服务端注册及 ntfy App 订阅流程。
- 修正文档中的上游、功能范围、Tor、通知、本地存储、发行渠道及构建说明。
- npm、Android 原生版本及个人信息页底部版本统一更新为 `3.0.2`（`versionCode 30002`）。

- Corrected the Application ID, Gradle namespace, Capacitor appId, Java package, resource package, and custom scheme to `com.fm619.paperphonelite`.
- Standardized the Android display name as `PaperPhoneLite`.
- Retained ntfy as the required Android notification path, including topic retrieval, server registration, and ntfy-app subscription.
- Corrected documentation covering upstream ownership, feature scope, Tor, notifications, local storage, distribution, and builds.
- Updated npm, Android native, and Profile-footer versions to `3.0.2` (`versionCode 30002`).

---

## 3.0.1 — 2026-08-18

### Android 客户端

- 前端同步至上游 PaperPhoneLite 3.0 系列，应用内版本、npm 版本及 Android `versionName` 统一为 `3.0.1`，`versionCode` 为 `30001`。
- 内嵌 Guardian Project `tor-android 0.4.8.17.2`；APK 包含 `arm64-v8a`、`armeabi-v7a`、`x86` 与 `x86_64` 原生 Tor 库。
- Tor 建立线路后，将 Android WebView 代理设置为本机 `127.0.0.1:9050`。
- 生产地址限制为 v3 `.onion`；原生代理桥拒绝清除或替换内嵌 Tor 代理。
- 移除 Capacitor Push、FCM、Firebase、OneSignal、Web Push、Google Services 配置、依赖和 Android 通知权限。
- ntfy 作为 Android 必需通知方案保留：客户端取得主题、向服务端注册，并引导用户在 ntfy App 中订阅。
- Android 应用显示名称更正为 `PaperPhoneLite`，Application ID 更正为 `com.fm619.paperphonelite`。

### 文档更正

- 上游仓库统一更正为 `https://github.com/619dev/PaperPhoneLite`。
- 删除 Google Play 发布链接与说明；Android 正式版仅通过 `ppl-android` GitHub Releases 发布。
- 删除已不存在的 LiveKit、私聊/群聊通话、朋友圈、公开时间线和 Cloudflare R2 功能说明。
- 更正本地存储说明：当前同步后的 3.0 前端使用 IndexedDB/localStorage；没有启用旧版 Android Keystore 整体聊天缓存方案。
- 明确 ntfy 是 Android 保留的通知方案，并记录完整注册/订阅流程。
- 更新目录结构、构建、签名、Tor 边界和问题反馈链接。

### Android client

- Synchronized the frontend with the upstream PaperPhoneLite 3.0 series. The in-app, npm, and Android `versionName` values are `3.0.1`; `versionCode` is `30001`.
- Bundled Guardian Project `tor-android 0.4.8.17.2`, including native Tor libraries for `arm64-v8a`, `armeabi-v7a`, `x86`, and `x86_64`.
- Configures the Android WebView to use local SOCKS5 `127.0.0.1:9050` after Tor establishes a circuit.
- Restricts production server addresses to v3 `.onion` and rejects attempts to clear or replace the bundled Tor proxy.
- Removed Capacitor Push, FCM, Firebase, OneSignal, Web Push, Google Services configuration, dependencies, and Android notification permissions.
- Retained ntfy as the required Android notification path: the client obtains and registers a topic, then guides the user to subscribe in the ntfy app.
- Corrected the Android display name to `PaperPhoneLite` and the Application ID to `com.fm619.paperphonelite`.

### Documentation corrections

- Corrected every upstream reference to `https://github.com/619dev/PaperPhoneLite`.
- Removed Google Play links and distribution claims; official Android builds are distributed only through `ppl-android` GitHub Releases.
- Removed claims for deleted LiveKit, direct/group calls, Moments, public Timeline, and Cloudflare R2 features.
- Corrected local-storage documentation: the synchronized 3.0 frontend uses IndexedDB/localStorage and does not enable the former Android-Keystore whole-chat-cache design.
- Clarified that ntfy remains the Android notification solution and documented its registration/subscription flow.
- Updated the repository layout, build/signing instructions, Tor boundary, and issue links.
