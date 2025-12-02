<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Municipalities Ranking</title>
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
        }
        
        .header {
            text-align: center;
            margin-bottom: 20px;
            border-bottom: 3px solid #000000;
            padding-bottom: 15px;
        }
        
        .header h1 {
            margin: 0 0 10px 0;
            font-size: 20pt;
            font-weight: bold;
            color: #000000;
            text-transform: uppercase;
        }
        
        .header p {
            margin: 0;
            font-size: 14pt;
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
            width: 50%;
        }
        
        .left-logos img {
            margin-right: 15px;
        }
        
        .content {
            margin-bottom: 20px;
        }
        
        .ranking-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
            font-size: 9pt;
        }
        
        .ranking-table th {
            background: #333333;
            color: #ffffff;
            padding: 8px 6px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #333333;
            font-size: 9pt;
        }
        
        .ranking-table td {
            padding: 6px;
            border: 1px solid #cccccc;
            vertical-align: middle;
            font-size: 8pt;
        }
        
        .ranking-table tr:nth-child(even) {
            background: #f5f5f5;
        }
        
        .rank-cell {
            text-align: center;
            font-weight: bold;
            width: 60px;
            vertical-align: middle;
        }
        
        .rank-1 {
            background: #ffd700;
            color: #000000;
            padding: 2px 6px;
            border-radius: 3px;
            display: block;
            text-align: center;
            min-width: 30px;
            font-weight: bold;
            font-size: 8pt;
            margin: 0 auto;
        }
        
        .rank-2 {
            background: #c0c0c0;
            color: #000000;
            padding: 2px 6px;
            border-radius: 3px;
            display: block;
            text-align: center;
            min-width: 30px;
            font-weight: bold;
            font-size: 8pt;
            margin: 0 auto;
        }
        
        .rank-3 {
            background: #cd7f32;
            color: #ffffff;
            padding: 2px 6px;
            border-radius: 3px;
            display: block;
            text-align: center;
            min-width: 30px;
            font-weight: bold;
            font-size: 8pt;
            margin: 0 auto;
        }
        
        .municipality-cell {
            width: 25%;
            font-weight: bold;
        }
        
        .representatives-cell {
            text-align: center;
            width: 15%;
        }
        
        .score-cell {
            text-align: center;
            font-weight: bold;
            width: 12%;
        }
        
        .average-score-cell {
            text-align: center;
            font-weight: bold;
            width: 12%;
        }
        
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #000000;
            font-size: 9pt;
            border-top: 1px solid #000000;
            padding-top: 10px;
        }
        
        .signatures {
            margin-top: 20px;
            position: relative;
            height: 80px;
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
            height: 25px;
            margin-bottom: 8px;
        }
        
        .signature-name {
            font-size: 10pt;
            font-weight: bold;
            color: #000000;
            margin-bottom: 5px;
        }
        
        .signature-title {
            font-size: 8pt;
            color: #666666;
        }
        
        .footer p {
            margin: 3px 0;
        }
        
        .footer strong {
            color: #000000;
        }
        
        .no-data {
            text-align: center;
            padding: 30px;
            color: #666666;
            font-size: 12pt;
        }
        
        .summary-stats {
            margin: 15px 0;
            padding: 10px;
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 5px;
        }
        
        .summary-stats h3 {
            margin: 0 0 10px 0;
            font-size: 11pt;
            color: #333333;
        }
        
        .summary-stats p {
            margin: 3px 0;
            font-size: 9pt;
        }
        
        @media print {
            body {
                margin: 0;
                padding: 0;
            }
            
            .ranking-table th {
                background: #333333 !important;
                color: #ffffff !important;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logos">
            <div class="left-logos">
                <img src="{{ public_path('images/logos/Deped.png') }}" alt="DepEd Logo" class="eulap-logo">
            </div>
            <div class="right-logo">
                <img src="{{ public_path('images/logos/eulap.png') }}" alt="EULAP Logo" class="logo">
            </div>
        </div>
        <h1>OFFICIAL RESULT</h1>
        <p>11th DIVISION RESEARCH CONGRESS</p>
    </div>

    <div class="content">
        @if(count($municipalityRankings) > 0)
            <div class="summary-stats">
                <h3>Municipality Overall Ranking</h3>
                <p><strong>Total Municipalities:</strong> {{ $total_municipalities }}</p>
            </div>

            <table class="ranking-table">
                <thead>
                    <tr>
                        <th style="width: 60px;">Rank</th>
                        <th style="width: 35%;">Municipality</th>
                        <th style="width: 20%;">Representatives (Completed/Total)</th>
                        <th style="width: 20%;">Total Score</th>
                        <th style="width: 25%;">Average Score</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($municipalityRankings as $municipality)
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
                            <td class="municipality-cell">
                                <strong>{{ $municipality['municipality'] }}</strong>
                            </td>
                            <td class="representatives-cell">
                                {{ $municipality['completed_representative_count'] }}/{{ $municipality['total_representative_count'] }}
                            </td>
                            <td class="score-cell">
                                {{ number_format($municipality['total_score'], 2) }}
                            </td>
                            <td class="average-score-cell">
                                {{ number_format($municipality['percentage_score'], 2) }}
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @else
            <div class="no-data">
                <h3>No municipality rankings found yet.</h3>
                <p>Rankings will appear here once results are calculated.</p>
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
        <p>Total Municipalities: {{ $total_municipalities }}</p>
    </div>
</body>
</html> 