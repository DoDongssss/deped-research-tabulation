<?php

namespace App\Http\Controllers;

use App\Models\Theme;
use App\Models\User;
use App\Models\Presentation;
use App\Models\Category;
use App\Models\JudgeThemeAssignment;
use App\Services\ResultService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;

class AdminController extends Controller
{
    protected ResultService $resultService;

    public function __construct(ResultService $resultService)
    {
        $this->middleware('auth');
        $this->middleware('role:admin');
        
        $this->resultService = $resultService;
    }

    /**
     * Display admin dashboard
     */
    public function index(Request $request): Response
    {
        $stats = [
            'total_themes' => Theme::count(),
            'total_judges' => User::role('judge')->count(),
            'total_presentations' => Presentation::count(),
            'completed_scoring' => Presentation::whereHas('judgeScores')->count(),
        ];

        return Inertia::render('admin/index', [
            'stats' => $stats,
        ]);
    }

    /**
     * Display theme management
     */
    public function themes(): Response
    {
        $themes = Theme::with(['category', 'presentations', 'assignedJudges'])
            ->withCount(['presentations', 'assignedJudges'])
            ->get()
            ->map(function ($theme) {
                return [
                    'id' => $theme->id,
                    'name' => $theme->name,
                    'description' => $theme->description,
                    'category' => [
                        'id' => $theme->category->id,
                        'name' => $theme->category->name,
                    ],
                    'presentations_count' => $theme->presentations_count,
                    'assigned_judges_count' => $theme->assigned_judges_count,
                    'is_active' => $theme->is_active,
                ];
            });

        $categories = Category::all()->map(function ($category) {
            return [
                'id' => $category->id,
                'name' => $category->name,
            ];
        });

        return Inertia::render('admin/themes', [
            'themes' => $themes,
            'categories' => $categories,
        ]);
    }

    /**
     * Display judge management
     */
    public function judges(): Response
    {
        $judges = User::role('judge')
            ->with(['assignedThemes.category'])
            ->withCount('assignedThemes')
            ->get()
            ->map(function ($judge) {
                return [
                    'id' => $judge->id,
                    'name' => $judge->name,
                    'email' => $judge->email,
                    'municipality' => $judge->municipality,
                    'assigned_themes_count' => $judge->assigned_themes_count,
                    'assigned_themes' => $judge->assignedThemes->map(function ($theme) {
                        return [
                            'id' => $theme->id,
                            'name' => $theme->name,
                            'category' => [
                                'name' => $theme->category->name,
                            ],
                        ];
                    }),
                    'is_active' => $judge->is_active,
                ];
            });

        $themes = Theme::with('category')->get()->map(function ($theme) {
            return [
                'id' => $theme->id,
                'name' => $theme->name,
                'category' => [
                    'id' => $theme->category->id,
                    'name' => $theme->category->name,
                ],
            ];
        });

        return Inertia::render('admin/judges', [
            'judges' => $judges,
            'themes' => $themes,
        ]);
    }

    /**
     * Display results for a specific theme
     */
    public function themeResults(Theme $theme): Response
    {
        $results = $this->resultService->getThemeResults($theme->id);

        return Inertia::render('admin/theme-results', [
            'theme' => [
                'id' => $theme->id,
                'name' => $theme->name,
                'category' => [
                    'name' => $theme->category->name,
                ],
            ],
            'results' => $results,
        ]);
    }

    /**
     * Display overall results
     */
    public function overallResults(): Response
    {
        $results = $this->resultService->getOverallResults();

        return Inertia::render('admin/overall-results', [
            'results' => $results,
        ]);
    }

