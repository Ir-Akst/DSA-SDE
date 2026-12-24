$ErrorActionPreference = 'Stop'

$RepoRoot = Split-Path -Parent $PSScriptRoot
$Launcher = Join-Path $RepoRoot 'scripts\launch-desktop.ps1'
$DesktopDir = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopDir 'AlgoRecall.lnk'

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($ShortcutPath)
$shortcut.TargetPath = 'powershell.exe'
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Launcher`""
$shortcut.WorkingDirectory = $RepoRoot
$shortcut.WindowStyle = 7
$shortcut.Description = 'AlgoRecall - DSA & Spaced Repetition Desktop App'

$customIcon = Join-Path $RepoRoot 'assets\algorecall.ico'
$chromeExe = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$edgeExe = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
if (Test-Path $customIcon) {
  $shortcut.IconLocation = "$customIcon,0"
} elseif (Test-Path $chromeExe) {
  $shortcut.IconLocation = "$chromeExe,0"
} elseif (Test-Path $edgeExe) {
  $shortcut.IconLocation = "$edgeExe,0"
}

$shortcut.Save()
Write-Output "Created Desktop shortcut: $ShortcutPath"
