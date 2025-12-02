<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Judge Scores Report</title>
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
            line-height: 1.1;
            background: #ffffff;
        }
        
        .header {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 3px solid #000000;
            padding-bottom: 10px;
        }
        
        .header h1 {
            margin: 0 0 8px 0;
            font-size: 16pt;
            font-weight: bold;
            color: #000000;
            text-transform: uppercase;
        }
        
        .header p {
            margin: 0;
            font-size: 11pt;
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
        
        .content {
            margin-bottom: 15px;
        }
        
        .judge-section {
            margin-bottom: 25px;
            page-break-inside: avoid;
        }
        
        .judge-header {
            background: #333333;
            color: #ffffff;
            padding: 8px;
            margin-bottom: 12px;
            border-radius: 4px;
        }
        
        .judge-header h3 {
            margin: 0;
            font-size: 11pt;
            font-weight: bold;
        }
        
        .judge-header-section {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 2px solid #000000;
            padding-bottom: 10px;
        }
        
        .judge-header-section h2 {
            margin: 0 0 8px 0;
            font-size: 14pt;
            font-weight: bold;
            color: #000000;
            text-transform: uppercase;
        }
        
        .judge-header-section p {
            margin: 0;
            font-size: 10pt;
            color: #000000;
            font-weight: bold;
        }
        
        .judge-title {
            margin-top: 10px;
            padding: 8px;
            background: #333333;
            color: #ffffff;
            border-radius: 4px;
        }
        
        .judge-title h3 {
            margin: 0;
            font-size: 11pt;
            font-weight: bold;
        }
        
        .judge-info {
            font-size: 8pt;
            margin-top: 4px;
        }
        
        .judge-summary {
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 4px;
            padding: 10px;
            margin: 10px 0;
        }
        
        .judge-summary h4 {
            margin: 0 0 8px 0;
            font-size: 10pt;
            font-weight: bold;
            color: #333333;
            text-align: center;
            border-bottom: 1px solid #cccccc;
            padding-bottom: 4px;
        }
        
        .summary-details {
            font-size: 8pt;
        }
        
        .summary-details p {
            margin: 3px 0;
            color: #666666;
        }
        
        .summary-details strong {
            color: #333333;
        }
        
        .total-score-display {
            background-color: #f8f9fa;
            border: 2px solid #007bff;
            border-radius: 6px;
            padding: 12px;
            margin: 12px 0;
            text-align: center;
        }
        
        .total-score-display h4 {
            color: #007bff;
            font-size: 14px;
            font-weight: bold;
            margin: 0 0 8px 0;
        }
        
        .total-score-display p {
            color: #6c757d;
            font-size: 11px;
            margin: 4px 0;
        }
        
        .presentations-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            font-size: 8pt;
        }
        
        .presentations-table th {
            background: #333333;
            color: #ffffff;
            padding: 8px 6px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #000000;
            font-size: 9pt;
        }
        
        .presentations-table td {
            padding: 6px;
            border: 1px solid #cccccc;
            vertical-align: top;
            font-size: 8pt;
        }
        
        .presentations-table tr:nth-child(even) {
            background: #f9f9f9;
        }
        
        .presentations-table tr:hover {
            background: #f0f0f0;
        }
        
        .presentation-title {
            font-weight: bold;
            color: #333333;
        }
        
        .presenter-name {
            color: #666666;
        }
        
        .municipality {
            color: #666666;
        }
        
        .total-score {
            background: #e8f5e8;
            font-weight: bold;
            text-align: center;
            color: #2d5a2d;
        }
        
        .judge-scores-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            font-size: 7pt;
        }
        
        .judge-scores-table th {
            background: #f0f0f0;
            color: #000000;
            padding: 6px 4px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #cccccc;
            font-size: 7pt;
        }
        
        .judge-scores-table td {
            padding: 4px;
            border: 1px solid #cccccc;
            vertical-align: middle;
            font-size: 6pt;
        }
        
        .judge-scores-table tr:nth-child(even) {
            background: #f9f9f9;
        }
        
        .judge-name {
            font-weight: bold;
            color: #333333;
        }
        
        .score-cell {
            text-align: center;
            font-weight: bold;
        }
        
        .scores-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 8px;
            font-size: 7pt;
        }
        
        .scores-table th {
            background: #f0f0f0;
            color: #000000;
            padding: 6px 4px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #cccccc;
            font-size: 7pt;
        }
        
        .scores-table td {
            padding: 4px;
            border: 1px solid #cccccc;
            vertical-align: middle;
            font-size: 6pt;
        }
        
        .scores-table tr:nth-child(even) {
            background: #f9f9f9;
        }
        
        .presentation-title {
            font-weight: bold;
            max-width: 180px;
        }
        
        .presenter-name {
            font-size: 6pt;
            color: #666666;
        }
        
        .score-cell {
            text-align: center;
            font-weight: bold;
        }
        
        .total-score {
            background: #e8f5e8;
            font-weight: bold;
            text-align: center;
        }
        
        .summary-stats {
            margin: 12px 0;
            padding: 8px;
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 4px;
        }
        
        .summary-stats h3 {
            margin: 0 0 8px 0;
            font-size: 9pt;
            color: #333333;
        }
        
        .summary-stats p {
            margin: 2px 0;
            font-size: 7pt;
        }
        
        .signature-section {
            margin-top: 15px;
            text-align: center;
        }
        
        .signature-line {
            display: inline-block;
            width: 150px;
            border-bottom: 1px solid #000000;
            margin: 0 10px;
            height: 20px;
        }
        
        .signature-label {
            font-size: 7pt;
            margin-top: 5px;
            color: #666666;
        }
        
        .footer {
            margin-top: 15px;
            text-align: center;
            color: #000000;
            font-size: 7pt;
            border-top: 1px solid #000000;
            padding-top: 8px;
        }
        
        .footer p {
            margin: 2px 0;
        }
        
        .no-data {
            text-align: center;
            padding: 25px;
            color: #666666;
            font-size: 10pt;
        }
        
        @media print {
            body {
                margin: 0;
                padding: 0;
            }
            
            .judge-section {
                page-break-inside: avoid;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logos">
            <div class="left-logos">
                <img src="{{ public_path('images/logos/Deped.png') }}" alt="DepEd Logo" class="logo">
            </div>
            <div class="right-logo">
                <img src="{{ public_path('images/logos/eulap.png') }}" alt="EULAP Logo" class="eulap-logo">
            </div>
        </div>
        <h1>PRESENTATION SCORES REPORT</h1>
        <p>11th DIVISION RESEARCH CONGRESS</p>
    </div>

    <div class="content">
        <div class="summary-stats">
            <h3>Theme Information</h3>
            <p><strong>Theme:</strong> {{ $theme->name }}</p>
            <p><strong>Category:</strong> {{ $theme->category->name }}</p>
            <p><strong>Total Judges:</strong> {{ $total_judges }}</p>
            <p><strong>Total Presentations:</strong> {{ $total_presentations }}</p>
            <p><strong>Generated:</strong> {{ $generated_at }}</p>
        </div>

        @if($judgeScores->count() > 0)
            @foreach($judgeScores as $judgeId => $scores)
                @php
                    $judge = $scores->first()->judge;
                    $totalJudgeScore = $scores->sum('total_score');
                @endphp
                
                <div class="judge-section">
                    <div class="judge-header-section">
                        <div class="logos">
                            <div class="left-logos">
                                <img src="{{ public_path('images/logos/Deped.png') }}" alt="DepEd Logo" class="logo">
                                <img src="{{ public_path('images/logos/Deped.png') }}" alt="DepEd Logo" class="logo">
                            </div>
                            <div class="right-logo">
                                <img src="{{ public_path('images/logos/eulap.png') }}" alt="EULAP Logo" class="logo">
                            </div>
                        </div>
                        <h2>OFFICIAL RESULT</h2>
                        <p>11th DIVISION RESEARCH CONGRESS</p>
                    </div>
                    
                    <div class="judge-summary">
                        <h4>Judge Summary</h4>
                        <div class="summary-details">
                            <p><strong>Judge Name:</strong> {{ $judge->name ?? 'Unknown Judge' }}</p>
                            <p><strong>Total Presentations Scored:</strong> {{ $scores->count() }}</p>
                            <p><strong>Report Generated:</strong> {{ $generated_at }}</p>
                        </div>
                    </div>
                    
                    <table class="presentations-table">
                        <thead>
                            <tr>
                                <th style="width: 35%;">Presentation Title</th>
                                <th style="width: 20%;">Presenter</th>
                                <th style="width: 20%;">Municipality</th>
                                <th style="width: 15%;">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($scores as $score)
                                @php
                                    $presentation = $score->presentation;
                                @endphp
                                <tr>
                                    <td class="presentation-title">{{ $presentation->title }}</td>
                                    <td class="presenter-name">{{ $presentation->presenter_name }}</td>
                                    <td class="municipality" style="text-align: center;">{{ $presentation->municipality }}</td>
                                    <td class="score" style="text-align: center;">{{ number_format($score->total_score, 2) }}</td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                    
                    <div class="signature-section">
                        <div class="signature-line"></div>
                        <div class="signature-label">{{ $judge->name ?? 'Judge Name' }}</div>
                    </div>
                </div>
            @endforeach
        @else
            <div class="no-data">
                <h3>No presentation scores found for this theme.</h3>
                <p>Scores will appear here once judges have completed their evaluations.</p>
            </div>
        @endif
    </div>

    <div class="footer">
        <p>Department of Education • EULAP Digital Corporation Partnership</p>
        <p>Theme: {{ $theme->name }} | Total Presentations: {{ $total_presentations }} | Generated: {{ $generated_at }}</p>
    </div>
</body>
</html> 