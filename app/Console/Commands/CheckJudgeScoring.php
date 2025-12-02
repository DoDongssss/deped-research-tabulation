<?php

namespace App\Console\Commands;

use App\Models\Theme;
use App\Models\Presentation;
use App\Models\JudgeScore;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class CheckJudgeScoring extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'judges:check-scoring';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Check judge assignments and scoring status for all themes';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Checking judge assignments and scoring status...');

        $themes = Theme::with('presentations.judgeScores')->get();

        foreach ($themes as $theme) {
            $this->line("\nTheme: {$theme->name}");
            
            $assignedJudges = DB::table('judge_theme_assignments')
                ->where('theme_id', $theme->id)
                ->where('is_active', true)
                ->count();
            
            $this->line(" - Assigned judges: {$assignedJudges}");
            
            foreach ($theme->presentations as $presentation) {
                $scoredCount = $presentation->judgeScores()
                    ->where('status', 'submitted')
                    ->count();
                
                $this->line("  - Presentation {$presentation->id}: {$scoredCount} judges scored (Status: {$presentation->status})");
            }
        }
        
        return Command::SUCCESS;
    }
}
