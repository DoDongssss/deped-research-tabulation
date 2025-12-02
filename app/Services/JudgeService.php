<?php

namespace App\Services;

use App\Models\User;
use App\Models\Theme;
use App\Models\JudgeScore;
use App\Models\Presentation;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class JudgeService
{
    /**
     * Get assigned themes for a judge with presentations and progress
     */
    public function getAssignedThemesWithProgress(User $judge): Collection
    {
        return $judge->assignedThemes()
            ->wherePivot('is_active', true)
            ->with(['presentations', 'category'])
            ->withCount('presentations')
            ->get()
            ->map(function ($theme) use ($judge) {
                $presentations = $this->getPresentationsWithJudgeScores($theme, $judge);
                
                return [
                    'id' => $theme->id,
                    'name' => $theme->name,
                    'category' => [
                        'name' => $theme->category->name,
                    ],
                    'presentations' => $presentations,
                    '_count' => [
                        'presentations' => $theme->presentations_count,
                    ],
                ];
            });
    }

    /**
     * Get presentations with judge scores for a specific theme
     */
    public function getPresentationsWithJudgeScores(Theme $theme, User $judge): Collection
    {
        return $theme->presentations->map(function ($presentation) use ($judge) {
            $judgeScore = JudgeScore::where('user_id', $judge->id)
                ->where('presentation_id', $presentation->id)
                ->first();

            return [
                'id' => $presentation->id,
                'title' => $presentation->title,
                'presenter_name' => $presentation->presenter_name,
                'institution' => $presentation->institution,
                'abstract' => $presentation->abstract,
                'status' => $judgeScore ? 'scored' : 'pending',
                'theme' => [
                    'id' => $presentation->theme->id,
                    'name' => $presentation->theme->name,
                    'category' => [
                        'name' => $presentation->theme->category->name,
                    ],
                ],
                'judge_score' => $judgeScore ? [
                    'total_score' => $judgeScore->total_score,
                    'submitted_at' => $judgeScore->submitted_at,
                ] : null,
            ];
        });
    }

    /**
     * Calculate scoring progress for a judge
     */
    public function calculateProgress(User $judge): array
    {
        $assignedThemes = $this->getAssignedThemesWithProgress($judge);
        
        $totalPresentations = $assignedThemes->sum(function ($theme) {
            return count($theme['presentations']);
        });

        $scoredPresentations = $assignedThemes->sum(function ($theme) {
            return collect($theme['presentations'])->where('status', 'scored')->count();
        });

        $progressPercentage = $totalPresentations > 0 
            ? round(($scoredPresentations / $totalPresentations) * 100) 
            : 0;

        return [
            'totalPresentations' => $totalPresentations,
            'scoredPresentations' => $scoredPresentations,
            'progressPercentage' => $progressPercentage,
        ];
    }

    /**
     * Check if judge can score a presentation
     */
    public function canScorePresentation(User $judge, Presentation $presentation): bool
    {
        // Check if judge is assigned to the presentation's theme using a direct query
        $isAssigned = DB::table('judge_theme_assignments')
            ->where('user_id', $judge->id)
            ->where('theme_id', $presentation->theme_id)
            ->where('is_active', true)
            ->exists();

        if (!$isAssigned) {
            return false;
        }

        // Check if judge has already scored this presentation
        $existingScore = JudgeScore::where('user_id', $judge->id)
            ->where('presentation_id', $presentation->id)
            ->exists();

        return !$existingScore;
    }

    /**
     * Get judge's score for a presentation
     */
    public function getJudgeScore(User $judge, Presentation $presentation): ?JudgeScore
    {
        return JudgeScore::where('user_id', $judge->id)
            ->where('presentation_id', $presentation->id)
            ->with('scoreDetails.criterion')
            ->first();
    }
} 