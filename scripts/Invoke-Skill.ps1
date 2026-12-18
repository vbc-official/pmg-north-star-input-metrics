<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-north-star-input-metrics.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-north-star-input-metrics'
)

$ErrorActionPreference = 'Stop'
$SkillId = '272'
$SkillSlug = 'pmg-north-star-input-metrics'
$RepoUrl = 'https://github.com/vbc-official/pmg-north-star-input-metrics.git'

$RequiredInputs = @(
    @{ Field = 'Product Value Proposition & Business Model'; Detail = 'How customers get recurring value and how the company monetizes (SaaS, usage, marketplace, ad-supported).' },
    @{ Field = 'Current KPIs & Telemetry'; Detail = 'Existing dashboards, retention cohorts, and core action events currently tracked.' },
    @{ Field = 'Squad Structure'; Detail = 'Product teams (e.g., Acquisition, Activation, Core Workflow, Monetization) that need aligned input goals.' },
    @{ Field = 'Strategic Horizon'; Detail = '12-month product priorities and key growth bottlenecks.' }
)
$Checklist = @(
    'North Star Metric definition and rationale tying customer value to long-term revenue.',
    'Visual/structured Metric Driver Tree mapping NSM -> Breadth/Depth/Frequency -> Squad Input Levers.',
    'Guardrail Counter-Metric pairing table for each squad.',
    'Metric Dictionary with exact formulas, filters, and data-source owners.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Defining North Star Metrics and Actionable Team Input Levers'
            Category = 'Product Management & Agile'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
