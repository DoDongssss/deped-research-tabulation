<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Official Result</title>
    <style>
        @page {
            margin: 0.5in;
            size: A4 portrait;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            color: #000000;
            line-height: 1.2;
            background: #ffffff;
            position: relative;
            height: 100vh;
        }
        
        .blank-section {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 50%;
            background: #ffffff;
        }
        
        .content-section {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 50%;
            padding: 15px;
            box-sizing: border-box;
            overflow: hidden;
        }
        
        .header {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 3px solid #000000;
            padding-bottom: 10px;
        }
        
        .header h1 {
            margin: 0 0 8px 0;
            font-size: 18pt;
            font-weight: bold;
            color: #000000;
            text-transform: uppercase;
        }
        
        .header p {
            margin: 0;
            font-size: 12pt;
            color: #000000;
            font-weight: bold;
        }
        
        .logos {
            display: table;
            width: 100%;
            margin-bottom: 10px;
        }
        
        .logo {
            height: 50px;
            width: auto;
            display: block;
        }
        
        .eulap-logo {
            height: 40px;
            width: auto;
            display: block;
        }
        
        .left-logos {
            display: table-cell;
            text-align: left;
            vertical-align: middle;
            width: 50%;
        }
        
        .right-logo {
            display: table-cell;
            text-align: right;
            vertical-align: middle;
            width: 40%;
        }
        
        .left-logos img {
            margin-right: 15px;
        }
        
        .winners-content {
            max-height: calc(50vh - 200px);
            overflow: hidden;
        }
        
        .theme-header {
            background: #666666;
            color: #ffffff;
            padding: 6px 10px;
            margin-bottom: 6px;
            font-size: 10pt;
            font-weight: bold;
            border-radius: 3px;
        }
        
        .winners-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 6px;
            font-size: 7pt;
            table-layout: fixed;
        }
        
        .winners-table th {
            background: #cccccc;
            color: #000000;
            padding: 4px 3px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #cccccc;
            font-size: 7pt;
        }
        
        .winners-table td {
            padding: 3px;
            border: 1px solid #cccccc;
            vertical-align: top;
            font-size: 6pt;
            word-wrap: break-word;
            overflow: hidden;
        }
        
        .winners-table tr:nth-child(even) {
            background: #f5f5f5;
        }
        
        .rank-cell {
            text-align: center;
            font-weight: bold;
            width: 40px;
            vertical-align: middle;
        }
        
        .rank-1 {
            background: #666666;
            color: #ffffff;
            padding: 1px 4px;
            border-radius: 2px;
            display: block;
            text-align: center;
            min-width: 20px;
            font-weight: bold;
            font-size: 6pt;
            margin: 0 auto;
        }
        
        .rank-2 {
            background: #888888;
            color: #ffffff;
            padding: 1px 4px;
            border-radius: 2px;
            display: block;
            text-align: center;
            min-width: 20px;
            font-weight: bold;
            font-size: 6pt;
            margin: 0 auto;
        }
        
        .rank-3 {
            background: #aaaaaa;
            color: #ffffff;
            padding: 1px 4px;
            border-radius: 2px;
            display: block;
            text-align: center;
            min-width: 20px;
            font-weight: bold;
            font-size: 6pt;
            margin: 0 auto;
        }
        
        .title-cell {
            width: 40%;
            word-wrap: break-word;
            white-space: normal;
            text-align: left;
            vertical-align: top;
        }
        
        .presenter-cell {
            width: 18%;
            word-wrap: break-word;
            white-space: normal;
            text-align: left;
            vertical-align: top;
        }
        
        .institution-cell {
            width: 22%;
            word-wrap: break-word;
            white-space: normal;
            text-align: center;
            vertical-align: middle;
        }
        
        .score {
            text-align: center;
            font-weight: bold;
            width: 60px;
            vertical-align: middle;
        }
        
        .footer {
            margin-top: 8px;
            text-align: center;
            color: #000000;
            font-size: 7pt;
            border-top: 1px solid #000000;
            padding-top: 6px;
        }
        
        .signatures {
            margin-top: 15px;
            position: relative;
            height: 60px;
        }
        
        .signature-box {
            text-align: center;
            position: absolute;
            width: 35%;
        }
        
        .signature-box.left {
            left: 20px;
        }
        
        .signature-box.right {
            right: 20px;
        }
        
        .signature-line {
            border-bottom: 1px solid #000000;
            height: 20px;
            margin-bottom: 5px;
        }
        
        .signature-name {
            font-size: 8pt;
            font-weight: bold;
            color: #000000;
            margin-bottom: 3px;
        }
        
        .signature-title {
            font-size: 6pt;
            color: #666666;
        }
        
        .footer p {
            margin: 1px 0;
        }
        
        .footer strong {
            color: #000000;
        }
        
        .fold-line {
            border-top: 1px dashed #666666;
            margin: 6px 0;
        }
        
        .fold-instructions {
            text-align: center;
            font-size: 6pt;
            color: #666666;
            margin: 4px 0;
            font-style: italic;
        }
        
        .no-winners {
            text-align: center;
            padding: 15px;
            color: #666666;
            font-size: 8pt;
        }
        
        @media print {
            body {
                margin: 0;
                padding: 0;
            }
            
            .blank-section {
                height: 50%;
            }
            
            .content-section {
                height: 50%;
            }
            
            .winners-table th {
                background: #333333 !important;
                color: #ffffff !important;
            }
        }
    </style>
