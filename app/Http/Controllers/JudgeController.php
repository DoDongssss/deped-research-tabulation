<?php

namespace App\Http\Controllers;

use App\Models\Presentation;
use App\Services\JudgeService;
use App\Services\ScoringService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class JudgeController extends Controller
{
    protected JudgeService $judgeService;
    protected ScoringService $scoringService;

    public function __construct(JudgeService $judgeService, ScoringService $scoringService)
    {
        $this->middleware('auth');
        $this->middleware('role:judge');
        
        $this->judgeService = $judgeService;
        $this->scoringService = $scoringService;
    }

    /**
     * Display the judge dashboard
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        
        $assignedThemes = $this->judgeService->getAssignedThemesWithProgress($user);
        $progress = $this->judgeService->calculateProgress($user);

        return Inertia::render('judge/index', [
            'assignedThemes' => $assignedThemes,
            'totalPresentations' => $progress['totalPresentations'],
            'scoredPresentations' => $progress['scoredPresentations'],
            'progressPercentage' => $progress['progressPercentage'],
        ]);
    }

    /**
     * Show the scoring form for a presentation
     */
    public function showScoringForm(Request $request, Presentation $presentation): Response
    {
        $user = $request->user();

        // Check if judge can score this presentation
        if (!$this->judgeService->canScorePresentation($user, $presentation)) {
            abort(403, 'You cannot score this presentation');
        }

        $presentationData = $this->scoringService->getPresentationForScoring($presentation);
        $criteria = $this->scoringService->getScoringCriteria($presentation);
        $scoringOptions = $this->scoringService->getScoringOptions();
        
        // Get existing draft if any
        $draft = $this->scoringService->getDraft($user, $presentation);

        return Inertia::render('judge/scoring-form', [
            'presentation' => $presentationData,
            'criteria' => $criteria,
            'scoringOptions' => $scoringOptions,
            'draft' => $draft ? [
                'scores' => $draft->scores,
                'comments' => $draft->comments,
                'last_saved_at' => $draft->last_saved_at,
                'age' => $draft->age,
            ] : null,
        ]);
    }

    /**
     * Submit a score for a presentation
     */
    public function submitScore(Request $request, Presentation $presentation)
    {
        $user = $request->user();

        try {
            // Debug: Log the incoming request
            Log::info('Judge scoring request', [
                'user_id' => $user->id,
                'presentation_id' => $presentation->id,
                'request_data' => $request->all(),
                'request_method' => $request->method(),
                'content_type' => $request->header('Content-Type'),
                'raw_input' => $request->getContent(),
            ]);

            $validated = $request->validate([
                'scores' => 'required|array',
                'scores.*' => 'required|in:excellent,good,fair',
                'comments' => 'nullable|string|max:2000',
            ], [
                'scores.required' => 'Please provide scores for all criteria.',
                'scores.*.required' => 'Please provide a rating for each criterion.',
                'scores.*.in' => 'Invalid rating. Please select Excellent, Good, or Fair.',
                'comments.max' => 'Comments cannot exceed 2000 characters.',
            ]);

            // Debug: Log the validated data
            Log::info('Validated scoring data', [
                'scores' => $validated['scores'],
                'comments' => $validated['comments'] ?? null,
            ]);

            $judgeScore = $this->scoringService->submitScore(
                $user,
                $presentation,
                $validated['scores'],
                $validated['comments'] ?? null
            );

            // Debug: Log the result
            Log::info('Score submitted successfully', [
                'judge_score_id' => $judgeScore->id,
                'total_score' => $judgeScore->total_score,
            ]);

            // Return JSON response instead of redirecting
            return response()->json([
                'success' => true,
                'message' => 'Score submitted successfully!',
                'judgeScore' => $judgeScore,
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            Log::error('Validation error in judge scoring', [
                'errors' => $e->errors(),
                'request_data' => $request->all(),
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            Log::error('Error in judge scoring', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString(),
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Save a draft score
     */
    public function saveDraft(Request $request, Presentation $presentation)
    {
        $user = $request->user();

        try {
            $validated = $request->validate([
                'scores' => 'required|array',
                'scores.*' => 'required|in:excellent,good,fair',
                'comments' => 'nullable|string|max:2000',
            ]);

            $draft = $this->scoringService->saveDraft(
                $user,
                $presentation,
                $validated['scores'],
                $validated['comments'] ?? null
            );

            if (!$draft) {
                return response()->json([
                    'success' => false,
                    'message' => 'Failed to save draft. Please try again.',
                ], 500);
            }

            return response()->json([
                'success' => true,
                'message' => 'Draft saved successfully',
                'draft' => [
                    'last_saved_at' => $draft->last_saved_at,
                    'age' => $draft->age,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Get all drafts for the judge
     */
    public function getDrafts(Request $request)
    {
        $user = $request->user();
        $drafts = $this->scoringService->getJudgeDrafts($user);

        return response()->json([
            'drafts' => $drafts->map(function ($draft) {
                return [
                    'id' => $draft->id,
                    'presentation' => [
                        'id' => $draft->presentation->id,
                        'title' => $draft->presentation->title,
                        'presenter_name' => $draft->presentation->presenter_name,
                        'theme' => [
                            'name' => $draft->presentation->theme->name,
                            'category' => [
                                'name' => $draft->presentation->theme->category->name,
                            ],
                        ],
                    ],
                    'last_saved_at' => $draft->last_saved_at,
                    'age' => $draft->age,
                ];
            }),
        ]);
    }

    /**
     * View a completed score
     */
    public function viewScore(Request $request, Presentation $presentation): Response
    {
        $user = $request->user();
        
        $judgeScore = $this->judgeService->getJudgeScore($user, $presentation);
        
        if (!$judgeScore) {
            abort(404, 'Score not found');
        }

        $presentationData = $this->scoringService->getPresentationForScoring($presentation);

        return Inertia::render('judge/view-score', [
            'presentation' => $presentationData,
            'judgeScore' => [
                'total_score' => $judgeScore->total_score,
                'comments' => $judgeScore->comments,
                'submitted_at' => $judgeScore->submitted_at,
                'score_details' => $judgeScore->scoreDetails->map(function ($detail) {
                    return [
                        'criterion_name' => $detail->criterion->name,
                        'rating' => $detail->rating,
                        'points_earned' => $detail->points_earned,
                        'max_points' => $detail->criterion->max_points,
                    ];
                }),
            ],
        ]);
    }
} 