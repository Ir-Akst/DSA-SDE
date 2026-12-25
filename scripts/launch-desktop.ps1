$ErrorActionPreference = 'Stop'

$Port = 3000
$Url = "http://localhost:$Port"
$ProbeUrl = "http://127.0.0.1:$Port/api/local-backup"
$RepoRoot = Split-Path -Parent $PSScriptRoot

# Guard against rapid double-clicks launching duplicate servers or stacked dialogs
$createdNew = $false
$mutex = New-Object System.Threading.Mutex($true, 'Local\AlgoRecallDesktopLauncher', [ref]$createdNew)
if (-not $createdNew) {
  exit 0
}

function Show-AlgoAlert {
  param([string]$Message)
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show($Message, 'AlgoRecall') | Out-Null
}

function Test-PortOpen {
  param([int]$TargetPort)
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $iar = $client.BeginConnect('127.0.0.1', $TargetPort, $null, $null)
    if ($iar.AsyncWaitHandle.WaitOne(200, $false)) {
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

# Probe IPv4 directly (avoids PowerShell localhost -> IPv6 ::1 fallback timeout)
function Get-LocalBackupProbe {
  try {
    $req = [System.Net.HttpWebRequest]::Create($ProbeUrl)
    $req.Method = 'GET'
    $req.Proxy = $null
    $req.Timeout = 2000
    $req.ReadWriteTimeout = 2000
    $resp = $req.GetResponse()
    try {
      $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
      $body = $reader.ReadToEnd()
      $reader.Close()
      return @{ Status = [int]$resp.StatusCode; Body = $body }
    } finally {
      $resp.Close()
    }
  } catch [System.Net.WebException] {
    $httpResp = $_.Exception.Response
    if ($httpResp) {
      $code = [int]$httpResp.StatusCode
      $httpResp.Close()
      return @{ Status = $code; Body = '' }
    }
    return @{ Status = 0; Body = $_.Exception.Message }
  } catch {
    return @{ Status = 0; Body = $_.Exception.Message }
  }
}

function Get-RepoServerPid {
  try {
    $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $conn) { return $null }
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId=$($conn.OwningProcess)" -ErrorAction SilentlyContinue
    if ($proc -and $proc.Name -match '^node(\.exe)?$' -and $proc.CommandLine -like '*server.js*') {
      # Verify it belongs to this workspace (or relative 'server.js' started from RepoRoot)
      $normalizedCmd = $proc.CommandLine.ToLower()
      $normalizedRoot = $RepoRoot.ToLower()
      if ($normalizedCmd.Contains($normalizedRoot) -or $normalizedCmd -match 'node(\.exe)?"?\s+"?server\.js"?\s*$') {
        return [int]$conn.OwningProcess
      }
    }
  } catch {}
  return $null
}

function Start-AlgoServer {
  $nodeExe = (Get-Command node -ErrorAction SilentlyContinue).Source
  if (-not $nodeExe -and (Test-Path 'C:\Program Files\nodejs\node.exe')) {
    $nodeExe = 'C:\Program Files\nodejs\node.exe'
  }
  if (-not $nodeExe) {
    Show-AlgoAlert 'Node.js was not found. Please install Node.js and try again.'
    exit 1
  }

  Start-Process -FilePath $nodeExe -ArgumentList 'server.js' -WorkingDirectory $RepoRoot -WindowStyle Hidden

  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 150
    $probe = Get-LocalBackupProbe
    if ($probe.Status -eq 200) {
      return $true
    }
  }
  return $false
}

try {
  if (-not (Test-PortOpen -TargetPort $Port)) {
    if (-not (Start-AlgoServer)) {
      Show-AlgoAlert "AlgoRecall server did not start cleanly on $Url."
      exit 1
    }
  } else {
    $probe = Get-LocalBackupProbe
    if ($probe.Status -ne 200) {
      # If port 3000 is held by an older AlgoRecall server, restart it seamlessly
      $oldPid = Get-RepoServerPid
      if ($oldPid) {
        Stop-Process -Id $oldPid -Force -ErrorAction SilentlyContinue
        Start-Sleep -Milliseconds 250
        if (-not (Start-AlgoServer)) {
          Show-AlgoAlert "AlgoRecall restarted server did not respond on $Url."
          exit 1
        }
      } elseif ($probe.Status -eq 404) {
        Show-AlgoAlert "Port $Port is already used by another app (HTTP 404 on /api/local-backup). Close it and relaunch AlgoRecall."
        exit 1
      }
    }
  }

  # Prefer standalone app-mode window in Chrome or Edge (no tabs or address bar)
  $browserCandidates = @(
    'C:\Program Files\Google\Chrome\Application\chrome.exe',
    'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
  )

  $browser = $browserCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($browser) {
    Start-Process -FilePath $browser -ArgumentList "--app=$Url", '--window-size=1366,860'
  } else {
    Start-Process -FilePath $Url
  }
} finally {
  if ($createdNew) {
    try { $mutex.ReleaseMutex() } catch {}
  }
  $mutex.Dispose()
}
