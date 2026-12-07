$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$project = (Get-Location).Path
$out = Join-Path $project 'docs\image-review'
New-Item -ItemType Directory -Force -Path $out | Out-Null
function Crop-Fill($graphics, $image, $x, $y, $w, $h) {
  $target = $w / $h
  $source = $image.Width / $image.Height
  if ($source -gt $target) { $sw = [int]($image.Height * $target); $sx = [int](($image.Width - $sw) / 2); $src = [System.Drawing.Rectangle]::new($sx, 0, $sw, $image.Height) }
  else { $sh = [int]($image.Width / $target); $sy = [int](($image.Height - $sh) / 2); $src = [System.Drawing.Rectangle]::new(0, $sy, $image.Width, $sh) }
  $dst = [System.Drawing.Rectangle]::new($x, $y, $w, $h)
  $graphics.DrawImage($image, $dst, $src, [System.Drawing.GraphicsUnit]::Pixel)
}
function Make-Sheet($file, $title, $cards) {
  $bmp = [System.Drawing.Bitmap]::new(1320, 520)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::White)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $blue = [System.Drawing.ColorTranslator]::FromHtml('#0E5285')
  $green = [System.Drawing.ColorTranslator]::FromHtml('#94C000')
  $headerFont = [System.Drawing.Font]::new('Arial', 21, [System.Drawing.FontStyle]::Bold)
  $titleFont = [System.Drawing.Font]::new('Arial', 14, [System.Drawing.FontStyle]::Bold)
  $bodyFont = [System.Drawing.Font]::new('Arial', 11, [System.Drawing.FontStyle]::Regular)
  $smallFont = [System.Drawing.Font]::new('Arial', 10, [System.Drawing.FontStyle]::Regular)
  $g.DrawString($title, $headerFont, [System.Drawing.SolidBrush]::new($blue), 24, 18)
  $cardW = 408; $gap = 24; $left = 24
  for ($i = 0; $i -lt 3; $i++) {
    $card = $cards[$i]; $x = $left + $i * ($cardW + $gap)
    $imagePath = if ([System.IO.Path]::IsPathRooted($card.path)) { $card.path } else { Join-Path $project $card.path }
    $im = [System.Drawing.Image]::FromFile($imagePath)
    Crop-Fill $g $im $x 64 $cardW 250
    $im.Dispose()
    $g.FillRectangle([System.Drawing.SolidBrush]::new($green), $x, 314, 7, 174)
    $g.DrawString($card.title, $titleFont, [System.Drawing.SolidBrush]::new($blue), $x + 16, 320)
    $brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(36, 36, 36))
    $rect = [System.Drawing.RectangleF]::new([single]($x + 16), [single]346, [single]($cardW - 24), [single]68)
    $g.DrawString($card.caption, $bodyFont, $brush, $rect)
    $brush.Dispose()
    if ($card.url) {
      $sourceRect = [System.Drawing.RectangleF]::new([single]($x + 16), [single]414, [single]($cardW - 24), [single]46)
      $g.DrawString("Pexels · $($card.url)", $smallFont, [System.Drawing.SolidBrush]::new($blue), $sourceRect)
    }
    if ($card.selected) { $g.DrawString('SELECTED', $smallFont, [System.Drawing.SolidBrush]::new($blue), $x + 16, 466) }
  }
  $bmp.Save((Join-Path $out $file), [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $headerFont.Dispose(); $titleFont.Dispose(); $bodyFont.Dispose(); $smallFont.Dispose(); $g.Dispose(); $bmp.Dispose()
}
$heroCards = @(
  @{path='public\images\homepage\guided-rehabilitation.jpg'; title='Candidate 1 · selected'; caption='Guided mobility stretch; warm neutrals complement Medivue Blue and White Smoke.'; selected=$true},
  @{path='C:\Users\navee\Downloads\pexels-yankrukov-5793695.jpg'; title='Candidate 2'; caption='Close-up shoulder treatment; bright neutral tones suit the white UI.'; selected=$false},
  @{path='public\images\clinics\illustrative-physiotherapy-clinic.jpg'; title='Candidate 3'; caption='Bright treatment room; white walls harmonise with the approved palette.'; selected=$false}
)
$aboutCards = @(
  @{path='public\images\about\patient-centred-consultation.jpg'; title='Candidate 1 · selected'; caption='Patient conversation; soft neutrals and daylight support the blue-and-white UI.'; selected=$true},
  @{path='public\images\womens-health\health-consultation.jpg'; title='Candidate 2'; caption='Clinical consultation; bright whites and natural tones fit White Smoke.'; selected=$false},
  @{path='public\images\weight-management\nutrition-consultation.jpg'; title='Candidate 3'; caption='Food consultation; fresh greens complement Citrus Green naturally.'; selected=$false}
)
$women = @(
  @{path='public\images\womens-health\health-consultation.jpg'; title='Candidate 1 · selected'; caption='Blood-pressure consultation; respectful and bright, with a calm neutral palette.'; selected=$true},
  @{path='public\images\about\patient-centred-consultation.jpg'; title='Candidate 2'; caption='Patient conversation; natural light and soft neutrals complement White Smoke.'; selected=$false},
  @{path='public\images\womens-health\pregnancy-movement.jpg'; title='Candidate 3'; caption='Pregnancy movement; soft neutral setting harmonises with Medivue Blue.'; selected=$false}
)
$weight = @(
  @{path='public\images\weight-management\nutrition-consultation.jpg'; title='Candidate 1 · selected'; caption='Nutrition discussion; fresh greens complement Citrus Green naturally.'; selected=$true},
  @{path='public\images\weight-management\guided-functional-fitness.jpg'; title='Candidate 2'; caption='Supervised functional exercise; neutral gym colours work with blue UI.'; selected=$false},
  @{path='public\images\lifestyle\active-rehabilitation.jpg'; title='Candidate 3'; caption='Solo movement exercise; bright whites complement White Smoke.'; selected=$false}
)
$rehab = @(
  @{path='public\images\rehabilitation\sports-physiotherapy.jpg'; title='Candidate 1 · selected'; caption='Sports recovery; natural green field complements Citrus Green.'; selected=$true},
  @{path='public\images\rehabilitation\orthopaedic-mobility.jpg'; title='Candidate 2'; caption='Knee taping; neutral tones complement the blue and white UI.'; selected=$false},
  @{path='public\images\homepage\guided-rehabilitation.jpg'; title='Candidate 3'; caption='Guided movement; bright neutral room works with White Smoke.'; selected=$false}
)
$services = @(
  @{path='public\images\services\occupational-therapy.jpg'; title='Occupational therapy'; caption='Therapy putty exercise; neutral tones suit the blue-and-white UI.'; selected=$true},
  @{path='public\images\weight-management\nutrition-consultation.jpg'; title='Nutrition and dietetics'; caption='Food discussion; fresh greens complement Citrus Green.'; selected=$true},
  @{path='public\images\services\elder-care.jpg'; title='Elder care'; caption='Care at home; warm neutrals complement White Smoke.'; selected=$true}
)
Make-Sheet 'homepage-candidates.jpg' 'Homepage rehabilitation hero · Pexels shortlist' $heroCards
Make-Sheet 'about-candidates.jpg' 'About Medivue · Pexels shortlist' $aboutCards
Make-Sheet 'womens-health-candidates.jpg' "Women's health · Pexels shortlist" $women
Make-Sheet 'weight-management-candidates.jpg' 'Weight management and fitness · Pexels shortlist' $weight
Make-Sheet 'rehabilitation-candidates.jpg' 'Specialised rehabilitation · Pexels shortlist' $rehab
Make-Sheet 'services-candidates.jpg' 'Service image selections · Pexels' $services
$speechLanguage = @(
  @{path='docs\image-review\candidates\speech-flashcards-selected.jpg'; title='Selected · Gustavo Fring'; caption='Teacher using picture flashcards; bright neutral light. A language-learning concept, not a clinical session.'; url='pexels.com/photo/woman-holding-card-illustrations-7156130/'; selected=$true},
  @{path='docs\image-review\candidates\speech-talk-tiles.jpg'; title='Shortlist · Markus Winkler'; caption='The word “Talk” on neutral letter tiles; direct communication concept, but no human interaction.'; url='pexels.com/photo/the-word-talk-is-spelled-out-in-scrabble-letters-18512922/'; selected=$false},
  @{path='docs\image-review\candidates\speech-picture-card.jpg'; title='Shortlist · Yan Krukau'; caption='Teacher holding a picture card; clear learning activity, though the bright yellow seat is visually dominant.'; url='pexels.com/photo/woman-in-blue-denim-jeans-sitting-on-yellow-bean-bag-holding-a-picture-card-8613122/'; selected=$false}
)
$homeNursing = @(
  @{path='docs\image-review\candidates\home-blood-pressure-selected.jpg'; title='Selected · Antoni Shkraba'; caption='Healthcare worker checking blood pressure at home; bright setting and supportive interaction.'; url='pexels.com/photo/woman-measuring-the-blood-pressure-of-an-elderly-man-with-a-blood-pressure-monitor-7345476/'; selected=$true},
  @{path='docs\image-review\candidates\home-care-assistance.jpg'; title='Shortlist · Thirdman'; caption='Healthcare worker assisting a patient at home; gentle interaction, but portrait framing is less flexible for cards.'; url='pexels.com/photo/a-doctor-holding-a-patient-s-arm-7659686/'; selected=$false},
  @{path='docs\image-review\candidates\home-in-bed-care.jpg'; title='Shortlist · Pavel Danilyuk'; caption='Home visit at a bedside; reads as emergency or acute care because of uniform and setting.'; url='pexels.com/photo/paramedic-checking-on-a-woman-6753262/'; selected=$false}
)
Make-Sheet 'speech-language-candidates.jpg' 'Speech & language · illustrative shortlist' $speechLanguage
Make-Sheet 'home-nursing-candidates.jpg' 'Home Nursing · illustrative shortlist' $homeNursing
Get-ChildItem $out -Filter '*.jpg' | Select-Object Name, Length




