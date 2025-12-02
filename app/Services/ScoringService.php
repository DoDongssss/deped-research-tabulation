<?php

namespace App\Services;

use App\Models\User;
use App\Models\Presentation;
use App\Models\JudgeScore;
use App\Models\JudgeDraft;
use App\Models\ScoreDetail;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class ScoringService
{

    /**
     * Submit a judge's score for a presentation
     */
    public function submitScore(User $judge, Presentation $presentation, array $scores, string $comments = ''): JudgeScore
    {
        return DB::transaction(function () use ($judge, $presentation, $scores, $comments) {
            // Get scoring criteria to calculate points
            $criteria = $this->getScoringCriteria($presentation);
            $criteriaMap = collect($criteria)->keyBy('id');
            
            // Calculate total score based on ratings
            $totalScore = 0;
            $scoreDetails = [];
            
            foreach ($scores as $criterionId => $rating) {
                $criterion = $criteriaMap->get($criterionId);
                if ($criterion) {
                    $points = $this->getPointsForRating($rating, $criterion);
                    $totalScore += $points;
                    $scoreDetails[] = [
                        'criterion_id' => $criterionId,
                        'rating' => $rating,
                        'points_earned' => $points,
                    ];
                }
            }

            // Create or update judge score
            $judgeScore = JudgeScore::updateOrCreate(
                [
                    'user_id' => $judge->id,
                    'presentation_id' => $presentation->id,
                ],
                [
                    'total_score' => $totalScore,
                    'comments' => $comments,
                    'status' => 'submitted',
                    'submitted_at' => now(),
                ]
            );

            // Store individual criterion scores
            foreach ($scoreDetails as $scoreData) {
                ScoreDetail::updateOrCreate(
                    [
                        'judge_score_id' => $judgeScore->id,
                        'criterion_id' => $scoreData['criterion_id'],
                    ],
                    [
                        'rating' => $scoreData['rating'],
                        'points_earned' => $scoreData['points_earned'],
                    ]
                );
            }



            // Check if all judges have scored and calculate final results
            $this->checkAndCalculateFinalResult($presentation);

            return $judgeScore;
        });
    }

    /**
     * Save a draft score
     */
    public function saveDraft(User $judge, Presentation $presentation, array $scores, ?string $comments = null): ?JudgeDraft
    {
        try {
            return JudgeDraft::updateOrCreate(
                [
                    'user_id' => $judge->id,
                    'presentation_id' => $presentation->id,
                ],
                [
                    'scores' => $scores,
                    'comments' => $comments,
                    'last_saved_at' => now(),
                ]
            );
        } catch (\Exception $e) {
            // If table doesn't exist or other database issues, return null
            return null;
        }
    }

    /**
     * Get draft for a presentation
     */
    public function getDraft(User $judge, Presentation $presentation): ?JudgeDraft
    {
        try {
            return JudgeDraft::where('user_id', $judge->id)
                ->where('presentation_id', $presentation->id)
                ->first();
        } catch (\Exception $e) {
            // If table doesn't exist or other database issues, return null
            return null;
        }
    }

    /**
     * Delete draft for a presentation
     */
    public function deleteDraft(User $judge, Presentation $presentation): bool
    {
        try {
            return JudgeDraft::where('user_id', $judge->id)
                ->where('presentation_id', $presentation->id)
                ->delete();
        } catch (\Exception $e) {
            // If table doesn't exist or other database issues, return false
            return false;
        }
    }

    /**
     * Get all drafts for a judge
     */
    public function getJudgeDrafts(User $judge): Collection
    {
        try {
            return JudgeDraft::where('user_id', $judge->id)
                ->with(['presentation.theme.category'])
                ->orderBy('last_saved_at', 'desc')
                ->get();
        } catch (\Exception $e) {
            // If table doesn't exist or other database issues, return empty collection
            return collect();
        }
    }

    /**
     * Validate scores
     */
    private function validateScores(array $scores, Presentation $presentation): void
    {
        $criteria = $this->getScoringCriteria($presentation);
        
        foreach ($criteria as $criterion) {
            if (!isset($scores[$criterion['id']])) {
                throw new \InvalidArgumentException("Score for criterion '{$criterion['name']}' is required");
            }
            
            if (!in_array($scores[$criterion['id']], ['excellent', 'good', 'fair'])) {
                throw new \InvalidArgumentException("Invalid rating for criterion '{$criterion['name']}'");
            }
        }
    }

    /**
     * Calculate total score
     */
    private function calculateTotalScore(array $scores, Presentation $presentation): int
    {
        $total = 0;
        $criteria = $this->getScoringCriteria($presentation);
        
        foreach ($criteria as $criterion) {
            $rating = $scores[$criterion['id']] ?? 'fair';
            $total += $this->getPointsForRating($rating, $criterion);
        }
        
        return $total;
    }

    /**
     * Get points for a rating
     */
    private function getPointsForRating(string $rating, array $criterion): int
    {
        return match ($rating) {
            'excellent' => $criterion['excellent_points'],
            'good' => $criterion['good_points'],
            'fair' => $criterion['fair_points'],
            default => $criterion['fair_points'],
        };
    }

    /**
     * Get scoring criteria for a presentation
     */
    public function getScoringCriteria(Presentation $presentation): array
    {
        return DB::table('criteria')
            ->where('category_id', $presentation->theme->category_id)
            ->where('is_active', true)
            ->orderBy('order')
            ->get()
            ->map(function ($criterion) {
                return [
                    'id' => $criterion->id,
                    'name' => $criterion->name,
                    'description' => $criterion->description,
                    'max_points' => $criterion->max_points,
                    'excellent_points' => $criterion->excellent_points,
                    'good_points' => $criterion->good_points,
                    'fair_points' => $criterion->fair_points,
                    'order' => $criterion->order,
                ];
            })
            ->toArray();
    }

    /**
     * Get scoring options
     */
    public function getScoringOptions(): array
    {
        return [
            'excellent' => 'Excellent',
            'good' => 'Good',
            'fair' => 'Fair',
        ];
    }

    /**
     * Check if all assigned judges have scored and calculate final result if so
     */
    private function checkAndCalculateFinalResult(Presentation $presentation): void
    {
        // Get all assigned judges for this presentation's theme
        $assignedJudges = DB::table('judge_theme_assignments')
            ->where('theme_id', $presentation->theme_id)
            ->where('is_active', true)
            ->count();

        // Get count of judges who have submitted scores for this presentation
        $scoredJudges = JudgeScore::where('presentation_id', $presentation->id)
            ->where('status', 'submitted')
            ->count();

        // If all assigned judges have scored, calculate final result and update status
        if ($assignedJudges > 0 && $scoredJudges >= $assignedJudges) {
            // Update presentation status to 'scored' when all judges have scored
            if ($presentation->status === 'pending') {
                $presentation->update(['status' => 'scored']);
            }
            
            // Calculate final result
            $resultService = app(\App\Services\ResultService::class);
            $resultService->calculateFinalResult($presentation);
        }
    }

    /**
     * Get presentation data for scoring
     */
    public function getPresentationForScoring(Presentation $presentation): array
    {
        return [
            'id' => $presentation->id,
            'title' => $presentation->title,
            'abstract' => $presentation->abstract,
            'presenter_name' => $presentation->presenter_name,
            'municipality' => $presentation->municipality,
            'theme' => [
                'name' => $presentation->theme->name,
                'category' => [
                    'name' => $presentation->theme->category->name,
                ],
            ],
        ];
    }

    /**
     * Get criterion by ID
     */
    private function getCriterionById(int $criterionId): array
    {
        $criterion = DB::table('criteria')->find($criterionId);
        
        return [
            'id' => $criterion->id,
            'name' => $criterion->name,
            'max_points' => $criterion->max_points,
            'excellent_points' => $criterion->excellent_points,
            'good_points' => $criterion->good_points,
            'fair_points' => $criterion->fair_points,
        ];
    }
} 