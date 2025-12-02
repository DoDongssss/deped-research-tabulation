<?php

namespace App\Services;

use App\Models\JudgeScore;
use App\Models\FinalResult;
use App\Models\Presentation;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ResultService
{
    /**
     * Calculate final results for a presentation
     */
    public function calculateFinalResult(Presentation $presentation): FinalResult
    {
        return DB::transaction(function () use ($presentation) {
            // Get all judge scores for this presentation
            $judgeScores = JudgeScore::where('presentation_id', $presentation->id)
                ->where('status', 'submitted')
                ->get();

                Log::info('judges Scores: ', [$judgeScores]);
            if ($judgeScores->isEmpty()) {
                throw new \Exception('No judge scores found for this presentation');
            }

            // Calculate average score
            $totalScore = $judgeScores->sum('total_score');
            $averageScore = $totalScore / $judgeScores->count();

            // Store individual judge scores
            $judgeScoresData = $judgeScores->map(function ($score) {
                return [
                    'judge_id' => $score->user_id,
                    'judge_name' => $score->judge->name,
                    'total_score' => $score->total_score,
                    'submitted_at' => $score->submitted_at,
                ];
            })->toArray();

            // Create or update final result
            $finalResult = FinalResult::updateOrCreate(
                ['presentation_id' => $presentation->id],
                [
                    'average_score' => round($averageScore, 2),
                    'total_judges_scored' => $judgeScores->count(),
                    'judge_scores' => $judgeScoresData,
                    'status' => 'completed',
                ]
            );

            return $finalResult;
        });
    }

    /**
     * Calculate rankings within a theme
     */
    public function calculateThemeRankings(int $themeId): Collection
    {
        $presentations = Presentation::where('theme_id', $themeId)
            ->with('finalResult')
            ->get();

        // Filter presentations with completed results
        $presentationsWithResults = $presentations->filter(function ($presentation) {
            return $presentation->finalResult && $presentation->finalResult->status === 'completed';
        });

        // Sort by average score (descending)
        $rankedPresentations = $presentationsWithResults->sortByDesc(function ($presentation) {
            return $presentation->finalResult->average_score;
        });

        // Assign ranks with tie handling
        $rank = 1;
        $currentScore = null;
        $sameRankCount = 0;
        
        foreach ($rankedPresentations as $presentation) {
            $score = $presentation->finalResult->average_score;
            
            // If this score is different from the previous one, update the rank
            if ($currentScore !== null && $score !== $currentScore) {
                $rank += $sameRankCount;
                $sameRankCount = 0;
            }
            
            // Assign the current rank
            $presentation->finalResult->update(['rank_in_theme' => $rank]);
            
            $currentScore = $score;
            $sameRankCount++;
        }

        return $rankedPresentations;
    }

    /**
     * Calculate overall rankings per municipality using percentage-based approach
     */
    public function calculateOverallRankings(): Collection
    {
        // Get all municipalities that have presentations
        $allMunicipalities = Presentation::distinct()
            ->pluck('municipality')
            ->filter()
            ->values();

        // Get completed results
        $completedResults = FinalResult::where('status', 'completed')
            ->with('presentation.theme.category')
            ->get();

        // Group completed results by municipality
        $completedResultsByMunicipality = $completedResults->groupBy(function ($result) {
            return $result->presentation->municipality;
        });

        // Get all presentations for counting total representatives
        $allPresentations = Presentation::with('theme.category')->get();
        $allPresentationsByMunicipality = $allPresentations->groupBy('municipality');

        $municipalityRankings = collect();

        foreach ($allMunicipalities as $municipality) {
            // Get completed results for this municipality
            $completedResultsForMunicipality = $completedResultsByMunicipality->get($municipality, collect());
            
            // Get all presentations for this municipality (for total count)
            $allPresentationsForMunicipality = $allPresentationsByMunicipality->get($municipality, collect());
            
            // Calculate total score for municipality (only from completed results)
            $totalScore = $completedResultsForMunicipality->sum('average_score');
            $completedRepresentativeCount = $completedResultsForMunicipality->count();
            $totalRepresentativeCount = $allPresentationsForMunicipality->count();
            
            // Calculate percentage score (average score per representative)
            $percentageScore = $completedRepresentativeCount > 0 ? $totalScore / $completedRepresentativeCount : 0;

            $municipalityRankings->push([
                'municipality' => $municipality,
                'total_score' => $totalScore,
                'completed_representative_count' => $completedRepresentativeCount,
                'total_representative_count' => $totalRepresentativeCount,
                'percentage_score' => round($percentageScore, 2),
                'presentations' => $completedResultsForMunicipality->map(function ($result) {
                    return [
                        'id' => $result->presentation->id,
                        'title' => $result->presentation->title,
                        'presenter_name' => $result->presentation->presenter_name,
                        'theme' => [
                            'name' => $result->presentation->theme->name,
                            'category' => [
                                'name' => $result->presentation->theme->category->name,
                            ],
                        ],
                        'average_score' => $result->average_score,
                        'rank_in_theme' => $result->rank_in_theme,
                    ];
                }),
            ]);
        }

        // Sort municipalities by percentage score (descending)
        $rankedMunicipalities = $municipalityRankings->sortByDesc('percentage_score');

        // Assign ranks with tie handling
        $rank = 1;
        $currentScore = null;
        $sameRankCount = 0;
        
        $rankedMunicipalities = $rankedMunicipalities->map(function ($municipalityData) use (&$rank, &$currentScore, &$sameRankCount) {
            $score = $municipalityData['percentage_score'];
            
            // If this score is different from the previous one, update the rank
            if ($currentScore !== null && $score !== $currentScore) {
                $rank += $sameRankCount;
                $sameRankCount = 0;
            }
            
            // Store the rank in the data
            $municipalityData['rank'] = $rank;
            
            $currentScore = $score;
            $sameRankCount++;
            
            return $municipalityData;
        });

        return $rankedMunicipalities;
    }

    /**
     * Get results for a specific theme
     */
    public function getThemeResults(int $themeId): array
    {
        $presentations = Presentation::where('theme_id', $themeId)
            ->with(['finalResult', 'theme.category'])
            ->get();

        $results = $presentations->map(function ($presentation) {
            return [
                'id' => $presentation->id,
                'title' => $presentation->title,
                'presenter_name' => $presentation->presenter_name,
                'institution' => $presentation->institution,
                'average_score' => $presentation->finalResult?->average_score ?? 0,
                'total_judges_scored' => $presentation->finalResult?->total_judges_scored ?? 0,
                'rank_in_theme' => $presentation->finalResult?->rank_in_theme,
                'rank_overall' => $presentation->finalResult?->rank_overall,
                'judge_scores' => $presentation->finalResult?->judge_scores ?? [],
                'status' => $presentation->finalResult?->status ?? 'pending',
            ];
        });

        // Sort by rank in theme
        return $results->sortBy('rank_in_theme')->values()->toArray();
    }

    /**
     * Get overall results per municipality
     */
    public function getOverallResults(): array
    {
        $municipalityRankings = $this->calculateOverallRankings();
        
        // Ensure we always return an array, even if empty
        if ($municipalityRankings->isEmpty()) {
            return [];
        }
        
        return $municipalityRankings->map(function ($municipalityData) {
            return [
                'municipality' => $municipalityData['municipality'],
                'total_score' => $municipalityData['total_score'],
                'completed_representative_count' => $municipalityData['completed_representative_count'],
                'total_representative_count' => $municipalityData['total_representative_count'],
                'percentage_score' => $municipalityData['percentage_score'],
                'rank' => $municipalityData['rank'],
                'presentations' => $municipalityData['presentations']->map(function ($presentation) {
                    return [
                        'id' => $presentation['id'],
                        'title' => $presentation['title'],
                        'presenter_name' => $presentation['presenter_name'],
                        'theme' => $presentation['theme'],
                        'average_score' => $presentation['average_score'],
                        'rank_in_theme' => $presentation['rank_in_theme'],
                    ];
                }),
            ];
        })->toArray();
    }

    /**
     * Check if all judges have scored a presentation
     */
    public function isPresentationFullyScored(Presentation $presentation): bool
    {
        $assignedJudges = $presentation->theme->assignedJudges()->count();
        $scoredJudges = JudgeScore::where('presentation_id', $presentation->id)
            ->where('status', 'submitted')
            ->count();

        return $assignedJudges === $scoredJudges;
    }

    /**
     * Trigger result calculation for all presentations in a theme
     */
    public function calculateResultsForTheme(int $themeId): void
    {
        $presentations = Presentation::where('theme_id', $themeId)->get();

        foreach ($presentations as $presentation) {
            if ($this->isPresentationFullyScored($presentation)) {
                $this->calculateFinalResult($presentation);
            }
        }

        // Calculate theme rankings
        $this->calculateThemeRankings($themeId);
    }
} 