</head>
<body>
    <div class="blank-section">
        <!-- Top 50% is completely blank -->
    </div>

    <div class="content-section">
        <div class="header">
            <div class="logos">
                <div class="left-logos">
                    <img src="{{ public_path('images/logos/Deped.png') }}" alt="DepEd Logo" class="logo">
                </div>
                <div class="right-logo">
                    <img src="{{ public_path('images/logos/eulap.png') }}" alt="EULAP Logo" class="eulap-logo">
                </div>
            </div>
            <h1>Official Result</h1>
            <p>11th DIVISION RESEARCH CONGRESS</p>
        </div>

        <div class="winners-content">
            @if(isset($top3Municipalities) && $top3Municipalities->count() > 0)
                <div class="winners-section">
                    <div class="theme-header">
                        TOP 3 MUNICIPALITIES - OVERALL RANKINGS
                    </div>
                    
                    <table class="winners-table">
                        <thead>
                            <tr>
                                <th style="width: 40px;">Rank</th>
                                <th style="width: 35%;">Municipality</th>
                                <th style="width: 20%;">Representatives (Completed/Total)</th>
                                <th style="width: 20%;">Total Score</th>
                                <th style="width: 25%;">Average Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($top3Municipalities as $municipality)
                                <tr>
                                    <td class="rank-cell">
                                        <span class="rank-{{ $municipality['rank'] ?? 'unknown' }}">
                                            @if(($municipality['rank'] ?? 0) == 1)
                                                1st
                                            @elseif(($municipality['rank'] ?? 0) == 2)
                                                2nd
                                            @elseif(($municipality['rank'] ?? 0) == 3)
                                                3rd
                                            @else
                                                {{ $municipality['rank'] ?? '?' }}
                                            @endif
                                        </span>
                                    </td>
                                    <td class="title-cell">
                                        <strong>{{ $municipality['municipality'] }}</strong>
                                    </td>
                                    <td class="presenter-cell">
                                        {{ $municipality['completed_representative_count'] }}/{{ $municipality['total_representative_count'] }}
                                    </td>
                                    <td class="institution-cell">
                                        {{ number_format($municipality['total_score'], 2) }}
                                    </td>
                                    <td class="score">
                                        {{ number_format($municipality['percentage_score'], 2) }}
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            @elseif(isset($themeWinners) && $themeWinners->count() > 0)
                @foreach($themeWinners as $theme)
                    @if($theme['winners']->count() > 0)
                        <div class="winners-section">
                            <div class="theme-header">
                                {{ $theme['name'] }} - {{ $theme['category']['name'] }}
                            </div>
                            
                            <table class="winners-table">
                                <thead>
                                    <tr>
                                        <th style="width: 40px;">Rank</th>
                                        <th style="width: 40%;">Title</th>
                                        <th style="width: 18%;">Presenter</th>
                                        <th style="width: 22%;">Institution</th>
                                        <th style="width: 60px;">Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($theme['winners'] as $winner)
                                        <tr>
                                            <td class="rank-cell">
                                                <span class="rank-{{ $winner['rank'] ?? 'unknown' }}">
                                                    @if(($winner['rank'] ?? 0) == 1)
                                                        1st
                                                    @elseif(($winner['rank'] ?? 0) == 2)
                                                        2nd
                                                    @elseif(($winner['rank'] ?? 0) == 3)
                                                        3rd
                                                    @else
                                                        {{ $winner['rank'] ?? '?' }}
                                                    @endif
                                                </span>
                                            </td>
                                            <td class="title-cell">
                                                <strong>{{ $winner['title'] }}</strong>
                                            </td>
                                            <td class="presenter-cell">
                                                {{ $winner['presenter_name'] }}
                                            </td>
                                            <td class="institution-cell">
                                                {{ $winner['institution'] }}
                                            </td>
                                            <td class="score">
                                                {{ number_format($winner['final_score'], 2) }}
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                        
                        @if(!$loop->last)
                            <div class="fold-line"></div>
                        @endif
                    @endif
                @endforeach
            @else
                <div class="no-winners">
                    <h3>No results found yet.</h3>
                    <p>Results will appear here once judging is completed.</p>
                </div>
            @endif
        </div>

        <div class="footer">
            <div class="signatures">
                <div class="signature-box left">
                    <div class="signature-line"></div>
                    <div class="signature-name">John Doe</div>
                    <div class="signature-title">Chief Judge</div>
                </div>
                <div class="signature-box right">
                    <div class="signature-line"></div>
                    <div class="signature-name">Jane Smith</div>
                    <div class="signature-title">DepEd Representative</div>
                </div>
            </div>
            <p>Department of Education • EULAP Digital Corporation Partnership</p>
            @if(isset($top3Municipalities))
                <p>Top 3 Municipalities | Total Municipalities: {{ $total_municipalities }}</p>
            @else
                <p>Total Themes: {{ $total_themes }} | Total Winners: {{ $total_winners }}</p>
            @endif
        </div>
    </div>
</body>
</html> 