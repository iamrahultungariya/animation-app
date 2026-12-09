$ErrorActionPreference = "Stop"

$TotalFrames = 450
$ChunkSize = 60
$Concurrency = 3
$CompositionId = "Short04SantaChase"
$OutDir = "out\short04_chunks"
$FinalOut = "out\short04_santa_chase_final.mp4"

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$ChunkFiles = @()
$ChunkIndex = 0

for ($Start = 0; $Start -lt $TotalFrames; $Start += $ChunkSize) {
    $End = [Math]::Min($Start + $ChunkSize - 1, $TotalFrames - 1)
    $ChunkName = ("chunk_{0:D3}_{1:D3}-{2:D3}.mp4" -f $ChunkIndex, $Start, $End)
    $ChunkPath = Join-Path $OutDir $ChunkName
    $ChunkFiles += $ChunkPath

    if ((Test-Path $ChunkPath) -and ((Get-Item $ChunkPath).Length -gt 10240)) {
        Write-Host "[SKIP] $ChunkName already rendered" -ForegroundColor Yellow
    } else {
        Write-Host "[RENDER] $ChunkName (frames $Start-$End, concurrency=$Concurrency)" -ForegroundColor Cyan
        npx remotion render src/remotion/index.ts $CompositionId $ChunkPath --frames="$Start-$End" --concurrency=$Concurrency
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] Failed on $ChunkName. Re-run this script to resume from here." -ForegroundColor Red
            exit $LASTEXITCODE
        }
    }
    $ChunkIndex++
}

$ConcatList = Join-Path $OutDir "concat_list.txt"
$ChunkFiles | ForEach-Object {
    $AbsPath = (Resolve-Path $_).Path -replace '\\', '/'
    "file '$AbsPath'"
} | Set-Content -Path $ConcatList -Encoding ASCII

Write-Host "[MERGE] Merging $($ChunkFiles.Count) chunks with ffmpeg -> $FinalOut" -ForegroundColor Green
ffmpeg -y -f concat -safe 0 -i $ConcatList -c copy $FinalOut
if ($LASTEXITCODE -eq 0) {
    Write-Host "[DONE] Final video ready: $FinalOut" -ForegroundColor Green
}
