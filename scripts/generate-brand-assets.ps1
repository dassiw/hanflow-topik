param(
  [Parameter(Mandatory = $true)]
  [string]$LogoSource,
  [Parameter(Mandatory = $true)]
  [string]$FeatureSource
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root "public"
$iconsDir = Join-Path $publicDir "icons"
$playAssetsDir = Join-Path $root "play-store\assets"
$androidResDir = Join-Path $root "android\app\src\main\res"

New-Item -ItemType Directory -Force -Path $iconsDir | Out-Null
New-Item -ItemType Directory -Force -Path $playAssetsDir | Out-Null

function Save-SquareResized {
  param([System.Drawing.Image]$SrcImg, [string]$OutPath, [int]$Size, [double]$PaddingFraction = 0.0, [System.Drawing.Color]$BgColor)
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear($BgColor)

  # Center-crop source to square first
  $minSide = [Math]::Min($SrcImg.Width, $SrcImg.Height)
  $srcX = [int](($SrcImg.Width - $minSide) / 2)
  $srcY = [int](($SrcImg.Height - $minSide) / 2)
  $srcRect = New-Object System.Drawing.Rectangle($srcX, $srcY, $minSide, $minSide)

  $pad = [int]([Math]::Round($Size * $PaddingFraction))
  $drawSize = $Size - ($pad * 2)
  $destRect = New-Object System.Drawing.Rectangle($pad, $pad, $drawSize, $drawSize)

  $g.DrawImage($SrcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()

  $dir = Split-Path -Parent $OutPath
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function Save-RoundLauncher {
  param([System.Drawing.Image]$SrcImg, [string]$OutPath, [int]$Size)
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)

  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddEllipse(1, 1, $Size - 2, $Size - 2)
  $g.SetClip($path)
  $g.Clear([System.Drawing.Color]::White)

  $minSide = [Math]::Min($SrcImg.Width, $SrcImg.Height)
  $srcX = [int](($SrcImg.Width - $minSide) / 2)
  $srcY = [int](($SrcImg.Height - $minSide) / 2)
  $srcRect = New-Object System.Drawing.Rectangle($srcX, $srcY, $minSide, $minSide)
  $destRect = New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)
  $g.DrawImage($SrcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

  $path.Dispose()
  $g.Dispose()
  $dir = Split-Path -Parent $OutPath
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function Save-CoverBanner {
  param([System.Drawing.Image]$SrcImg, [string]$OutPath, [int]$TargetW, [int]$TargetH)
  $bmp = New-Object System.Drawing.Bitmap($TargetW, $TargetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::FromArgb(245, 246, 250))

  $targetAspect = $TargetW / [double]$TargetH
  $srcAspect = $SrcImg.Width / [double]$SrcImg.Height

  if ($srcAspect -gt $targetAspect) {
    $cropH = $SrcImg.Height
    $cropW = [int]([Math]::Round($cropH * $targetAspect))
    $cropX = [int](($SrcImg.Width - $cropW) / 2)
    $cropY = 0
  } else {
    $cropW = $SrcImg.Width
    $cropH = [int]([Math]::Round($cropW / $targetAspect))
    $cropX = 0
    $cropY = [int](($SrcImg.Height - $cropH) / 2)
  }

  $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
  $destRect = New-Object System.Drawing.Rectangle(0, 0, $TargetW, $TargetH)
  $g.DrawImage($SrcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()

  $dir = Split-Path -Parent $OutPath
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

$logoImg = [System.Drawing.Image]::FromFile($LogoSource)
$featImg = [System.Drawing.Image]::FromFile($FeatureSource)

try {
  $white = [System.Drawing.Color]::White
  $transparent = [System.Drawing.Color]::Transparent

  # Web & PWA icons
  Save-SquareResized $logoImg (Join-Path $publicDir "logo.png") 512 0.0 $white
  Save-SquareResized $logoImg (Join-Path $publicDir "favicon.png") 64 0.0 $white
  Save-SquareResized $logoImg (Join-Path $publicDir "apple-touch-icon.png") 180 0.0 $white
  Save-SquareResized $logoImg (Join-Path $iconsDir "icon-192.png") 192 0.0 $white
  Save-SquareResized $logoImg (Join-Path $iconsDir "icon-512.png") 512 0.0 $white
  Save-SquareResized $logoImg (Join-Path $iconsDir "icon-maskable-512.png") 512 0.12 $white

  # Play Console Store Assets
  Save-SquareResized $logoImg (Join-Path $playAssetsDir "icon-512.png") 512 0.0 $white
  Save-CoverBanner $featImg (Join-Path $playAssetsDir "feature-graphic-1024x500.png") 1024 500

  # Android mipmap & splash assets (when android project exists)
  if (Test-Path $androidResDir) {
    $densities = @(
      @{ name = "mdpi"; launcher = 48; adaptive = 108 },
      @{ name = "hdpi"; launcher = 72; adaptive = 162 },
      @{ name = "xhdpi"; launcher = 96; adaptive = 216 },
      @{ name = "xxhdpi"; launcher = 144; adaptive = 324 },
      @{ name = "xxxhdpi"; launcher = 192; adaptive = 432 }
    )

    foreach ($d in $densities) {
      $mipDir = Join-Path $androidResDir ("mipmap-" + $d.name)
      Save-SquareResized $logoImg (Join-Path $mipDir "ic_launcher.png") $d.launcher 0.0 $white
      Save-RoundLauncher $logoImg (Join-Path $mipDir "ic_launcher_round.png") $d.launcher
      # Adaptive icon foreground uses 16% safe padding (~68% artwork center)
      Save-SquareResized $logoImg (Join-Path $mipDir "ic_launcher_foreground.png") $d.adaptive 0.16 $transparent
    }

    $bgXml = @"
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#FFFFFF</color>
</resources>
"@
    $valuesDir = Join-Path $androidResDir "values"
    if (-not (Test-Path $valuesDir)) { New-Item -ItemType Directory -Force -Path $valuesDir | Out-Null }
    Set-Content -Path (Join-Path $valuesDir "ic_launcher_background.xml") -Value $bgXml -Encoding UTF8

    # Update Capacitor splash drawables if present
    $splashTargets = Get-ChildItem -Path $androidResDir -Recurse -Filter "splash.png" -ErrorAction SilentlyContinue
    foreach ($st in $splashTargets) {
      $existing = [System.Drawing.Image]::FromFile($st.FullName)
      $w = $existing.Width
      $h = $existing.Height
      $existing.Dispose()

      $sbmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      $sg = [System.Drawing.Graphics]::FromImage($sbmp)
      $sg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $sg.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $sg.Clear([System.Drawing.Color]::FromArgb(245, 246, 250))

      $logoDim = [int]([Math]::Min($w, $h) * 0.36)
      $lx = [int](($w - $logoDim) / 2)
      $ly = [int](($h - $logoDim) / 2)
      $minSide = [Math]::Min($logoImg.Width, $logoImg.Height)
      $sx = [int](($logoImg.Width - $minSide) / 2)
      $sy = [int](($logoImg.Height - $minSide) / 2)
      $sg.DrawImage(
        $logoImg,
        (New-Object System.Drawing.Rectangle($lx, $ly, $logoDim, $logoDim)),
        (New-Object System.Drawing.Rectangle($sx, $sy, $minSide, $minSide)),
        [System.Drawing.GraphicsUnit]::Pixel
      )
      $sg.Dispose()
      $sbmp.Save($st.FullName, [System.Drawing.Imaging.ImageFormat]::Png)
      $sbmp.Dispose()
    }
  }

  Write-Output "BRAND ASSETS GENERATED SUCCESSFULLY"
} finally {
  $logoImg.Dispose()
  $featImg.Dispose()
}
