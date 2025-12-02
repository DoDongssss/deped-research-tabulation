<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $category['name'] }} - Category Report</title>
    <style>
        @page {
            margin: 1in;
            size: A4;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            color: #000000;
            line-height: 1.4;
            background: #ffffff;
            font-size: 10pt;
        }
        
        .header {
            text-align: center;
            margin-bottom: 20px;
            border-bottom: 2px solid #000000;
            padding-bottom: 15px;
        }
        
        .header h1 {
            margin: 0 0 5px 0;
            font-size: 18pt;
            font-weight: bold;
            color: #000000;
        }
        
        .header p {
            margin: 0;
            font-size: 12pt;
            color: #000000;
        }
        
        .category-info {
            margin-bottom: 20px;
            padding: 10px;
            border: 1px solid #000000;
            background: #f9f9f9;
        }
        
        .category-info h2 {
            margin: 0 0 10px 0;
            color: #000000;
            font-size: 14pt;
            font-weight: bold;
        }
        
        .info-grid {
            display: table;
            width: 100%;
            border-collapse: collapse;
        }
        
        .info-row {
            display: table-row;
        }
        
        .info-label {
            display: table-cell;
            font-weight: bold;
            color: #000000;
            padding: 3px 10px 3px 0;
            width: 30%;
        }
        
        .info-value {
            display: table-cell;
            color: #000000;
            padding: 3px 0;
        }
        
        .results-section {
            margin-bottom: 20px;
        }
        
        .results-section h2 {
            margin: 0 0 10px 0;
            color: #000000;
            font-size: 14pt;
            font-weight: bold;
            border-bottom: 1px solid #000000;
            padding-bottom: 5px;
        }
        
        .results-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 9pt;
        }
        
        .results-table th {
            background: #000000;
            color: #ffffff;
            padding: 6px 4px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #000000;
        }
        
        .results-table td {
            padding: 4px;
            border: 1px solid #000000;
            vertical-align: top;
        }
        
        .results-table tr:nth-child(even) {
            background: #f5f5f5;
        }
        
        .rank-cell {
            text-align: center;
            font-weight: bold;
            width: 40px;
        }
        
        .rank-1 {
            background: #000000;
            color: #ffffff;
            padding: 2px 6px;
            border-radius: 3px;
        }
        
        .rank-2 {
            background: #333333;
            color: #ffffff;
            padding: 2px 6px;
            border-radius: 3px;
        }
        
        .rank-3 {
            background: #666666;
            color: #ffffff;
            padding: 2px 6px;
            border-radius: 3px;
        }
        
        .rank-other {
            background: #cccccc;
            color: #000000;
            padding: 2px 6px;
            border-radius: 3px;
        }
        
        .score {
            font-family: 'Courier New', monospace;
            font-weight: bold;
            color: #000000;
            text-align: right;
        }
        
        .title-cell {
            max-width: 200px;
            word-wrap: break-word;
        }
        
        .presenter-cell {
            max-width: 120px;
            word-wrap: break-word;
        }
        
        .institution-cell {
            max-width: 120px;
            word-wrap: break-word;
        }
        
        .theme-cell {
            max-width: 100px;
            word-wrap: break-word;
        }
        
        .footer {
            margin-top: 30px;
            text-align: center;
            color: #000000;
            font-size: 8pt;
            border-top: 1px solid #000000;
            padding-top: 15px;
        }
        
        .footer p {
            margin: 3px 0;
        }
        
        .footer strong {
            color: #000000;
        }
        
        .page-break {
            page-break-before: always;
        }
        
        .no-results {
            text-align: center;
            padding: 30px;
            color: #000000;
        }
        
        .no-results h3 {
            margin: 0 0 10px 0;
            color: #000000;
        }
        
        @media print {
            body {
                margin: 0;
                padding: 0;
            }
            
            .page-break {
                page-break-before: always;
            }
            
            .results-table th {
                background: #000000 !important;
                color: #ffffff !important;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>11th DIVISION RESEARCH CONGRESS</h1>
        <p>Category Results Report</p>
    </div>

    <div class="category-info">
        <h2>Category Information</h2>
        <div class="info-grid">
            <div class="info-row">
                <div class="info-label">Category:</div>
                <div class="info-value">{{ $category['name'] }}</div>
            </div>
            <div class="info-row">
                <div class="info-label">Total Themes:</div>
                <div class="info-value">{{ $category['total_themes'] }}</div>
            </div>
            <div class="info-row">
                <div class="info-label">Total Presentations:</div>
                <div class="info-value">{{ $category['total_presentations'] }}</div>
            </div>
        </div>
    </div>

    @if($presentations->count() > 0)
        <div class="results-section">
            <h2>Overall Rankings (All Themes Combined)</h2>
            <table class="results-table">
                <thead>
                    <tr>
                        <th style="width: 40px;">Rank</th>
                        <th style="width: 30%;">Title</th>
                        <th style="width: 15%;">Presenter</th>
                        <th style="width: 20%;">Institution</th>
                        <th style="width: 15%;">Theme</th>
                        <th style="width: 80px;">Score</th>
                        <th style="width: 60px;">Judges</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($presentations as $index => $presentation)
                        <tr>
                            <td class="rank-cell">
                                <span class="rank-{{ $index + 1 <= 3 ? $index + 1 : 'other' }}">
                                    {{ $index + 1 }}
                                </span>
                            </td>
                            <td class="title-cell">
                                <strong>{{ $presentation['title'] }}</strong>
                            </td>
                            <td class="presenter-cell">
                                {{ $presentation['presenter_name'] }}
                            </td>
                            <td class="institution-cell">
                                {{ $presentation['institution'] }}
                            </td>
                            <td class="theme-cell">
                                {{ $presentation['theme_name'] }}
                            </td>
                            <td class="score">
                                {{ number_format($presentation['final_score'], 2) }}
                            </td>
                            <td style="text-align: center;">
                                {{ $presentation['total_judges_scored'] }}
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        @foreach($themes as $theme)
            @if($theme->presentations->where('finalResult.status', 'completed')->count() > 0)
                <div class="page-break"></div>
                <div class="results-section">
                    <h2>{{ $theme->name }} - Theme Rankings</h2>
                    <table class="results-table">
                        <thead>
                            <tr>
                                <th style="width: 40px;">Rank</th>
                                <th style="width: 35%;">Title</th>
                                <th style="width: 20%;">Presenter</th>
                                <th style="width: 25%;">Institution</th>
                                <th style="width: 80px;">Score</th>
                                <th style="width: 60px;">Judges</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($theme->presentations->where('finalResult.status', 'completed')->sortBy('finalResult.rank_in_theme') as $presentation)
                                <tr>
                                    <td class="rank-cell">
                                        <span class="rank-{{ $presentation->finalResult->rank_in_theme <= 3 ? $presentation->finalResult->rank_in_theme : 'other' }}">
                                            {{ $presentation->finalResult->rank_in_theme }}
                                        </span>
                                    </td>
                                    <td class="title-cell">
                                        <strong>{{ $presentation->title }}</strong>
                                    </td>
                                    <td class="presenter-cell">
                                        {{ $presentation->presenter_name }}
                                    </td>
                                    <td class="institution-cell">
                                        {{ $presentation->institution }}
                                    </td>
                                    <td class="score">
                                        {{ number_format($presentation->finalResult->average_score, 2) }}
                                    </td>
                                    <td style="text-align: center;">
                                        {{ $presentation->finalResult->total_judges_scored }}
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            @endif
        @endforeach
    @else
        <div class="no-results">
            <h3>No completed results found for this category.</h3>
            <p>Results will appear here once judges have completed scoring all presentations.</p>
        </div>
    @endif

    <div class="footer">
        <p><strong>Report generated by DepEd Tabulation System</strong></p>
        <p>This is an official competition results document</p>
        <p>Department of Education</p>
        <p>Generated on {{ $category['generated_at'] }}</p>
    </div>
</body>
</html> 