    /**
     * Display results page
     */
    public function results(): Response
    {
        // Get theme results
        $themeResults = Theme::with(['category', 'presentations.finalResult'])
            ->get()
            ->map(function ($theme) {
                return [
                    'id' => $theme->id,
                    'name' => $theme->name,
                    'category' => [
                        'name' => $theme->category->name,
                    ],
                    'presentations' => $theme->presentations->map(function ($presentation) {
                        return [
                            'id' => $presentation->id,
                            'title' => $presentation->title,
                            'presenter_name' => $presentation->presenter_name,
                            'municipality' => $presentation->municipality,
                                                'final_score' => $presentation->finalResult?->average_score ?? 0,
                    'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                        ];
                    }),
                ];
            });

        // Get overall results
        $overallResults = $this->resultService->getOverallResults();

        // Get all themes for filters
        $allThemes = Theme::with('category')->get()->map(function ($theme) {
            return [
                'id' => $theme->id,
                'name' => $theme->name,
                'category' => [
                    'name' => $theme->category->name,
                ],
            ];
        });

        return Inertia::render('admin/results', [
            'themeResults' => $themeResults,
            'overallResults' => $overallResults,
            'allThemes' => $allThemes,
        ]);
    }

    /**
     * Calculate results for a theme
     */
    public function calculateThemeResults(Theme $theme)
    {
        try {
            $this->resultService->calculateResultsForTheme($theme->id);
            
            return back()->with('success', 'Results calculated successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Calculate overall rankings
     */
    public function calculateOverallRankings()
    {
        try {
            $this->resultService->calculateOverallRankings();
            
            return back()->with('success', 'Overall rankings calculated successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Get calculation status for all themes
     */
    public function getCalculationStatus()
    {
        try {
            $themes = Theme::with(['category', 'presentations.judgeScores'])
                ->get()
                ->map(function ($theme) {
                    $totalPresentations = $theme->presentations->count();
                    $scoredPresentations = $theme->presentations->filter(function ($presentation) {
                        return $presentation->judgeScores->count() > 0;
                    })->count();
                    
                    $isComplete = $totalPresentations > 0 && $scoredPresentations === $totalPresentations;
                    
                    return [
                        'id' => $theme->id,
                        'name' => $theme->name,
                        'category' => $theme->category->name,
                        'total_presentations' => $totalPresentations,
                        'scored_presentations' => $scoredPresentations,
                        'is_complete' => $isComplete,
                        'reason' => $isComplete ? null : $this->getIncompleteReason($theme, $totalPresentations, $scoredPresentations)
                    ];
                });

            $completed = $themes->filter(function ($theme) {
                return $theme['is_complete'];
            })->map(function ($theme) {
                return [
                    'id' => $theme['id'],
                    'name' => $theme['name'],
                    'category' => $theme['category']
                ];
            })->values();

            $pending = $themes->filter(function ($theme) {
                return !$theme['is_complete'];
            })->map(function ($theme) {
                return [
                    'id' => $theme['id'],
                    'name' => $theme['name'],
                    'category' => $theme['category'],
                    'reason' => $theme['reason']
                ];
            })->values();

            return response()->json([
                'completed' => $completed,
                'pending' => $pending,
                'total_themes' => $themes->count(),
                'completed_count' => $completed->count(),
                'pending_count' => $pending->count()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to get calculation status: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get calculation status for a specific theme
     */
    public function getThemeCalculationStatus(Theme $theme)
    {
        try {
            $totalPresentations = $theme->presentations->count();
            $scoredPresentations = $theme->presentations->filter(function ($presentation) {
                return $presentation->judgeScores->count() > 0;
            })->count();
            
            $isComplete = $totalPresentations > 0 && $scoredPresentations === $totalPresentations;
            
            $themeData = [
                'id' => $theme->id,
                'name' => $theme->name,
                'category' => $theme->category->name,
                'total_presentations' => $totalPresentations,
                'scored_presentations' => $scoredPresentations,
                'is_complete' => $isComplete,
                'reason' => $isComplete ? null : $this->getIncompleteReason($theme, $totalPresentations, $scoredPresentations)
            ];

            $completed = $isComplete ? [$themeData] : [];
            $pending = !$isComplete ? [$themeData] : [];

            return response()->json([
                'completed' => $completed,
                'pending' => $pending,
                'total_themes' => 1,
                'completed_count' => count($completed),
                'pending_count' => count($pending)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to get theme calculation status: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get reason why a theme is incomplete
     */
    private function getIncompleteReason($theme, $totalPresentations, $scoredPresentations)
    {
        if ($totalPresentations === 0) {
            return 'No presentations assigned to this theme';
        }
        
        if ($scoredPresentations === 0) {
            return 'No presentations have been scored by judges yet';
        }
        
        $remaining = $totalPresentations - $scoredPresentations;
        return "Only {$scoredPresentations} out of {$totalPresentations} presentations have been scored ({$remaining} remaining)";
    }

    /**
     * Display contestant management
     */
    public function contestants(Request $request): Response
    {
        $query = Presentation::with(['theme.category']);

        // Search functionality
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('presenter_name', 'like', "%{$search}%")
                  ->orWhere('presenter_email', 'like', "%{$search}%")
                  ->orWhere('municipality', 'like', "%{$search}%")
                  ->orWhere('abstract', 'like', "%{$search}%")
                  ->orWhereHas('theme', function ($themeQuery) use ($search) {
                      $themeQuery->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('theme.category', function ($categoryQuery) use ($search) {
                      $categoryQuery->where('name', 'like', "%{$search}%");
                  });
            });
        }

        // Status filter
        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Theme filter
        if ($request->filled('theme_id') && $request->theme_id !== 'all') {
            $query->where('theme_id', $request->theme_id);
        }

        // Municipality filter
        if ($request->filled('municipality') && $request->municipality !== 'all') {
            $query->where('municipality', 'like', "%{$request->municipality}%");
        }

        // Category filter
        if ($request->filled('category_id') && $request->category_id !== 'all') {
            $query->whereHas('theme.category', function ($categoryQuery) use ($request) {
                $categoryQuery->where('id', $request->category_id);
            });
        }

        // Pagination with 10 items per page
        $contestants = $query->orderBy('created_at', 'desc')
            ->paginate(10)
            ->through(function ($contestant) {
                return [
                    'id' => $contestant->id,
                    'title' => $contestant->title,
                    'abstract' => $contestant->abstract,
                    'presenter_name' => $contestant->presenter_name,
                    'presenter_email' => $contestant->presenter_email,
                    'municipality' => $contestant->municipality,
                    'description' => $contestant->description,
                    'theme' => [
                        'id' => $contestant->theme->id,
                        'name' => $contestant->theme->name,
                        'category' => [
                            'id' => $contestant->theme->category->id,
                            'name' => $contestant->theme->category->name,
                        ],
                    ],
                    'status' => $contestant->status,
                    'created_at' => $contestant->created_at->format('M d, Y'),
                ];
            });

        $themes = Theme::with('category')->get()->map(function ($theme) {
            return [
                'id' => $theme->id,
                'name' => $theme->name,
                'category' => [
                    'id' => $theme->category->id,
                    'name' => $theme->category->name,
                ],
            ];
        });

        $categories = Category::all()->map(function ($category) {
            return [
                'id' => $category->id,
                'name' => $category->name,
            ];
        });

        // Get unique municipalities for the filter dropdown
        $municipalities = Presentation::distinct()
            ->whereNotNull('municipality')
            ->where('municipality', '!=', '')
            ->pluck('municipality')
            ->sort()
            ->values()
            ->map(function ($municipality) {
                return [
                    'value' => $municipality,
                    'label' => $municipality,
                ];
            });

        return Inertia::render('admin/contestants', [
            'contestants' => $contestants,
            'themes' => $themes,
            'categories' => $categories,
            'municipalities' => $municipalities,
            'filters' => $request->only(['search', 'status', 'theme_id', 'municipality', 'category_id']),
        ]);
    }

    /**
     * Store a new contestant
     */
    public function storeContestant(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'theme_id' => 'required|exists:themes,id',
            'title' => 'required|string|max:255',
            'abstract' => 'required|string',
            'presenter_name' => 'required|string|max:255',
            'presenter_email' => 'required|email|max:255',
            'municipality' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:pending,scored,completed',
        ]);

        try {
            $contestant = Presentation::create([
                'theme_id' => $request->theme_id,
                'title' => $request->title,
                'abstract' => $request->abstract,
                'presenter_name' => $request->presenter_name,
                'presenter_email' => $request->presenter_email,
                'municipality' => $request->municipality,
                'description' => $request->description,
                'status' => $request->status,
            ]);

            return back()->with('success', 'Contestant added successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to add contestant: ' . $e->getMessage()]);
        }
    }

    /**
     * Update a contestant
     */
    public function updateContestant(Request $request, Presentation $contestant)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'theme_id' => 'required|exists:themes,id',
            'title' => 'required|string|max:255',
            'abstract' => 'required|string',
            'presenter_name' => 'required|string|max:255',
            'presenter_email' => 'required|email|max:255',
            'municipality' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:pending,scored,completed',
        ]);

        try {
            $contestant->update([
                'theme_id' => $request->theme_id,
                'title' => $request->title,
                'abstract' => $request->abstract,
                'presenter_name' => $request->presenter_name,
                'presenter_email' => $request->presenter_email,
                'municipality' => $request->municipality,
                'description' => $request->description,
                'status' => $request->status,
            ]);

            return back()->with('success', 'Contestant updated successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to update contestant: ' . $e->getMessage()]);
        }
    }

    /**
     * Get a single contestant for editing
     */
    public function getContestant(Presentation $contestant)
    {
        return response()->json([
            'id' => $contestant->id,
            'theme_id' => $contestant->theme_id,
            'category_id' => $contestant->theme->category->id,
            'title' => $contestant->title,
            'abstract' => $contestant->abstract,
            'presenter_name' => $contestant->presenter_name,
            'presenter_email' => $contestant->presenter_email,
            'municipality' => $contestant->municipality,
            'description' => $contestant->description,
            'status' => $contestant->status,
        ]);
    }



    /**
     * Store a new theme
     */
    public function storeTheme(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'is_active' => 'boolean',
        ]);

        try {
            Theme::create([
                'name' => $request->name,
                'description' => $request->description,
                'category_id' => $request->category_id,
                'is_active' => $request->is_active,
            ]);

            return back()->with('success', 'Theme added successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to add theme: ' . $e->getMessage()]);
        }
    }

    /**
     * Update a theme
     */
    public function updateTheme(Request $request, Theme $theme)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'is_active' => 'boolean',
        ]);

        try {
            $theme->update([
                'name' => $request->name,
                'description' => $request->description,
                'category_id' => $request->category_id,
                'is_active' => $request->is_active,
            ]);

            return back()->with('success', 'Theme updated successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to update theme: ' . $e->getMessage()]);
        }
    }

