<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Overall Results Report</title>
    <style>
        @page {
            margin: 0.75in;
            size: A4 landscape;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            color: #000000;
            line-height: 1.3;
            background: #ffffff;
            font-size: 8pt;
        }
        
        .header {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 2px solid #000000;
            padding-bottom: 10px;
        }
        
        .header h1 {
            margin: 0 0 3px 0;
            font-size: 14pt;
            font-weight: bold;
            color: #000000;
        }
        
        .header p {
            margin: 0;
            font-size: 10pt;
            color: #000000;
        }
        
        .section {
            margin-bottom: 15px;
        }
        
        .section h2 {
            color: #000000;
            border-bottom: 1px solid #000000;
            padding-bottom: 3px;
            margin-bottom: 8px;
            font-size: 11pt;
            font-weight: bold;
        }
        
        .results-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 8px;
            font-size: 7pt;
        }
        
        .results-table th {
            background: #000000;
            color: #ffffff;
            padding: 4px 3px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #000000;
        }
        
        .results-table td {
            padding: 3px;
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
            padding: 1px 4px;
            border-radius: 2px;
            display: inline-block;
            text-align: center;
            min-width: 20px;
        }
        
        .rank-2 {
            background: #333333;
            color: #ffffff;
            padding: 1px 4px;
            border-radius: 2px;
            display: inline-block;
            text-align: center;
            min-width: 20px;
        }
        
        .rank-3 {
            background: #666666;
            color: #ffffff;
            padding: 1px 4px;
            border-radius: 2px;
            display: inline-block;
            text-align: center;
            min-width: 20px;
        }
        
        .rank-other {
            background: #cccccc;
            color: #000000;
            padding: 1px 4px;
            border-radius: 2px;
            display: inline-block;
            text-align: center;
            min-width: 20px;
        }
        
        .score {
            font-family: 'Courier New', monospace;
            font-weight: bold;
            color: #000000;
            text-align: right;
        }
        
        .title-cell {
            max-width: 300px;
            word-wrap: break-word;
        }
        
        .presenter-cell {
            max-width: 150px;
            word-wrap: break-word;
        }
        
        .institution-cell {
            max-width: 180px;
            word-wrap: break-word;
        }
        
        .theme-cell {
            max-width: 150px;
            word-wrap: break-word;
        }
        
        .category-cell {
            max-width: 100px;
            word-wrap: break-word;
        }
        
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #000000;
            font-size: 6pt;
            border-top: 1px solid #000000;
            padding-top: 10px;
        }
        
        .footer p {
            margin: 2px 0;
        }
        
        .footer strong {
            color: #000000;
        }
        
        .page-break {
            page-break-before: always;
        }
        
        .no-results {
            text-align: center;
            padding: 20px;
            color: #000000;
        }
        
        .no-results h3 {
            margin: 0 0 8px 0;
            color: #000000;
            font-size: 10pt;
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
        <p>Overall Results Report</p>
    </div>

    @if($overallResults->count() > 0)
        <div class="section">
            <h2>Overall Rankings by Municipality</h2>
            <table class="results-table">
                <thead>
                    <tr>
                        <th style="width: 50px;">Rank</th>
                        <th style="width: 30%;">Municipality</th>
                        <th style="width: 15%;">Representatives</th>
                        <th style="width: 20%;">Total Score</th>
                        <th style="width: 20%;">Average Score</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($overallResults as $municipalityResult)
                        <tr>
                            <td class="rank-cell">
                                <span class="rank-{{ $municipalityResult['rank'] <= 3 ? $municipalityResult['rank'] : 'other' }}">
                                    {{ $municipalityResult['rank'] }}
                                </span>
                            </td>
                            <td class="title-cell">
                                <strong>{{ $municipalityResult['municipality'] }}</strong>
                            </td>
                            <td class="presenter-cell">
                                {{ $municipalityResult['representative_count'] }}
                            </td>
                            <td class="score">
                                {{ number_format($municipalityResult['total_score'], 2) }}
                            </td>
                            <td class="score">
                                {{ number_format($municipalityResult['percentage_score'], 2) }}
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif

    @if($themeResults->count() > 0)
        @foreach($themeResults as $theme)
            @if($theme['presentations']->count() > 0)
                <div class="page-break"></div>
                <div class="section">
                    <h2>{{ $theme['name'] }} - Theme Rankings</h2>
                    <table class="results-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">Rank</th>
                                <th style="width: 40%;">Title</th>
                                <th style="width: 25%;">Presenter</th>
                                <th style="width: 25%;">Institution</th>
                                <th style="width: 80px;">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($theme['presentations']->sortBy('rank') as $presentation)
                                <tr>
                                    <td class="rank-cell">
                                        <span class="rank-{{ $presentation['rank'] <= 3 ? $presentation['rank'] : 'other' }}">
                                            {{ $presentation['rank'] }}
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
                                    <td class="score">
                                        {{ number_format($presentation['final_score'], 2) }}
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            @endif
        @endforeach
    @endif

    @if($overallResults->count() === 0 && $themeResults->count() === 0)
        <div class="no-results">
            <h3>No completed results found.</h3>
            <p>Results will appear here once judges have completed scoring all presentations.</p>
        </div>
    @endif

    <div class="footer">
        <p><strong>Report generated by DepEd Tabulation System</strong></p>
        <p>This is an official competition results document</p>
        <p>Department of Education</p>
        <p>Generated on {{ $generated_at }}</p>
        <p>Total Themes: {{ $total_themes }} | Total Participants: {{ $total_participants }}</p>
    </div>
</body>
</html> 