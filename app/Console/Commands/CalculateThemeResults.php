<?php

namespace App\Console\Commands;

use App\Models\Theme;
use App\Services\ResultService;
use Illuminate\Console\Command;

class CalculateThemeResults extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'results:calculate-theme {theme_id : The ID of the theme to calculate results for}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Calculate final results and rankings for a specific theme';

    /**
     * Execute the console command.
     */
    public function handle(ResultService $resultService)
    {
        $themeId = $this->argument('theme_id');
        
        $theme = Theme::find($themeId);
        
        if (!$theme) {
            $this->error("Theme with ID {$themeId} not found.");
            return 1;
        }
        
        $this->info("Calculating results for Theme: {$theme->name} ({$theme->category->name})");
        
        try {
            $resultService->calculateResultsForTheme($themeId);
            $this->info("Results calculated successfully for Theme: {$theme->name}");
            return 0;
        } catch (\Exception $e) {
            $this->error("Error calculating results: {$e->getMessage()}");
            return 1;
        }
    }
} 