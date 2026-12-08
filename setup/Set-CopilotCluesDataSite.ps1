<#
.SYNOPSIS
  Legt die Daten-Website für Copilot Clues an (optional) und setzt sie als Tenant-Standard.
  Creates the Copilot Clues data site (optional) and sets it as tenant-wide default.

.DESCRIPTION
  Benötigt das Modul Microsoft.Online.SharePoint.PowerShell (SharePoint Online Management Shell)
  und die Rolle SharePoint-Administrator. Das Konto braucht KEINE Lizenz.

  Die Listen legt NICHT dieses Skript an, sondern der Einrichtungs-Assistent in der App –
  ausgeführt von der Person, die hier als Besitzer eingetragen wird.

.EXAMPLE
  ./Set-CopilotCluesDataSite.ps1 -TenantName contoso -Owner anna.muster@contoso.com -CreateSite

.EXAMPLE
  ./Set-CopilotCluesDataSite.ps1 -TenantName contoso -SiteUrl https://contoso.sharepoint.com/sites/adoption -AppCatalogUrl https://contoso.sharepoint.com/sites/appcatalog
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)] [string] $TenantName,
  [string] $SiteUrl,
  [string] $Owner,
  [string] $Title = "Copilot Clues",
  [switch] $CreateSite,
  [int] $Lcid = 1031,
  [int] $TimeZoneId = 4,
  [string] $AppCatalogUrl
)

$ErrorActionPreference = "Stop"
if (-not (Get-Module -ListAvailable -Name Microsoft.Online.SharePoint.PowerShell)) {
  Write-Host "Installiere SharePoint Online Management Shell ..." -ForegroundColor Cyan
  Install-Module Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser -Force
}

$admin = "https://$TenantName-admin.sharepoint.com"
if (-not $SiteUrl) { $SiteUrl = "https://$TenantName.sharepoint.com/sites/copilot-clues" }
Connect-SPOService -Url $admin

if ($CreateSite) {
  if (-not $Owner) { throw "Für -CreateSite bitte -Owner angeben (Person mit Lizenz, die den Assistenten ausführt)." }
  $exists = $null
  try { $exists = Get-SPOSite -Identity $SiteUrl -ErrorAction Stop } catch { $exists = $null }
  if ($exists) {
    Write-Host "Website existiert bereits: $SiteUrl" -ForegroundColor Yellow
  } else {
    Write-Host "Lege Kommunikationswebsite an: $SiteUrl" -ForegroundColor Cyan
    New-SPOSite -Url $SiteUrl -Owner $Owner -Title $Title -Template "SITEPAGEPUBLISHING#0" -LocaleId $Lcid -TimeZoneId $TimeZoneId -StorageQuota 1024
  }
}

$catalog = $AppCatalogUrl
if (-not $catalog) {
  $catalog = (Get-SPOSite -Template "APPCATALOG#0" -Limit All | Select-Object -First 1).Url
}
if (-not $catalog) { throw "Kein Tenant-App-Katalog gefunden. Bitte zuerst im SharePoint Admin Center unter 'Weitere Features > Apps' öffnen." }

Write-Host "Setze Tenant-Standard CopilotClues.DataSiteUrl = $SiteUrl" -ForegroundColor Cyan
Set-SPOStorageEntity -Site $catalog -Key "CopilotClues.DataSiteUrl" -Value $SiteUrl -Description "Copilot Clues: Website mit den Spieldaten" -Comments "" -StoreType Tenant
Get-SPOStorageEntity -Site $catalog -Key "CopilotClues.DataSiteUrl"

Write-Host ""
Write-Host "Fertig. Nächster Schritt: $Owner öffnet die App in Teams oder auf $SiteUrl und startet die Einrichtung." -ForegroundColor Green
