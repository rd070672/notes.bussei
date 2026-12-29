# Windows PowerShell 5.1 / PowerShell 7
if ($args.Count) { Write-Host '公開するときは引数なしで .\up を実行してください。'; exit 1 }
$root = Split-Path -Parent $PSScriptRoot
$ErrorActionPreference = 'Stop'
$origin = 'https://rd070672@github.com/rd070672/notes.bussei.git'
$identity = 'rd070672 <53816929+rd070672@users.noreply.github.com>'

function Invoke-WikiGit {
    # OneDrive 同期下で空の .git/objects/xx を削除する際の再試行を避ける。
    # 公開処理中だけ fetch・commit 後の自動メンテナンスを止める。
    & git --no-pager -c core.quotepath=false -c maintenance.auto=false @args
    if ($LASTEXITCODE -ne 0) { throw "git $($args[0]) に失敗しました。" }
}

# 同期する運用ファイルを限定する。下書きや個人用の設定をディレクトリ単位で追加しない。
$publicTools = @('article.cmd', 'up.cmd', 'tools/.gitattributes', 'tools/article.ps1', 'tools/up.ps1',
    'tools/articles.md', 'tools/article.schema.json', 'tools/related.schema.json', 'tools/review.schema.json',
    'tests/english-links.test.mjs', 'tests/ranking.test.mjs', 'tests/related.test.mjs')

function Assert-SitePath([string]$path) {
    if (($path -cnotin $publicTools -and $path -notmatch '^(src/|\.vitepress/(theme/|config\.mts$|digest\.mjs$|references\.mjs$|math-cache\.mjs$)|README\.md$|package(?:-lock)?\.json$|\.github/workflows/deploy\.yml$)') -or
        $path -match '(^|/)(arch|\.cache|\.git|node_modules|AGENTS\.md|CLAUDE\.md|\.env[^/]*)(/|$)') {
        throw "サイト外のファイルが含まれています。送信を中止しました。 $path"
    }
}

