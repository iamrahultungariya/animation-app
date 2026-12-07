param(
  [string]$CompositionId = "ShortsVideo",
  [int]$ChunkSize = 95,
  [int]$TotalFrames = 0,
  [string]$OutputFile = "out\final.mp4",
  [switch]$SkipValidate
)

$ErrorActionPreference = "Stop"
$Entry = "src/remotion/index.ts"

if (-not $SkipValidate) {
  Write-Host "Running pre-render engine validation..."
  npm run validate
  if ($LASTEXITCODE -ne 0) {
    throw "Pre-render validation failed with exit code $LASTEXITCODE. Fix reported errors before rendering."
  }
}

if ($TotalFrames -le 0) {
  $compText = (npx remotion compositions $Entry 2>&1) | Out-String
  if ($compText -match "(?m)\b$([regex]::Escape($CompositionId))\s+\d+\s+\d+x\d+\s+(\d+)\b") {
    $TotalFrames = [int]$Matches[1]
  } else {
    throw "Could not detect frame count for '$CompositionId'. Pass -TotalFrames <count>."
  }
}

Write-Host "Bundling '$Entry' once for fast chunk rendering..."
npx remotion bundle $Entry --out-dir out\.bundle
if ($LASTEXITCODE -ne 0) {
  throw "Remotion bundle failed with exit code $LASTEXITCODE"
}

Write-Host "Rendering '$CompositionId' ($TotalFrames frames) in chunks of $ChunkSize frames..."

New-Item -ItemType Directory -Force -Path out\chunks | Out-Null
Remove-Item out\chunks\*.mp4 -ErrorAction SilentlyContinue

for ($start = 0; $start -lt $TotalFrames; $start += $ChunkSize) {
  $end = [Math]::Min($start + $ChunkSize - 1, $TotalFrames - 1)
  $idx = "{0:D3}" -f [int]([Math]::Floor($start / $ChunkSize) + 1)
  $chunkPath = "out\chunks\chunk_$idx.mp4"
  Write-Host "-> Rendering chunk $idx (frames $start-$end)..."
  npx remotion render out\.bundle $CompositionId $chunkPath --frames="$start-$end" --codec=h264 --crf=18 --concurrency=50%
  if ($LASTEXITCODE -ne 0) {
    throw "Remotion chunk $idx failed with exit code $LASTEXITCODE"
  }
}

$ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
if ($ffmpegCmd) {
  $FFMPEG = $ffmpegCmd.Source
} else {
  $FFMPEG = python -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"
}

Get-ChildItem out\chunks\chunk_*.mp4 | Sort-Object Name | ForEach-Object { "file '$($_.FullName)'" } | Set-Content -Encoding ASCII out\chunks.txt
& $FFMPEG -y -f concat -safe 0 -i out\chunks.txt -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k $OutputFile
if ($LASTEXITCODE -ne 0) {
  throw "FFmpeg merge failed with exit code $LASTEXITCODE"
}

Write-Host "Done! Merged video saved to $OutputFile"