    /**
     * Delete a theme
     */
    public function deleteTheme(Theme $theme)
    {
        try {
            $theme->delete();
            return back()->with('success', 'Theme deleted successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to delete theme: ' . $e->getMessage()]);
        }
    }

    /**
     * Store a new judge
     */
    public function storeJudge(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'municipality' => 'required|string|max:255',
            'phone' => 'nullable|string|max:255',
            'password' => 'required|string|min:8',
            'theme_ids' => 'array',
            'theme_ids.*' => 'exists:themes,id',
            'is_active' => 'boolean',
        ]);

        try {
            $judge = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'municipality' => $request->municipality,
                'phone' => $request->phone,
                'is_active' => $request->is_active,
                'email_verified_at' => now(),
            ]);

            // Assign judge role
            $judge->assignRole('judge');

            // Assign themes
            if ($request->theme_ids) {
                foreach ($request->theme_ids as $themeId) {
                    JudgeThemeAssignment::create([
                        'user_id' => $judge->id,
                        'theme_id' => $themeId,
                        'is_active' => true,
                    ]);
                }
            }

            return back()->with('success', 'Judge added successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to add judge: ' . $e->getMessage()]);
        }
    }

    /**
     * Update a judge
     */
    public function updateJudge(Request $request, User $judge)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $judge->id,
            'municipality' => 'required|string|max:255',
            'phone' => 'nullable|string|max:255',
            'theme_ids' => 'array',
            'theme_ids.*' => 'exists:themes,id',
            'is_active' => 'boolean',
        ]);

        try {
            $judge->update([
                'name' => $request->name,
                'email' => $request->email,
                'municipality' => $request->municipality,
                'phone' => $request->phone,
                'is_active' => $request->is_active,
            ]);

            // Update theme assignments
            if ($request->has('theme_ids')) {
                // Remove existing assignments
                JudgeThemeAssignment::where('user_id', $judge->id)->delete();
                
                // Add new assignments
                if ($request->theme_ids) {
                    foreach ($request->theme_ids as $themeId) {
                        JudgeThemeAssignment::create([
                            'user_id' => $judge->id,
                            'theme_id' => $themeId,
                            'is_active' => true,
                        ]);
                    }
                }
            }

            return back()->with('success', 'Judge updated successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to update judge: ' . $e->getMessage()]);
        }
    }

    /**
     * Delete a judge
     */
    public function deleteJudge(User $judge)
    {
        try {
            $judge->delete();
            return back()->with('success', 'Judge deleted successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to delete judge: ' . $e->getMessage()]);
        }
    }

    /**
     * Delete a contestant
     */
    public function deleteContestant(Presentation $contestant)
    {
        try {
            // Store contestant info before deletion for logging
            $title = $contestant->title;
            $presenterName = $contestant->presenter_name;
            
            $contestant->delete();
            
            return back()->with('success', 'Contestant deleted successfully!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Failed to delete contestant: ' . $e->getMessage()]);
        }
    }

    /**
     * Print theme report
     */
    public function printThemeReport(Theme $theme)
    {
        try {
            \Illuminate\Support\Facades\Log::info('Theme PDF requested', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name
            ]);

            $themeData = Theme::with(['category', 'presentations.finalResult'])
                ->where('id', $theme->id)
                ->first();

            if (!$themeData) {
                \Illuminate\Support\Facades\Log::error('Theme not found', [
                    'theme_id' => $theme->id
                ]);
                abort(404, 'Theme not found');
            }

            // Get presentations with results, sorted by rank
            $presentations = $themeData->presentations
                ->filter(function ($presentation) {
                    return $presentation->finalResult && $presentation->finalResult->status === 'completed';
                })
                ->sortBy(function ($presentation) {
                    return $presentation->finalResult->rank_in_theme ?? 999;
                })
                ->map(function ($presentation) {
                    return [
                        'id' => $presentation->id,
                        'title' => $presentation->title,
                        'presenter_name' => $presentation->presenter_name,
                        'municipality' => $presentation->municipality,
                        'abstract' => $presentation->abstract,
                        'final_score' => $presentation->finalResult?->average_score ?? 0,
                        'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                        'total_judges_scored' => $presentation->finalResult?->total_judges_scored ?? 0,
                        'judge_scores' => $presentation->finalResult?->judge_scores ?? [],
                    ];
                });

            \Illuminate\Support\Facades\Log::info('Found presentations for theme', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name,
                'presentation_count' => $presentations->count()
            ]);

            $themeInfo = [
                'id' => $themeData->id,
                'name' => $themeData->name,
                'description' => $themeData->description,
                'category' => [
                    'name' => $themeData->category->name,
                ],
                'total_presentations' => $presentations->count(),
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.theme-report', [
                'theme' => $themeInfo,
                'presentations' => $presentations,
            ]);

            $filename = str_replace(' ', '-', $themeData->name) . '-theme-report.pdf';
            
            \Illuminate\Support\Facades\Log::info('Theme PDF generated successfully', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name,
                'filename' => $filename
            ]);
            
            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="' . $filename . '"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Theme PDF generation error: ' . $e->getMessage(), [
                'theme_id' => $theme->id ?? 'unknown',
                'trace' => $e->getTraceAsString()
            ]);
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Print category report
     */
    public function printCategoryReport(string $category)
    {
        try {
            // Decode the URL-encoded category name
            $decodedCategory = urldecode($category);
            
            \Illuminate\Support\Facades\Log::info('Category PDF requested', [
                'original_category' => $category,
                'decoded_category' => $decodedCategory
            ]);
            
            $categoryData = Category::where('name', $decodedCategory)->first();
            
            if (!$categoryData) {
                \Illuminate\Support\Facades\Log::error('Category not found', [
                    'category' => $decodedCategory,
                    'available_categories' => Category::pluck('name')->toArray()
                ]);
                abort(404, 'Category not found: ' . $decodedCategory);
            }

            $themes = Theme::with(['category', 'presentations.finalResult'])
                ->where('category_id', $categoryData->id)
                ->get();

            \Illuminate\Support\Facades\Log::info('Found themes for category', [
                'category' => $decodedCategory,
                'theme_count' => $themes->count(),
                'theme_names' => $themes->pluck('name')->toArray()
            ]);

            $allPresentations = collect();
            
            foreach ($themes as $theme) {
                $themePresentations = $theme->presentations
                    ->filter(function ($presentation) {
                        return $presentation->finalResult && $presentation->finalResult->status === 'completed';
                    })
                    ->map(function ($presentation) use ($theme) {
                        return [
                            'id' => $presentation->id,
                            'title' => $presentation->title,
                            'presenter_name' => $presentation->presenter_name,
                            'municipality' => $presentation->municipality,
                            'theme_name' => $theme->name,
                            'final_score' => $presentation->finalResult?->average_score ?? 0,
                            'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                            'total_judges_scored' => $presentation->finalResult?->total_judges_scored ?? 0,
                        ];
                    });
                
                $allPresentations = $allPresentations->merge($themePresentations);
            }

            // Sort all presentations by score (descending)
            $sortedPresentations = $allPresentations->sortByDesc('final_score')->values();

            \Illuminate\Support\Facades\Log::info('Generated presentations for PDF', [
                'category' => $decodedCategory,
                'presentation_count' => $sortedPresentations->count()
            ]);

            $categoryInfo = [
                'name' => $categoryData->name,
                'total_themes' => $themes->count(),
                'total_presentations' => $sortedPresentations->count(),
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.category-report', [
                'category' => $categoryInfo,
                'presentations' => $sortedPresentations,
                'themes' => $themes,
            ]);

            $filename = str_replace(' ', '-', $categoryData->name) . '-category-report.pdf';
            
            \Illuminate\Support\Facades\Log::info('PDF generated successfully', [
                'category' => $decodedCategory,
                'filename' => $filename
            ]);
            
            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="' . $filename . '"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('PDF generation error: ' . $e->getMessage(), [
                'category' => $category ?? 'unknown',
                'trace' => $e->getTraceAsString()
            ]);
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Generate overall results PDF report
     */
    public function generateOverallResultsPDF()
    {
        try {
            // Get theme results
            $themeResults = Theme::with(['category', 'presentations.finalResult'])
                ->get()
                ->map(function ($theme) {
                    return [
                        'id' => $theme->id,
                        'name' => $theme->name,
                        'description' => $theme->description,
                        'category' => [
                            'name' => $theme->category->name,
                        ],
                        'presentations' => $theme->presentations->map(function ($presentation) {
                            return [
                                'id' => $presentation->id,
                                'title' => $presentation->title,
                                'presenter_name' => $presentation->presenter_name,
                                'municipality' => $presentation->municipality,
                                'final_score' => $presentation->finalResult?->average_score ?? 0,
                                'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                            ];
                        }),
                    ];
                });

            // Get overall results
            $overallResults = $this->resultService->getOverallResults();

            $reportData = [
                'themeResults' => $themeResults,
                'overallResults' => $overallResults,
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
                'total_themes' => $themeResults->count(),
                'total_participants' => $themeResults->sum(function ($theme) {
                    return $theme['presentations']->count();
                }),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.overall-results', $reportData);
            
            // Set landscape orientation
            $pdf->setPaper('a4', 'landscape');

            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="overall-results-report.pdf"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('PDF generation error: ' . $e->getMessage());
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Display judge scores view
     */
    public function judgeScores(): Response
    {
        $themes = Theme::with(['category', 'presentations.judgeScores.judge', 'presentations.judgeScores.scoreDetails.criterion'])
            ->withCount(['presentations', 'assignedJudges'])
            ->get()
            ->map(function ($theme) {
                return [
                    'id' => $theme->id,
                    'name' => $theme->name,
                    'description' => $theme->description,
                    'category' => [
                        'id' => $theme->category->id,
                        'name' => $theme->category->name,
                    ],
                    'presentations_count' => $theme->presentations_count,
                    'assigned_judges_count' => $theme->assigned_judges_count,
                    'presentations' => $theme->presentations->map(function ($presentation) {
                        return [
                            'id' => $presentation->id,
                            'title' => $presentation->title,
                            'presenter_name' => $presentation->presenter_name,
                            'municipality' => $presentation->municipality,
                            'judge_scores' => $presentation->judgeScores->map(function ($score) {
                                return [
                                    'id' => $score->id,
                                    'judge' => [
                                        'id' => $score->judge->id,
                                        'name' => $score->judge->name,
                                        'email' => $score->judge->email,
                                        'municipality' => $score->judge->municipality,
                                    ],
                                    'total_score' => $score->total_score,
                                    'scored_at' => $score->created_at->format('M j, Y g:i A'),
                                    'score_details' => $score->scoreDetails->map(function ($detail) {
                                        return [
                                            'criterion' => [
                                                'id' => $detail->criterion->id,
                                                'name' => $detail->criterion->name,
                                                'max_score' => $detail->criterion->max_score,
                                            ],
                                            'score' => $detail->score,
                                        ];
                                    }),
                                ];
                            }),
                        ];
                    }),
                ];
            });

        return Inertia::render('admin/judge-scores', [
            'themes' => $themes,
        ]);
    }

    /**
     * Generate winners-only PDF report (foldable design)
     */
    public function generateWinnersPDF()
    {
        try {
            // Get theme results with smart winner selection (handles ties intelligently)
            $themeWinners = Theme::with(['category', 'presentations.finalResult'])
                ->get()
                ->map(function ($theme) {
                    // Get all completed presentations for this theme
                    $completedPresentations = $theme->presentations
                        ->filter(function ($presentation) {
                            return $presentation->finalResult && 
                                   $presentation->finalResult->status === 'completed';
                        })
                        ->sortBy(function ($presentation) {
                            return $presentation->finalResult->rank_in_theme ?? 999;
                        });

                                         // Smart winner selection logic - show top 3 ranks including ties
                     $winners = collect();
                     $topRanks = [1, 2, 3]; // Only consider top 3 ranks

                     foreach ($completedPresentations as $presentation) {
                         $rank = $presentation->finalResult->rank_in_theme;
                         
                         // Only include presentations from top 3 ranks
                         if (in_array($rank, $topRanks)) {
                             $winners->push($presentation);
                         }
                     }

                    return [
                        'id' => $theme->id,
                        'name' => $theme->name,
                        'description' => $theme->description,
                        'category' => [
                            'name' => $theme->category->name,
                        ],
                        'winners' => $winners->map(function ($presentation) {
                            return [
                                'id' => $presentation->id,
                                'title' => $presentation->title,
                                'presenter_name' => $presentation->presenter_name,
                                'municipality' => $presentation->municipality,
                                'final_score' => $presentation->finalResult?->average_score ?? 0,
                                'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                            ];
                        }),
                    ];
                })
                ->filter(function ($theme) {
                    return $theme['winners']->count() > 0;
                });

            $reportData = [
                'themeWinners' => $themeWinners,
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
                'total_themes' => $themeWinners->count(),
                'total_winners' => $themeWinners->sum(function ($theme) {
                    return $theme['winners']->count();
                }),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.winners-only', $reportData);
            
            // Set portrait orientation for better fold layout
            $pdf->setPaper('a4', 'portrait');

            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="winners-announcement.pdf"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Winners PDF generation error: ' . $e->getMessage());
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Generate top 3 winners PDF
     */
    public function generateTop3WinnersPDF()
    {
        try {
            // Get overall municipality rankings and take only top 3
            $municipalityRankings = $this->resultService->getOverallResults();
            $top3Municipalities = collect($municipalityRankings)->take(3);

            $reportData = [
                'top3Municipalities' => $top3Municipalities,
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
                'total_municipalities' => count($municipalityRankings),
            ];

            // Generate PDF using the same template as winners-only
            $pdf = Pdf::loadView('reports.winners-only', $reportData);
            
            // Set portrait orientation for better fold layout
            $pdf->setPaper('a4', 'portrait');

            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="top3-winners.pdf"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Top 3 Winners PDF generation error: ' . $e->getMessage());
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Generate all municipalities ranking PDF
     */
    public function generateMunicipalitiesRankingPDF()
    {
        try {
            // Get overall results using the ResultService
            $municipalityRankings = $this->resultService->getOverallResults();

            $reportData = [
                'municipalityRankings' => $municipalityRankings,
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
                'total_municipalities' => count($municipalityRankings),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.municipalities-ranking', $reportData);
            
            // Set portrait orientation
            $pdf->setPaper('a4', 'portrait');

            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="municipalities-ranking.pdf"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Municipalities Ranking PDF generation error: ' . $e->getMessage());
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
    }

    /**
     * Generate winners PDF for a specific theme
     */
    public function generateThemeWinnersPDF(Theme $theme)
    {
        try {
            \Illuminate\Support\Facades\Log::info('Theme winners PDF requested', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name
            ]);

            $themeData = Theme::with(['category', 'presentations.finalResult'])
                ->where('id', $theme->id)
                ->first();

            if (!$themeData) {
                \Illuminate\Support\Facades\Log::error('Theme not found', [
                    'theme_id' => $theme->id
                ]);
                abort(404, 'Theme not found');
            }

            // Get smart winner selection for this theme (handles ties intelligently)
            $completedPresentations = $themeData->presentations
                ->filter(function ($presentation) {
                    return $presentation->finalResult && 
                           $presentation->finalResult->status === 'completed';
                })
                ->sortBy(function ($presentation) {
                    return $presentation->finalResult->rank_in_theme ?? 999;
                });

                         // Smart winner selection logic - show top 3 ranks including ties
             $winners = collect();
             $topRanks = [1, 2, 3]; // Only consider top 3 ranks

             foreach ($completedPresentations as $presentation) {
                 $rank = $presentation->finalResult->rank_in_theme;
                 
                 // Only include presentations from top 3 ranks
                 if (in_array($rank, $topRanks)) {
                     $winners->push($presentation);
                 }
             }

            $winners = $winners->map(function ($presentation) {
                return [
                    'id' => $presentation->id,
                    'title' => $presentation->title,
                    'presenter_name' => $presentation->presenter_name,
                    'municipality' => $presentation->municipality,
                    'final_score' => $presentation->finalResult?->average_score ?? 0,
                    'rank' => $presentation->finalResult?->rank_in_theme ?? 0,
                ];
            });

            \Illuminate\Support\Facades\Log::info('Found winners for theme', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name,
                'winners_count' => $winners->count()
            ]);

            $themeInfo = [
                'id' => $themeData->id,
                'name' => $themeData->name,
                'description' => $themeData->description,
                'category' => [
                    'name' => $themeData->category->name,
                ],
                'total_winners' => $winners->count(),
                'generated_at' => now()->format('F d, Y \a\t g:i A'),
            ];

            // Generate PDF
            $pdf = Pdf::loadView('reports.theme-winners', [
                'theme' => $themeInfo,
                'winners' => $winners,
            ]);
            
            // Set portrait orientation for better fold layout
            $pdf->setPaper('a4', 'portrait');

            $filename = str_replace(' ', '-', $themeData->name) . '-winners-announcement.pdf';
            
            \Illuminate\Support\Facades\Log::info('Theme winners PDF generated successfully', [
                'theme_id' => $theme->id,
                'theme_name' => $theme->name,
                'filename' => $filename
            ]);
            
            // Return PDF for viewing in browser
            return response($pdf->output(), 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'inline; filename="' . $filename . '"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Theme winners PDF generation error: ' . $e->getMessage(), [
                'theme_id' => $theme->id ?? 'unknown',
                'trace' => $e->getTraceAsString()
            ]);
            abort(500, 'Failed to generate PDF: ' . $e->getMessage());
        }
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
            $criteria = \App\Models\Criterion::where('category_id', $theme->category_id)
                ->where('is_active', true)
                ->orderBy('order')
                ->get();

            // Get all judge scores for presentations in this theme
            $judgeScores = \App\Models\JudgeScore::with([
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