function Assert-PublicFile([string]$path) {
    $full = Join-Path $root $path
    if (!(Test-Path -LiteralPath $full -PathType Leaf)) { return }
    if ((Get-Item -LiteralPath $full -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) {
        if ((Get-Item -LiteralPath $full -Force).LinkType) { throw "リンク先のファイルは公開できません。 $path" }
    }
    if ($path -like 'src/*') {
        $old = Join-Path $root ('arch/' + $path.Substring(4))
        if ((Test-Path -LiteralPath $old -PathType Leaf) -and
            (Get-FileHash -LiteralPath $full).Hash -eq (Get-FileHash -LiteralPath $old).Hash) {
            throw "退避原稿と同一のファイルがあります。 $path"
        }
    }
    if ($path -like '*.md') {
        $text = [IO.File]::ReadAllText($full)
        if ($path -match '/(?:drafts?|下書き)(?:/|\.)|[._-](?:draft|下書き|bak|backup)\.md$' -or
            $text -match '(?ims)\A---\r?\n(?:(?!^---\s*$).)*?^(?:draft:\s*true|published:\s*false)\s*(?:#.*)?$') {
            throw "下書きを .cache/articles/ へ移してから公開してください。 $path"
        }
    }
}

function Update-WikiRecent([string[]]$changes) {
    # 分類フォルダーを公開URLから除く（.vitepress/theme/catalog.mjs と同じ規則）。
    $ids = [Collections.Generic.List[string]]::new()
    $removed = @{}
    foreach ($file in $changes) {
        if ($file -cnotmatch '^src/(calc|exp|data|elem|sys|lab|other)/[^/]+/([\w-]+)\.md$') { continue }
        $id = $Matches[1] + '/' + $Matches[2]
        if ($id -eq 'elem/table') { continue }  # 元素追加で更新される周期表
        if (Test-Path -LiteralPath (Join-Path $root $file) -PathType Leaf) {
            if (!$ids.Contains($id)) { $ids.Add($id) }
        } else {
            $removed[$id] = $true
        }
    }
    if (!$ids.Count -and !$removed.Count) { return }

    $path = Join-Path $root 'src/index.md'
    Assert-PublicFile 'src/index.md'
    $text = [IO.File]::ReadAllText($path)
    $match = [regex]::Match($text, '(?m)^recent:(?<nl>\r?\n)(?<list>(?:  [\w/-]+: "\d{4}-\d{2}-\d{2}"\r?\n)+)(?=\r?$|^\S)')
    if (!$match.Success) { throw '最新記事欄の形式を確認してください。' }
    $list = $match.Groups['list']
    $nl = $match.Groups['nl'].Value
    $day = [TimeZoneInfo]::ConvertTimeBySystemTimeZoneId([DateTime]::UtcNow, 'Tokyo Standard Time').ToString('yyyy-MM-dd')
    $entries = [ordered]@{}
    foreach ($id in $ids) {
        if (!$text.Contains("]($id)")) { throw "分野別目次に記事がありません。 $id" }
        $entries[$id] = $day
    }
    foreach ($line in $list.Value.TrimEnd() -split '\r?\n') {
        $id, $date = $line.Trim().Split(':')
        if (!$entries.Contains($id) -and !$removed.ContainsKey($id)) {
            $entries[$id] = $date.Trim().Trim('"')
        }
    }
    $lines = @($entries.Keys | Select-Object -First 30 | ForEach-Object { '  {0}: "{1}"' -f $_, $entries[$_] })
    if (!$lines.Count) { throw '最新記事欄を空にすることはできません。' }
    $newList = ($lines -join $nl) + $nl
    if ($newList -ceq $list.Value) { return }
    $updated = $text.Remove($list.Index,$list.Length).Insert($list.Index,$newList)
    [IO.File]::WriteAllText($path, $updated, [Text.UTF8Encoding]::new($false))
    Write-Host "最新記事欄を更新しました。 $($ids -join ', ')"
    return $true
}

Push-Location -LiteralPath $root
try {
    if (!(Get-Command git.exe -ErrorAction SilentlyContinue)) {
        $bundled = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd'
        if (Test-Path -LiteralPath (Join-Path $bundled 'git.exe')) { $env:Path = "$bundled;$env:Path" }
    }
    [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
    if ((Invoke-WikiGit branch --show-current) -ne 'main') { throw 'main ブランチで実行してください。' }
    foreach ($url in @((Invoke-WikiGit remote get-url origin)) + @(Invoke-WikiGit remote get-url --push --all origin)) {
        if ($url -cne $origin) { throw 'origin が rd070672/notes.bussei の送信先と一致しません。' }
    }
    foreach ($key in 'GIT_AUTHOR_IDENT','GIT_COMMITTER_IDENT') {
        if (!(Invoke-WikiGit var $key).StartsWith("$identity ")) { throw 'Git の名義が rd070672 と一致しません。' }
    }
    foreach ($state in 'MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-apply','rebase-merge') {
        if (Test-Path -LiteralPath (Invoke-WikiGit rev-parse --git-path $state)) { throw '進行中の Git 操作を先に完了してください。' }
    }
    $paths = @('src', '.vitepress/digest.mjs', '.vitepress/config.mts', '.vitepress/math-cache.mjs', '.vitepress/references.mjs', '.vitepress/theme', 'README.md',
               'package.json', 'package-lock.json', '.github/workflows/deploy.yml') + $publicTools
    $remote = $env:BUSSEI_FETCHED_MAIN
    if (!$remote) {
        Invoke-WikiGit fetch --quiet --no-tags origin main
        $remote = Invoke-WikiGit rev-parse FETCH_HEAD
    }
    if ((Invoke-WikiGit merge-base HEAD $remote) -ne $remote) { throw 'GitHub 側の更新を先に取り込んでください。' }
    if (Invoke-WikiGit ls-files '--' arch AGENTS.md) { throw '退避ファイルや執筆指示が Git に登録されています。' }

    $staged = @(Invoke-WikiGit diff --cached --no-renames --name-only)
    foreach ($path in $staged) { Assert-SitePath $path }
    $pending = @(Invoke-WikiGit log --format= --name-only --no-renames "$remote..HEAD" | Where-Object { $_ } | Sort-Object -Unique)
    foreach ($path in $pending) { Assert-SitePath $path }
    $local = @(Invoke-WikiGit diff --name-only --no-renames HEAD '--' @paths
               Invoke-WikiGit ls-files --others --exclude-standard '--' @paths)
    if ($env:BUSSEI_JA_ONLY -eq '1') {
        $local = @($local | Where-Object { $_ -notlike '.vitepress/theme/english/*' })
    }
    $partial = @(Invoke-WikiGit diff --name-only --no-renames '--' @paths | Where-Object { $_ -in $staged })
    if ($partial.Count) { throw "一部だけがステージされています。内容をそろえてください。 $partial" }
    foreach ($path in ($local + $pending | Sort-Object -Unique)) {
        Assert-SitePath $path
        Assert-PublicFile $path
    }
    if ($local.Count) {
        if (Update-WikiRecent -changes $local) {
            if ('src/index.md' -notin $local) { $local += 'src/index.md' }
            # 目次がステージ済みの場合も、更新した最新記事欄を含めて登録し直す。
            $staged = @($staged | Where-Object { $_ -ne 'src/index.md' })
        }
        Invoke-WikiGit status --short --untracked-files=all '--' @paths
        # 大量移動時も Windows のコマンド長を超えないよう、確認済みの変更だけを分割する。
        # ステージ済みの削除は再度 git add すると pathspec エラーになる。
        $toAdd = @($local | Where-Object { $_ -notin $staged })
        for ($i = 0; $i -lt $toAdd.Count; $i += 80) {
            $batch = $toAdd[$i..([Math]::Min($i + 79, $toAdd.Count - 1))]
            Invoke-WikiGit --literal-pathspecs add -A '--' @batch
        }
        $selected = @(Invoke-WikiGit diff --cached --no-renames --name-only)
        foreach ($path in $selected) {
            if ($path -notin $local) { throw "確認中に変更がありました。 $path" }
        }
        if ($selected.Count) {
            Invoke-WikiGit -c core.whitespace=cr-at-eol diff --cached --check
            Invoke-WikiGit commit -m ('Notes | Bussei.jp を更新 ' + (Get-Date -Format 'yyyy-MM-dd HH:mm'))
        }
    }
    $sha = Invoke-WikiGit rev-parse HEAD
    if ($sha -eq $remote) { Write-Host '未公開の変更はありません。'; return }
    Invoke-WikiGit push origin "$($sha):refs/heads/main"
    Write-Host "GitHub に送信しました。 $($sha.Substring(0, 10))" -ForegroundColor Green
} catch {
    Write-Host "停止  $($_.Exception.Message)" -ForegroundColor Red
    exit 1
} finally {
    Pop-Location
}
