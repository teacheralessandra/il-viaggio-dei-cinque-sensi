param(
  [int]$Port = 8080,
  [switch]$NoBrowser
)

$Root = (Resolve-Path $PSScriptRoot).Path
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".mjs"  = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".mp3"  = "audio/mpeg"
  ".webm" = "video/webm"
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host ""
Write-Host "  IL VIAGGIO DEI CINQUE SENSI" -ForegroundColor Yellow
Write-Host "  Server attivo su: $Prefix" -ForegroundColor Green
Write-Host "  Chiudi questa finestra per fermare il server." -ForegroundColor Gray
Write-Host ""

if (-not $NoBrowser) {
  Start-Process $Prefix
}

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $Request = $Context.Request
    $Response = $Context.Response

    $RelPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($RelPath)) {
      $RelPath = "index.html"
    }

    $Candidate = Join-Path $Root ($RelPath -replace '/', '\')
    $FullPath = [System.IO.Path]::GetFullPath($Candidate)

    if ($FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path $FullPath -PathType Leaf)) {
      $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
      $Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Response.Headers.Add("Cache-Control", "no-cache")
      $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
      $Response.ContentLength64 = $Bytes.Length
      $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      $Response.StatusCode = 200
    } else {
      $Response.StatusCode = 404
      $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 - File non trovato")
      $Response.OutputStream.Write($NotFound, 0, $NotFound.Length)
    }

    $Response.OutputStream.Close()
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
