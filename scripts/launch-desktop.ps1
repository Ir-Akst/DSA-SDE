$ErrorActionPreference = 'Stop'

$Port = 3000
$Url = "http://localhost:$Port"
$RepoRoot = Split-Path -Parent $PSScriptRoot

function Test-PortOpen {
  param([int]$TargetPort)
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $iar = $client.BeginConnect('127.0.0.1', $TargetPort, $null, $null)
    if ($iar.AsyncWaitHandle.WaitOne(250, $false)) {
      $client.EndConnect($iar)
      return $true
    }
    return $false
  } catch {
    return $false
  } finally {
    $client.Close()
  }
}

# Start local Node server silently if port 3000 is not already listening
if (-not (Test-PortOpen -TargetPort $Port)) {
  $nodeExe = (Get-Command node -ErrorAction SilentlyContinue).Source
  if (-not $nodeExe -and (Test-Path 'C:\Program Files\nodejs\node.exe')) {
    $nodeExe = 'C:\Program Files\nodejs\node.exe'
  }
  if (-not $nodeExe) {
    Add-Type -AssemblyName PresentationFramework
    [System.Windows.MessageBox]::Show('Node.js was not found. Please install Node.js and try again.', 'AlgoRecall') | Out-Null
    exit 1
  }

  Start-Process -FilePath $nodeExe -ArgumentList 'server.js' -WorkingDirectory $RepoRoot -WindowStyle Hidden

  $ready = $false
  for ($i = 0; $i -lt 32; $i++) {
    Start-Sleep -Milliseconds 250
    if (Test-PortOpen -TargetPort $Port) {
      $ready = $true
      break
    }
  }
  if (-not $ready) {
    Add-Type -AssemblyName PresentationFramework
    [System.Windows.MessageBox]::Show("AlgoRecall server did not start on $Url.", 'AlgoRecall') | Out-Null
    exit 1
  }
} else {
  # Warn if port 3000 is held by an older server without /api/local-backup
  try {
    Invoke-WebRequest -Uri "$Url/api/local-backup" -UseBasicParsing -TimeoutSec 2 | Out-Null
  } catch {
    Add-Type -AssemblyName PresentationFramework
    [System.Windows.MessageBox]::Show("Port $Port is already running an older server without local PC auto-save (/api/local-backup). Close the old server and relaunch AlgoRecall to enable disk backup.", 'AlgoRecall') | Out-Null
  }
}

# Prefer standalone app-mode window in Chrome or Edge (no tabs or address bar)
$browserCandidates = @(
  'C:\Program Files\Google\Chrome\Application\chrome.exe',
  'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
  'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Microsoft\Edge\Application\msedge.exe'
)

$browser = $browserCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($browser) {
  Start-Process -FilePath $browser -ArgumentList "--app=$Url", '--window-size=1366,860'
} else {
  Start-Process -FilePath $Url
}
