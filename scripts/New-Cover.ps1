param(
    [Parameter(Mandatory = $false)]
    [string]$OutputPath = ".\AssettoCorsa4PLAN\AssettoCorsa4PLAN.jpeg"
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$fullPath = [System.IO.Path]::GetFullPath($OutputPath)
$parent = [System.IO.Path]::GetDirectoryName($fullPath)
New-Item -ItemType Directory -Force -Path $parent | Out-Null

$width = 1024
$height = 1024
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

try {
    $bg = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
    $gradient = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        $bg,
        [System.Drawing.Color]::FromArgb(10, 17, 26),
        [System.Drawing.Color]::FromArgb(29, 42, 54),
        45
    )
    $graphics.FillRectangle($gradient, $bg)
    $gradient.Dispose()

    # Soft track-glow rings.
    $glowPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(32, 89, 190, 255), 52)
    $graphics.DrawEllipse($glowPen, 105, 130, 800, 700)
    $glowPen.Dispose()

    # Stylized circuit path.
    $track = New-Object System.Drawing.Drawing2D.GraphicsPath
    $track.AddBezier(150, 640, 90, 300, 330, 170, 480, 300)
    $track.AddBezier(480, 300, 610, 415, 750, 230, 835, 365)
    $track.AddBezier(835, 365, 950, 545, 740, 775, 600, 700)
    $track.AddBezier(600, 700, 460, 625, 360, 850, 230, 780)
    $track.AddBezier(230, 780, 130, 725, 170, 660, 150, 640)

    $outerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(215, 8, 12, 18), 70)
    $graphics.DrawPath($outerPen, $track)
    $outerPen.Dispose()

    $roadPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 91, 108, 124), 47)
    $graphics.DrawPath($roadPen, $track)
    $roadPen.Dispose()

    $centerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(225, 233, 241, 247), 3)
    $centerPen.DashPattern = @(8.0, 11.0)
    $graphics.DrawPath($centerPen, $track)
    $centerPen.Dispose()
    $track.Dispose()

    # Red/white start-finish bars.
    for ($i = 0; $i -lt 8; $i++) {
        $x = 390 + ($i * 28)
        $color = if ($i % 2 -eq 0) { [System.Drawing.Color]::FromArgb(255, 244, 246, 249) } else { [System.Drawing.Color]::FromArgb(255, 220, 57, 48) }
        $brush = New-Object System.Drawing.SolidBrush($color)
        $graphics.FillRectangle($brush, $x, 440, 18, 76)
        $brush.Dispose()
    }

    $titleFont = New-Object System.Drawing.Font("Arial", 76, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $subtitleFont = New-Object System.Drawing.Font("Arial", 43, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $smallFont = New-Object System.Drawing.Font("Arial", 25, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 246, 249, 252))
    $red = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 235, 65, 53))
    $muted = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(230, 176, 195, 211))

    $graphics.DrawString("ASSETTO CORSA", $titleFont, $white, 84, 74)
    $graphics.DrawString("NUCLEUS", $subtitleFont, $red, 88, 842)
    $graphics.DrawString("4 PLAYER LAN HANDLER", $smallFont, $muted, 92, 911)

    $titleFont.Dispose()
    $subtitleFont.Dispose()
    $smallFont.Dispose()
    $white.Dispose()
    $red.Dispose()
    $muted.Dispose()

    $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" } | Select-Object -First 1
    $parameters = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $parameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]92)
    $bitmap.Save($fullPath, $encoder, $parameters)
    $parameters.Dispose()
}
finally {
    $graphics.Dispose()
    $bitmap.Dispose()
}

Write-Host "Cover generated: $fullPath" -ForegroundColor Green
