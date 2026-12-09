<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>期末刷题 · 智能题库练习系统</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;background:#f4f5f9;color:#1f2430;-webkit-font-smoothing:antialiased;font-size:15px;}
.page{display:none;min-height:100vh;flex-direction:column}
.page.active{display:flex}
.topbar{display:flex;align-items:center;gap:12px;padding:14px 18px;background:#fff;border-bottom:1px solid #e6e8f0;position:sticky;top:0;z-index:20;}
.topbar h1{font-size:17px;font-weight:600;flex:1;letter-spacing:.5px}
main{flex:1;padding:18px;max-width:920px;width:100%;margin:0 auto}
.btn{border:1px solid #e6e8f0;background:#fff;color:#1f2430;padding:8px 14px;border-radius:10px;font-size:14px;cursor:pointer;transition:.15s;font-family:inherit;white-space:nowrap;}
.btn:hover{background:#f0f2f8}
.btn:disabled{opacity:.38;cursor:not-allowed}
.btn-primary{background:#4f6ef7;border-color:#4f6ef7;color:#fff}
.btn-primary:hover{background:#3d59d8}
.btn-ghost{border-color:transparent;color:#8a92a6}
.btn-ghost:hover{background:#f0f2f8;color:#1f2430}
.btn.danger{color:#ef4444}
.btn-ok{background:#22c55e;border-color:#22c55e;color:#fff}
.btn-ok:hover{background:#16a34a}
.btn-no{background:#ef4444;border-color:#ef4444;color:#fff}
.btn-no:hover{background:#dc2626}
.muted{color:#8a92a6;font-size:13px}

.notice-banner{background:#eef2ff;color:#4f6ef7;padding:10px 18px;font-size:13px;text-align:center;font-weight:500;border-bottom:1px solid #e0e7ff;display:none;}

.home-toolbar{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.search{flex:1;padding:10px 14px;border:1px solid #e6e8f0;border-radius:10px;font-size:14px;font-family:inherit;outline:none;background:#fff;transition:.15s;}
.search:focus{border-color:#4f6ef7;box-shadow:0 0 0 3px rgba(79,110,247,.12)}
.bank-card{background:#fff;border-radius:16px;padding:18px;margin-bottom:14px;box-shadow:0 2px 12px rgba(30,40,80,.06);transition:.2s;}
.bank-card:hover{box-shadow:0 6px 22px rgba(30,40,80,.1)}
.bank-name{font-size:16px;font-weight:600;margin-bottom:6px;word-break:break-all}
.bank-meta{font-size:13px;color:#8a92a6;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.tag-ai{background:#fef3c7;color:#b45309;padding:2px 8px;border-radius:6px;font-size:12px}
.bank-stats{display:flex;gap:8px;margin:16px 0}
.stat{flex:1;background:#f8f9fc;border-radius:10px;padding:10px 6px;text-align:center}
.stat b{display:block;font-size:17px;font-weight:700;color:#1f2430}
.stat span{font-size:12px;color:#8a92a6}
.bank-actions{display:flex;gap:8px;flex-wrap:wrap}
.bank-actions .btn{font-size:13px;padding:7px 12px}

.weak-tip{margin-top:12px;background:#fff7ed;border:1px solid #fed7aa;color:#c2410c;padding:9px 12px;border-radius:10px;font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.weak-tip .btn{padding:5px 10px;font-size:12.5px}
.empty{text-align:center;padding:70px 20px;color:#8a92a6;background:#fff;border-radius:16px;border:1px dashed #d8dcea;}
.empty .big{font-size:44px;margin-bottom:14px}
.empty p{margin-bottom:8px;line-height:1.7}

.sync-bar{display:flex;gap:10px;margin-bottom:16px;}
.sync-bar .btn{flex:1;background:#fff;border:1px solid #4f6ef7;color:#4f6ef7;padding:10px;font-weight:600;font-size:14px;}
.sync-bar .btn:hover{background:#f0f4ff;}

.card{background:#fff;border-radius:16px;padding:20px;margin-bottom:16px;box-shadow:0 2px 12px rgba(30,40,80,.06)}
.card h2{font-size:15px;font-weight:600;margin-bottom:10px;display:flex;align-items:center;gap:8px}
.card h2 .step{width:22px;height:22px;border-radius:50%;background:#4f6ef7;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex:none;}
.card p.desc{font-size:13.5px;color:#5a6478;line-height:1.8;margin-bottom:12px}
.prompt-box{background:#1e2233;color:#c8d0e8;padding:16px;border-radius:12px;font-size:12.5px;line-height:1.75;max-height:320px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,Menlo,Consolas,monospace;margin-bottom:12px;}
.import-textarea{width:100%;height:180px;padding:14px;border:1px solid #e6e8f0;border-radius:12px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;line-height:1.6;resize:vertical;outline:none;transition:.15s;}
.import-textarea:focus{border-color:#4f6ef7;box-shadow:0 0 0 3px rgba(79,110,247,.12)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px}
input[type=file]{font-size:13px;font-family:inherit}
input[type=file]::file-selector-button{border:1px solid #e6e8f0;background:#fff;padding:7px 12px;border-radius:10px;cursor:pointer;margin-right:10px;font-family:inherit;font-size:13px;}
.msg{margin-top:12px;font-size:13.5px;line-height:1.7;padding:10px 14px;border-radius:10px;display:none}
.msg.show{display:block}
.msg.ok{background:#f0fdf4;color:#15803d}
.msg.err{background:#fef2f2;color:#b91c1c}

.import-progress-wrap{height:6px;background:#eef0f6;border-radius:3px;overflow:hidden;margin-top:12px;display:none;}
.import-progress-wrap.show{display:block;}
#import-progress-bar{height:100%;background:linear-gradient(90deg,#4f6ef7,#7c92ff);width:0;transition:width .2s;}

.quiz-topbar{display:flex;align-items:center;gap:12px;padding:12px 18px;background:#fff;border-bottom:1px solid #e6e8f0;position:sticky;top:0;z-index:20;}
.icon-btn{width:34px;height:34px;border-radius:50%;border:none;background:#f0f2f8;color:#5a6478;font-size:16px;cursor:pointer;flex:none;display:flex;align-items:center;justify-content:center;}
.icon-btn:hover{background:#e4e7f2}
.quiz-progress-wrap{flex:1;min-width:0}
.quiz-progress-text{font-size:13px;color:#5a6478;font-weight:600}
.quiz-progress-text span{color:#4f6ef7}
.progress-bar{height:6px;background:#eef0f6;border-radius:3px;overflow:hidden;margin-top:6px}
#q-progress-fill,#r-progress-fill,#exam-progress{height:100%;background:linear-gradient(90deg,#4f6ef7,#7c92ff);width:0;transition:width .25s}
.quiz-timer{font-size:14px;font-weight:600;color:#5a6478;font-variant-numeric:tabular-nums;flex:none}
.exam-timer{font-size:16px;font-weight:700;color:#4f6ef7;font-variant-numeric:tabular-nums;flex:none;background:#eef2ff;padding:6px 12px;border-radius:9px;}
.exam-timer.warn{color:#fff;background:#ef4444;animation:blink 1s infinite}
@keyframes blink{50%{opacity:.6}}
.q-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 12px rgba(30,40,80,.06)}
.q-meta{display:flex;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap}
.badge{background:#eef2ff;color:#4f6ef7;padding:3px 10px;border-radius:7px;font-size:12px;font-weight:600}
.badge-gray{background:#f0f2f8;color:#6b7280}
.badge-ai{background:#fef3c7;color:#b45309}
.fav-btn{border:none;background:transparent;font-size:20px;cursor:pointer;color:#d8dcea;line-height:1;padding:2px 4px;transition:.15s;}
.fav-btn.active{color:#fbbf24}
.fav-btn:hover{transform:scale(1.15)}
.q-stem{font-size:16.5px;line-height:1.85;font-weight:500;white-space:pre-wrap;word-break:break-word;margin-bottom:20px}
.options{display:flex;flex-direction:column;gap:10px}
.option{display:flex;gap:12px;align-items:flex-start;padding:13px 15px;border:1.5px solid #e6e8f0;border-radius:12px;cursor:pointer;transition:.15s;background:#fff;}
.option:hover{border-color:#c3cdf5;background:#f8f9ff}
.option.selected{border-color:#4f6ef7;background:#eef2ff}
.option.correct{border-color:#22c55e;background:#f0fdf4}
.option.wrong{border-color:#ef4444;background:#fef2f2}
.opt-key{width:24px;height:24px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#f0f2f8;font-size:13px;font-weight:700;color:#5a6478;transition:.15s;}
.option.selected .opt-key{background:#4f6ef7;color:#fff}
.option.correct .opt-key{background:#22c55e;color:#fff}
.option.wrong .opt-key{background:#ef4444;color:#fff}
.opt-text{flex:1;line-height:1.7;word-break:break-word;padding-top:1px}
.fill-input{width:100%;min-height:110px;padding:14px;border:1.5px solid #e6e8f0;border-radius:12px;font-family:inherit;font-size:15px;line-height:1.7;resize:vertical;outline:none;transition:.15s;}
.fill-input:focus{border-color:#4f6ef7;box-shadow:0 0 0 3px rgba(79,110,247,.12)}
.explanation{margin-top:18px;padding:16px;border-radius:12px;background:#f8f9ff;border-left:3px solid #4f6ef7;font-size:14px;line-height:1.85;animation:fadeIn .25s;}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.explanation-title{font-weight:700;margin-bottom:10px;font-size:14.5px}
.explanation-title.correct{color:#15803d}
.explanation-title.wrong{color:#b91c1c}
.answer-line{white-space:pre-wrap;word-break:break-word;margin-bottom:6px}
.explain-line{color:#4b5563;white-space:pre-wrap;word-break:break-word}
.ai-note{margin-top:10px;font-size:12.5px;color:#b45309;background:#fffbeb;padding:8px 10px;border-radius:8px}
.self-grade{margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13.5px;color:#5a6478}
.error-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px dashed #dde3f5}
.error-row>span{font-size:12.5px;color:#8a92a6}
.chip{border:1px solid #e6e8f0;background:#fff;border-radius:20px;padding:5px 12px;font-size:12.5px;cursor:pointer;font-family:inherit;transition:.15s;color:#5a6478;}
.chip:hover{background:#f0f2f8}
.chip.active{background:#4f6ef7;border-color:#4f6ef7;color:#fff}
.quiz-footer{display:flex;gap:10px;padding:14px 18px;background:#fff;border-top:1px solid #e6e8f0;position:sticky;bottom:0;z-index:20;max-width:920px;width:100%;margin:0 auto;}
.quiz-footer .btn{flex:1;padding:12px;font-size:15px;font-weight:500}
.quiz-footer .btn-sheet{flex:0 0 76px;font-size:14px}

.result-card{background:#fff;border-radius:20px;padding:40px 24px;text-align:center;box-shadow:0 4px 24px rgba(30,40,80,.08);margin-top:20px;}
.result-emoji{font-size:52px;margin-bottom:12px}
.result-score{font-size:56px;font-weight:800;color:#4f6ef7;line-height:1;letter-spacing:-2px}
.result-score span{font-size:24px;font-weight:600;margin-left:4px}
.result-sub{color:#8a92a6;font-size:14px;margin-top:8px}
.result-stats{display:flex;gap:10px;margin:28px 0}
.result-stats>div{flex:1;background:#f8f9fc;border-radius:12px;padding:14px 8px}
.result-stats b{display:block;font-size:19px;font-weight:700}
.result-stats span{font-size:12px;color:#8a92a6}
.result-actions{display:flex;gap:12px}
.result-actions .btn{flex:1;padding:13px;font-size:15px}
.report-table{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:10px}
.report-table th,.report-table td{padding:9px 10px;text-align:left;border-bottom:1px solid #eef0f6}
.report-table th{color:#8a92a6;font-weight:600;font-size:12.5px}
.report-table td:last-child,.report-table th:last-child{text-align:right}
.report-table .good{color:#16a34a;font-weight:600}
.report-table .bad{color:#dc2626;font-weight:600}
.review-item{background:#fff;border-radius:12px;margin-bottom:10px;padding:0 16px;box-shadow:0 1px 6px rgba(30,40,80,.05);}
.review-item summary{padding:14px 0;cursor:pointer;font-size:14px;font-weight:500;list-style:none;display:flex;gap:8px;align-items:center}
.review-item summary::-webkit-details-marker{display:none}
.review-item[open] summary{border-bottom:1px solid #eef0f6;margin-bottom:12px}
.review-body{padding-bottom:16px;font-size:13.5px;line-height:1.85}
.review-body .stem{font-weight:500;margin-bottom:10px;white-space:pre-wrap}
.review-body .line{margin-bottom:6px;word-break:break-word}
.review-body .line b{color:#5a6478;font-weight:600}
.chapter-item{background:#fff;border-radius:14px;padding:16px;margin-bottom:12px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 10px rgba(30,40,80,.05);}
.chapter-item.locked{opacity:.62}
.chapter-info{flex:1;min-width:0}
.chapter-name{font-weight:600;font-size:15px;margin-bottom:6px;word-break:break-all}
.chapter-sub{font-size:12.5px;color:#8a92a6;line-height:1.6}
.chapter-bar{height:5px;background:#eef0f6;border-radius:3px;overflow:hidden;margin-top:8px}
.chapter-bar div{height:100%;background:#22c55e;width:0;transition:width .25s}
.chapter-state{font-size:12.5px;font-weight:600;flex:none;text-align:center;min-width:60px}

.modal-mask{position:fixed;inset:0;background:rgba(20,24,40,.5);z-index:300;display:none;align-items:flex-end;justify-content:center;}
.modal-mask.show{display:flex}
.modal-box{background:#fff;width:100%;max-width:560px;border-radius:20px 20px 0 0;max-height:88vh;display:flex;flex-direction:column;animation:slideUp .25s;}
@keyframes slideUp{from{transform:translateY(40px);opacity:.6}to{transform:none;opacity:1}}
@media(min-width:600px){.modal-mask{align-items:center;padding:20px}.modal-box{border-radius:20px}}
.modal-title{padding:18px 20px 12px;font-size:16px;font-weight:600}
.modal-body{padding:0 20px 8px;overflow:auto;flex:1}
.modal-footer{padding:14px 20px 20px;display:flex;gap:12px}
.modal-footer .btn{flex:1;padding:12px;font-size:15px}

.scope-switch{display:flex;gap:8px;background:#f0f2f8;padding:4px;border-radius:12px;margin-bottom:16px}
.scope-tab{flex:1;border:none;background:transparent;padding:9px;border-radius:9px;font-size:14px;cursor:pointer;font-family:inherit;color:#5a6478;font-weight:500;transition:.15s}
.scope-tab.active{background:#fff;color:#4f6ef7;box-shadow:0 1px 4px rgba(30,40,80,.1)}
.chapter-chips-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;}
.chapter-chips{display:flex;flex-wrap:wrap;gap:8px;max-height:240px;overflow:auto}
.chapter-chip{border:1px solid #e6e8f0;background:#fff;border-radius:20px;padding:7px 13px;font-size:13px;cursor:pointer;font-family:inherit;color:#5a6478;transition:.15s;}
.chapter-chip.on{background:#eef2ff;border-color:#4f6ef7;color:#4f6ef7;font-weight:600}
.chapter-chip small{opacity:.7;margin-left:4px}
.scope-label{display:block;font-size:13px;font-weight:600;color:#5a6478;margin:16px 0 8px}
.scope-range-row{display:flex;align-items:center;gap:14px}
.scope-range-row input[type=range]{flex:1;accent-color:#4f6ef7}
.num-input{width:90px;padding:9px 12px;border:1px solid #e6e8f0;border-radius:10px;font-size:14px;font-family:inherit;outline:none;background:#fff;}
.num-input:focus{border-color:#4f6ef7;box-shadow:0 0 0 3px rgba(79,110,247,.12)}

.sheet-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px;margin-top:12px}
.sheet-cell{position:relative;aspect-ratio:1;border-radius:10px;border:1.5px solid #e6e8f0;background:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;cursor:pointer;color:#5a6478;transition:.12s;font-family:inherit;padding:0;}
.sheet-cell:hover{border-color:#c3cdf5;background:#f8f9ff}
.sheet-cell.cur{border-color:#4f6ef7;box-shadow:0 0 0 2px rgba(79,110,247,.25)}
.sheet-cell.done{background:#eef2ff;border-color:#a5b4fc;color:#4f6ef7}
.sheet-cell.right{background:#dcfce7;border-color:#22c55e;color:#15803d}
.sheet-cell.wrong{background:#fee2e2;border-color:#ef4444;color:#b91c1c}
.sheet-cell.fav::after{content:'★';position:absolute;top:0;right:2px;font-size:9px;color:#fbbf24;line-height:1.2}
.sheet-legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:14px;font-size:12px;color:#8a92a6}
.sheet-legend .dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:middle}
.dot.cur{background:#fff;border:2px solid #4f6ef7}
.dot.done{background:#eef2ff;border:1px solid #a5b4fc}
.dot.right{background:#dcfce7;border:1px solid #22c55e}
.dot.wrong{background:#fee2e2;border:1px solid #ef4444}

.exam-overview{margin-top:18px;background:#fff;border-radius:16px;padding:18px;box-shadow:0 2px 12px rgba(30,40,80,.06)}
.exam-ov-head{display:flex;align-items:center;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:8px}
.exam-ov-item{border:1px solid #eef0f6;border-radius:12px;padding:13px 15px;margin-bottom:10px;cursor:pointer;transition:.15s;background:#fff;}
.exam-ov-item:hover{border-color:#c3cdf5;background:#f8f9ff}
.exam-ov-item .ov-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.ov-no{font-weight:700;color:#4f6ef7;font-size:13px}
.ov-status{font-size:12px;padding:2px 8px;border-radius:6px}
.ov-status.ok{background:#dcfce7;color:#15803d}
.ov-status.blank{background:#f0f2f8;color:#8a92a6}
.ov-stem{font-size:13.5px;line-height:1.7;color:#3b4252;white-space:pre-wrap;word-break:break-word}
.ov-ans{font-size:12.5px;color:#8a92a6;margin-top:6px;word-break:break-word}

.login-input{width:100%;padding:12px;border:1px solid #e6e8f0;border-radius:10px;margin-bottom:12px;font-size:14px;outline:none}
.login-input:focus{border-color:#4f6ef7;}
#toast{position:fixed;left:50%;bottom:80px;transform:translate(-50%,20px);background:rgba(30,34,51,.92);color:#fff;padding:11px 22px;border-radius:24px;font-size:14px;opacity:0;pointer-events:none;transition:.28s;z-index:999;white-space:nowrap;}
#toast.show{opacity:1;transform:translate(-50%,0)}

@media(max-width:520px){main{padding:14px}.bank-stats{gap:6px}.stat{padding:8px 4px}.stat b{font-size:15px}.q-stem{font-size:15.5px}.bank-actions .btn{font-size:12.5px;padding:6px 10px}.chapter-item{flex-wrap:wrap}.chapter-state{min-width:auto}}
</style>
</head>
<body>

<div id="notice-banner" class="notice-banner"></div>

<section id="page-home" class="page active">
  <header class="topbar">
    <h1>📚 期末刷题 <span id="role-badge" class="badge badge-gray" style="display:none;margin-left:8px">已登录</span></h1>
    <button class="btn" id="btn-gen-invite" onclick="generateInvite()" style="display:none;background:#fef3c7;color:#b45309;border-color:#fcd34d">生成邀请码</button>
    <div style="position:relative; display:inline-block;">
      <button class="btn" id="btn-auth" onclick="handleAuthClick()">登录 / 注册</button>
      <div id="auth-menu" style="display:none; position:absolute; right:0; top:110%; background:#fff; border:1px solid #e6e8f0; border-radius:10px; box-shadow:0 4px 12px rgba(0,0,0,.1); z-index:100; min-width:120px;">
        <div id="menu-change-pwd" style="padding:10px 16px; cursor:pointer; font-size:14px; border-bottom:1px solid #f0f2f8;" onclick="openPwdModal()">修改密码</div>
        <div id="menu-admin" style="padding:10px 16px; cursor:pointer; font-size:14px; color:#4f6ef7; border-bottom:1px solid #f0f2f8; display:none;" onclick="openAdminPanel()">管理员后台</div>
        <div style="padding:10px 16px; cursor:pointer; font-size:14px; color:#ef4444;" onclick="doLogout()">退出登录</div>
      </div>
    </div>
    <button class="btn btn-primary" id="btn-admin-import" onclick="goImport()">+ 导入题库</button>
  </header>
  <main>
    <div class="sync-bar" id="sync-bar" style="display:none;">
      <button class="btn" onclick="uploadProgress()">☁️ 同步进度</button>
      <button class="btn" onclick="downloadProgress()">📥 拉取进度</button>
    </div>
    <div class="home-toolbar">
      <input id="search-input" class="search" placeholder="搜索题库…" oninput="renderBankList()">
      <span id="bank-count" class="muted"></span>
    </div>
    <div id="bank-list"></div>
  </main>
</section>

<!-- 管理员后台 -->
<section id="page-admin" class="page">
  <header class="topbar">
    <button class="btn btn-ghost" onclick="goHome()">← 返回</button>
    <h1>管理员后台</h1>
  </header>
  <main>
    <div class="card">
      <h2>📢 全站公告设置</h2>
      <textarea id="admin-notice-input" class="import-textarea" style="height:80px;font-family:inherit;margin-bottom:10px;" placeholder="输入要发布的公告（留空则清除）"></textarea>
      <button class="btn btn-primary" onclick="saveNotice()">保存公告</button>
    </div>
    <div class="card">
      <h2>🔑 待发送验证码队列</h2>
      <table class="report-table" id="admin-verify-table">
        <thead><tr><th>邮箱</th><th>验证码</th><th>申请时间</th><th>操作</th></tr></thead>
        <tbody id="admin-verify-tbody">
          <tr><td colspan="4" class="muted" style="text-align:center">加载中...</td></tr>
        </tbody>
      </table>
    </div>
    <div class="card">
      <h2>👥 用户注册列表</h2>
      <table class="report-table" id="admin-user-table">
        <thead><tr><th>用户名</th><th>邮箱</th><th>状态</th></tr></thead>
        <tbody id="admin-user-tbody">
          <tr><td colspan="3" class="muted" style="text-align:center">加载中...</td></tr>
        </tbody>
      </table>
    </div>
  </main>
</section>

<section id="page-import" class="page">
  <header class="topbar">
    <button class="btn btn-ghost" onclick="goHome()">← 返回</button>
    <h1>导入题库</h1>
  </header>
  <main>
    <div class="card">
      <h2><span class="step">1</span>用 AI 把题库整理成统一格式</h2>
      <p class="desc">复制下面的提示词发给 AI，把你的题库内容发过去，AI 会输出统一格式的 JSON。</p>
      <pre id="ai-prompt" class="prompt-box"></pre>
      <button class="btn btn-primary" onclick="copyPrompt()">📋 复制提示词</button>
    </div>
    <div class="card">
      <h2><span class="step">2</span>导入 JSON 题库</h2>
      <p class="desc">把 AI 输出的 JSON 粘贴到下面，或直接选择 .json 文件。</p>
      <textarea id="import-text" class="import-textarea" placeholder='在此粘贴 JSON...'></textarea>
      <div class="row">
        <input type="file" id="file-input" accept=".json,.txt" onchange="readFile(event)">
        <button class="btn" onclick="loadSample()">加载示例题库</button>
        <button class="btn btn-primary" onclick="handleImport()">导入题库</button>
      </div>
      <div id="import-progress-wrap" class="import-progress-wrap">
        <div id="import-progress-bar"></div>
      </div>
      <div id="import-msg" class="msg"></div>
    </div>
  </main>
</section>

<section id="page-quiz" class="page">
  <header class="quiz-topbar">
    <button class="icon-btn" onclick="exitQuiz()" title="退出">✕</button>
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-text"><span id="q-index">1</span> / <span id="q-total">1</span></div>
      <div class="progress-bar"><div id="q-progress-fill"></div></div>
    </div>
    <div class="quiz-timer" id="q-timer">00:00</div>
  </header>
  <main id="quiz-main"></main>
  <footer class="quiz-footer">
    <button class="btn" id="btn-prev" onclick="prevQuestion()">上一题</button>
    <button class="btn btn-primary" id="btn-main" onclick="mainAction()">提交答案</button>
    <button class="btn btn-sheet" onclick="openSheet()">题号</button>
  </footer>
</section>

<section id="page-recall" class="page">
  <header class="quiz-topbar">
    <button class="icon-btn" onclick="exitRecall()" title="退出">✕</button>
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-text"><span id="r-index">1</span> / <span id="r-total">1</span></div>
      <div class="progress-bar"><div id="r-progress-fill"></div></div>
    </div>
    <button class="btn" id="btn-toggle-answer" onclick="toggleRecallAnswer()">隐藏答案</button>
  </header>
  <main id="recall-main"></main>
  <footer class="quiz-footer">
    <button class="btn" id="btn-r-prev" onclick="recallPrev()">上一题</button>
    <button class="btn btn-primary" id="btn-r-next" onclick="recallNext()">下一题 →</button>
    <button class="btn btn-sheet" onclick="openSheet()">题号</button>
  </footer>
</section>

<section id="page-exam" class="page">
  <header class="quiz-topbar">
    <button class="icon-btn" onclick="exitExam()" title="退出">✕</button>
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-text"><span id="exam-index">1</span> / <span id="exam-total">1</span></div>
      <div class="progress-bar"><div id="exam-progress"></div></div>
    </div>
    <div class="exam-timer" id="exam-timer">00:00</div>
    <button class="btn btn-primary" onclick="submitExam(false)" style="padding:8px 14px">交卷</button>
  </header>
  <main id="exam-main"></main>
  <footer class="quiz-footer">
    <button class="btn" id="exam-prev" onclick="examPrev()">上一题</button>
    <button class="btn" id="exam-next" onclick="examNext()">下一题 →</button>
    <button class="btn btn-sheet" onclick="openSheet()">题号</button>
  </footer>
</section>

<section id="page-exam-result" class="page">
  <header class="topbar"><h1>模拟考报告</h1></header>
  <main><div id="exam-result-content"></div></main>
</section>

<section id="page-chapters" class="page">
  <header class="topbar">
    <button class="btn btn-ghost" onclick="goHome()">← 返回</button>
    <h1 id="chapters-title">章节闯关</h1>
  </header>
  <main>
    <div style="margin-bottom:14px;text-align:right">
      <button class="btn btn-ghost" id="btn-force-unlock" onclick="toggleForceUnlock()"></button>
    </div>
    <p class="muted" style="margin-bottom:14px;line-height:1.7">按章节顺序通关，每章正确率达到 70% 即可解锁下一章。</p>
    <div id="chapters-list"></div>
  </main>
</section>

<section id="page-result" class="page">
  <header class="topbar"><h1>练习结果</h1></header>
  <main><div id="result-content"></div></main>
</section>

<!-- 模态框 -->
<div class="modal-mask" id="scope-modal">
  <div class="modal-box">
    <div class="modal-title" id="scope-title">选择练习范围</div>
    <div class="modal-body">
      <div class="scope-switch">
        <button class="scope-tab active" data-scope="all" onclick="setScopeMode('all')">全部题目</button>
        <button class="scope-tab" data-scope="chapter" onclick="setScopeMode('chapter')">按章节选择</button>
      </div>
      <div id="scope-chapter-wrap" style="display:none">
        <div class="chapter-chips-header">
          <span class="muted">点击选择章节</span>
          <button class="btn btn-ghost" onclick="toggleAllChapters()" style="padding:2px 8px;font-size:12px;color:#4f6ef7;">全选/取消全选</button>
        </div>
        <div class="chapter-chips" id="scope-chapters"></div>
        <p class="muted" id="scope-chapter-hint" style="margin-top:10px">默认无选择，可多选</p>
      </div>
      <div id="scope-exam-wrap" style="display:none">
        <label class="scope-label">组题数量</label>
        <div class="scope-range-row">
          <input type="range" id="scope-exam-range" min="1" max="100" value="30" oninput="onExamRangeInput(this.value)">
          <input type="number" id="scope-exam-num" min="1" max="100" value="30" class="num-input" oninput="onExamNumInput(this.value)">
        </div>
        <p class="muted" id="scope-exam-hint" style="margin-top:10px"></p>
      </div>
      <div id="scope-start-wrap">
        <label class="scope-label">起始题号（可选）</label>
        <input type="number" id="scope-start" min="1" value="1" class="num-input">
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn" onclick="closeScopeDialog()">取消</button>
      <button class="btn btn-primary" onclick="confirmScope()">开始</button>
    </div>
  </div>
</div>

<div class="modal-mask" id="sheet-modal">
  <div class="modal-box">
    <div class="modal-title">题目导航</div>
    <div class="modal-body">
      <p class="muted" id="sheet-hint"></p>
      <div class="sheet-grid" id="sheet-grid"></div>
      <div class="sheet-legend">
        <span><i class="dot cur"></i>当前</span>
        <span><i class="dot done"></i>已答</span>
        <span><i class="dot right"></i>正确</span>
        <span><i class="dot wrong"></i>错误</span>
      </div>
    </div>
    <div class="modal-footer"><button class="btn" onclick="closeSheet()">关闭</button></div>
  </div>
</div>

<!-- 登录/注册表单 -->
<div class="modal-mask" id="login-modal">
  <div class="modal-box">
    <div class="modal-title" style="text-align:center;padding-top:24px">
      <span id="tab-login" onclick="switchAuthTab('login')" style="cursor:pointer;color:#4f6ef7;margin-right:20px;border-bottom:2px solid #4f6ef7;padding-bottom:6px;">登录</span>
      <span id="tab-register" onclick="switchAuthTab('register')" style="cursor:pointer;color:#8a92a6;padding-bottom:6px;">注册</span>
    </div>
    <div class="modal-body" style="padding:20px 24px">
      <p class="muted" style="text-align:center;margin-bottom:16px">登录后题库将同步至云端，支持多设备共享。</p>
      <input type="text" id="login-user" class="login-input" placeholder="邮箱 / 账号">
      <input type="text" id="login-username" class="login-input" placeholder="您的用户名 (如: 张三)" style="display:none">
      <input type="password" id="login-pass" class="login-input" placeholder="密码">
      <p class="muted" style="font-size:12px;margin-top:-8px;margin-bottom:12px;color:#8a92a6;display:none" id="register-pwd-hint">* 密码需至少6位，且包含字母和数字</p>
      
      <!-- 验证码输入区 -->
      <div id="verify-code-wrap" style="display:none; display:flex; gap:10px; margin-bottom:12px;">
        <input type="text" id="login-verify-code" class="login-input" style="margin-bottom:0; flex:1;" placeholder="验证码">
        <button class="btn" id="btn-request-code" onclick="requestCode()" style="white-space:nowrap; padding:0 14px;">获取验证码</button>
      </div>
      
      <input type="password" id="login-pass-confirm" class="login-input" placeholder="确认密码" style="display:none">
      <div id="login-msg" style="color:#ef4444;font-size:13px;min-height:18px;margin-bottom:8px;text-align:center;"></div>
    </div>
    <div class="modal-footer">
      <button class="btn" onclick="closeLoginModal()">取消</button>
      <button class="btn btn-primary" id="btn-submit-auth" onclick="submitAuth()">立即登录</button>
    </div>
  </div>
</div>

<!-- 修改密码弹窗 -->
<div class="modal-mask" id="pwd-modal">
  <div class="modal-box">
    <div class="modal-title" style="text-align:center;padding-top:24px">修改密码</div>
    <div class="modal-body" style="padding:20px 24px">
      <input type="password" id="old-pass" class="login-input" placeholder="请输入旧密码">
      <input type="password" id="new-pass" class="login-input" placeholder="请输入新密码">
      <p class="muted" style="font-size:12px;margin-top:-8px;margin-bottom:12px;color:#8a92a6">* 密码需至少6位，且包含字母和数字</p>
      <input type="password" id="new-pass-confirm" class="login-input" placeholder="确认新密码">
      <div id="pwd-msg" style="color:#ef4444;font-size:13px;min-height:18px;margin-bottom:8px;text-align:center;"></div>
    </div>
    <div class="modal-footer">
      <button class="btn" onclick="closePwdModal()">取消</button>
      <button class="btn btn-primary" id="btn-submit-pwd" onclick="submitNewPassword()">确认修改</button>
    </div>
  </div>
</div>

<script>
const STORE_KEY = 'final_quiz_bank_v1';
const DAY = 86400000;
const TYPE_LABEL = { single:'单选题', multiple:'多选题', judge:'判断题', fill:'填空题', essay:'简答题' };
const ERROR_TYPES = ['概念不清','计算失误','审题偏差','记忆混淆'];
const ADMIN_EMAIL = 'caidebao2021@outlook.com';

// 完整版 AI Prompt
const AI_PROMPT = `你是一名专业的题库整理助手。我会把课程题库的原始内容（Word/PDF 复制的文字、图片识别文字、老师划的重点题等）发给你。请你把它们整理成下面规定的统一 JSON 格式。

【硬性要求】
1. 只输出一个合法的 JSON 对象，不要输出任何解释、开场白、总结。
2. 不要用 Markdown 代码块包裹（不要出现 \`\`\`json 和 \`\`\`）。
3. JSON 必须能被 JSON.parse 直接解析。

【输出结构】
{
  "name": "题库名称（课程名 + 范围，例如：高等数学（上）期末题库）",
  "subject": "课程名",
  "questions": [
    {
      "id": "q1",
      "type": "single",
      "stem": "题干内容，不要包含题号和选项",
      "options": [
        { "key": "A", "text": "选项内容" },
        { "key": "B", "text": "选项内容" }
      ],
      "answer": ["A"],
      "explanation": "解析，说明为什么选这个",
      "source": "original",
      "chapter": "所属章节（可留空）",
      "difficulty": 3
    }
  ]
}

【字段规则】
1. type 只能是以下五种之一：
   - "single"   单选题
   - "multiple" 多选题
   - "judge"    判断题
   - "fill"     填空题
   - "essay"    简答题 / 论述题 / 计算题
2. options 字段：
   - single / multiple 必须有选项，key 从 A 开始依次编号
   - judge 固定写成 [{"key":"A","text":"正确"},{"key":"B","text":"错误"}]
   - fill / essay 的 options 写成空数组 []
3. answer 一律是字符串数组：
   - 单选：["A"]
   - 多选：["A","C"]
   - 判断：["A"] 表示正确，["B"] 表示错误
   - 填空：按空的顺序给出，例如 ["2","π/2"]；只有一个空就是 ["xxx"]
   - 简答/计算：第一个元素放完整参考答案，如有多个要点可分条放进数组
4. source 字段（重要）：
   - 原题自带答案 → 填 "original"
   - 原题没有答案、答案残缺或明显错误 → 你必须根据学科知识补出正确答案和解析，填 "ai"
   - 凡是 source 为 "ai" 的题，explanation 里要写明你的推断依据
5. explanation：有原解析就精简保留；没有就自己写，控制在 80 字以内，说清考点。
6. stem：只保留题干本身，去掉"1."、"（1）"这类题号，不要把选项内容混进题干。
7. 数学公式使用 LaTeX 行内语法，例如 $\\int_0^1 x^2 dx$；不要输出图片、不要用特殊字符画公式。
8. 不要遗漏题目，不要合并题目，不要自己编造原题库里没有的题。
9. id 从 "q1" 开始顺序编号，保证唯一。
10. chapter 字段尽量填写，这样刷题系统才能生成章节闯关和按章节练习。

【处理流程】
第一步：通读我提供的全部内容，判断总题数和题型分布。
第二步：逐题转换。遇到没有答案的题，按第 4 条规则补全。
第三步：输出前自检：
  - JSON 是否合法（引号、逗号是否正确）
  - 每道题是否都有 stem 和 answer
  - 选择题的每个 answer 值是否都能在 options 的 key 中找到
  - judge 题的 answer 是否只有 "A" 或 "B"
第四步：只输出最终的 JSON。

现在开始，我会在下面发送题库内容。`;

let CURRENT_USER = { role: 'guest', name: '未登录', username: '' };
let AUTH_MODE = 'login';
let codeCountdownTimer = null;

async function initAuth() {
  try {
    fetch('/api/notice').then(r => r.json()).then(d => {
      if(d.ok && d.text) {
        const banner = document.getElementById('notice-banner');
        banner.textContent = '📢 ' + d.text;
        banner.style.display = 'block';
      }
    }).catch(()=>{});

    const res = await fetch('/api/me');
    if (res.ok) {
      const data = await res.json();
      CURRENT_USER = { role: data.email === ADMIN_EMAIL ? 'admin' : 'user', name: data.email, username: data.username };
    } else {
      CURRENT_USER = { role: 'guest', name: '未登录', username: '' };
    }
  } catch (e) {
    CURRENT_USER = { role: 'guest', name: '未登录', username: '' };
  }
  updateUIByRole();
  await loadDB();
}

function updateUIByRole() {
  const isGuest = CURRENT_USER.role === 'guest';
  const isAdmin = CURRENT_USER.role === 'admin';

  document.getElementById('role-badge').style.display = isGuest ? 'none' : 'inline-block';
  document.getElementById('role-badge').textContent = isGuest ? '' : (isAdmin ? '管理员' : CURRENT_USER.username);
  
  document.getElementById('btn-gen-invite').style.display = 'none'; // 废弃邀请码按钮
  
  document.getElementById('btn-auth').textContent = isGuest ? '登录 / 注册' : (isAdmin ? '管理员' : CURRENT_USER.username);
  document.getElementById('sync-bar').style.display = isGuest ? 'none' : 'flex';
  
  document.getElementById('menu-change-pwd').style.display = isGuest ? 'none' : 'block';
  document.getElementById('menu-admin').style.display = isAdmin ? 'block' : 'none';

  renderBankList();
}

function toggleAuthMenu() {
  const menu = document.getElementById('auth-menu');
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('click', (e) => {
  const menu = document.getElementById('auth-menu');
  const btn = document.getElementById('btn-auth');
  if (menu && !menu.contains(e.target) && !btn.contains(e.target)) menu.style.display = 'none';
});

document.getElementById('btn-auth').onclick = (e) => {
  e.stopPropagation();
  if (CURRENT_USER.role === 'guest') {
    document.getElementById('login-modal').classList.add('show');
    switchAuthTab('login');
  } else {
    toggleAuthMenu();
  }
};

function doLogout() {
  document.getElementById('auth-menu').style.display = 'none';
  document.cookie = "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  CURRENT_USER = { role: 'guest', name: '未登录', username: '' };
  DB = { banks: [] };
  updateUIByRole();
  loadDB(); 
  goHome();
  toast('已退出登录');
}

function closeLoginModal(){ 
  document.getElementById('login-modal').classList.remove('show'); 
  if(codeCountdownTimer) { clearInterval(codeCountdownTimer); codeCountdownTimer = null; }
}

function switchAuthTab(mode) {
  AUTH_MODE = mode;
  const isLogin = mode === 'login';
  document.getElementById('tab-login').style.color = isLogin ? '#4f6ef7' : '#8a92a6';
  document.getElementById('tab-login').style.borderBottom = isLogin ? '2px solid #4f6ef7' : 'none';
  document.getElementById('tab-register').style.color = !isLogin ? '#4f6ef7' : '#8a92a6';
  document.getElementById('tab-register').style.borderBottom = !isLogin ? '2px solid #4f6ef7' : 'none';
  
  document.getElementById('verify-code-wrap').style.display = isLogin ? 'none' : 'flex';
  document.getElementById('login-username').style.display = isLogin ? 'none' : 'block';
  document.getElementById('login-pass-confirm').style.display = isLogin ? 'none' : 'block';
  document.getElementById('register-pwd-hint').style.display = isLogin ? 'none' : 'block';
  document.getElementById('btn-submit-auth').textContent = isLogin ? '立即登录' : '立即注册';
  document.getElementById('login-msg').textContent = '';
}

// 获取验证码逻辑
async function requestCode() {
  const email = document.getElementById('login-user').value.trim();
  const msgEl = document.getElementById('login-msg');
  const btn = document.getElementById('btn-request-code');

  if (!email || !email.includes('@')) { msgEl.textContent = '请先输入有效的邮箱地址'; return; }

  btn.disabled = true; btn.textContent = '发送中...';
  try {
    const res = await fetch('/api/request-code', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      toast('验证码已发送至管理员，请稍后查收');
      // 冷却倒计时
      let sec = 360;
      btn.textContent = `${sec}s 后重试`;
      if(codeCountdownTimer) clearInterval(codeCountdownTimer);
      codeCountdownTimer = setInterval(() => {
        sec--;
        if (sec <= 0) {
          clearInterval(codeCountdownTimer); codeCountdownTimer = null;
          btn.disabled = false; btn.textContent = '获取验证码';
        } else {
          btn.textContent = `${sec}s 后重试`;
        }
      }, 1000);
    } else {
      msgEl.textContent = data.error || '申请失败';
      btn.disabled = false; btn.textContent = '获取验证码';
    }
  } catch (e) {
    msgEl.textContent = '网络错误';
    btn.disabled = false; btn.textContent = '获取验证码';
  }
}

async function submitAuth() {
  const email = document.getElementById('login-user').value.trim();
  const password = document.getElementById('login-pass').value.trim();
  const passwordConfirm = document.getElementById('login-pass-confirm').value.trim();
  const verifyCode = document.getElementById('login-verify-code').value.trim();
  const username = document.getElementById('login-username').value.trim();
  const msgEl = document.getElementById('login-msg');
  const btn = document.getElementById('btn-submit-auth');

  if (!email || !password) { msgEl.textContent = '请输入邮箱和密码'; return; }
  if (AUTH_MODE === 'register') {
    if (!username) { msgEl.textContent = '请输入用户名'; return; }
    if (!verifyCode) { msgEl.textContent = '请填写验证码'; return; }
    if (password !== passwordConfirm) { msgEl.textContent = '两次输入的密码不一致'; return; }
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(password)) {
      msgEl.textContent = '密码至少6位，且必须包含字母和数字'; return;
    }
  }

  btn.disabled = true; btn.textContent = '处理中...'; msgEl.style.color = '#4f6ef7'; msgEl.textContent = '';

  const url = AUTH_MODE === 'login' ? '/api/login' : '/api/register';
  const bodyData = AUTH_MODE === 'login' ? { email, password } : { email, password, verifyCode, username };

  try {
    const res = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bodyData)
    });
    const data = await res.json();

    if (res.ok && data.ok) {
      closeLoginModal();
      toast(AUTH_MODE === 'login' ? '登录成功！' : '注册成功，已自动登录！');
      await initAuth(); 
      goHome();
    } else {
      msgEl.style.color = '#ef4444';
      msgEl.textContent = data.error || '操作失败';
    }
  } catch (e) {
    msgEl.style.color = '#ef4444';
    msgEl.textContent = '网络请求失败，请重试';
  } finally {
    btn.disabled = false; btn.textContent = AUTH_MODE === 'login' ? '立即登录' : '立即注册';
  }
}

/* ================== 公告和后台 ================== */
async function openAdminPanel() {
  document.getElementById('auth-menu').style.display = 'none';
  showPage('page-admin');
  const tbodyUser = document.getElementById('admin-user-tbody');
  const tbodyVerify = document.getElementById('admin-verify-tbody');
  tbodyUser.innerHTML = '<tr><td colspan="3" class="muted" style="text-align:center">加载中...</td></tr>';
  tbodyVerify.innerHTML = '<tr><td colspan="4" class="muted" style="text-align:center">加载中...</td></tr>';
  
  fetch('/api/notice').then(r=>r.json()).then(d=>{ if(d.ok) document.getElementById('admin-notice-input').value = d.text || ''; });

  try {
    const res = await fetch('/api/admin-users');
    const data = await res.json();
    if (res.ok && data.ok) {
      // 渲染用户
      if (data.users.length === 0) tbodyUser.innerHTML = '<tr><td colspan="3" class="muted" style="text-align:center">暂无注册用户</td></tr>';
      else tbodyUser.innerHTML = data.users.map(u => `<tr><td>${esc(u.username || '未命名')}</td><td>${esc(u.email)}</td><td style="color:#16a34a">已注册</td></tr>`).join('');

      // 渲染验证码队列
      if (!data.verifyQueue || data.verifyQueue.length === 0) {
        tbodyVerify.innerHTML = '<tr><td colspan="4" class="muted" style="text-align:center">暂无待发送验证码</td></tr>';
      } else {
        tbodyVerify.innerHTML = data.verifyQueue.map(q => {
          const t = new Date(q.time);
          const timeStr = `${t.getMonth()+1}-${t.getDate()} ${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`;
          return `<tr>
            <td>${esc(q.email)}</td>
            <td style="font-weight:700; color:#4f6ef7; font-size:16px;">${q.code}</td>
            <td class="muted">${timeStr}</td>
            <td><button class="btn btn-ghost" onclick="copyText('${q.code}')">复制</button></td>
          </tr>`;
        }).join('');
      }
    } else {
      tbodyUser.innerHTML = `<tr><td colspan="3" class="muted" style="text-align:center;color:#ef4444">拉取失败：${data.error || '未知错误'}</td></tr>`;
      tbodyVerify.innerHTML = `<tr><td colspan="4" class="muted" style="text-align:center;color:#ef4444">拉取失败</td></tr>`;
    }
  } catch (e) {
    tbodyUser.innerHTML = '<tr><td colspan="3" class="muted" style="text-align:center;color:#ef4444">网络错误</td></tr>';
    tbodyVerify.innerHTML = '<tr><td colspan="4" class="muted" style="text-align:center;color:#ef4444">网络错误</td></tr>';
  }
}

function copyText(text) {
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>toast('已复制')).catch(()=>fallbackCopy(text));
  }else fallbackCopy(text);
}

async function saveNotice() {
  const text = document.getElementById('admin-notice-input').value.trim();
  try {
    await fetch('/api/notice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    toast('公告已保存');
    if(text) {
      const banner = document.getElementById('notice-banner');
      banner.textContent = '📢 ' + text; banner.style.display = 'block';
    } else {
      document.getElementById('notice-banner').style.display = 'none';
    }
  } catch (e) { toast('保存失败'); }
}

/* ================== 进度同步 ================== */
async function uploadProgress() {
  const progObj = {};
  DB.banks.forEach(b => { progObj[b.id] = b.progress; });
  try {
    const res = await fetch('/api/sync-progress', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ progress: progObj })
    });
    if(res.ok) toast('进度已成功上传至云端');
  } catch(e) { toast('上传失败，请检查网络'); }
}

async function downloadProgress() {
  try {
    const res = await fetch('/api/sync-progress');
    const data = await res.json();
    if (data.ok && data.progress) {
      let count = 0;
      DB.banks.forEach(b => {
        if (data.progress[b.id]) {
          b.progress = Object.assign({}, b.progress, data.progress[b.id]);
          count++;
        }
      });
      saveLocalData();
      renderBankList();
      toast(`已成功合并 ${count} 套题库的进度`);
    }
  } catch(e) { toast('拉取失败，请检查网络'); }
}

/* ================== 修改密码 ================== */
function openPwdModal() {
  document.getElementById('auth-menu').style.display = 'none';
  document.getElementById('pwd-modal').classList.add('show');
  document.getElementById('old-pass').value = '';
  document.getElementById('new-pass').value = '';
  document.getElementById('new-pass-confirm').value = '';
  document.getElementById('pwd-msg').textContent = '';
}
function closePwdModal() { document.getElementById('pwd-modal').classList.remove('show'); }
async function submitNewPassword() {
  const oldPass = document.getElementById('old-pass').value.trim();
  const newPass = document.getElementById('new-pass').value.trim();
  const confirm = document.getElementById('new-pass-confirm').value.trim();
  const msg = document.getElementById('pwd-msg');
  const btn = document.getElementById('btn-submit-pwd');

  if (!oldPass || !newPass) { msg.textContent = '请填写完整'; return; }
  if (newPass !== confirm) { msg.textContent = '两次新密码输入不一致'; return; }
  if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(newPass)) { msg.textContent = '新密码至少6位，且包含字母和数字'; return; }

  btn.disabled = true; msg.style.color = '#4f6ef7'; msg.textContent = '正在提交...';
  try {
    const res = await fetch('/api/update-password', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      toast('密码修改成功，请重新登录');
      closePwdModal(); doLogout();
    } else {
      msg.style.color = '#ef4444'; msg.textContent = data.error || '修改失败';
    }
  } catch (e) { msg.style.color = '#ef4444'; msg.textContent = '网络错误'; } finally { btn.disabled = false; }
}

/* ================== 数据层与基础业务 ================== */
let DB = { banks: [] };
async function loadDB(){
  if (CURRENT_USER.role === 'guest') {
    try{
      const raw = localStorage.getItem(STORE_KEY);
      if(raw){ const d = JSON.parse(raw); if(d && Array.isArray(d.banks)) DB = d; }
    }catch(e){}
  } else {
    try {
      const res = await fetch('/api/banks');
      if (res.ok) {
        const data = await res.json();
        DB = { banks: data.banks || [] };
        const localProg = localStorage.getItem(`progress_${CURRENT_USER.name}`);
        if (localProg) {
          const progObj = JSON.parse(localProg);
          DB.banks.forEach(b => { if (progObj[b.id]) b.progress = progObj[b.id]; });
        }
      } else if (res.status === 401) { doLogout(); }
    } catch (e) { toast('加载云端题库失败'); }
  }
  renderBankList();
}

async function addBankToCloud(bank) {
  const res = await fetch('/api/banks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bank) });
  if (!res.ok) throw new Error('云端保存失败');
}
async function deleteBankFromCloud(id) {
  const res = await fetch(`/api/banks?id=${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('云端删除失败');
}

function saveLocalData(){
  if (CURRENT_USER.role === 'guest') {
    try{ localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch(e){ alert('保存失败'); }
  } else {
    const progObj = {};
    DB.banks.forEach(b => { progObj[b.id] = b.progress; });
    try{ localStorage.setItem(`progress_${CURRENT_USER.name}`, JSON.stringify(progObj)); } catch(e){}
  }
}

function uid(){ return Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function jsStr(s){ return encodeURIComponent(String(s == null ? '' : s)).replace(/'/g, '%27'); }
let toastTimer;
function toast(msg){
  let el = document.getElementById('toast');
  if(!el){ el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove('show'), 1900);
}
function fmtTime(sec){
  const m = Math.floor(sec/60), s = sec%60; return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}
function shuffle(a){for(let i = a.length - 1; i > 0; i--){const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]];}return a;}
function startOfToday(){const d = new Date();d.setHours(0,0,0,0);return d.getTime();}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.id===id));window.scrollTo(0,0);}
function goHome(){ if(S.timerId){ clearInterval(S.timerId); S.timerId = null; } renderBankList(); showPage('page-home'); }
function goImport(){ 
  if(CURRENT_USER.role === 'guest' && DB.banks.length >= 1){ requireAuth('导入更多题库'); return; }
  showPage('page-import'); document.getElementById('ai-prompt').textContent = AI_PROMPT;
}
function anyModalOpen(){ return !!document.querySelector('.modal-mask.show'); }

function updateSchedule(p, ok){
  if(ok){
    p.ease = Math.min(2.5, (p.ease || 2.5) + 0.1);
    if(!p.interval || p.interval <= 1) p.interval = (p.interval === 1) ? 3 : 1;
    else p.interval = Math.min(180, Math.round(p.interval * p.ease));
  }else{
    p.ease = Math.max(1.3, (p.ease || 2.5) - 0.2); p.interval = 1;
  }
  p.nextReview = startOfToday() + p.interval * DAY; p.mastered = p.interval >= 60;
}
function isDue(p){ return !!(p && !p.mastered && p.nextReview && p.nextReview <= Date.now()); }

/* 题库解析 */
function normalizeOptions(opts){
  if(!opts) return [];
  if(Array.isArray(opts)){
    const out = [];
    opts.forEach((o, i) => {
      const fallbackKey = String.fromCharCode(65 + i);
      if(typeof o === 'string'){
        const m = o.match(/^\s*([A-Za-z])\s*[.、．:：)）]\s*(.+)$/);
        if(m) out.push({ key: m[1].toUpperCase(), text: m[2].trim() });
        else out.push({ key: fallbackKey, text: o.trim() });
      }else if(o && typeof o === 'object'){
        const key = o.key || o.label || o.option || o.value || fallbackKey;
        const text = o.text ?? o.content ?? o.title ?? o.value ?? '';
        out.push({ key: String(key).trim().toUpperCase(), text: String(text).trim() });
      }
    });
    return out.filter(o=>o.text);
  }
  if(typeof opts === 'object'){ return Object.entries(opts).map(([k,v])=>({ key:String(k).toUpperCase(), text:String(v).trim() })); }
  return [];
}
function normalizeAnswer(ans){
  if(ans === null || ans === undefined) return [];
  if(Array.isArray(ans)) return ans.map(a=>String(a).trim()).filter(x=>x !== '');
  return [String(ans).trim()].filter(x=>x !== '');
}
function normJudge(a){
  const s = String(a).trim();
  if(/^(正确|对|是|√|T|TRUE|YES|A|1)$/i.test(s)) return 'A';
  if(/^(错误|错|否|×|X|F|FALSE|NO|B|0)$/i.test(s)) return 'B';
  return null;
}
function normalizeQuestion(q, idx){
  if(!q || typeof q !== 'object') return null;
  const stem = String(q.stem || q.question || q.title || q.content || q.body || '').trim();
  if(!stem) return null;
  let type = String(q.type || q.questionType || '').toLowerCase().trim();
  const typeMap = {'单选':'single','单选题':'single','single_choice':'single','singlechoice':'single','choice':'single','多选':'multiple','多选题':'multiple','multiple_choice':'multiple','multiplechoice':'multiple','判断':'judge','判断题':'judge','truefalse':'judge','true_false':'judge','bool':'judge','填空':'fill','填空题':'fill','blank':'fill','fill_blank':'fill','简答':'essay','简答题':'essay','论述':'essay','论述题':'essay','计算':'essay','计算题':'essay','问答':'essay','essay':'essay'};
  type = typeMap[type] || type;
  let options = normalizeOptions(q.options || q.choices || q.option || q.items);
  let answer = normalizeAnswer(q.answer ?? q.correct ?? q.answers ?? q.key ?? q.rightAnswer);
  if(!['single','multiple','judge','fill','essay'].includes(type)){
    if(options.length >= 2) type = 'single';
    else if(answer.length && /^(正确|错误|对|错|√|×|T|F)$/i.test(answer[0])) type = 'judge';
    else type = 'fill';
  }
  if(type === 'judge'){
    if(options.length !== 2) options = [{key:'A', text:'正确'}, {key:'B', text:'错误'}];
    answer = answer.map(a => normJudge(a) || String(a).trim().toUpperCase()).filter(Boolean);
    if(answer.length === 0) answer = ['A'];
  }else if(type === 'single' || type === 'multiple'){
    if(answer.length === 1 && /^[A-Za-z]{2,}$/.test(answer[0]) && type === 'multiple'){ answer = answer[0].toUpperCase().split(''); }
    const validKeys = options.map(o=>o.key);
    answer = answer.map(a=>{
      const s = String(a).trim();
      const m = s.match(/^([A-Za-z])/);
      if(m && validKeys.includes(m[1].toUpperCase())) return m[1].toUpperCase();
      const byText = options.find(o=>o.text.trim() === s);
      if(byText) return byText.key;
      return s.toUpperCase();
    });
    const filtered = answer.filter(k=>validKeys.includes(k));
    if(filtered.length) answer = filtered;
    if(type === 'single' && answer.length > 1) answer = [answer[0]];
  }
  return { id: String(q.id || ('q' + (idx + 1))), type, stem, options, answer, explanation: String(q.explanation || q.analysis || q.analyse || q.解析 || q.comment || '').trim(), source: (String(q.source || '').toLowerCase() === 'ai') ? 'ai' : 'original', chapter: String(q.chapter || q.section || q.unit || '').trim(), difficulty: Number(q.difficulty) || 0 };
}
function normalizeBank(raw, index){
  if(!raw || typeof raw !== 'object') throw new Error('第 ' + (index+1) + ' 项不是有效的题库对象');
  const name = String(raw.name || raw.title || raw.subject || ('题库' + (index+1))).trim();
  const subject = String(raw.subject || raw.course || '').trim();
  let qs = raw.questions || raw.items || raw.list || raw.data || raw.problems;
  if(!Array.isArray(qs)) throw new Error('题库「' + name + '」缺少 questions 数组');
  const questions = [];
  qs.forEach((q, i) => { const nq = normalizeQuestion(q, i); if(nq) questions.push(nq); });
  if(questions.length === 0) throw new Error('题库「' + name + '」中没有解析出有效题目');
  const seen = new Set();
  questions.forEach(q => { let id = q.id, n = 1; while(seen.has(id)) id = q.id + '_' + (n++); seen.add(id); q.id = id; });
  return { id: uid(), name: name.slice(0, 60), subject: subject.slice(0, 30), createdAt: Date.now(), questions, progress: {} };
}

function getProg(bank, qid){
  if(!bank.progress) bank.progress = {};
  const p = bank.progress[qid];
  if(!p){ bank.progress[qid] = { right:0, wrong:0, last:null, fav:false, ease:2.5, interval:0, nextReview:null, mastered:false, errorType:null }; return bank.progress[qid]; }
  if(p.ease === undefined) p.ease = 2.5; if(p.interval === undefined) p.interval = 0; if(p.nextReview === undefined) p.nextReview = null; if(p.mastered === undefined) p.mastered = false; if(p.errorType === undefined) p.errorType = null;
  return p;
}
function peekProg(bank, qid){ return (bank.progress && bank.progress[qid]) || null; }

function buildReviewList(bank){
  const out = [];
  bank.questions.forEach((q, i) => { const p = peekProg(bank, q.id); if(isDue(p)) out.push(i); });
  return out;
}
function chapterStats(bank){
  const map = new Map();
  bank.questions.forEach(q => {
    const ch = q.chapter || '未分类';
    if(!map.has(ch)) map.set(ch, { name: ch, total: 0, answered: 0, right: 0, wrong: 0 });
    const s = map.get(ch); s.total++;
    const p = peekProg(bank, q.id);
    if(p && p.last){ s.answered++; if(p.last === 'right') s.right++; else s.wrong++; }
  });
  return [...map.values()];
}
function weakestChapter(bank){
  let worst = null;
  chapterStats(bank).forEach(s => { if(s.wrong >= 3 && (!worst || s.wrong > worst.wrong)) worst = s; });
  return worst;
}

function renderBankList(){
  const box = document.getElementById('bank-list');
  const kw = (document.getElementById('search-input').value || '').trim().toLowerCase();
  document.getElementById('bank-count').textContent = DB.banks.length ? ('共 ' + DB.banks.length + ' 套') : '';

  if(DB.banks.length === 0){
    box.innerHTML = `<div class="empty">
      <div class="big">📖</div>
      <p><b>还没有题库</b></p>
      <p>${CURRENT_USER.role === 'guest' ? '您未登录，可先导入一套题库体验顺序练习，或登录解锁全部功能。' : '点击右上角「+ 导入题库」开始。'}</p>
      <p style="margin-top:16px"><button class="btn btn-primary" onclick="goImport()">去导入题库</button></p>
    </div>`;
    return;
  }

  const list = DB.banks.filter(b => !kw || b.name.toLowerCase().includes(kw) || (b.subject||'').toLowerCase().includes(kw));
  if(list.length === 0){ box.innerHTML = `<div class="empty"><div class="big">🔍</div><p>没有找到匹配的题库</p></div>`; return; }

  box.innerHTML = list.map(bank => {
    const total = bank.questions.length;
    const aiCount = bank.questions.filter(q=>q.source === 'ai').length;
    let done = 0, right = 0, wrong = 0, fav = 0, mastered = 0, due = 0;
    bank.questions.forEach(q => {
      const p = peekProg(bank, q.id); if(!p) return;
      if(p.fav) fav++; if(p.mastered) mastered++; if(isDue(p)) due++;
      if(p.last){ done++; if(p.last === 'right') right++; else wrong++; }
    });
    const acc = done ? Math.round(right / done * 100) : 0;
    const worst = weakestChapter(bank);
    const bid = bank.id;
    const isGuest = CURRENT_USER.role === 'guest';
    const isDemo = bank.name.includes('示例') || bank.name.includes('计算机网络');

    return `<div class="bank-card">
      <div class="bank-name">${esc(bank.name)}</div>
      <div class="bank-meta">
        ${bank.subject ? `<span>${esc(bank.subject)}</span>` : ''}
        <span>${total} 题</span>
        ${done ? `<span>正确率 ${acc}%</span>` : ''}
        ${aiCount ? `<span class="tag-ai">AI 答案 ${aiCount} 题</span>` : ''}
      </div>
      <div class="bank-stats">
        <div class="stat"><b>${done}</b><span>已练</span></div>
        <div class="stat"><b>${wrong}</b><span>错题</span></div>
        <div class="stat"><b>${mastered}</b><span>已掌握</span></div>
        <div class="stat"><b>${due}</b><span>待复习</span></div>
      </div>
      ${worst && !isGuest ? `<div class="weak-tip">
        ⚠️ 「${esc(worst.name)}」错题 ${worst.wrong} 道，建议加练
        <button class="btn" onclick="startChapterQuiz('${bid}', decodeURIComponent('${jsStr(worst.name)}'))">去加练</button>
      </div>` : ''}
      <div class="bank-actions" style="margin-top:14px">
        <button class="btn btn-primary" onclick="openScopeDialog({type:'quiz',mode:'seq',bankId:'${bid}'})">开始练习</button>
        <button class="btn" onclick="if(requireAuth('随机练习', ${isDemo})) openScopeDialog({type:'quiz',mode:'random',bankId:'${bid}'})">随机练习</button>
        <button class="btn" onclick="if(requireAuth('背题模式', ${isDemo})) openScopeDialog({type:'recall',bankId:'${bid}'})">背题模式</button>
        <button class="btn" onclick="if(requireAuth('模拟考', ${isDemo})) openScopeDialog({type:'exam',bankId:'${bid}'})">模拟考</button>
        <button class="btn" onclick="if(requireAuth('章节闯关', ${isDemo})) openChapters('${bid}')">章节闯关</button>
        <button class="btn" ${due ? '' : 'disabled'} onclick="if(requireAuth('今日复习', ${isDemo})) startQuiz('${bid}','review')">今日复习${due ? ' ('+due+')' : ''}</button>
        <button class="btn" ${wrong ? '' : 'disabled'} onclick="if(requireAuth('错题重做', ${isDemo})) startQuiz('${bid}','wrong')">错题重做${wrong ? ' ('+wrong+')' : ''}</button>
        <button class="btn" ${fav ? '' : 'disabled'} onclick="if(requireAuth('收藏', ${isDemo})) startQuiz('${bid}','fav')">收藏${fav ? ' ('+fav+')' : ''}</button>
        <button class="btn" onclick="exportWrongQuestions('${bid}')" ${wrong ? '' : 'disabled'}>导出错题</button>
        <button class="btn btn-ghost" onclick="exportBank('${bid}')">导出题库</button>
        <button class="btn btn-ghost danger" onclick="deleteBank('${bid}')">删除</button>
      </div>
      ${isGuest && !isDemo ? `<p style="font-size:12px;color:#8a92a6;margin-top:12px;text-align:right">未登录仅开放顺序练习</p>` : ''}
    </div>`;
  }).join('');
}

async function deleteBank(id){
  const b = DB.banks.find(x=>x.id === id);
  if(!b) return;
  if(!confirm('确定删除题库「' + b.name + '」吗？\n练习记录会一起删除，无法恢复。')) return;
  if (CURRENT_USER.role !== 'guest') {
    try { await deleteBankFromCloud(id); } catch (e) { toast('删除失败，请检查网络'); return; }
  }
  DB.banks = DB.banks.filter(x=>x.id !== id);
  if (CURRENT_USER.role === 'guest') saveLocalData();
  renderBankList(); toast('已删除');
}

function exportBank(id){
  const b = DB.banks.find(x=>x.id === id);
  if(!b) return;
  const data = { name: b.name, subject: b.subject, questions: b.questions.map(q => ({ id: q.id, type: q.type, stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation, source: q.source, chapter: q.chapter, difficulty: q.difficulty })) };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json;charset=utf-8'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = b.name.replace(/[\\/:*?"<>|]/g, '_') + '.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000); toast('已导出 JSON');
}

function exportWrongQuestions(bankId) {
  const bank = DB.banks.find(b => b.id === bankId);
  if (!bank) return;
  const wrongQs = bank.questions.filter(q => { const p = peekProg(bank, q.id); return p && p.last === 'wrong'; });
  if (wrongQs.length === 0) { toast('当前题库没有错题'); return; }
  let content = `# ${bank.name} - 错题集\n\n`;
  wrongQs.forEach((q, idx) => {
    content += `## 第 ${idx + 1} 题 (${TYPE_LABEL[q.type] || '题目'})\n${q.stem}\n\n`;
    if (q.options && q.options.length) q.options.forEach(o => content += `- ${o.key}. ${o.text}\n`);
    content += `\n**正确答案**：${answerDisplay(q)}\n`;
    if (q.explanation) content += `**解析**：${q.explanation}\n`;
    content += `\n---\n\n`;
  });
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${bank.name}-错题本.md`; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast('错题本已导出');
}

function copyPrompt(){
  const text = document.getElementById('ai-prompt').textContent;
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(()=>toast('提示词已复制')).catch(()=>fallbackCopy(text)); }
  else fallbackCopy(text);
}
function fallbackCopy(text){
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); toast('提示词已复制'); } catch(e){ toast('复制失败，请手动选中复制'); }
  document.body.removeChild(ta);
}
function setMsg(el, text, type){ el.textContent = text; el.className = 'msg show ' + (type || ''); }
function readFile(e){
  const f = e.target.files[0]; if(!f) return;
  const reader = new FileReader();
  reader.onload = () => { document.getElementById('import-text').value = reader.result; toast('已读取文件：' + f.name); };
  reader.readAsText(f, 'utf-8');
}

async function handleImport(){
  const msgEl = document.getElementById('import-msg');
  const progWrap = document.getElementById('import-progress-wrap');
  const progBar = document.getElementById('import-progress-bar');

  if(CURRENT_USER.role === 'guest' && DB.banks.length >= 1){ requireAuth('导入更多题库'); return; }
  const text = document.getElementById('import-text').value.trim();
  if(!text){ setMsg(msgEl, '请先粘贴 JSON 内容或选择文件', 'err'); return; }
  let raw;
  try{ raw = JSON.parse(text); } catch(e){ setMsg(msgEl, 'JSON 解析失败：' + e.message, 'err'); return; }
  let list;
  if(Array.isArray(raw)) list = raw;
  else if(Array.isArray(raw.banks)) list = raw.banks;
  else if(raw.questions || raw.items || raw.data || raw.list) list = [raw];
  else { setMsg(msgEl, '格式不正确：需要一个包含 questions 数组的题库对象', 'err'); return; }
  
  const banks = [], errors = [];
  list.forEach((r, i) => { try{ banks.push(normalizeBank(r, i)); } catch(e){ errors.push(e.message); } });
  if(banks.length === 0){ setMsg(msgEl, '导入失败：' + errors.join('；'), 'err'); return; }
  
  if(CURRENT_USER.role === 'guest' && banks.length > 1){ banks.length = 1; toast('游客仅可导入一套题库'); }
  
  progWrap.classList.add('show');
  progBar.style.width = '10%';
  setMsg(msgEl, '正在解析与上传...', 'ok');

  if (CURRENT_USER.role === 'guest') {
    setTimeout(() => {
      DB.banks.push(...banks); saveLocalData();
      progBar.style.width = '100%';
      setTimeout(()=>{ progWrap.classList.remove('show'); goHome(); toast('导入成功'); }, 500);
    }, 400);
  } else {
    try {
      let idx = 0;
      for (const b of banks) {
        await addBankToCloud(b);
        idx++;
        progBar.style.width = (10 + (idx / banks.length) * 90) + '%';
      }
      await loadDB();
      setTimeout(()=>{ progWrap.classList.remove('show'); goHome(); toast('导入成功'); }, 500);
    } catch (e) {
      setMsg(msgEl, '云端保存失败，请检查网络', 'err');
      progWrap.classList.remove('show');
      return;
    }
  }
}
function loadSample(){ document.getElementById('import-text').value = JSON.stringify(SAMPLE_BANK, null, 2); toast('已载入示例题库'); }

function checkAnswer(q, userAns){
  if(q.type === 'single' || q.type === 'multiple' || q.type === 'judge'){
    if(!userAns || userAns.length === 0) return false;
    return [...q.answer].sort().join('|') === [...userAns].sort().join('|');
  }
  if(q.type === 'fill'){
    const norm = s => String(s).replace(/\s/g, '').replace(/[，。；;,.、]/g, '').toLowerCase();
    const aParts = q.answer.map(norm).filter(Boolean);
    const userText = String(userAns[0] || '');
    if(aParts.length <= 1) return norm(userText) === (aParts[0] || '');
    const uParts = userText.split(/[|｜;；\n]/).map(norm).filter(x=>x !== '');
    if(uParts.length !== aParts.length) return false;
    return aParts.every((a, i) => uParts[i] === a);
  }
  return null;
}
function answerDisplay(q){
  if(q.type === 'single' || q.type === 'multiple' || q.type === 'judge'){ return q.answer.map(k => { const o = q.options.find(x=>x.key === k); return o ? (k + '. ' + o.text) : k; }).join('    '); }
  return q.answer.join('\n');
}

let SCOPE = { type:'', mode:'', bankId:'', scopeMode:'all', chapters:[], chapterList:[], chapterCounts:{}, examCount:30, maxExam:0 };
function openScopeDialog(opts){
  const bank = DB.banks.find(b => b.id === opts.bankId); if(!bank){ toast('题库不存在'); return; }
  SCOPE.type = opts.type; SCOPE.mode = opts.mode || ''; SCOPE.bankId = opts.bankId;
  SCOPE.scopeMode = 'all'; SCOPE.chapters = []; SCOPE.maxExam = 0; SCOPE.examCount = 30;
  const counts = {};
  bank.questions.forEach(q => { const ch = q.chapter || '未分类'; counts[ch] = (counts[ch] || 0) + 1; });
  SCOPE.chapterList = Object.keys(counts); SCOPE.chapterCounts = counts;
  const titles = { seq:'开始练习', random:'随机练习', wrong:'错题重做', fav:'收藏练习', review:'今日复习' };
  let title = '';
  if(SCOPE.type === 'quiz') title = titles[SCOPE.mode] || '开始练习';
  else if(SCOPE.type === 'recall') title = '背题模式';
  else if(SCOPE.type === 'exam') title = '模拟考';
  document.getElementById('scope-title').textContent = title;
  document.getElementById('scope-exam-wrap').style.display = SCOPE.type === 'exam' ? 'block' : 'none';
  document.getElementById('scope-start-wrap').style.display = SCOPE.type === 'exam' ? 'none' : 'block';
  const startEl = document.getElementById('scope-start'); startEl.value = 1; startEl.min = 1;
  renderScopeChapters(); setScopeMode('all'); document.getElementById('scope-modal').classList.add('show');
}
function closeScopeDialog(){ document.getElementById('scope-modal').classList.remove('show'); }
function setScopeMode(m){
  if(m === 'chapter' && SCOPE.chapterList.length === 0){ toast('该题库未设置章节'); return; }
  SCOPE.scopeMode = m;
  document.querySelectorAll('.scope-tab').forEach(t => t.classList.toggle('active', t.dataset.scope === m));
  document.getElementById('scope-chapter-wrap').style.display = m === 'chapter' ? 'block' : 'none';
  if(SCOPE.type === 'exam') updateExamRange();
}
function renderScopeChapters(){
  const box = document.getElementById('scope-chapters');
  if(SCOPE.chapterList.length === 0){ box.innerHTML = '<p class="muted">题库未设置章节</p>'; return; }
  box.innerHTML = SCOPE.chapterList.map(ch => {
    const on = SCOPE.chapters.includes(ch);
    return `<button class="chapter-chip ${on ? 'on' : ''}" onclick="toggleScopeChapter(decodeURIComponent('${jsStr(ch)}'))">${esc(ch)}<small>${SCOPE.chapterCounts[ch]}</small></button>`;
  }).join('');
}
function toggleAllChapters() {
  if (SCOPE.chapters.length === SCOPE.chapterList.length) {
    SCOPE.chapters = [];
  } else {
    SCOPE.chapters = [...SCOPE.chapterList];
  }
  renderScopeChapters(); if(SCOPE.type === 'exam') updateExamRange();
}
function toggleScopeChapter(ch){
  const i = SCOPE.chapters.indexOf(ch);
  if(i >= 0) SCOPE.chapters.splice(i, 1); else SCOPE.chapters.push(ch);
  renderScopeChapters(); if(SCOPE.type === 'exam') updateExamRange();
}
function updateExamRange(){
  if(SCOPE.type !== 'exam') return;
  const bank = DB.banks.find(b => b.id === SCOPE.bankId); if(!bank) return;
  let pool = bank.questions.map((q, i) => ({ q, i })).filter(x => x.q.type !== 'essay');
  if(SCOPE.scopeMode === 'chapter' && SCOPE.chapters.length){ pool = pool.filter(x => SCOPE.chapters.includes(x.q.chapter || '未分类')); }
  const max = pool.length; SCOPE.maxExam = max;
  const rangeEl = document.getElementById('scope-exam-range'); const numEl = document.getElementById('scope-exam-num'); const hintEl = document.getElementById('scope-exam-hint');
  if(max <= 0){ rangeEl.disabled = true; numEl.disabled = true; SCOPE.examCount = 0; hintEl.textContent = '无可判分题'; return; }
  let lo = max <= 30 ? max : 30; let hi = max <= 30 ? max : Math.min(100, max);
  rangeEl.disabled = lo === hi; numEl.disabled = lo === hi;
  rangeEl.min = lo; rangeEl.max = hi; numEl.min = lo; numEl.max = hi;
  let cur = Math.max(lo, Math.min(hi, SCOPE.examCount)); SCOPE.examCount = cur;
  rangeEl.value = cur; numEl.value = cur;
  hintEl.textContent = max <= 30 ? `共 ${max} 道，将全部抽取` : `共 ${max} 道，可选 ${lo}–${hi} 题`;
}
function onExamRangeInput(v){ SCOPE.examCount = parseInt(v); document.getElementById('scope-exam-num').value = v; }
function onExamNumInput(v){ let n = parseInt(v); if(isNaN(n)) n = 1; const lo = parseInt(document.getElementById('scope-exam-range').min), hi = parseInt(document.getElementById('scope-exam-range').max); n = Math.max(lo, Math.min(hi, n)); SCOPE.examCount = n; document.getElementById('scope-exam-range').value = n; }
function confirmScope(){
  const bank = DB.banks.find(b => b.id === SCOPE.bankId); if(!bank){ closeScopeDialog(); return; }
  const useChapter = SCOPE.scopeMode === 'chapter';
  if(useChapter && SCOPE.chapters.length === 0){ toast('请至少选择一个章节'); return; }
  const chapters = useChapter ? [...SCOPE.chapters] : null;
  if(SCOPE.type === 'quiz'){ const s = Math.max(1, parseInt(document.getElementById('scope-start').value)||1); closeScopeDialog(); startQuiz(SCOPE.bankId, SCOPE.mode, { chapters, startNum: s }); }
  else if(SCOPE.type === 'recall'){ const s = Math.max(1, parseInt(document.getElementById('scope-start').value)||1); closeScopeDialog(); startRecall(SCOPE.bankId, { chapters, startNum: s }); }
  else if(SCOPE.type === 'exam'){ if(SCOPE.examCount < 1){ toast('无可用题'); return; } closeScopeDialog(); startExam(SCOPE.bankId, { chapters, count: SCOPE.examCount }); }
}

let SHEET = { type: 'quiz' };
function openSheet(){
  const inRecall = document.getElementById('page-recall').classList.contains('active');
  const inExam = document.getElementById('page-exam').classList.contains('active');
  SHEET.type = inRecall ? 'recall' : (inExam ? 'exam' : 'quiz');
  renderSheet(); document.getElementById('sheet-modal').classList.add('show');
}
function closeSheet(){ document.getElementById('sheet-modal').classList.remove('show'); }
function renderSheet(){
  let bank, list, pos, getState, hint;
  if(SHEET.type === 'recall'){ bank=R.bank; list=R.list; pos=R.pos; getState=(i)=>{const q=bank.questions[list[i]], p=peekProg(bank,q.id); return {done:false,right:false,wrong:false,fav:!!(p&&p.fav)};}; hint='背题模式 · 共 '+list.length+' 题'; }
  else if(SHEET.type === 'exam'){ bank=E.bank; list=E.list; pos=E.pos; getState=(i)=>{const a=E.answers[bank.questions[list[i]].id]||[]; return {done:!!(a.length&&a[0]),right:false,wrong:false,fav:false};}; hint='模拟考 · 共 '+list.length+' 题'; }
  else{ bank=S.bank; list=S.list; pos=S.pos; getState=(i)=>{const p=peekProg(bank,bank.questions[list[i]].id); return {done:!!(p&&p.last),right:!!(p&&p.last==='right'),wrong:!!(p&&p.last==='wrong'),fav:!!(p&&p.fav)};}; hint='练习模式 · 共 '+list.length+' 题'; }
  document.getElementById('sheet-hint').textContent = hint;
  document.getElementById('sheet-grid').innerHTML = list.map((_, i) => {
    const st = getState(i); const cs = ['sheet-cell'];
    if(i === pos) cs.push('cur'); else if(st.right) cs.push('right'); else if(st.wrong) cs.push('wrong'); else if(st.done) cs.push('done');
    if(st.fav) cs.push('fav');
    return `<button class="${cs.join(' ')}" onclick="jumpSheet(${i})">${i + 1}</button>`;
  }).join('');
}
function jumpSheet(i){
  if(SHEET.type === 'recall'){ R.pos = Math.max(0, Math.min(R.list.length-1, i)); closeSheet(); renderRecall(); }
  else if(SHEET.type === 'exam'){ E.pos = Math.max(0, Math.min(E.list.length-1, i)); closeSheet(); renderExam(); }
  else{ S.pos = Math.max(0, Math.min(S.list.length-1, i)); resetQState(); closeSheet(); renderQuiz(); }
  window.scrollTo(0,0);
}

let S = { bank:null, list:[], pos:0, sel:[], submitted:false, correct:null, pendingSelf:false, textInput:{}, stats:{right:0,wrong:0}, startTime:0, timerId:null, mode:'seq' };
function curQ(){ return S.bank ? S.bank.questions[S.list[S.pos]] : null; }
function startQuiz(bankId, mode, opts){
  if(CURRENT_USER.role === 'guest' && mode !== 'seq'){ requireAuth('其他练习模式'); return; }
  opts = opts || {}; const bank = DB.banks.find(b=>b.id === bankId);
  let list = bank.questions.map((_, i)=>i);
  if(mode === 'random') shuffle(list);
  else if(mode === 'wrong') list = list.filter(i => { const p=peekProg(bank,bank.questions[i].id); return p && p.last === 'wrong'; });
  else if(mode === 'fav') list = list.filter(i => { const p=peekProg(bank,bank.questions[i].id); return p && p.fav; });
  else if(mode === 'review') list = list.filter(i => { const p=peekProg(bank,bank.questions[i].id); return isDue(p); });
  else if(mode === 'chapter') list = list.filter(i => (bank.questions[i].chapter||'未分类') === opts.chapterName);
  if(opts.chapters && opts.chapters.length) list = list.filter(i => opts.chapters.includes(bank.questions[i].chapter||'未分类'));
  if(list.length === 0){ toast('没有符合条件的题目'); return; }
  if(S.timerId) clearInterval(S.timerId);
  let startPos = (opts.startNum && opts.startNum > 1) ? Math.min(opts.startNum - 1, list.length - 1) : 0;
  S = { bank, list, pos:startPos, sel:[], submitted:false, correct:null, pendingSelf:false, textInput:{}, stats:{right:0,wrong:0}, startTime:Date.now(), timerId:null, mode };
  S.timerId = setInterval(()=>{ const el=document.getElementById('q-timer'); if(el) el.textContent=fmtTime(Math.floor((Date.now()-S.startTime)/1000)); }, 1000);
  document.getElementById('q-timer').textContent = '00:00'; showPage('page-quiz'); renderQuiz();
  if(startPos > 0) toast('从第 ' + (startPos + 1) + ' 题开始');
}
function startChapterQuiz(bankId, name){ if(requireAuth('章节练习', false)) startQuiz(bankId, 'chapter', { chapterName: name }); }
function resetQState(){ S.sel=[]; S.submitted=false; S.correct=null; S.pendingSelf=false; }
function renderQuiz(){
  const q = curQ(); if(!q) return; const p = getProg(S.bank, q.id);
  document.getElementById('q-index').textContent = S.pos + 1; document.getElementById('q-total').textContent = S.list.length;
  document.getElementById('q-progress-fill').style.width = ((S.pos + 1) / S.list.length * 100) + '%';
  let body = `<div class="q-meta"><span class="badge">${TYPE_LABEL[q.type]||'题目'}</span>${q.chapter?`<span class="badge badge-gray">${esc(q.chapter)}</span>`:''}${q.source==='ai'?`<span class="badge badge-ai">AI 答案</span>`:''}<span style="flex:1"></span><button class="fav-btn ${p.fav?'active':''}" onclick="toggleFav()">★</button></div>`;
  body += `<div class="q-stem">${esc(q.stem)}</div>`;
  if(q.type === 'fill' || q.type === 'essay'){ body += `<textarea id="fill-input" class="fill-input" placeholder="输入答案..." ${S.submitted?'disabled':''} oninput="S.textInput['${q.id}']=this.value">${esc(S.textInput[q.id]||'')}</textarea>`; }
  else{
    body += `<div class="options">` + q.options.map(o=>{
      const isSel = S.sel.includes(o.key); const isAns = q.answer.includes(o.key); let cls = 'option';
      if(S.submitted){ if(isAns) cls+=' correct'; else if(isSel) cls+=' wrong'; } else if(isSel) cls+=' selected';
      return `<div class="${cls}" onclick="pickOption('${esc(o.key)}')"><span class="opt-key">${esc(o.key)}</span><span class="opt-text">${esc(o.text)}</span></div>`;
    }).join('') + `</div>`;
  }
  if(S.submitted){
    let head = ''; if(q.type==='essay'&&S.pendingSelf) head = `<div class="explanation-title">参考答案</div>`; else if(S.correct===true) head = `<div class="explanation-title correct">✓ 正确</div>`; else if(S.correct===false) head = `<div class="explanation-title wrong">✗ 错误</div>`;
    body += `<div class="explanation">${head}<div class="answer-line"><b>正确答案：</b>${esc(answerDisplay(q))}</div>${q.explanation?`<div class="explain-line"><b>解析：</b>${esc(q.explanation)}</div>`:''}${q.source==='ai'?`<div class="ai-note">⚠️ AI 生成答案</div>`:''}${(q.type==='essay'&&S.pendingSelf)?`<div class="self-grade"><button class="btn btn-ok" onclick="selfGrade(true)">✓ 我答对了</button><button class="btn btn-no" onclick="selfGrade(false)">✗ 我答错了</button></div>`:''}</div>`;
    if(S.correct === false && q.type !== 'essay'){ body += `<div class="error-row"><span>错因：</span>${ERROR_TYPES.map(t=>`<button class="chip ${p.errorType===t?'active':''}" onclick="setErrorType('${t}')">${t}</button>`).join('')}</div>`; }
  }
  document.getElementById('quiz-main').innerHTML = `<div class="q-card">${body}</div>`;
  const btnMain = document.getElementById('btn-main'); const btnPrev = document.getElementById('btn-prev'); btnPrev.disabled = S.pos === 0;
  if(S.submitted){ if(q.type==='essay'&&S.pendingSelf){ btnMain.textContent='请先自评'; btnMain.disabled=true; } else { btnMain.disabled=false; btnMain.textContent=(S.pos>=S.list.length-1)?'完成':'下一题 →'; } }
  else{ btnMain.disabled=false; btnMain.textContent='提交答案'; }
}
function pickOption(key){ if(S.submitted) return; const q=curQ(); if(q.type==='single'||q.type==='judge') S.sel=[key]; else if(q.type==='multiple'){ const i=S.sel.indexOf(key); if(i>=0) S.sel.splice(i,1); else S.sel.push(key);} renderQuiz(); }
function toggleFav(){ const q=curQ(); const p=getProg(S.bank,q.id); p.fav=!p.fav; saveLocalData(); renderQuiz(); toast(p.fav?'已收藏':'已取消收藏'); }
function setErrorType(t){ const q=curQ(); const p=getProg(S.bank,q.id); p.errorType = (p.errorType===t)?null:t; saveLocalData(); renderQuiz(); toast(p.errorType?('错因已记录：'+p.errorType):'已清除错因'); }
function mainAction(){
  const q = curQ();
  if(!S.submitted){
    if(q.type==='single'||q.type==='multiple'||q.type==='judge'){ if(S.sel.length===0){toast('请选择答案');return;} finishAnswer(checkAnswer(q,S.sel)); }
    else if(q.type==='fill'){ const v=(S.textInput[q.id]||'').trim(); if(!v){toast('请输入答案');return;} S.sel=[v]; finishAnswer(checkAnswer(q,S.sel)); }
    else{ S.submitted=true; S.pendingSelf=true; S.correct=null; renderQuiz(); }
  }else nextQuestion();
}
function finishAnswer(ok){
  const q=curQ(); S.submitted=true; S.correct=ok; const p=getProg(S.bank,q.id);
  if(ok){p.right++;S.stats.right++;} else {p.wrong++;S.stats.wrong++;}
  p.last=ok?'right':'wrong'; if(ok)p.errorType=null; updateSchedule(p,ok); saveLocalData(); renderQuiz();
}
function selfGrade(ok){ const q=curQ(); S.pendingSelf=false; S.correct=ok; const p=getProg(S.bank,q.id); if(ok){p.right++;S.stats.right++;}else{p.wrong++;S.stats.wrong++;} p.last=ok?'right':'wrong'; updateSchedule(p,ok); saveLocalData(); renderQuiz(); }
function nextQuestion(){ if(S.pos>=S.list.length-1){finishQuiz();return;} S.pos++; resetQState(); renderQuiz(); }
function prevQuestion(){ if(S.pos===0)return; S.pos--; resetQState(); renderQuiz(); }
function exitQuiz(){ if(!confirm('确定退出？'))return; goHome(); }
function finishQuiz(){
  if(S.timerId){clearInterval(S.timerId);S.timerId=null;}
  const rate = S.list.length ? Math.round(S.stats.right / S.list.length * 100) : 0;
  document.getElementById('result-content').innerHTML = `<div class="result-card"><div class="result-emoji">💪</div><div class="result-score">${rate}<span>%</span></div><div class="result-sub">正确率</div><div class="result-stats"><div><b>${S.stats.right}</b><span>答对</span></div><div><b>${S.stats.wrong}</b><span>答错</span></div></div><div class="result-actions"><button class="btn btn-primary" onclick="restartWrong()" ${S.stats.wrong?'':'disabled'}>错题重做</button><button class="btn" onclick="goHome()">返回首页</button></div></div>`;
  showPage('page-result');
}
function restartWrong(){ if(S.bank) startQuiz(S.bank.id,'wrong'); }

let R = { bank:null, list:[], pos:0, showAnswer:true };
function startRecall(bankId, opts){
  if(!requireAuth('背题模式')) return;
  opts = opts || {}; const bank = DB.banks.find(b=>b.id===bankId);
  let list = bank.questions.map((_, i)=>i);
  if(opts.chapters && opts.chapters.length) list = list.filter(i => opts.chapters.includes(bank.questions[i].chapter||'未分类'));
  if(list.length === 0){ toast('无题目'); return; }
  R = { bank, list, pos: (opts.startNum&&opts.startNum>1)?Math.min(opts.startNum-1, list.length-1):0, showAnswer:true };
  document.getElementById('btn-toggle-answer').textContent='隐藏答案'; showPage('page-recall'); renderRecall();
}
function renderRecall(){
  const q = R.bank.questions[R.list[R.pos]]; const p = getProg(R.bank, q.id);
  document.getElementById('r-index').textContent=R.pos+1; document.getElementById('r-total').textContent=R.list.length;
  document.getElementById('r-progress-fill').style.width=((R.pos+1)/R.list.length*100)+'%';
  let html = `<div class="q-card"><div class="q-meta"><span class="badge">${TYPE_LABEL[q.type]||'题目'}</span>${q.chapter?`<span class="badge badge-gray">${esc(q.chapter)}</span>`:''}<span style="flex:1"></span><button class="fav-btn ${p.fav?'active':''}" onclick="toggleFavRecall()">★</button></div><div class="q-stem">${esc(q.stem)}</div>`;
  if(q.options && q.options.length){ html += `<div class="options">` + q.options.map(o=>{ const isAns = q.answer.includes(o.key); const cls = 'option'+(R.showAnswer&&isAns?' correct':''); return `<div class="${cls}"><span class="opt-key">${esc(o.key)}</span><span class="opt-text">${esc(o.text)}</span></div>`; }).join('') + `</div>`; }
  if(R.showAnswer){ html += `<div class="explanation"><div class="answer-line"><b>正确答案：</b>${esc(answerDisplay(q))}</div>${q.explanation?`<div class="explain-line"><b>解析：</b>${esc(q.explanation)}</div>`:''}</div>`; }
  else html += `<div class="explanation" style="text-align:center;color:#8a92a6">答案已隐藏</div>`;
  document.getElementById('recall-main').innerHTML = html + `</div>`;
  document.getElementById('btn-r-prev').disabled = R.pos === 0;
  document.getElementById('btn-r-next').textContent = R.pos >= R.list.length-1 ? '完成' : '下一题 →';
}
function recallNext(){ if(R.pos>=R.list.length-1){exitRecall();return;} R.pos++; renderRecall(); }
function recallPrev(){ if(R.pos===0)return; R.pos--; renderRecall(); }
function toggleRecallAnswer(){ R.showAnswer=!R.showAnswer; document.getElementById('btn-toggle-answer').textContent=R.showAnswer?'隐藏答案':'显示答案'; renderRecall(); }
function toggleFavRecall(){ const q=R.bank.questions[R.list[R.pos]]; const p=getProg(R.bank,q.id); p.fav=!p.fav; saveLocalData(); renderRecall(); }
function exitRecall(){ R.bank=null; goHome(); }

let E = null;
function pickExamQuestions(pool, target){
  const byType = {}; pool.forEach(x => { (byType[x.q.type] = byType[x.q.type] || []).push(x); });
  const total = pool.length; const picks = [];
  Object.keys(byType).forEach(t => { const arr = [...byType[t]]; shuffle(arr); let n = Math.max(1, Math.round(arr.length / total * target)); n = Math.min(n, arr.length); picks.push(...arr.slice(0, n)); });
  shuffle(picks);
  let list = picks.slice(0, target).map(x => x.i);
  if(list.length < target){ const used = new Set(list); const rest = pool.filter(x => !used.has(x.i)).map(x => x.i); shuffle(rest); list = list.concat(rest.slice(0, target - list.length)); }
  return list;
}
function startExam(bankId, opts){
  if(!requireAuth('模拟考')) return;
  opts = opts || {}; const bank = DB.banks.find(b=>b.id===bankId);
  let pool = bank.questions.map((q, i) => ({ q, i })).filter(x => x.q.type !== 'essay');
  if(opts.chapters && opts.chapters.length) pool = pool.filter(x => opts.chapters.includes(x.q.chapter||'未分类'));
  if(pool.length < 1){ toast('无可判分题'); return; }
  let target = Math.max(1, Math.min(opts.count || 30, pool.length));
  const list = pickExamQuestions(pool, target);
  const minutes = Math.max(10, Math.min(120, Math.round(list.length * 1.2)));
  E = { bank, list, pos:0, answers:{}, startTime:Date.now(), deadline:Date.now()+minutes*60000, duration:minutes*60000, timerId:null, submitted:false, usedSecs:0 };
  showPage('page-exam'); renderExam();
  E.timerId = setInterval(tickExam, 1000); tickExam();
}
function tickExam(){
  if(!E || E.submitted) return;
  const left = Math.max(0, E.deadline - Date.now());
  const el = document.getElementById('exam-timer');
  if(el){ el.textContent=fmtTime(Math.ceil(left/1000)); el.classList.toggle('warn', left<60000); }
  if(left<=0) submitExam(true);
}
function renderExam(){
  if(!E) return; const q = E.bank.questions[E.list[E.pos]]; const sel = E.answers[q.id] || [];
  document.getElementById('exam-index').textContent=E.pos+1; document.getElementById('exam-total').textContent=E.list.length;
  document.getElementById('exam-progress').style.width = ((E.pos+1)/E.list.length*100)+'%';
  let body = `<div class="q-card"><div class="q-meta"><span class="badge">${TYPE_LABEL[q.type]||'题目'}</span>${q.chapter?`<span class="badge badge-gray">${esc(q.chapter)}</span>`:''}</div><div class="q-stem">${esc(q.stem)}</div>`;
  if(q.type==='fill'){ body += `<textarea class="fill-input" oninput="E.answers['${q.id}']=[this.value]">${esc((E.answers[q.id]||[''])[0])}</textarea>`; }
  else { body += `<div class="options">` + q.options.map(o=>`<div class="option ${sel.includes(o.key)?'selected':''}" onclick="examPick('${esc(o.key)}')"><span class="opt-key">${esc(o.key)}</span><span class="opt-text">${esc(o.text)}</span></div>`).join('') + `</div>`; }
  body += `</div>`;
  if(E.pos === E.list.length-1){ body += renderExamOverview(); }
  document.getElementById('exam-main').innerHTML = body;
  document.getElementById('exam-prev').disabled = E.pos === 0;
  document.getElementById('exam-next').disabled = E.pos >= E.list.length-1;
}
function renderExamOverview(){
  const answeredCount = E.list.filter(qi => { const q = E.bank.questions[qi]; const a = E.answers[q.id] || []; return a.length && String(a[0] || '').trim(); }).length;
  const items = E.list.map((qi, idx) => {
    const q = E.bank.questions[qi]; const a = E.answers[q.id] || []; const answered = a.length && String(a[0] || '').trim();
    let ansText = '';
    if(answered){ if(q.type === 'fill') ansText = String(a[0]); else ansText = a.map(k => { const o = q.options.find(x => x.key === k); return o ? (k + '. ' + o.text) : k; }).join('  '); }
    return `<div class="exam-ov-item" onclick="jumpExamTo(${idx})"><div class="ov-top"><span class="ov-no">第 ${idx + 1} 题</span><span class="badge badge-gray">${TYPE_LABEL[q.type] || '题目'}</span><span class="ov-status ${answered ? 'ok' : 'blank'}">${answered ? '已作答' : '未作答'}</span>${q.chapter ? `<span class="muted" style="font-size:12px">${esc(q.chapter)}</span>` : ''}</div><div class="ov-stem">${esc(q.stem)}</div>${answered ? `<div class="ov-ans">你的答案：${esc(ansText)}</div>` : ''}</div>`;
  }).join('');
  return `<div class="exam-overview"><div class="exam-ov-head"><span>📋 全部题目浏览</span><span class="muted" style="font-size:12.5px">已作答 ${answeredCount} / ${E.list.length}</span></div><p class="muted" style="font-size:12.5px;margin-bottom:12px">点击任意题目可跳转。下滑可浏览全部题目，检查无误后交卷。</p>${items}<div style="margin-top:16px;text-align:center"><button class="btn btn-primary" onclick="submitExam(false)" style="padding:12px 40px;font-size:15px">交卷</button></div></div>`;
}
function jumpExamTo(idx){ E.pos=idx; renderExam(); window.scrollTo(0,0); }
function examPick(key){ const q=E.bank.questions[E.list[E.pos]]; if(q.type==='single'||q.type==='judge') E.answers[q.id]=[key]; else { const cur=E.answers[q.id]||[]; const i=cur.indexOf(key); if(i>=0)cur.splice(i,1);else cur.push(key); E.answers[q.id]=cur; } renderExam(); }
function examNext(){ if(E.pos<E.list.length-1){ E.pos++; renderExam(); window.scrollTo(0,0); } }
function examPrev(){ if(E.pos>0){ E.pos--; renderExam(); window.scrollTo(0,0); } }
function exitExam(){ if(!E)return; if(!E.submitted&&!confirm('退出不保存成绩'))return; clearInterval(E.timerId); E=null; goHome(); }
function submitExam(auto){
  if(!E||E.submitted)return;
  if(!auto&&!confirm('确定交卷？'))return;
  E.submitted=true; E.usedSecs=Math.floor((Date.now()-E.startTime)/1000); clearInterval(E.timerId);
  let right=0,wrong=0,blank=0; const details=[]; const chapterMap={};
  E.list.forEach(i=>{
    const q=E.bank.questions[i]; const ua=E.answers[q.id]||[]; const isBlank=!ua.length||!String(ua[0]||'').trim(); let ok=false;
    if(!isBlank) ok=!!checkAnswer(q,ua);
    if(isBlank) blank++; else if(ok) right++; else wrong++;
    if(!isBlank){ const p=getProg(E.bank,q.id); if(ok){p.right++;p.last='right';p.errorType=null;}else{p.wrong++;p.last='wrong';} updateSchedule(p,ok); }
    const ch=q.chapter||'未分类'; if(!chapterMap[ch]) chapterMap[ch]={total:0,right:0,wrong:0,blank:0};
    chapterMap[ch].total++; if(isBlank) chapterMap[ch].blank++; else if(ok) chapterMap[ch].right++; else chapterMap[ch].wrong++;
    details.push({q,ua,ok,isBlank});
  });
  saveLocalData(); renderExamResult({right,wrong,blank,details,chapterMap,auto});
}
function renderExamResult(data){
  const {right,wrong,blank,details,chapterMap,auto}=data; const total=right+wrong+blank; const rate=total?Math.round(right/total*100):0;
  let emoji='💪', tip='继续加油，把错题和薄弱章节再过一遍。';
  if(rate>=90){emoji='🏆';tip='状态极佳，保持到考试当天！';}else if(rate>=75){emoji='🎉';tip='不错，重点看错题和薄弱章节即可。';}else if(rate>=60){emoji='📈';tip='刚过及格线，建议再刷一遍错题。';}
  const rows=Object.keys(chapterMap).map(ch=>{const s=chapterMap[ch];const r=s.total?Math.round(s.right/s.total*100):0;return `<tr><td>${esc(ch)}</td><td>${s.total}</td><td>${s.right}</td><td class="${r>=70?'good':(r<50?'bad':'')}">${r}%</td></tr>`;}).join('');
  const weak=Object.keys(chapterMap).map(ch=>({ch,s:chapterMap[ch]})).filter(x=>x.s.total&&(x.s.right/x.s.total)<0.6).sort((a,b)=>(a.s.right/a.s.total)-(b.s.right/b.s.total));
  const reviewItems=details.map((d,idx)=>{const q=d.q;const status=d.isBlank?'— 未作答':(d.ok?'✓ 正确':'✗ 错误');const color=d.isBlank?'#8a92a6':(d.ok?'#16a34a':'#dc2626');let ua='';if(d.isBlank)ua='（未作答）';else if(q.type==='fill')ua=String(d.ua[0]||'');else ua=d.ua.map(k=>{const o=q.options.find(x=>x.key===k);return o?(k+'. '+o.text):k;}).join('  ');return `<details class="review-item"><summary><span style="color:${color};font-weight:700">${status}</span><span>第 ${idx+1} 题 · ${TYPE_LABEL[q.type]||'题目'}</span><span style="flex:1"></span><span class="muted" style="font-size:12px">${esc((q.stem||'').slice(0,22))}${q.stem.length>22?'…':''}</span></summary><div class="review-body"><div class="stem">${esc(q.stem)}</div><div class="line"><b>你的答案：</b>${esc(ua)}</div><div class="line"><b>正确答案：</b>${esc(answerDisplay(q))}</div>${q.explanation?`<div class="line"><b>解析：</b>${esc(q.explanation)}</div>`:''}${q.source==='ai'?`<div class="ai-note">⚠️ 本题答案由 AI 生成。</div>`:''}</div></details>`;}).join('');
  const bankId=E?E.bank.id:'';
  document.getElementById('exam-result-content').innerHTML = `<div class="result-card" style="margin-top:0"><div class="result-emoji">${emoji}</div><div class="result-score">${rate}<span>%</span></div><div class="result-sub">${auto?'时间到，已自动交卷':'模拟考正确率'}</div><div class="result-stats"><div><b>${right}</b><span>答对</span></div><div><b>${wrong}</b><span>答错</span></div><div><b>${blank}</b><span>未答</span></div><div><b>${fmtTime(E?E.usedSecs:0)}</b><span>用时</span></div></div><p class="muted" style="margin-bottom:22px">${tip}</p><div class="result-actions"><button class="btn btn-primary" onclick="retryExam('${bankId}')">再考一次</button><button class="btn" onclick="goHome()">返回首页</button></div></div><div class="card"><h2>📊 分章节正确率</h2><table class="report-table"><thead><tr><th>章节</th><th>题数</th><th>答对</th><th>正确率</th></tr></thead><tbody>${rows}</tbody></table>${weak.length?`<div class="weak-tip" style="margin-top:14px">⚠️ 建议重点复习：${weak.map(x=>'「'+esc(x.ch)+'」').join('、')}</div>`:`<p class="muted" style="margin-top:14px">各章节表现均衡，保持住。</p>`}</div><div class="card"><h2>📝 逐题回顾（点开可看解析）</h2>${reviewItems}</div>`;
  showPage('page-exam-result');
}
function retryExam(bankId){ if(!bankId){goHome();return;} startExam(bankId); }

let CH = { bank: null };
function openChapters(bankId){
  if(!requireAuth('章节闯关')) return;
  const bank = DB.banks.find(b=>b.id===bankId); if(!bank){toast('题库不存在');return;}
  CH.bank=bank; document.getElementById('chapters-title').textContent='章节闯关 · '+bank.name;
  showPage('page-chapters'); renderChapters();
}
function renderChapters(){
  const bank=CH.bank; if(!bank)return; const stats=chapterStats(bank); const force=!!bank.forceUnlock;
  if(stats.length===0){document.getElementById('chapters-list').innerHTML=`<div class="empty"><div class="big">📂</div><p>题库中没有填写章节信息</p><p style="font-size:13px">请在导入时让 AI 填写每道题的 chapter 字段</p></div>`;document.getElementById('btn-force-unlock').style.display='none';return;}
  document.getElementById('btn-force-unlock').style.display='inline-block';
  let prevPassed=true; let html='';
  stats.forEach((s,idx)=>{
    const passed=s.total>0&&s.right/s.total>=0.7; const unlocked=force||idx===0||prevPassed; const rate=s.total?Math.round(s.right/s.total*100):0;
    let stateText='', stateColor='#8a92a6';
    if(passed){stateText='✓ 已通关';stateColor='#16a34a';}else if(unlocked){stateText='可挑战';stateColor='#4f6ef7';}else{stateText='🔒 未解锁';}
    html+=`<div class="chapter-item ${unlocked?'':'locked'}"><div class="chapter-info"><div class="chapter-name">${idx+1}. ${esc(s.name)}</div><div class="chapter-sub">${s.total} 题 · 已做 ${s.answered} 题 · 答对 ${s.right} 题 · 达标率 ${rate}%（需 70%）</div><div class="chapter-bar"><div style="width:${Math.min(100, rate)}%"></div></div></div><div class="chapter-state" style="color:${stateColor}">${stateText}</div><button class="btn ${passed?'':'btn-primary'}" onclick="enterChapter(decodeURIComponent('${jsStr(s.name)}'), ${unlocked})">${passed?'重刷':'进入'}</button></div>`;
    prevPassed=passed;
  });
  document.getElementById('chapters-list').innerHTML=html;
  document.getElementById('btn-force-unlock').textContent=force?'🔓 恢复章节限制':'🔒 解除章节限制（跳过通关要求）';
}
function enterChapter(name, unlocked){
  if(!CH.bank)return;
  if(!unlocked&&!CH.bank.forceUnlock){ if(!confirm('「'+name+'」尚未解锁，建议先通关上一章。\n仍要进入吗？'))return; }
  startQuiz(CH.bank.id,'chapter',{chapterName:name});
}
function toggleForceUnlock(){ if(!CH.bank)return; CH.bank.forceUnlock=!CH.bank.forceUnlock; saveLocalData(); renderChapters(); toast(CH.bank.forceUnlock?'已解除章节限制':'已恢复章节限制'); }

// 判断是否是示例题库，绕过登录校验
function requireAuth(featureName, isDemo=false){
  if(CURRENT_USER.role === 'guest' && !isDemo){
    toast('该功能需要登录后使用');
    setTimeout(() => { document.getElementById('login-modal').classList.add('show'); switchAuthTab('login'); }, 300);
    return false;
  }
  return true;
}

// 包含 AI 答案的完整示例题库
const SAMPLE_BANK = {
  name: "示例：计算机网络 期末题库",
  subject: "计算机网络",
  questions: [
    { id: "q1", type: "single", stem: "在 OSI 参考模型中，负责为分组选择路由、进行逻辑寻址的是哪一层？", options: [{ key: "A", text: "物理层" }, { key: "B", text: "数据链路层" }, { key: "C", text: "网络层" }, { key: "D", text: "传输层" }], answer: ["C"], explanation: "网络层负责逻辑寻址与路由选择，典型协议是 IP 协议。", source: "original", chapter: "第1章 概述", difficulty: 2 },
    { id: "q2", type: "judge", stem: "TCP 是面向连接的可靠传输协议，UDP 是无连接的不可靠传输协议。", options: [{ key: "A", text: "正确" }, { key: "B", text: "错误" }], answer: ["A"], explanation: "TCP 提供面向连接的可靠字节流服务；UDP 无连接、不保证可靠交付，但开销小、时延低。", source: "original", chapter: "第5章 传输层", difficulty: 1 },
    { id: "q3", type: "multiple", stem: "下列哪些协议工作在应用层？", options: [{ key: "A", text: "HTTP" }, { key: "B", text: "DNS" }, { key: "C", text: "TCP" }, { key: "D", text: "SMTP" }], answer: ["A", "B", "D"], explanation: "HTTP、DNS、SMTP 都属于应用层协议；TCP 属于传输层协议。", source: "original", chapter: "第6章 应用层", difficulty: 2 },
    { id: "q4", type: "single", stem: "以下哪个 IP 地址属于私有地址？", options: [{ key: "A", text: "8.8.8.8" }, { key: "B", text: "192.168.1.100" }, { key: "C", text: "202.96.128.86" }, { key: "D", text: "114.114.114.114" }], answer: ["B"], explanation: "私有地址范围包括 10.0.0.0/8、172.16.0.0/12、192.168.0.0/16，192.168.1.100 属于其中。", source: "ai", chapter: "第4章 网络层", difficulty: 1 }
  ]
};

initAuth();
document.getElementById('ai-prompt').textContent = AI_PROMPT;

document.addEventListener('keydown', e => {
  if(anyModalOpen()){ if(e.key === 'Escape'){ closeScopeDialog(); closeSheet(); closeLoginModal(); closePwdModal(); } return; }
  if(document.getElementById('page-recall').classList.contains('active')){ if(e.key === 'ArrowRight' || e.key === 'Enter'){ e.preventDefault(); recallNext(); } else if(e.key === 'ArrowLeft'){ e.preventDefault(); recallPrev(); } else if(e.key === ' '){ e.preventDefault(); toggleRecallAnswer(); } return; }
  if(document.getElementById('page-exam').classList.contains('active')){ if(!E || E.submitted) return; if(e.target.tagName === 'TEXTAREA') return; if(e.key === 'ArrowRight'){ e.preventDefault(); examNext(); return; } if(e.key === 'ArrowLeft'){ e.preventDefault(); examPrev(); return; } const q = E.bank.questions[E.list[E.pos]]; if(q && q.options && q.options.length){ const k = e.key.toUpperCase(); if(q.options.some(o => o.key === k)){ e.preventDefault(); examPick(k); } } return; }
  if(!document.getElementById('page-quiz').classList.contains('active')) return;
  if(e.target.tagName === 'TEXTAREA') return;
  const q = curQ(); if(!q) return;
  if(e.key === 'Enter'){ e.preventDefault(); if(!document.getElementById('btn-main').disabled) mainAction(); }
  else if(!S.submitted && q.options && q.options.length){ const k = e.key.toUpperCase(); if(q.options.some(o => o.key === k)){ e.preventDefault(); pickOption(k); } }
});
</script>
</body>
</html>
