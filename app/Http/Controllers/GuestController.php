<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Theme;
use Inertia\Response;
use App\Models\Category;
use App\Models\Presentation;
use App\Models\JudgeScore;
use App\Models\Criterion;
use Illuminate\Http\Request;
use App\Services\ResultService;
use Barryvdh\DomPDF\Facade\Pdf;

class GuestController extends Controller
{
    protected ResultService $resultService;

    public function __construct(ResultService $resultService)
    {
        $this->middleware('auth');
        $this->middleware('role:guest');
        
        $this->resultService = $resultService;
    }

    /**
     * Display guest dashboard
     */
    public function index(): Response
    {
        $stats = [
            'total_presentations' => Presentation::count(),
            'completed_scoring' => Presentation::whereHas('judgeScores')->count(),
            'total_themes' => Theme::count(),
            'total_categories' => Category::count(),
        ];

        return Inertia::render('guest/index', [
            'stats' => $stats,
        ]);
    }

    /**
     * Display oral presentation results
     */
    public function oralResults(): Response
    {
        $oralCategory = Category::where('name', 'Oral')->first();
        $themes = Theme::where('category_id', $oralCategory->id ?? 0)
            ->with(['presentations.judgeScores.judge'])
            ->get();

        return Inertia::render('guest/oral-results', [
            'themes' => $themes,
        ]);
    }

    /**
     * Display poster presentation results
     */
    public function posterResults(): Response
    {
        $posterCategory = Category::where('name', 'Poster')->first();
        $themes = Theme::where('category_id', $posterCategory->id ?? 0)
            ->with(['presentations.judgeScores.judge'])
            ->get();

        return Inertia::render('guest/poster-results', [
            'themes' => $themes,
        ]);
    }

    /**
     * Display overall rankings
     */
    public function overallRankings(): Response
    {
        $results = $this->resultService->getOverallResults();

        return Inertia::render('guest/overall-rankings', [
            'results' => $results,
        ]);
    }

    /**
     * Display theme results
     */
    public function themeResults(): Response
    {
        $themes = Theme::with(['category', 'presentations.finalResult'])
            ->get();

        return Inertia::render('guest/theme-results', [
            'themes' => $themes,
        ]);
    }

    /**
     * Display winners
     */
    public function winners(): Response
    {
        $results = $this->resultService->getOverallResults();
        $winners = collect($results)->take(10)->toArray(); // Top 10

        return Inertia::render('guest/winners', [
            'winners' => $winners,
        ]);
    }

    /**
     * Generate judge scores PDF for a specific theme
     */
    public function generateJudgeScoresPDF(Request $request, $themeId)
    {
        try {
            $theme = Theme::with([
                'category',
                'presentations.judgeScores.judge',
                'presentations.judgeScores.scoreDetails.criterion'
            ])->findOrFail($themeId);

            // Get all criteria for this theme's category
            $criteria = Criterion::where('category_id', $theme->category_id)
                ->where('is_active', true)
                ->orderBy('order')
                ->get();

            // Get all judge scores for presentations in this theme
            $judgeScores = JudgeScore::with([
                'judge',
                'presentation',
                'scoreDetails.criterion'
            ])
            ->whereHas('presentation', function ($query) use ($themeId) {
                $query->where('theme_id', $themeId);
            })
            ->get()
            ->groupBy('user_id'); // Group by judge

            $reportData = [
                'theme' => $theme,
                'criteria' => $criteria,
                'judgeScores' => $judgeScores,
                'total_judges' => $judgeScores->count(),
                'total_presentations' => $theme->presentations->count(),
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
            ];

            $pdf = Pdf::loadView('reports.judge-scores', $reportData);
            $pdf->setPaper('a4', 'portrait');

            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="judge-scores-theme-' . $theme->id . '.pdf"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Judge Scores PDF generation error: ' . $e->getMessage());
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }
} 